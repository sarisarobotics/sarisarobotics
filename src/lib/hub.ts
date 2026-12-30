import { DOMAIN_LABELS, RESOURCE_TYPE_LABELS, type RoboticsResource } from '../types/robotics';

export type HubBucket = 'models' | 'robots' | 'packages' | 'simulators' | 'datasets' | 'hardware';

export interface HubBucketMeta {
  id: HubBucket;
  label: string;
  shortLabel: string;
  description: string;
  href: string;
}

export const HUB_BUCKETS: HubBucketMeta[] = [
  {
    id: 'robots',
    label: 'SARISA UAS Stacks',
    shortLabel: 'UAS Stacks',
    description: 'Commercial aerial autonomy packages for Common Core, Multi-Rotor, Fixed-Wing, VTOL, and Custom Frames.',
    href: '/aerial-robotics/'
  },
  {
    id: 'packages',
    label: 'Flight Bridges & Middleware',
    shortLabel: 'Flight & Bridges',
    description: 'Autopilot firmware targets, ROS 2 DDS transport, and companion offboard interfaces.',
    href: '/software/'
  },
  {
    id: 'simulators',
    label: 'Aerial SITL Simulation',
    shortLabel: 'Simulation',
    description: 'Gazebo Harmonic quadrotor, plane, and VTOL SITL regression environments.',
    href: '/simulators/'
  },
  {
    id: 'models',
    label: 'Guidance & Perception',
    shortLabel: 'Perception',
    description: 'GPS-denied VIO, scene correlation, and swarm trajectory guidance modules.',
    href: '/ai-robotics/'
  },
  {
    id: 'datasets',
    label: 'Flight Test References',
    shortLabel: 'References',
    description: 'Benchmark trajectories and SITL test configurations.',
    href: '/explore/'
  },
  {
    id: 'hardware',
    label: 'Avionics & Airframes',
    shortLabel: 'Avionics',
    description: 'Pixhawk flight controllers, stereo/depth rigs, pitot tubes, and companion computers.',
    href: '/hardware/'
  }
];

export function getPublisherInfo(resource: RoboticsResource): { name: string; url: string } {
  if (resource.tags.includes('sarisa-uas-stack')) {
    return {
      name: 'SARISA Robotics',
      url: resource.publisher_url || 'https://github.com/sarisarobotics'
    };
  }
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
    return { name: 'Official Reference', url: resource.source_url };
  }
}

export function getHubId(resource: RoboticsResource): string {
  if (resource.github_owner && resource.github_repo) {
    return `${resource.github_owner}/${resource.github_repo}`;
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

export function getHubBucket(resource: RoboticsResource): HubBucket {
  if (resource.resource_type === 'simulator' || resource.primary_domain === 'simulation') {
    return 'simulators';
  }
  if (
    resource.resource_type === 'hardware' ||
    resource.resource_type === 'sensor' ||
    resource.primary_domain === 'hardware_sensors'
  ) {
    return 'hardware';
  }
  if (resource.tags.includes('sarisa-uas-stack') || resource.resource_type === 'project') {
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

const BRINGUP_PACKAGE_BY_SLUG: Record<string, string> = {
  'uas-common-core': 'uas_common_bringup',
  'uas-multirotor-autonomy-stack': 'uas_multirotor_bringup',
  'uas-fixed-wing-autonomy-stack': 'uas_fixed_wing_bringup',
  'uas-vtol-autonomy-stack': 'uas_vtol_bringup',
  'uas-custom-frame-autonomy-stack': 'uas_custom_frame_bringup'
};

export function buildUseSnippets(resource: RoboticsResource): UseSnippetTab[] {
  const hubId = getHubId(resource);
  const tabs: UseSnippetTab[] = [];

  if (resource.tags.includes('sarisa-uas-stack') || resource.tags.includes('uas-engineering')) {
    const bringupPkg = BRINGUP_PACKAGE_BY_SLUG[resource.slug] || resource.slug.replace(/-/g, '_');
    const setupLine = resource.github_url
      ? `git clone ${resource.github_url}.git`
      : `# Request private SDK deploy key / eval archive at /contact/?topic=sdk-eval&stack=${resource.slug}\nmkdir -p ~/ros2_ws/src && cd ~/ros2_ws/src\n# Place licensed ${hubId} archive here`;
    tabs.push({
      id: 'ros2-sarisa',
      label: 'ROS 2 Workspace',
      language: 'bash',
      code: `# Evaluation & integration workspace (${hubId})\n${setupLine}\nsource /opt/ros/humble/setup.bash\nrosdep install --from-paths src --ignore-src -r -y\ncolcon build --symlink-install --packages-up-to ${bringupPkg}\nsource install/setup.bash`,
      note: resource.installation_notes || 'Commercial SARISA SDK build inside ROS 2 Humble/Jazzy (evaluation access via request).'
    });
    tabs.push({
      id: 'docker-sarisa',
      label: 'Docker Container',
      language: 'bash',
      code: `docker build --build-arg ROS_DISTRO=humble -t sarisa/${bringupPkg} -f docker/Dockerfile .\n# Override with Jazzy:\n# docker build --build-arg ROS_DISTRO=jazzy -t sarisa/${bringupPkg} -f docker/Dockerfile .`,
      note: 'Reproducible ROS 2 Humble / Jazzy container targeting PX4 and ArduPilot SITL.'
    });
    return tabs;
  }

  if (resource.github_url) {
    tabs.push({
      id: 'git',
      label: 'Repository Setup',
      language: 'bash',
      code: `# Integration runtime prerequisite (${hubId})\ngit clone ${resource.github_url}.git\ncd ${resource.github_repo || resource.slug}`,
      note: resource.installation_notes || 'Follow prerequisite setup documentation before building SARISA stacks.'
    });
  }

  if (resource.supported_ros_distributions.length > 0 && resource.github_url) {
    const distro = resource.supported_ros_distributions[0].toLowerCase();
    tabs.push({
      id: 'ros2',
      label: 'ROS 2 Workspace',
      language: 'bash',
      code: `source /opt/ros/${distro}/setup.bash\nmkdir -p ~/ros2_ws/src && cd ~/ros2_ws/src\ngit clone ${resource.github_url}.git\ncd ~/ros2_ws\nrosdep install --from-paths src --ignore-src -r -y\ncolcon build --symlink-install`,
      note: `Supported ROS distributions: ${resource.supported_ros_distributions.join(', ')}`
    });
  }

  if (tabs.length === 0) {
    tabs.push({
      id: 'source',
      label: 'Source Reference',
      language: 'text',
      code: `Source: ${resource.source_url}\nModule ID: ${hubId}`,
      note: resource.installation_notes || 'Review official setup documentation.'
    });
  }

  return tabs;
}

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
    `access_tier: ${quote(resource.license_spdx || 'Commercial SaaS')}`,
    `frameworks:${yamlArr(resource.frameworks)}`,
    `languages:${yamlArr(resource.programming_languages)}`,
    `ros_distributions:${yamlArr(resource.supported_ros_distributions)}`,
    `simulators:${yamlArr(resource.simulators)}`,
    `tags:${yamlArr(resource.tags)}`,
    `source_url: ${quote(resource.source_url)}`,
    `last_verified_at: ${quote(resource.last_verified_at || '2026-12-26T00:00:00Z')}`,
    '---'
  ].join('\n');
}
