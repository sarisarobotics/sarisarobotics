import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const catalogPath = path.join(root, 'supabase', 'seed', 'verified_catalog.json');
const resources = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));

const seenSlugs = new Set();
const issues = [];

for (const r of resources) {
  if (seenSlugs.has(r.slug)) issues.push(`Duplicate slug: ${r.slug}`);
  seenSlugs.add(r.slug);

  if (!/^https?:\/\//.test(r.source_url || '')) {
    issues.push(`Invalid source_url on ${r.slug}`);
  }
  if (r.github_url && !/^https:\/\/github\.com\/[^/]+\/[^/]+$/.test(r.github_url)) {
    issues.push(`Invalid github_url on ${r.slug}: ${r.github_url}`);
  }
  if (r.github_url && (r.repository_stars === null || r.metadata_checked_at === null)) {
    issues.push(`Missing verified GitHub snapshot fields on ${r.slug}`);
  }
  if (!r.github_url && r.repository_stars !== null) {
    issues.push(`Non-GitHub resource ${r.slug} must not invent repository_stars`);
  }
  if (!r.license_spdx && r.license_verification_status !== 'unverified_no_license') {
    issues.push(`Missing license_spdx must be labeled unverified_no_license on ${r.slug}`);
  }
}

if (issues.length > 0) {
  console.error('Catalogue verification failed:\n' + issues.join('\n'));
  process.exit(1);
}

console.log(`Verified ${resources.length} curated robotics resources: 0 integrity issues.`);
