import type {
  DifficultyLevel,
  ParsedNaturalQuery,
  ResourceType,
  RoboticsDomain,
  RoboticsResource,
  SearchFilters
} from '../types/robotics';
import { filterAndSortResources } from './search';

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'and', 'or', 'for', 'with', 'using', 'use', 'in', 'on', 'to', 'of',
  'i', 'want', 'build', 'find', 'looking', 'need', 'best', 'good', 'compatible', 'stack',
  'system', 'systems', 'robot', 'robots', 'robotics', 'open', 'source', 'open-source', 'opensource',
  'project', 'projects', 'tool', 'tools', 'library', 'framework', 'software', 'that', 'can', 'is'
]);

const DOMAIN_PATTERNS: Array<{ pattern: RegExp; domain: RoboticsDomain; label: string }> = [
  { pattern: /\b(drone|drones|uav|uas|quadrotor|multirotor|fixed-wing|vtol|aerial|flight)\b/i, domain: 'aerial_robotics', label: 'Domain: Aerial Robotics & UAS' },
  { pattern: /\b(mobile robot|amr|rover|wheeled|indoor navigation|warehouse)\b/i, domain: 'mobile_robotics', label: 'Domain: Mobile Robotics' },
  { pattern: /\b(autonomous driving|self-driving|car|ugv|vehicle|autoware)\b/i, domain: 'autonomous_ground_vehicles', label: 'Domain: Autonomous Ground Vehicles' },
  { pattern: /\b(arm|arms|manipulator|manipulation|gripper|kinematics|pick and place|6-dof|teleoperation)\b/i, domain: 'manipulators', label: 'Domain: Manipulators' },
  { pattern: /\b(humanoid|quadruped|legged|biped)\b/i, domain: 'humanoids', label: 'Domain: Humanoids & Legged' },
  { pattern: /\b(swarm|multi-robot|multi-uav|fleet)\b/i, domain: 'swarm_robotics', label: 'Domain: Swarm Robotics' },
  { pattern: /\b(underwater|rov|usv|marine|subsea|submarine)\b/i, domain: 'underwater_robotics', label: 'Domain: Underwater Robotics' },
  { pattern: /\b(agriculture|farm|tractor|precision farming|agtech)\b/i, domain: 'agricultural_robotics', label: 'Domain: Agricultural Robotics' },
  { pattern: /\b(space|mars|planetary|lunar)\b/i, domain: 'space_robotics', label: 'Domain: Space Robotics' },
  { pattern: /\b(simulat|digital twin|physics engine)\b/i, domain: 'simulation', label: 'Domain: Simulation' },
  { pattern: /\b(perception|vision|slam|vio|odometry|point cloud|3d detection|tracking|vla|imitation learning)\b/i, domain: 'ai_perception', label: 'Domain: AI & Perception' }
];

const TYPE_PATTERNS: Array<{ pattern: RegExp; type: ResourceType; label: string }> = [
  { pattern: /\b(simulator|simulators|simulation environment)\b/i, type: 'simulator', label: 'Type: Simulator' },
  { pattern: /\b(dataset|datasets|benchmark)\b/i, type: 'dataset', label: 'Type: Dataset' },
  { pattern: /\b(sensor|sensors|camera|lidar driver)\b/i, type: 'sensor', label: 'Type: Sensor' },
  { pattern: /\b(tutorial|tutorials|guide|guides|learn|course)\b/i, type: 'documentation', label: 'Type: Documentation / Guide' }
];

const LANGUAGE_PATTERNS: Array<{ pattern: RegExp; lang: string }> = [
  { pattern: /\b(c\+\+|cpp)\b/i, lang: 'C++' },
  { pattern: /\bpython\b/i, lang: 'Python' },
  { pattern: /\bcuda\b/i, lang: 'Cuda' }
];

const ROS_PATTERNS: Array<{ pattern: RegExp; distro: string }> = [
  { pattern: /\blyrical\b/i, distro: 'Lyrical' },
  { pattern: /\bhumbles?\b/i, distro: 'Humble' },
  { pattern: /\bjazzy\b/i, distro: 'Jazzy' },
  { pattern: /\bkilted\b/i, distro: 'Kilted' },
  { pattern: /\brolling\b/i, distro: 'Rolling' }
];

const SIMULATOR_PATTERNS: Array<{ pattern: RegExp; sim: string }> = [
  { pattern: /\bgazebo\b/i, sim: 'Gazebo' },
  { pattern: /\bmujoco\b/i, sim: 'MuJoCo' },
  { pattern: /\bwebots\b/i, sim: 'Webots' },
  { pattern: /\bisaac\s*sim\b/i, sim: 'NVIDIA Isaac Sim' },
  { pattern: /\bairsim\b/i, sim: 'Cosys-AirSim' },
  { pattern: /\bcoppeliasim\b/i, sim: 'CoppeliaSim' }
];

