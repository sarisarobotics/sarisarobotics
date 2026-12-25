import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const jsonPath = path.join(root, 'supabase', 'seed', 'verified_catalog.json');
const tsPath = path.join(root, 'src', 'content', 'catalog.ts');

const args = process.argv.slice(2);
const isDryRun = args.includes('--dry-run');
const limitArg = args.find((a) => a.startsWith('--limit='));
const limit = limitArg ? Number(limitArg.split('=')[1]) : Infinity;

const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'sarisarobotics-catalog-health-sync'
};
if (token) {
  headers.Authorization = `Bearer ${token}`;
}

const catalog = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
const nowIso = new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');

let checked = 0;
let updated = 0;
let archivedFound = 0;
let errors = 0;

for (const entry of catalog) {
  if (!entry.github_owner || !entry.github_repo) continue;
  if (checked >= limit) break;
  checked += 1;

  const url = `https://api.github.com/repos/${entry.github_owner}/${entry.github_repo}`;
  try {
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(10000) });
    if (res.status === 403 || res.status === 429) {
      console.warn(`Rate limited at ${entry.slug} (${res.status}). Stopping gracefully.`);
      break;
    }
    if (!res.ok) {
      console.warn(`Skipping ${entry.slug}: HTTP ${res.status}`);
      errors += 1;
      continue;
    }
    const repo = await res.json();
    const pushedAt = repo.pushed_at || entry.latest_repository_update;
    const isArchived = Boolean(repo.archived);
    if (isArchived) archivedFound += 1;

    let nextStatus = entry.maintenance_status;
    if (isArchived) {
      nextStatus = 'archived';
    } else if (pushedAt) {
      const ageDays = (Date.now() - Date.parse(pushedAt)) / (1000 * 60 * 60 * 24);
      if (ageDays > 730 && nextStatus === 'active') nextStatus = 'stale';
      else if (ageDays <= 365 && nextStatus === 'stale') nextStatus = 'active';
    }

    const nextStars = typeof repo.stargazers_count === 'number' ? repo.stargazers_count : entry.repository_stars;
    const nextForks = typeof repo.forks_count === 'number' ? repo.forks_count : entry.repository_forks;
    const nextIssues =
      typeof repo.open_issues_count === 'number' ? repo.open_issues_count : entry.repository_open_issues;

    if (
      nextStars !== entry.repository_stars ||
      nextForks !== entry.repository_forks ||
      nextIssues !== entry.repository_open_issues ||
      pushedAt !== entry.latest_repository_update ||
      nextStatus !== entry.maintenance_status
    ) {
      entry.repository_stars = nextStars;
      entry.repository_forks = nextForks;
      entry.repository_open_issues = nextIssues;
      entry.latest_repository_update = pushedAt;
      entry.maintenance_status = nextStatus;
      updated += 1;
    }

    if (!entry.license_spdx && repo.license?.spdx_id && repo.license.spdx_id !== 'NOASSERTION') {
      entry.license_spdx = repo.license.spdx_id;
    }

    entry.metadata_checked_at = nowIso;
    entry.verification_method = entry.human_verified_at ? 'human_verified' : 'automated_check';
  } catch (err) {
    console.warn(`Fetch failed for ${entry.slug}:`, err instanceof Error ? err.message : String(err));
    errors += 1;
  }
}

console.log(
  `GitHub health sync summary: checked=${checked}, updated=${updated}, archived=${archivedFound}, errors=${errors}, dryRun=${isDryRun}`
);

if (!isDryRun && checked > 0) {
  fs.writeFileSync(jsonPath, JSON.stringify(catalog, null, 2) + '\n', 'utf8');
  const tsHeader = `import type { RoboticsResource } from '../types/robotics';

/**
 * Verified robotics engineering catalogue.
 * GitHub metrics, SPDX licenses, and ROS distro support are synced from upstream
 * APIs, ros/rosdistro YAML manifests, and publisher license files.
 */
export const VERIFIED_RESOURCES: RoboticsResource[] = `;
  fs.writeFileSync(tsPath, tsHeader + JSON.stringify(catalog, null, 2) + ';\n', 'utf8');
  console.log(`Updated ${jsonPath} and ${tsPath}`);
}
