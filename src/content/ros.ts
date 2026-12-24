export interface RosDistributionLifecycle {
  id: string;
  name: string;
  shortName: string;
  releaseDate: string;
  eolDate: string;
  status: 'Active LTS' | 'Ending Soon' | 'Ended (EOL)' | 'Continuous';
  ubuntuTarget: string;
  notes: string;
}

/**
 * Authoritative ROS 2 distribution lifecycle dates sourced directly from
 * https://raw.githubusercontent.com/ros2/ros2_documentation/rolling/source/Releases.rst
 */
export const ROS_DISTRIBUTION_LIFECYCLE: RosDistributionLifecycle[] = [
  {
    id: 'Lyrical',
    name: 'Lyrical Luth',
    shortName: 'Lyrical',
    releaseDate: '2026-05-22',
    eolDate: '2031-05',
    status: 'Active LTS',
    ubuntuTarget: 'Ubuntu 26.04',
    notes: 'Newest long-term support release (May 2026 – May 2031). Tagged on packages only when confirmed in ros/rosdistro/lyrical or official upstream branches.'
  },
  {
    id: 'Kilted',
    name: 'Kilted Kaiju',
    shortName: 'Kilted',
    releaseDate: '2025-05-23',
    eolDate: '2026-11-30',
    status: 'Ended (EOL)',
    ubuntuTarget: 'Ubuntu 24.04',
    notes: 'Standard 18-month release whose support ended November 30, 2026.'
  },
  {
    id: 'Jazzy',
    name: 'Jazzy Jalisco',
    shortName: 'Jazzy',
    releaseDate: '2024-05-23',
    eolDate: '2029-05',
    status: 'Active LTS',
    ubuntuTarget: 'Ubuntu 24.04',
    notes: 'Widely adopted long-term support release for production ROS 2 stacks, Gazebo Harmonic, Nav2, and MoveIt 2.'
  },
  {
    id: 'Humble',
    name: 'Humble Hawksbill',
    shortName: 'Humble',
    releaseDate: '2022-05-23',
    eolDate: '2027-05',
    status: 'Ending Soon',
    ubuntuTarget: 'Ubuntu 22.04',
    notes: 'Mature LTS reaching end-of-life in May 2027; plan migrations toward Jazzy or Lyrical.'
  },
  {
    id: 'Iron',
    name: 'Iron Irwini',
    shortName: 'Iron',
    releaseDate: '2023-05-23',
    eolDate: '2024-12-04',
    status: 'Ended (EOL)',
    ubuntuTarget: 'Ubuntu 22.04',
    notes: 'End-of-life reached December 2024.'
  },
  {
    id: 'Foxy',
    name: 'Foxy Fitzroy',
    shortName: 'Foxy',
    releaseDate: '2020-06-05',
    eolDate: '2023-06-20',
    status: 'Ended (EOL)',
    ubuntuTarget: 'Ubuntu 20.04',
    notes: 'End-of-life reached June 2023.'
  },
  {
    id: 'Rolling',
    name: 'Rolling Ridley',
    shortName: 'Rolling',
    releaseDate: '2020-06-29',
    eolDate: 'Continuous',
    status: 'Continuous',
    ubuntuTarget: 'Current Tier-1 Ubuntu',
    notes: 'Continuous development branch ahead of the latest stable release.'
  }
];

export const ROS_SUPPORT_TIER_LABELS: Record<
  'official' | 'community_port' | 'ros1_only' | 'bridge' | 'not_applicable',
  string
> = {
  official: 'Official',
  community_port: 'Community port',
  ros1_only: 'ROS 1 only',
  bridge: 'Official bridge / SDK',
  not_applicable: 'ROS-agnostic'
};

export const ROS_RELEASES_EVIDENCE_URL =
  'https://raw.githubusercontent.com/ros2/ros2_documentation/rolling/source/Releases.rst';
