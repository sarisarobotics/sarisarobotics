import type {
  RoboticsResource,
  SearchFilters,
  SortOption
} from '../types/robotics';

function normalize(val: string | null | undefined): string {
  return (val ?? '').trim().toLowerCase();
}

function includesCaseInsensitive(list: string[], needle: string): boolean {
  const n = normalize(needle);
  if (!n) return true;
  return list.some((item) => normalize(item) === n || normalize(item).includes(n));
}

function computeRelevanceScore(resource: RoboticsResource, terms: string[]): number {
  if (terms.length === 0) {
    let base = resource.featured ? 18 : 0;
    if (resource.license_verification_status === 'verified_osi') base += 8;
    if (resource.last_verified_at) base += 6;
    if (resource.documentation_url) base += 4;
    if (resource.repository_stars) {
      base += Math.min(14, Math.log10(resource.repository_stars + 1) * 3.2);
    }
    return base;
  }

  const title = normalize(resource.title);
  const shortDesc = normalize(resource.short_description);
  const fullDesc = normalize(resource.full_description);
  const domain = normalize(resource.primary_domain.replace(/_/g, ' '));
  const type = normalize(resource.resource_type.replace(/_/g, ' '));
  const tags = resource.tags.map(normalize);
  const frameworks = resource.frameworks.map(normalize);
  const langs = resource.programming_languages.map(normalize);
  const sims = resource.simulators.map(normalize);
  const hardware = resource.hardware_requirements.map(normalize);
  const ros = resource.supported_ros_distributions.map(normalize);

  let score = 0;
  let matchedTerms = 0;

  for (const term of terms) {
    let termMatched = false;

    if (title === term) {
      score += 120;
      termMatched = true;
    } else if (title.startsWith(term)) {
      score += 80;
      termMatched = true;
    } else if (title.includes(term)) {
      score += 55;
      termMatched = true;
    }

    if (frameworks.some((f) => f === term || f.includes(term))) {
      score += 42;
      termMatched = true;
    }
    if (tags.some((t) => t === term || t.includes(term))) {
      score += 36;
      termMatched = true;
    }
    if (langs.some((l) => l === term || l.includes(term))) {
      score += 28;
      termMatched = true;
    }
    if (sims.some((s) => s.includes(term)) || ros.some((r) => r.includes(term)) || hardware.some((h) => h.includes(term))) {
      score += 26;
      termMatched = true;
    }
    if (domain.includes(term) || type.includes(term)) {
      score += 24;
      termMatched = true;
    }
    if (shortDesc.includes(term)) {
      score += 22;
      termMatched = true;
    }
    if (fullDesc.includes(term)) {
      score += 10;
      termMatched = true;
    }

    if (termMatched) matchedTerms += 1;
  }

  // Require all query terms to match somewhere for crisp multi-term engineering queries
  if (matchedTerms < terms.length) return 0;

  // Quality & verification balance (never rank by GitHub stars alone)
  if (resource.license_verification_status === 'verified_osi') score += 10;
  if (resource.last_verified_at) score += 6;
  if (resource.maintenance_status === 'active') score += 5;
  if (resource.featured) score += 4;
  if (resource.repository_stars) {
    score += Math.min(12, Math.log10(resource.repository_stars + 1) * 2.5);
  }

  return score;
}

export function extractHardwareTags(resource: RoboticsResource): string[] {
  const hay = `${resource.hardware_requirements.join(' ')} ${resource.supported_platforms.join(' ')} ${resource.tags.join(' ')}`.toLowerCase();
  const matched: string[] = [];
  if (/(rtx|gpu|cuda|vram|a100|h100|l40s)/i.test(hay)) matched.push('GPU');
  if (/(jetson|orin|xavier|nano)/i.test(hay)) matched.push('Jetson');
  if (/(lidar|ouster|livox|velodyne|rplidar|sllidar|laser scan)/i.test(hay)) matched.push('LiDAR');
  if (/(camera|rgb-d|depthai|realsense|zed|oak|stereo)/i.test(hay)) matched.push('Camera');
  if (/\bimu\b|inertial|icm|bmi|bno085/i.test(hay)) matched.push('IMU');
  if (/(pixhawk|flight controller|fmu|ardupilot|cube)/i.test(hay)) matched.push('Flight Controller');
  if (/(robotic arm|manipulator|dynamixel|so-arm|gripper|6-dof|7-dof)/i.test(hay)) matched.push('Robotic Arm');
  if (/(raspberry pi|stm32|esp32|rp2040|microcontroller|arduino|embedded)/i.test(hay)) matched.push('Embedded / MCU');
  if (matched.length === 0 || /(none|standard cpu|standard pc|standard development pc)/i.test(hay)) {
    matched.push('No hardware');
  }
  return [...new Set(matched)];
}

