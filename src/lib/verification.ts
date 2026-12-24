import type { LicenseVerificationStatus, RoboticsResource } from '../types/robotics';

export interface VerificationEvidence {
  shortLabel: string;
  fullLabel: string;
  checkedLabel: string;
  checkedDate: string;
  verifiedDate: string;
  isHumanReviewed: boolean;
  sourceMethod: string;
  proofUrl: string;
  ageDays: number | null;
  freshnessLabel: 'Fresh (≤30d)' | 'Current (≤90d)' | 'Needs Re-Audit (>90d)' | 'Unchecked';
}

export function formatVerificationBadgeLabel(
  status: LicenseVerificationStatus,
  spdx?: string | null,
  compact = false,
  licenseScope?: RoboticsResource['license_scope']
): string {
  if (licenseScope === 'per_package') {
    return compact ? 'Licensed per package' : 'Licensed per package (Apache-2.0 / BSD-3-Clause in ros2.repos)';
  }
  if (licenseScope === 'per_model') {
    return spdx
      ? `Open source (OSI) · Per-model (${spdx})`
      : 'Open source (OSI) · Licensed per model';
  }
  if (status === 'verified_osi') {
    return spdx ? `Open source (OSI) · ${spdx}` : 'Open source (OSI)';
  }
  if (status === 'verified_open_content') {
    return spdx ? `Open content (CC) · ${spdx}` : 'Open content (CC)';
  }
  if (status === 'verified_non_commercial_or_custom') {
    return spdx ? `Restricted · ${spdx}` : 'Restricted license terms';
  }
  return compact ? 'Not verified' : 'Not verified — no explicit LICENSE file confirmed upstream';
}

export function getVerificationEvidence(
  resource: RoboticsResource,
  nowMs = Date.now()
): VerificationEvidence {
  const checkedIso = resource.metadata_checked_at || resource.last_verified_at || '';
  const humanIso = resource.human_verified_at || '';
  const isHumanReviewed = resource.verification_method === 'human_verified' && Boolean(humanIso);

  const checkedDate = checkedIso ? checkedIso.slice(0, 10) : 'Unavailable';
  const verifiedDate = humanIso ? humanIso.slice(0, 10) : checkedDate;
  const checkedLabel = isHumanReviewed ? 'Human reviewed' : 'Automatically checked';

  let ageDays: number | null = null;
  let freshnessLabel: VerificationEvidence['freshnessLabel'] = 'Unchecked';
  if (checkedIso) {
    const parsed = new Date(checkedIso).getTime();
    if (!Number.isNaN(parsed)) {
      ageDays = Math.max(0, Math.round((nowMs - parsed) / 86_400_000));
      if (ageDays <= 30) freshnessLabel = 'Fresh (≤30d)';
      else if (ageDays <= 90) freshnessLabel = 'Current (≤90d)';
      else freshnessLabel = 'Needs Re-Audit (>90d)';
    }
  }

  let sourceMethod = 'Official Publisher Website';
  if (resource.github_url && resource.license_url) {
    sourceMethod = 'GitHub API + Upstream LICENSE';
  } else if (resource.github_url) {
    sourceMethod = 'GitHub API Check';
  } else if (resource.license_url) {
    sourceMethod = 'Publisher Documentation + License';
  } else if (resource.source_url.includes('huggingface.co')) {
    sourceMethod = 'Hugging Face Hub Card';
  }

  const proofUrl =
    resource.license_url || resource.github_url || resource.documentation_url || resource.source_url;

  return {
    shortLabel: formatVerificationBadgeLabel(
      resource.license_verification_status,
      resource.license_spdx,
      true,
      resource.license_scope
    ),
    fullLabel: formatVerificationBadgeLabel(
      resource.license_verification_status,
      resource.license_spdx,
      false,
      resource.license_scope
    ),
    checkedLabel,
    checkedDate,
    verifiedDate,
    isHumanReviewed,
    sourceMethod,
    proofUrl,
    ageDays,
    freshnessLabel
  };
}
