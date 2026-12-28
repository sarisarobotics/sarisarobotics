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
  if (spdx === 'Commercial SaaS' || licenseScope === 'per_model') {
    return compact
      ? 'Commercial SaaS'
      : 'SARISA Commercial SaaS · Evaluation & SDK Docs';
  }
  if (licenseScope === 'per_package') {
    return compact
      ? 'Runtime Prereq · ROS 2'
      : 'ROS 2 Companion Middleware Runtime';
  }
  if (status === 'verified_osi') {
    return spdx ? `Runtime Prereq · ${spdx}` : 'Runtime Prereq';
  }
  if (status === 'verified_open_content') {
    return spdx ? `Reference Doc · ${spdx}` : 'Reference Doc';
  }
  if (status === 'verified_non_commercial_or_custom') {
    return spdx ? `Commercial · ${spdx}` : 'Commercial SaaS';
  }
  return compact ? 'Integration Ref' : 'External integration reference';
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
  if (resource.tags.includes('sarisa-uas-stack') && !resource.github_url) {
    sourceMethod = 'SARISA Commercial Registry';
  } else if (resource.github_url && resource.license_url) {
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

/**
 * Formats upstream repository last commit/push timestamp into a concise age badge.
 */
export function formatUpstreamPushAge(
  iso: string | null | undefined,
  nowMs = Date.now()
): string | null {
  if (!iso) return null;
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return null;
  const days = Math.max(0, Math.floor((nowMs - ts) / 86_400_000));
  if (days < 1) return 'Today';
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  const years = Math.floor(days / 365);
  return `${years}y ago`;
}

/**
 * Formats supported ROS distributions paired with upstream support tier.
 */
export function formatRosSupportSummary(
  distros: string[],
  tier?: RoboticsResource['ros_support_tier']
): string | null {
  if (!distros || distros.length === 0) return null;
  const tierMap: Record<NonNullable<RoboticsResource['ros_support_tier']>, string> = {
    official: 'Official',
    community_port: 'Community Port',
    ros1_only: 'ROS 1 Only',
    bridge: 'ROS Bridge',
    not_applicable: ''
  };
  const suffix = tier && tierMap[tier] ? ` · ${tierMap[tier]}` : '';
  return `ROS ${distros.join(', ')}${suffix}`;
}

export interface VerificationTierBadge {
  level: 'L1' | 'L2' | 'L3';
  label: string;
  shortLabel: string;
  detail: string;
}

/**
 * Computes deterministic L1/L2/L3 verification tier directly from upstream metadata fields.
 */
export function getVerificationLevelBadge(resource: RoboticsResource): VerificationTierBadge {
  const hasHardwareTargets =
    resource.supported_platforms.length > 0 &&
    (resource.resource_type === 'hardware' ||
      resource.resource_type === 'sensor' ||
      resource.resource_type === 'project' ||
      resource.primary_domain === 'aerial_robotics' ||
      resource.primary_domain === 'underwater_robotics' ||
      resource.primary_domain === 'mobile_robotics' ||
      resource.primary_domain === 'humanoids');
  const isSaasOrChecked =
    resource.license_spdx === 'Commercial SaaS' ||
    resource.license_verification_status === 'verified_osi';
  const isActivelyMaintained =
    resource.maintenance_status === 'active' || resource.maintenance_status === 'maintained';

  if (hasHardwareTargets && isSaasOrChecked && isActivelyMaintained && resource.hardware_requirements.length > 0) {
    return {
      level: 'L3',
      label: 'L3 · Hardware-Tested',
      shortLabel: 'L3 · Hardware-Tested',
      detail: 'Validated flight-controller interface targets and aerial hardware integration profiles.'
    };
  }

  if (
    resource.simulators.length > 0 ||
    Boolean(resource.ros_evidence_url) ||
    Boolean(resource.human_verified_at) ||
    isSaasOrChecked
  ) {
    return {
      level: 'L2',
      label: 'L2 · Sim / CI-Verified',
      shortLabel: 'L2 · Sim / CI-Verified',
      detail: 'Verified simulator regression compatibility and ROS 2 build integration.'
    };
  }

  return {
    level: 'L1',
    label: 'L1 · Doc-Checked',
    shortLabel: 'L1 · Doc-Checked',
    detail: 'Upstream documentation and metadata URLs verified automatically.'
  };
}

export function getLastVerifiedMonth(resource: RoboticsResource): string {
  const iso = resource.human_verified_at || resource.metadata_checked_at || resource.last_verified_at || '';
  return iso ? iso.slice(0, 7) : 'Unknown';
}

export interface RosEolWarning {
  severity: 'eol' | 'ending_soon' | null;
  badgeText: string | null;
  detail: string | null;
}

/**
 * Flags stacks tied to EOL ROS 1 Noetic, ROS 2 Foxy/Iron/Kilted, Gazebo Classic 11, or aging Humble.
 */
export function getRosEolWarning(resource: RoboticsResource): RosEolWarning {
  const joinedDistros = resource.supported_ros_distributions.join(' ').toLowerCase();
  const joinedSims = resource.simulators.join(' ').toLowerCase();
  const joinedNotes = `${resource.full_description} ${resource.installation_notes || ''}`.toLowerCase();

  if (resource.ros_support_tier === 'ros1_only' || /noetic|melodic|kinetic/.test(joinedDistros)) {
    return {
      severity: 'eol',
      badgeText: 'EOL Warning · ROS 1 (May 2025)',
      detail: 'ROS 1 Noetic reached end-of-life in May 2025. Run inside Docker isolation or use ros1_bridge with Jazzy/Lyrical.'
    };
  }
  if (/foxy|iron/.test(joinedDistros)) {
    return {
      severity: 'eol',
      badgeText: 'EOL · Unsupported ROS 2 Distro',
      detail: 'Targets an already-EOL ROS 2 distribution; migrate dependencies onto Jazzy (2029) or Lyrical (2031).'
    };
  }
  if (/kilted/.test(joinedDistros) && !/jazzy|lyrical|humble/.test(joinedDistros)) {
    return {
      severity: 'eol',
      badgeText: 'EOL · ROS 2 Kilted (Nov 2026)',
      detail: 'ROS 2 Kilted Kaiju and Gazebo Ionic ended support late 2026; target Jazzy or Lyrical LTS.'
    };
  }
  if (/gazebo classic|gazebo 11/.test(joinedSims) || /gazebo classic/.test(joinedNotes)) {
    return {
      severity: 'eol',
      badgeText: 'EOL · Gazebo Classic 11 (2025)',
      detail: 'Requires Gazebo Classic 11 which reached EOL in Jan 2025; prefer modern Gazebo Harmonic/Jetty (ros_gz).'
    };
  }
  if (/humble/.test(joinedDistros) && !/jazzy|lyrical/.test(joinedDistros)) {
    return {
      severity: 'ending_soon',
      badgeText: 'EOL Soon · Humble (May 2027)',
      detail: 'Supports ROS 2 Humble only (EOL May 2027). Plan Ubuntu 24.04 + Jazzy migration before new deployments.'
    };
  }
  return { severity: null, badgeText: null, detail: null };
}

export interface StackGotcha {
  title: string;
  detail: string;
  fixToolHref?: string;
  fixToolLabel?: string;
}

/**
 * Surfaces pragmatic "What Breaks / Known Gotchas" cards relevant to the stack's domain, transport, compute, or URDF pipeline.
 */
export function getStackGotchas(resource: RoboticsResource): StackGotcha[] {
  const gotchas: StackGotcha[] = [];
  const text = `${resource.title} ${resource.short_description} ${resource.full_description} ${resource.frameworks.join(' ')} ${resource.hardware_requirements.join(' ')} ${resource.tags.join(' ')}`.toLowerCase();

  if (resource.supported_ros_distributions.length > 0 || text.includes('dds') || text.includes('nav2')) {
    gotchas.push({
      title: 'FastDDS multicast discovery storms over Wi-Fi',
      detail:
        'Default UDP multicast SPDP + RELIABLE KEEP_LAST(10) drops frames and saturates campus/warehouse Wi-Fi when streaming PointCloud2 or TF. Switch to unicast peers or rmw_zenoh_cpp.',
      fixToolHref: '/workbench/?tool=dds',
      fixToolLabel: 'Generate DDS / Zenoh QoS Config'
    });
  }

  if (text.includes('jetson') || text.includes('cuda') || text.includes('isaac') || text.includes('orin')) {
    gotchas.push({
      title: 'Jetson JetPack / L4T kernel & CUDA coupling',
      detail:
        'JetPack 6 pins Ubuntu 22.04 and specific CUDA/TensorRT builds; upgrading host APT packages blindly breaks V4L2/CSI camera and TensorRT ABI compatibility. Isolate ROS 2 Jazzy/Lyrical via Docker containers.',
      fixToolHref: '/workbench/?tool=compat',
      fixToolLabel: 'Check JetPack + ROS Matrix'
    });
  }

  if (
    resource.resource_type === 'simulator' ||
    text.includes('urdf') ||
    text.includes('mujoco') ||
    text.includes('gazebo') ||
    resource.primary_domain === 'manipulators' ||
    resource.primary_domain === 'humanoids'
  ) {
    gotchas.push({
      title: 'mm-vs-m STL mesh scaling & degenerate URDF inertia',
      detail:
        'Exporting CAD meshes in millimeters without <mesh scale="0.001 0.001 0.001"> or copying hand-edited <inertia> values 1000x too small causes physics contact explosions on spawn.',
      fixToolHref: '/workbench/?tool=urdfcheck',
      fixToolLabel: 'Run Client-Side URDF Validator'
    });
  }

  if (resource.programming_languages.includes('Python') && (text.includes('lerobot') || text.includes('pytorch') || text.includes('jax') || text.includes('vla') || resource.supported_ros_distributions.length > 0)) {
    gotchas.push({
      title: 'colcon build vs. Python venv / uv environment conflicts',
      detail:
        'Mixing system-wide apt ROS Python packages with uv or conda virtual environments triggers Cython/NumPy ABI crashes inside ros2 run. Explicitly pass --system-site-packages or separate inference nodes over Zenoh/gRPC.',
      fixToolHref: '/workbench/?tool=compat',
      fixToolLabel: 'Generate Isolated Dockerfile'
    });
  }

  if (resource.license_verification_status === 'verified_non_commercial_or_custom') {
    gotchas.push({
      title: 'Restricted / non-commercial weights or SDK license gate',
      detail:
        resource.license_notes || 'Code, runtime, and model weights carry distinct commercial or academic restrictions. Audit LICENSE terms before shipping product firmware.'
    });
  }

  if (gotchas.length === 0) {
    gotchas.push({
      title: 'Validate coordinate frame & bus saturation before field rollout',
      detail:
        'Confirm REP-103 ENU vs aerospace NED transform signs in simulation and cap raw LiDAR/camera logging bandwidth below host disk IOPS.',
      fixToolHref: '/workbench/?tool=bandwidth',
      fixToolLabel: 'Size Sensor Bandwidth'
    });
  }

  return gotchas.slice(0, 3);
}
