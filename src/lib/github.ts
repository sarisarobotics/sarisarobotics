import type {
  GitHubImportDraft,
  LicenseVerificationStatus,
  MaintenanceStatus
} from '../types/robotics';
import { slugify } from './validation';

const OSI_SPDX_LICENSES = new Set([
  'MIT',
  'Apache-2.0',
  'BSD-2-Clause',
  'BSD-3-Clause',
  'BSD-3-Clause-Clear',
  'GPL-2.0',
  'GPL-2.0-only',
  'GPL-2.0-or-later',
  'GPL-3.0',
  'GPL-3.0-only',
  'GPL-3.0-or-later',
  'LGPL-2.1',
  'LGPL-2.1-only',
  'LGPL-2.1-or-later',
  'LGPL-3.0',
  'LGPL-3.0-only',
  'LGPL-3.0-or-later',
  'MPL-2.0',
  'ISC',
  'Zlib',
  'BSL-1.0',
  '0BSD',
  'Unlicense'
]);

const CC_OPEN_CONTENT_LICENSES = new Set([
  'CC0-1.0',
  'CC-BY-4.0',
  'CC-BY-SA-4.0',
  'CC-BY-3.0',
  'CC-BY-SA-3.0'
]);

export interface LicenseClassification {
  status: LicenseVerificationStatus;
  licenseName: string | null;
  licenseSpdx: string | null;
  notes: string;
}

export function classifyGitHubLicense(
  spdxId: string | null | undefined,
  licenseName?: string | null
): LicenseClassification {
  const cleanSpdx = spdxId?.trim() || null;

  if (!cleanSpdx || cleanSpdx.toUpperCase() === 'NONE') {
    return {
      status: 'unverified_no_license',
      licenseName: null,
      licenseSpdx: null,
      notes: 'No license specified — not verified as open source.'
    };
  }

  if (cleanSpdx.toUpperCase() === 'NOASSERTION') {
    return {
      status: 'unverified_pending',
      licenseName: licenseName || 'Custom / Multi-License (NOASSERTION)',
      licenseSpdx: 'NOASSERTION',
      notes:
        'GitHub detected a custom or multi-license LICENSE file (NOASSERTION). Verify the repository LICENSE text manually before publishing.'
    };
  }

  if (OSI_SPDX_LICENSES.has(cleanSpdx)) {
    return {
      status: 'verified_osi',
      licenseName: licenseName || cleanSpdx,
      licenseSpdx: cleanSpdx,
      notes: `Open source (OSI) standard license (${cleanSpdx}).`
    };
  }

  if (CC_OPEN_CONTENT_LICENSES.has(cleanSpdx)) {
    return {
      status: 'verified_open_content',
      licenseName: licenseName || cleanSpdx,
      licenseSpdx: cleanSpdx,
      notes: `Open content (Creative Commons ${cleanSpdx}); not an OSI software license.`
    };
  }

  return {
    status: 'verified_non_commercial_or_custom',
    licenseName: licenseName || cleanSpdx,
    licenseSpdx: cleanSpdx,
    notes: `Restricted or custom terms (${cleanSpdx}). Review usage conditions upstream before commercial deployment.`
  };
}

export function deriveMaintenanceStatus(
  archived: boolean | undefined,
  pushedAt: string | null | undefined,
  nowMs = Date.now()
): MaintenanceStatus {
  if (archived) return 'archived';
  if (!pushedAt) return 'unknown';
  const diffDays = (nowMs - new Date(pushedAt).getTime()) / (1000 * 60 * 60 * 24);
  if (Number.isNaN(diffDays)) return 'unknown';
  if (diffDays <= 180) return 'active';
  if (diffDays <= 540) return 'maintained';
  return 'unknown';
}

export interface GitHubRepoApiPayload {
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  pushed_at: string | null;
  archived?: boolean;
  language: string | null;
  topics?: string[];
  owner: { login: string };
  license: {
    spdx_id?: string | null;
    name?: string | null;
    url?: string | null;
  } | null;
}

export function mapGitHubApiToDraft(
  payload: GitHubRepoApiPayload,
  languagesBreakdown?: Record<string, number>,
  readmeExcerpt?: string | null,
  cached = false
): GitHubImportDraft {
  const classification = classifyGitHubLicense(
    payload.license?.spdx_id,
    payload.license?.name
  );

  const languages = languagesBreakdown
    ? Object.keys(languagesBreakdown).slice(0, 5)
    : payload.language
      ? [payload.language]
      : [];

  const nowIso = new Date().toISOString();
  const docsCandidate =
    payload.homepage && /^https?:\/\//i.test(payload.homepage)
      ? payload.homepage
      : null;

  return {
    full_name: payload.full_name,
    owner: payload.owner.login,
    repo: payload.name,
    title: payload.name,
    slug: slugify(payload.name),
    short_description:
      payload.description?.trim() ||
      `Repository ${payload.full_name} (manual technical summary required before publishing).`,
    source_url: docsCandidate || payload.html_url,
    github_url: payload.html_url,
    documentation_url: docsCandidate,
    programming_languages: languages,
    tags: (payload.topics || []).slice(0, 8),
    license_name: classification.licenseName,
    license_spdx: classification.licenseSpdx,
    license_url: payload.license?.spdx_id && payload.license.spdx_id !== 'NONE'
      ? `${payload.html_url}#readme`
      : null,
    license_verification_status: classification.status,
    license_notes: classification.notes,
    repository_stars: payload.stargazers_count ?? 0,
    repository_forks: payload.forks_count ?? 0,
    repository_open_issues: payload.open_issues_count ?? 0,
    latest_repository_update: payload.pushed_at || nowIso,
    maintenance_status: deriveMaintenanceStatus(payload.archived, payload.pushed_at),
    metadata_checked_at: nowIso,
    cached,
    readme_excerpt: readmeExcerpt ?? null
  };
}