export function extractFrameworkTags(resource: RoboticsResource): string[] {
  const CORE_FRAMEWORKS = [
    'ROS 2', 'Nav2', 'MoveIt 2', 'PX4', 'ArduPilot', 'MAVSDK', 'MAVROS',
    'ros2_control', 'Gazebo', 'MuJoCo', 'NVIDIA Isaac Sim', 'Isaac Lab',
    'LeRobot', 'PyTorch', 'OpenCV', 'PCL', 'Open3D', 'CUDA', 'SLAM Toolbox',
    'BehaviorTree.CPP', 'Micro-ROS'
  ];
  const raw = resource.frameworks.map((f) => f.trim());
  const normalized: string[] = [];
  for (const item of raw) {
    const coreMatch = CORE_FRAMEWORKS.find(
      (c) => item.toLowerCase() === c.toLowerCase() || item.toLowerCase().includes(c.toLowerCase())
    );
    if (coreMatch) normalized.push(coreMatch);
    else if (item.length <= 24 && !/[();,]/.test(item)) normalized.push(item);
  }
  return [...new Set(normalized)];
}

export function filterAndSortResources(
  resources: RoboticsResource[],
  filters: SearchFilters = {}
): RoboticsResource[] {
  const query = normalize(filters.query);
  const terms = query ? query.split(/\s+/).filter(Boolean) : [];
  const sort: SortOption = filters.sort || 'relevant';

  const scored = resources
    .filter((r) => r.publication_status === 'published')
    .map((r) => {
      if (filters.resourceType && r.resource_type !== filters.resourceType) return null;
      if (
        filters.domain &&
        r.primary_domain !== filters.domain &&
        !r.secondary_domains.includes(filters.domain)
      ) {
        return null;
      }
      if (filters.category && !includesCaseInsensitive(r.categories, filters.category)) return null;
      if (filters.language && !includesCaseInsensitive(r.programming_languages, filters.language)) return null;
      if (
        filters.framework &&
        !includesCaseInsensitive(r.frameworks, filters.framework) &&
        !includesCaseInsensitive(extractFrameworkTags(r), filters.framework)
      ) {
        return null;
      }
      if (filters.rosDistro && !includesCaseInsensitive(r.supported_ros_distributions, filters.rosDistro)) return null;
      if (filters.simulator && !includesCaseInsensitive(r.simulators, filters.simulator)) return null;
      if (
        filters.hardware &&
        !includesCaseInsensitive(r.hardware_requirements, filters.hardware) &&
        !includesCaseInsensitive(extractHardwareTags(r), filters.hardware)
      ) {
        return null;
      }
      if (filters.operatingSystem && !includesCaseInsensitive(r.supported_operating_systems, filters.operatingSystem)) return null;
      if (filters.difficulty && r.difficulty_level !== filters.difficulty) return null;
      if (filters.licenseStatus && r.license_verification_status !== filters.licenseStatus) return null;
      if (filters.licenseSpdx && normalize(r.license_spdx) !== normalize(filters.licenseSpdx)) return null;
      if (filters.maintenanceStatus && r.maintenance_status !== filters.maintenanceStatus) return null;
      if (filters.tag && !includesCaseInsensitive(r.tags, filters.tag)) return null;

      if (filters.updatedAfter) {
        const refDate = r.latest_repository_update || r.updated_at;
        if (!refDate || new Date(refDate).getTime() < new Date(filters.updatedAfter).getTime()) {
          return null;
        }
      }

      const relevance = computeRelevanceScore(r, terms);
      if (terms.length > 0 && relevance === 0) return null;

      return { resource: r, relevance };
    })
    .filter((item): item is { resource: RoboticsResource; relevance: number } => item !== null);

  scored.sort((a, b) => {
    switch (sort) {
      case 'recently_added':
        return new Date(b.resource.created_at).getTime() - new Date(a.resource.created_at).getTime();
      case 'recently_updated': {
        const aTime = new Date(a.resource.latest_repository_update || a.resource.updated_at).getTime();
        const bTime = new Date(b.resource.latest_repository_update || b.resource.updated_at).getTime();
        return bTime - aTime;
      }
      case 'most_stars':
        return (b.resource.repository_stars ?? -1) - (a.resource.repository_stars ?? -1);
      case 'alphabetical':
        return a.resource.title.localeCompare(b.resource.title);
      case 'relevant':
      default:
        if (b.relevance !== a.relevance) return b.relevance - a.relevance;
        return a.resource.title.localeCompare(b.resource.title);
    }
  });

  return scored.map((s) => s.resource);
}

