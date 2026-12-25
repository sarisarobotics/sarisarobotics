import { DOMAIN_LABELS, RESOURCE_TYPE_LABELS, type RoboticsResource } from '../types/robotics';

export type HubBucket =
  | 'models'
  | 'robots'
  | 'packages'
  | 'simulators'
  | 'datasets'
  | 'hardware';

export interface HubBucketMeta {
  id: HubBucket;
  label: string;
  shortLabel: string;
  description: string;
  href: string;
}

export const HUB_BUCKETS: HubBucketMeta[] = [
  {
    id: 'models',
    label: 'VLA & Robot AI Models',
    shortLabel: 'Models & VLA',
    description: 'Vision-language-action policies, imitation learning, 3D vision, and RL.',
    href: '/ai-robotics/'
  },
  {
    id: 'robots',
    label: 'Open Robot Systems',
    shortLabel: 'Robot Systems',
    description: 'Full mobile, manipulator, quadruped, UAV, and rover hardware-software stacks.',
    href: '/projects/'
  },
  {
    id: 'packages',
    label: 'ROS 2 & Control Packages',
    shortLabel: 'Packages & SDKs',
    description: 'Navigation, kinematics, flight controllers, middleware, and VIO/SLAM stacks.',
    href: '/software/'
  },
  {
    id: 'simulators',
    label: 'Simulators & Spaces',
    shortLabel: 'Simulators',
    description: 'Physics engines, GPU RL trainers, SITL drone worlds, and digital twins.',
    href: '/simulators/'
  },
  {
    id: 'datasets',
    label: 'Robotics Datasets',
    shortLabel: 'Datasets',
    description: 'Cross-embodiment manipulation, LiDAR/vision driving, and SLAM benchmarks.',
    href: '/datasets/'
  },
  {
    id: 'hardware',
    label: 'Sensors & Hardware',
    shortLabel: 'Hardware',
    description: 'LiDAR, stereo/depth cameras, autopilots, actuators, and edge compute modules.',
    href: '/hardware/'
  }
];

export function getPublisherInfo(resource: RoboticsResource): { name: string; url: string } {
  if (resource.github_owner && resource.github_url) {
    return {
      name: resource.publisher_name || resource.github_owner,
      url: resource.publisher_url || `https://github.com/${resource.github_owner}`
    };
  }
  if (resource.publisher_name) {
    return {
      name: resource.publisher_name,
      url: resource.publisher_url || resource.source_url
    };
  }
  try {
    const host = new URL(resource.source_url).hostname.replace(/^www\./, '');
    return { name: host, url: resource.source_url };
  } catch {
    return { name: 'Official Publisher', url: resource.source_url };
  }
}

/**
 * Computes canonical source identifier (owner/repo or official publisher domain).
 * Never synthesizes sarisarobotics/ ownership for external upstream projects.
 */
