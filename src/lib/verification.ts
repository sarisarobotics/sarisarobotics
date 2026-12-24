import type { LicenseVerificationStatus, RoboticsResource } from '../types/robotics';

export interface VerificationEvidence {
  shortLabel: string;
  fullLabel: string;
  checkedDate: string;
  verifiedDate: string;
  sourceMethod: string;
  proofUrl: string;
  ageDays: number | null;
  freshnessLabel: 'Fresh (≤30d)' | 'Current (≤90d)' | 'Needs Re-Audit (>90d)' | 'Unchecked';
}

export function formatVerificationBadgeLabel(
  status: LicenseVerificationStatus,
  spdx?: string | null,
  compact = false
): string {
  if (status === 'verified_osi') {
    return spdx ? `OSI-Approved (${spdx})` : 'OSI-Approved Open Source';
  }
  if (status === 'verified_non_commercial_or_custom') {
    return spdx ? `Custom / Restricted (${spdx})` : 'Custom / Non-Commercial Terms';
  }
  if (status === 'unverified_no_license') {
    return compact ? 'Unverified License' : 'No explicit LICENSE file verified upstream';
  }
  return spdx ? `Audit Pending (${spdx})` : 'Audit Pending';
}

export function getVerificationEvidence(
  resource: RoboticsResource,
  nowMs = Date.now()
): VerificationEvidence {
  const checkedIso = resource.metadata_checked_at || resource.last_verified_at || '';
  const verifiedIso = resource.last_verified_at || resource.metadata_checked_at || '';

  const checkedDate = checkedIso ? checkedIso.slice(0, 10) : 'Unavailable';
  const verifiedDate = verifiedIso ? verifiedIso.slice(0, 10) : 'Unavailable';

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

  let sourceMethod = 'Official Documentation';
  if (resource.github_url && resource.license_url) {
    sourceMethod = 'GitHub REST API + SPDX File';
  } else if (resource.github_url) {
    sourceMethod = 'GitHub REST API';
  } else if (resource.source_url.includes('huggingface.co')) {
    sourceMethod = 'Hugging Face Hub Card';
  }

  const proofUrl = resource.license_url || resource.github_url || resource.documentation_url || resource.source_url;

  return {
    shortLabel: formatVerificationBadgeLabel(resource.license_verification_status, resource.license_spdx, true),
    fullLabel: formatVerificationBadgeLabel(resource.license_verification_status, resource.license_spdx, false),
    checkedDate,
    verifiedDate,
    sourceMethod,
    proofUrl,
    ageDays,
    freshnessLabel
  };
}