export interface FacetOptions {
  languages: string[];
  frameworks: string[];
  rosDistributions: string[];
  simulators: string[];
  operatingSystems: string[];
  hardware: string[];
  licenses: string[];
  tags: string[];
}

export function extractFacetOptions(resources: RoboticsResource[]): FacetOptions {
  const countMap = () => new Map<string, number>();
  const langs = countMap();
  const frameworks = countMap();
  const ros = countMap();
  const sims = countMap();
  const os = countMap();
  const hw = countMap();
  const licenses = countMap();
  const tags = countMap();

  const tally = (map: Map<string, number>, values: string[]) => {
    for (const v of values) {
      const trimmed = v.trim();
      if (!trimmed) continue;
      map.set(trimmed, (map.get(trimmed) ?? 0) + 1);
    }
  };

  for (const r of resources) {
    if (r.publication_status !== 'published') continue;
    tally(langs, r.programming_languages);
    tally(frameworks, extractFrameworkTags(r));
    tally(ros, r.supported_ros_distributions);
    tally(sims, r.simulators);
    tally(os, r.supported_operating_systems);
    tally(hw, extractHardwareTags(r));
    if (r.license_spdx) tally(licenses, [r.license_spdx]);
    tally(tags, r.tags);
  }

  const sortKeys = (map: Map<string, number>) =>
    [...map.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([key]) => key);

  return {
    languages: sortKeys(langs),
    frameworks: sortKeys(frameworks),
    rosDistributions: sortKeys(ros),
    simulators: sortKeys(sims),
    operatingSystems: sortKeys(os),
    hardware: sortKeys(hw),
    licenses: sortKeys(licenses),
    tags: sortKeys(tags)
  };
}

export interface FacetCountMap {
  types: Record<string, number>;
  domains: Record<string, number>;
  rosDistributions: Record<string, number>;
  licenseStatuses: Record<string, number>;
  languages: Record<string, number>;
}

/**
 * Computes real-time facet counts over the currently filtered resource list.
 */
export function computeFacetCounts(resources: RoboticsResource[]): FacetCountMap {
  const counts: FacetCountMap = {
    types: {},
    domains: {},
    rosDistributions: {},
    licenseStatuses: {},
    languages: {}
  };

  const inc = (bucket: Record<string, number>, key: string) => {
    if (!key) return;
    bucket[key] = (bucket[key] ?? 0) + 1;
  };

  for (const r of resources) {
    if (r.publication_status !== 'published') continue;
    inc(counts.types, r.resource_type);
    const uniqueDomains = new Set([r.primary_domain, ...r.secondary_domains]);
    for (const dom of uniqueDomains) inc(counts.domains, dom);
    inc(counts.licenseStatuses, r.license_verification_status);
    for (const ros of r.supported_ros_distributions) inc(counts.rosDistributions, ros);
    for (const lang of r.programming_languages) inc(counts.languages, lang);
  }

  return counts;
}

export function findSimilarResources(
  target: RoboticsResource,
  all: RoboticsResource[],
  limit = 4,
  excludeSlugs: Set<string> = new Set()
): RoboticsResource[] {
  const targetTags = new Set(target.tags.map(normalize));
  const targetFrameworks = new Set(target.frameworks.map(normalize));
  const targetLangs = new Set(target.programming_languages.map(normalize));

  return all
    .filter((r) => r.id !== target.id && !excludeSlugs.has(r.slug) && r.publication_status === 'published')
    .map((candidate) => {
      let score = 0;
      if (candidate.primary_domain === target.primary_domain) score += 6;
      if (candidate.secondary_domains.includes(target.primary_domain)) score += 3;
      if (candidate.resource_type === target.resource_type) score += 2;
      for (const t of candidate.tags) if (targetTags.has(normalize(t))) score += 2;
      for (const f of candidate.frameworks) if (targetFrameworks.has(normalize(f))) score += 3;
      for (const l of candidate.programming_languages) if (targetLangs.has(normalize(l))) score += 1;
      return { candidate, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || (b.candidate.repository_stars ?? 0) - (a.candidate.repository_stars ?? 0))
    .slice(0, limit)
    .map((x) => x.candidate);
}

/**
 * Removes multi-paragraph fields not needed in directory/card/comparator listings
 * so SSR HTML islands stay small and fast on mobile.
 */
export function stripHeavyResourceFields(r: RoboticsResource): RoboticsResource {
  return {
    ...r,
    full_description: '',
    what_it_does: '',
    main_features: [],
    dependencies: [],
    installation_notes: null,
    license_notes: null,
    license_url: null,
    license_breakdown: undefined,
    license_scope: r.license_scope
  };
}
