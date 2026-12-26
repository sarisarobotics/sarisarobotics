import type {
  CompatibilityLayerResult,
  CompatibleStackPlan,
  RoboticsDomain,
  RoboticsResource,
  StackLayerKey
} from '../types/robotics';

export interface StackTargetInput {
  targetSystem: 'mobile_amr' | 'autonomous_uav' | 'robotic_arm' | 'autonomous_vehicle' | 'perception_rig';
  rosDistro: string; // e.g., 'Jazzy', 'Humble', 'Any'
  simulator: string; // e.g., 'Gazebo', 'MuJoCo', 'Webots', 'NVIDIA Isaac Sim', 'Any'
  computeTarget: 'ubuntu_x86' | 'jetson_orin' | 'raspberry_pi' | 'any';
  requireOsiLicense: boolean;
}

const TARGET_DOMAINS: Record<StackTargetInput['targetSystem'], RoboticsDomain[]> = {
  mobile_amr: ['mobile_robotics', 'middleware', 'ai_perception', 'hardware_sensors'],
  autonomous_uav: ['aerial_robotics', 'swarm_robotics', 'ai_perception', 'hardware_sensors'],
  robotic_arm: ['manipulators', 'industrial_robotics', 'ai_perception', 'hardware_sensors'],
  autonomous_vehicle: ['autonomous_ground_vehicles', 'ai_perception', 'datasets_research'],
  perception_rig: ['ai_perception', 'hardware_sensors', 'datasets_research']
};

function classifyLayer(r: RoboticsResource): StackLayerKey {
  if (r.resource_type === 'simulator' || r.primary_domain === 'simulation') return 'simulation';
  if (r.resource_type === 'sensor' || r.resource_type === 'hardware' || r.primary_domain === 'hardware_sensors') {
    return 'hardware_drivers';
  }
  if (r.resource_type === 'documentation' || r.resource_type === 'tutorial' || r.resource_type === 'course') {
    return 'learning_docs';
  }
  if (r.primary_domain === 'ai_perception' || r.primary_domain === 'datasets_research') {
    return 'perception_slam';
  }
  if (r.primary_domain === 'middleware') {
    return 'middleware_control';
  }
  return 'autonomy_planning';
}

function evaluateResourceFit(
  r: RoboticsResource,
  input: StackTargetInput
): { score: number; fitReasons: string[]; caveats: string[] } {
  let score = 0;
  const fitReasons: string[] = [];
  const caveats: string[] = [];

  const targetDomains = TARGET_DOMAINS[input.targetSystem];
  if (targetDomains.includes(r.primary_domain)) {
    score += 10;
    fitReasons.push(`Core fit for ${input.targetSystem.replace('_', ' ')}`);
  } else if (r.secondary_domains.some((d) => targetDomains.includes(d))) {
    score += 6;
    fitReasons.push('Secondary domain alignment');
  }

  if (input.rosDistro !== 'Any') {
    if (r.supported_ros_distributions.some((d) => d.toLowerCase().includes(input.rosDistro.toLowerCase()))) {
      score += 8;
      fitReasons.push(`Verified ROS 2 ${input.rosDistro} support`);
    } else if (r.supported_ros_distributions.some((d) => d.toLowerCase().includes('community'))) {
      score += 3;
      caveats.push('Requires community ROS 2 port');
    } else if (r.supported_ros_distributions.length === 0 && r.resource_type !== 'dataset') {
      caveats.push(`No native ROS 2 ${input.rosDistro} wrapper listed`);
    }
  }

  if (input.simulator !== 'Any') {
    if (r.simulators.some((s) => s.toLowerCase().includes(input.simulator.toLowerCase()))) {
      score += 6;
      fitReasons.push(`Compatible with ${input.simulator}`);
    }
  }

  if (input.computeTarget === 'jetson_orin') {
    const hwText = `${r.supported_platforms.join(' ')} ${r.hardware_requirements.join(' ')} ${r.tags.join(' ')}`.toLowerCase();
    if (hwText.includes('jetson') || hwText.includes('arm64') || hwText.includes('cuda')) {
      score += 6;
      fitReasons.push('Jetson / ARM64 / CUDA ready');
    }
  } else if (input.computeTarget === 'raspberry_pi') {
    const hwText = `${r.supported_platforms.join(' ')} ${r.hardware_requirements.join(' ')} ${r.supported_operating_systems.join(' ')}`.toLowerCase();
    if (hwText.includes('raspberry pi') || hwText.includes('arm64')) {
      score += 6;
      fitReasons.push('Raspberry Pi friendly footprint');
    }
    if (hwText.includes('rtx gpu') || hwText.includes('cuda')) {
      score -= 8;
      caveats.push('Requires NVIDIA GPU — incompatible with Raspberry Pi');
    }
  }

  if (r.license_verification_status === 'unverified_no_license') {
    caveats.push('No explicit license verified upstream');
  } else if (r.license_verification_status === 'verified_non_commercial_or_custom') {
    caveats.push(`Custom/Non-commercial terms (${r.license_spdx || 'check upstream license'})`);
  }

  if (r.maintenance_status === 'archived') {
    score -= 10;
    caveats.push('Upstream repository archived');
  } else if (r.maintenance_status === 'active') {
    score += 3;
  }

  if (!r.github_url && r.tags.includes('uas-engineering')) {
    score -= 7;
    caveats.push('Local workspace stack — pair alongside flight controller runtime');
  }

  return { score, fitReasons, caveats };
}