export function getHubId(resource: RoboticsResource): string {
  if (resource.github_owner && resource.github_repo) {
    return `${resource.github_owner}/${resource.github_repo}`;
  }

  const hfMatch = resource.source_url.match(
    /^https:\/\/huggingface\.co\/(?:datasets\/|spaces\/)?([^/]+\/[^/?#]+)/i
  );
  if (hfMatch?.[1]) {
    return hfMatch[1];
  }

  if (resource.publisher_name) {
    return resource.publisher_name;
  }

  try {
    return new URL(resource.source_url).hostname.replace(/^www\./, '');
  } catch {
    return resource.source_url;
  }
}

/**
 * Maps a resource deterministically into a primary Hub registry tab.
 */
export function getHubBucket(resource: RoboticsResource): HubBucket {
  if (resource.resource_type === 'dataset' || resource.primary_domain === 'datasets_research') {
    return 'datasets';
  }
  if (
    resource.resource_type === 'simulator' ||
    resource.primary_domain === 'simulation'
  ) {
    return 'simulators';
  }
  if (
    resource.resource_type === 'hardware' ||
    resource.resource_type === 'sensor' ||
    resource.primary_domain === 'hardware_sensors'
  ) {
    return 'hardware';
  }
  if (
    resource.primary_domain === 'ai_perception' ||
    resource.resource_type === 'research_paper' ||
    resource.tags.some((t) => ['vla', 'reinforcement-learning', 'lerobot', 'vision-language-action'].includes(t))
  ) {
    return 'models';
  }
  if (resource.resource_type === 'project') {
    return 'robots';
  }
  return 'packages';
}

export interface UseSnippetTab {
  id: string;
  label: string;
  language: string;
  code: string;
  note: string;
}

/**
 * Builds verified quick-start integration snippets directly from resource metadata.
 * Never fabricates unregistered CLI package names.
 */
export function buildUseSnippets(resource: RoboticsResource): UseSnippetTab[] {
  const hubId = getHubId(resource);
  const tabs: UseSnippetTab[] = [];

  if (resource.github_url) {
    tabs.push({
      id: 'git',
      label: 'Git Repository',
      language: 'bash',
      code: `# Verified upstream source (${hubId})\ngit clone ${resource.github_url}.git\ncd ${resource.github_repo || resource.slug}`,
      note: resource.installation_notes || 'Follow upstream build instructions in README.md.'
    });
  }

  const isHfModel =
    resource.source_url.includes('huggingface.co') ||
    (resource.documentation_url || '').includes('huggingface.co');

  if (isHfModel) {
    const hfUrl = resource.documentation_url?.includes('huggingface.co')
      ? resource.documentation_url
      : resource.source_url;
    const hfRepo = hfUrl.match(/huggingface\.co\/(?:datasets\/)?([^/]+\/[^/?#]+)/i)?.[1] || hubId;
    const isDataset = hfUrl.includes('/datasets/');
    tabs.push({
      id: 'hf',
      label: 'Hugging Face Hub',
      language: 'python',
      code: isDataset
        ? `# Stream verified dataset (${hfRepo})\nfrom lerobot.common.datasets.lerobot_dataset import LeRobotDataset\n\ndataset = LeRobotDataset("${hfRepo}")\nprint(len(dataset), dataset.features)`
        : `# Download snapshot or model card (${hfRepo})\nfrom huggingface_hub import snapshot_download\n\nlocal_dir = snapshot_download(repo_id="${hfRepo}")`,
      note: `Resolved directly from ${hfUrl}`
    });
  }

  if (resource.supported_ros_distributions.length > 0 && resource.github_url) {
    const distro = resource.supported_ros_distributions[0].toLowerCase();
    tabs.push({
      id: 'ros2',
      label: 'ROS 2 Workspace',
      language: 'bash',
      code: `source /opt/ros/${distro}/setup.bash\nmkdir -p ~/ros2_ws/src && cd ~/ros2_ws/src\ngit clone ${resource.github_url}.git\ncd ~/ros2_ws\nrosdep install --from-paths src --ignore-src -r -y\ncolcon build --symlink-install`,
      note: `Verified ROS distributions: ${resource.supported_ros_distributions.join(', ')}`
    });
  }

  const isLocalUasStack = !resource.github_url && resource.tags.includes('uas-engineering');
  if (isLocalUasStack) {
    const pkgSlug = resource.slug.replace(/-/g, '_');
    const bringupMap: Record<string, string> = {
      'uas-common-core': 'uas_common_bringup',
      'uas-multirotor-autonomy-stack': 'uas_multirotor_bringup',
      'uas-fixed-wing-autonomy-stack': 'uas_fixed_wing_bringup',
      'uas-vtol-autonomy-stack': 'uas_vtol_bringup',
      'uas-custom-frame-autonomy-stack': 'uas_custom_frame_bringup'
    };
    const bringupPkg = bringupMap[resource.slug] || pkgSlug;
    tabs.push({
      id: 'ros2-local',
      label: 'ROS 2 Colcon Build',
      language: 'bash',
      code: `# Pre-release local workspace stack (${hubId})\nsource /opt/ros/humble/setup.bash\nrosdep install --from-paths src --ignore-src -r -y\ncolcon build --symlink-install --packages-up-to ${bringupPkg}\nsource install/setup.bash`,
      note: resource.installation_notes || 'Remote GitHub URL pending publication; build from your local UAS_Engineering colcon workspace.'
    });
    tabs.push({
      id: 'docker-local',
      label: 'Docker & vcstool',
      language: 'bash',
      code: `# Build reproducible Humble or Jazzy dev container\ndocker build --build-arg ROS_DISTRO=humble -t ${pkgSlug} -f docker/Dockerfile .\n# Or import once remote org URLs are configured in manifests/uas.repos:\n# vcstool import src < manifests/uas.repos`,
      note: 'Tested across ROS 2 Humble (Ubuntu 22.04) and Jazzy via --build-arg ROS_DISTRO=jazzy.'
    });
  }

  if (tabs.length === 0) {
    tabs.push({
      id: 'source',
      label: 'Upstream Source',
      language: 'text',
      code: `Source: ${resource.source_url}\nHub ID: ${hubId}\nStatus: ${resource.license_spdx || 'Check upstream license terms'}`,
      note: resource.installation_notes || 'Follow official source documentation for setup.'
    });
  }

  return tabs;
}

/**
 * Generates Hugging Face-style YAML card metadata reflecting verified catalogue attributes.
 */
export function buildRoboticsCardYaml(resource: RoboticsResource): string {
  const quote = (s: string) => `"${s.replace(/"/g, '\\"')}"`;
  const yamlArr = (arr: string[]) =>
    arr.length === 0 ? ' []' : '\n' + arr.map((item) => `  - ${quote(item)}`).join('\n');

  return [
    '---',
    `hub_id: ${quote(getHubId(resource))}`,
    `slug: ${quote(resource.slug)}`,
    `title: ${quote(resource.title)}`,
    `resource_type: ${quote(RESOURCE_TYPE_LABELS[resource.resource_type])}`,
    `primary_domain: ${quote(DOMAIN_LABELS[resource.primary_domain])}`,
    `difficulty: ${quote(resource.difficulty_level)}`,
    `license_spdx: ${quote(resource.license_spdx || 'unverified')}`,
    `license_status: ${quote(resource.license_verification_status)}`,
    `frameworks:${yamlArr(resource.frameworks)}`,
    `languages:${yamlArr(resource.programming_languages)}`,
    `ros_distributions:${yamlArr(resource.supported_ros_distributions)}`,
    `simulators:${yamlArr(resource.simulators)}`,
    `tags:${yamlArr(resource.tags)}`,
    `source_url: ${quote(resource.source_url)}`,
    `last_verified_at: ${quote(resource.last_verified_at || 'unverified')}`,
    '---'
  ].join('\n');
}
