export interface ChangelogEntry {
  date: string;
  version: string;
  category: 'Stacks' | 'Compatibility' | 'Workbench' | 'Domains';
  title: string;
  summary: string;
  highlights: string[];
  links: Array<{ label: string; href: string }>;
}

export const PLATFORM_CHANGELOG: ChangelogEntry[] = [
  {
    date: '2026-12-26',
    version: 'v3.0.0',
    category: 'Stacks',
    title: 'SARISA Aerial Autonomy SaaS Suite & GitHub Pages Project Wiki Architecture',
    summary:
      'Repositioned SARISA Robotics as a dedicated Commercial Aerial Autonomy Software company focused strictly on our 5 UAS_Engineering ROS 2 stacks, 4 multi-rotor R&D tracks, implementation blogs, and local UAV engineering workbench.',
    highlights: [
      'Published commercial SaaS evaluation & SDK documentation for UAS_Common_Core, UAS_Multi_Rotor_Autonomy_Stack, UAS_Fixed_Wing_Autonomy_Stack, UAS_Vtol_Autonomy_Stack, and UAS_Custom_Frame_Autonomy_Stack.',
      'Documented the 4 Multi-Rotor specialized tracks (Vins_Autonomy_Stack, Dsmac_Autonomy_Stack, Decentralized_Swarm_Autonomy_Stack, Terminal_Pursuit_Autonomy_Stack) with clear "What It Does" operational breakdowns.',
      'Focused the platform exclusively on commercial aerial autonomy stacks and verified PX4, ArduPilot, ROS 2, Gazebo, MAVSDK, and MAVROS flight/simulation integration prerequisites.',
      'Delivered GitHub Pages-style project docs and how-to blogs inside an adaptive Apple macOS Liquid Glass desktop-window + floating Dock interface.'
    ],
    links: [
      { label: 'Explore UAS Stacks', href: '/aerial-robotics/' },
      { label: 'Project How-To Blogs', href: '/blog/' },
      { label: 'Launch UAV Workbench', href: '/workbench/?tool=uav' }
    ]
  },
  {
    date: '2026-12-25',
    version: 'v2.4.0',
    category: 'Workbench',
    title: 'UAV Thrust Estimator, NED/ENU Quaternions, ROS 2 Matrix, URDF & QoS Suite',
    summary:
      'Shipped 100% browser-local robotics engineering calculators for propulsion sizing, aerospace coordinate conversion, Dockerfile generation, URDF checking, and DDS tuning.',
    highlights: [
      'UAV Thrust-to-Weight & Hover Estimator validating >= 2.0:1 hover margin and LiPo flight endurance.',
      'Quaternion / Euler / Rotation-Matrix Converter with one-click Aerospace NED <-> ROS 2 ENU preset.',
      'ROS 2 Distro & JetPack Compatibility Generator + URDF Sanity Validator & Zenoh/DDS QoS configurator.'
    ],
    links: [
      { label: 'Open UAV Workbench', href: '/workbench/?tool=uav' },
      { label: 'Hardware Spec Matrix', href: '/compare/#hardware-matrix' }
    ]
  }
];