export function buildCompatibleStack(
  resources: RoboticsResource[],
  input: StackTargetInput
): CompatibleStackPlan {
  const candidates = resources.filter((r) => {
    if (r.publication_status !== 'published') return false;
    if (
      input.requireOsiLicense &&
      r.license_verification_status !== 'verified_osi' &&
      r.license_spdx !== 'Commercial SaaS'
    ) {
      return false;
    }
    return true;
  });

  const buckets = new Map<
    StackLayerKey,
    Array<{ resource: RoboticsResource; score: number; fitReasons: string[]; caveats: string[] }>
  >();

  for (const r of candidates) {
    const layer = classifyLayer(r);
    const evalRes = evaluateResourceFit(r, input);
    if (evalRes.score <= 4) continue;
    const list = buckets.get(layer) || [];
    list.push({ resource: r, ...evalRes });
    buckets.set(layer, list);
  }

  const layerDefs: Array<{ key: StackLayerKey; label: string }> = [
    { key: 'middleware_control', label: '1. Middleware & Real-Time Control' },
    { key: 'autonomy_planning', label: '2. Autonomy, Navigation & Flight Control' },
    { key: 'perception_slam', label: '3. Perception, SLAM & AI' },
    { key: 'simulation', label: '4. Simulation & Digital Twins' },
    { key: 'hardware_drivers', label: '5. Sensors, Compute & Drivers' },
    { key: 'learning_docs', label: '6. Official Documentation & Guides' }
  ];

  const layers: CompatibilityLayerResult[] = layerDefs.map(({ key, label }) => {
    const sorted = (buckets.get(key) || [])
      .sort((a, b) => b.score - a.score || (b.resource.repository_stars ?? 0) - (a.resource.repository_stars ?? 0))
      .slice(0, 6)
      .map(({ resource, fitReasons, caveats }) => ({ resource, fitReasons, caveats }));
    return { layer: key, label, recommendations: sorted };
  });

  const globalCaveats: string[] = [];
  if (input.targetSystem === 'autonomous_uav' && input.rosDistro !== 'Any') {
    globalCaveats.push(
      'UAV Companion Note: PX4 uses NED/FRD aviation frames while ROS 2 uses ENU/FLU (REP-103); always enforce frame conversion bridges.'
    );
  }
  if (input.computeTarget === 'raspberry_pi' && input.simulator === 'NVIDIA Isaac Sim') {
    globalCaveats.push(
      'Hardware Mismatch: NVIDIA Isaac Sim requires an x86_64/Linux workstation with an NVIDIA RTX GPU and cannot run locally on Raspberry Pi.'
    );
  }

  return {
    targetSystem: input.targetSystem,
    rosDistro: input.rosDistro,
    simulator: input.simulator,
    computeTarget: input.computeTarget,
    requireOsiLicense: input.requireOsiLicense,
    layers,
    globalCaveats
  };
}

export function findComplementaryResources(
  target: RoboticsResource,
  all: RoboticsResource[],
  limit = 4
): RoboticsResource[] {
  if (!target) return [];
  const targetLayer = classifyLayer(target);
  const targetFrameworks = new Set(target.frameworks.map((f) => f.toLowerCase()));
  const targetSims = new Set(target.simulators.map((s) => s.toLowerCase()));

  return all
    .filter(
      (r) =>
        r.id !== target.id &&
        r.publication_status === 'published' &&
        classifyLayer(r) !== targetLayer
    )
    .map((candidate) => {
      let score = 0;
      if (
        candidate.primary_domain === target.primary_domain ||
        candidate.secondary_domains.includes(target.primary_domain) ||
        target.secondary_domains.includes(candidate.primary_domain)
      ) {
        score += 5;
      }
      for (const fw of candidate.frameworks) {
        if (targetFrameworks.has(fw.toLowerCase())) score += 4;
      }
      for (const sim of candidate.simulators) {
        if (targetSims.has(sim.toLowerCase())) score += 3;
      }
      if (
        candidate.supported_ros_distributions.some((d) =>
          target.supported_ros_distributions.includes(d)
        )
      ) {
        score += 2;
      }
      return { candidate, score };
    })
    .filter((x) => x.score >= 4)
    .sort((a, b) => b.score - a.score || (b.candidate.repository_stars ?? 0) - (a.candidate.repository_stars ?? 0))
    .slice(0, limit)
    .map((x) => x.candidate);
}