const DIFFICULTY_PATTERNS: Array<{ pattern: RegExp; level: DifficultyLevel; label: string }> = [
  { pattern: /\b(beginner|starter|getting started|intro|student)\b/i, level: 'beginner', label: 'Difficulty: Beginner' },
  { pattern: /\b(intermediate|production)\b/i, level: 'intermediate', label: 'Difficulty: Intermediate' },
  { pattern: /\b(advanced|high-performance)\b/i, level: 'advanced', label: 'Difficulty: Advanced' },
  { pattern: /\b(research|paper|academic|state-of-the-art)\b/i, level: 'research', label: 'Difficulty: Research' }
];

export function parseNaturalLanguageQuery(rawQuery: string): ParsedNaturalQuery {
  const clean = rawQuery.trim();
  const extractedFilters: SearchFilters = { sort: 'relevant' };
  const inferredReasons: string[] = [];
  let working = clean;

  if (!clean) {
    return { rawQuery, extractedFilters, inferredReasons, residualTerms: [] };
  }

  for (const dp of DOMAIN_PATTERNS) {
    if (dp.pattern.test(working)) {
      extractedFilters.domain = dp.domain;
      inferredReasons.push(dp.label);
      break;
    }
  }

  for (const tp of TYPE_PATTERNS) {
    if (tp.pattern.test(working)) {
      extractedFilters.resourceType = tp.type;
      inferredReasons.push(tp.label);
      break;
    }
  }

  for (const lp of LANGUAGE_PATTERNS) {
    if (lp.pattern.test(working)) {
      extractedFilters.language = lp.lang;
      inferredReasons.push(`Language: ${lp.lang}`);
      working = working.replace(lp.pattern, ' ');
      break;
    }
  }

  for (const rp of ROS_PATTERNS) {
    if (rp.pattern.test(working)) {
      extractedFilters.rosDistro = rp.distro;
      inferredReasons.push(`ROS Distro: ${rp.distro}`);
      working = working.replace(rp.pattern, ' ');
      break;
    }
  }

  if (/\bros\s*2\b/i.test(working)) {
    extractedFilters.framework = 'ROS 2';
    inferredReasons.push('Framework: ROS 2');
    working = working.replace(/\bros\s*2\b/gi, ' ');
  }

  for (const sp of SIMULATOR_PATTERNS) {
    if (sp.pattern.test(working)) {
      extractedFilters.simulator = sp.sim;
      inferredReasons.push(`Simulator: ${sp.sim}`);
      working = working.replace(sp.pattern, ' ');
      break;
    }
  }

  for (const diff of DIFFICULTY_PATTERNS) {
    if (diff.pattern.test(working)) {
      extractedFilters.difficulty = diff.level;
      inferredReasons.push(diff.label);
      working = working.replace(diff.pattern, ' ');
      break;
    }
  }

  if (/\b(open[- ]source|osi|mit|apache|bsd|gpl)\b/i.test(clean)) {
    extractedFilters.licenseStatus = 'verified_osi';
    inferredReasons.push('License: Verified OSI Open Source');
  }

  if (/\bubuntu\b/i.test(clean)) {
    extractedFilters.operatingSystem = 'Ubuntu Linux';
    inferredReasons.push('OS: Ubuntu Linux');
    working = working.replace(/\bubuntu\b/i, ' ');
  }

  const rawTokens = working
    .toLowerCase()
    .replace(/[,;!?()]/g, ' ')
    .replace(/[^a-z0-9+._ -]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  const residualTerms = [...new Set(rawTokens.filter((t) => !STOP_WORDS.has(t) && t.length >= 2))];

  const domainNoise = new Set([
    'drone', 'drones', 'uav', 'uas', 'mobile', 'autonomous', 'simulation', 'simulators',
    'simulator', 'beginner', 'intermediate', 'advanced', 'research', 'sensor', 'sensors',
    'dataset', 'datasets', 'hardware', 'perception', 'aerial', 'robotic', 'arm', 'arms'
  ]);
  const focusedTerms = inferredReasons.length > 0
    ? residualTerms.filter((t) => !domainNoise.has(t))
    : residualTerms;

  if (focusedTerms.length > 0 && inferredReasons.length === 0) {
    extractedFilters.query = focusedTerms.slice(0, 4).join(' ');
  }

  return {
    rawQuery,
    extractedFilters,
    inferredReasons,
    residualTerms: focusedTerms
  };
}

function scoreResidualTerms(r: RoboticsResource, terms: string[]): number {
  if (terms.length === 0) return 0;
  const hay = `${r.title} ${r.short_description} ${r.full_description} ${r.tags.join(' ')} ${r.frameworks.join(' ')} ${r.hardware_requirements.join(' ')} ${r.programming_languages.join(' ')}`.toLowerCase();
  let score = 0;
  for (const t of terms) {
    if (r.title.toLowerCase().includes(t)) score += 6;
    else if (r.tags.some((tag) => tag.toLowerCase().includes(t)) || r.frameworks.some((fw) => fw.toLowerCase().includes(t))) score += 4;
    else if (hay.includes(t)) score += 2;
  }
  return score;
}

export function runNaturalLanguageSearch(
  resources: RoboticsResource[],
  rawQuery: string
): {
  parsed: ParsedNaturalQuery;
  results: RoboticsResource[];
  relaxedFallbackUsed: boolean;
} {
  const parsed = parseNaturalLanguageQuery(rawQuery);
  const facetCandidates = filterAndSortResources(resources, parsed.extractedFilters);
  let relaxedFallbackUsed = false;

  if (facetCandidates.length > 0) {
    if (parsed.residualTerms.length === 0) {
      return { parsed, results: facetCandidates, relaxedFallbackUsed: false };
    }
    const ranked = [...facetCandidates].sort((a, b) => {
      const sa = scoreResidualTerms(a, parsed.residualTerms);
      const sb = scoreResidualTerms(b, parsed.residualTerms);
      if (sb !== sa) return sb - sa;
      return (b.repository_stars ?? 0) - (a.repository_stars ?? 0);
    });
    return { parsed, results: ranked, relaxedFallbackUsed: false };
  }

  // Fallback: drop strict secondary facets (keep domain/language if possible) or match residual keywords
  relaxedFallbackUsed = true;
  const fallbackPool = parsed.residualTerms.length > 0
    ? resources
        .filter((r) => r.publication_status === 'published')
        .map((r) => ({ r, score: scoreResidualTerms(r, parsed.residualTerms) }))
        .filter((x) => x.score > 0)
        .sort((a, b) => b.score - a.score || (b.r.repository_stars ?? 0) - (a.r.repository_stars ?? 0))
        .map((x) => x.r)
    : filterAndSortResources(resources, { domain: parsed.extractedFilters.domain });

  return { parsed, results: fallbackPool, relaxedFallbackUsed };
}

export interface LayeredNlGroup {
  key: 'sensors' | 'localisation' | 'navigation' | 'simulation';
  label: string;
  primary: RoboticsResource | null;
  reason: string;
  alternatives: RoboticsResource[];
}

export function groupNlResultsByLayer(
  results: RoboticsResource[],
  parsed: ParsedNaturalQuery
): LayeredNlGroup[] {
  const layers: Record<LayeredNlGroup['key'], RoboticsResource[]> = {
    sensors: [],
    localisation: [],
    navigation: [],
    simulation: []
  };

  for (const r of results) {
    if (
      r.resource_type === 'sensor' ||
      r.resource_type === 'hardware' ||
      r.primary_domain === 'hardware_sensors'
    ) {
      layers.sensors.push(r);
    } else if (
      r.primary_domain === 'simulation' ||
      r.resource_type === 'simulator'
    ) {
      layers.simulation.push(r);
    } else if (
      r.primary_domain === 'ai_perception' ||
      r.tags.some((t) => ['slam', 'vio', 'odometry', 'localization', 'ekf', 'kalibr'].includes(t))
    ) {
      layers.localisation.push(r);
    } else {
      layers.navigation.push(r);
    }
  }

  // Preserve relevance order computed by runNaturalLanguageSearch (keyword fit + upstream adoption)
  const s = layers.sensors;
  const l = layers.localisation;
  const n = layers.navigation;
  const g = layers.simulation;

  const distroNote = parsed.extractedFilters.rosDistro
    ? `verified for ROS 2 ${parsed.extractedFilters.rosDistro}`
    : 'verified upstream stack';

  return [
    {
      key: 'sensors',
      label: 'Sensors',
      primary: s[0] || null,
      reason: s[0]
        ? `Primary hardware/driver choice (${s[0].license_spdx || 'Check license'}, ${distroNote}).`
        : 'No sensor driver matched these exact query terms directly.',
      alternatives: s.slice(1, 4)
    },
    {
      key: 'localisation',
      label: 'Localisation',
      primary: l[0] || null,
      reason: l[0]
        ? `Top state-estimation / SLAM package (${l[0].license_spdx || 'Check license'}, ${distroNote}).`
        : 'Add a SLAM/EKF keyword to narrow pose estimation.',
      alternatives: l.slice(1, 4)
    },
    {
      key: 'navigation',
      label: 'Navigation',
      primary: n[0] || null,
      reason: n[0]
        ? `Primary autonomy/motion controller (${n[0].license_spdx || 'Check license'}, ${distroNote}).`
        : 'No planner/controller matched these constraints.',
      alternatives: n.slice(1, 4)
    },
    {
      key: 'simulation',
      label: 'Simulation',
      primary: g[0] || null,
      reason: g[0]
        ? `Recommended simulation environment (${g[0].license_spdx || 'Check license'}, ${distroNote}).`
        : 'Pick Gazebo, MuJoCo, or Isaac Sim from the simulator catalog.',
      alternatives: g.slice(1, 4)
    }
  ];
}
