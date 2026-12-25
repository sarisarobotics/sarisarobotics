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
    version: 'v2.5.0',
    category: 'Stacks',
    title: 'UAS_Engineering 5-Stack Integration, Multi-Rotor Sub-Tracks & Apple macOS Liquid Glass Desktop UI',
    summary:
      'Integrated all 5 local Apache-2.0 UAS_Engineering ROS 2 autonomy repositories alongside 4 planned multi-rotor sub-tracks, deep aerial engineering blogs, and an adaptive macOS Liquid Glass desktop-window + interactive Dock experience.',
    highlights: [
      'Added UAS_Common_Core, UAS_Multi_Rotor_Autonomy_Stack, UAS_Fixed_Wing_Autonomy_Stack, UAS_Vtol_Autonomy_Stack, and UAS_Custom_Frame_Autonomy_Stack as pre-release local Apache-2.0 stacks with real ROS 2 colcon & Docker snippets.',
      'Documented the 4 multi-rotor roadmap tracks (VINS GNSS-Denied, DSMAC Terrain Matching, Decentralized Swarm, High-Speed Terminal Intercept) plus 5 deep technical engineering blogs and ARCH-07.',
      'Redesigned the platform in Apple macOS Liquid Glass (adaptive Light & Dark vibrancy, continuous window chrome, and floating workspace Dock).'
    ],
    links: [
      { label: 'Explore UAS Stacks', href: '/aerial-robotics/' },
      { label: 'Aerial Engineering Blog', href: '/blog/' },
      { label: 'ARCH-07 Flight Architecture', href: '/architectures/uas-engineering-modular-flight-suite/' }
    ]
  },
  {
    date: '2026-12-25',
    version: 'v2.4.0',
    category: 'Workbench',
    title: 'ROS 2 Lyrical Compatibility Matrix, URDF/Xacro Validator, DDS QoS & Drive Sizing Suite',
    summary:
      'Added 4 high-demand browser-local tools directly into the Engineering Workbench and upgraded hardware & sensor comparison specs.',
    highlights: [
      'Added late-2026 compatibility pairing generator (ROS 2 Lyrical Luth Ubuntu 26.04, Jazzy 24.04, Humble 22.04 EOL May 2027, Kilted EOL Nov 2026, Jetson JetPack 6/7) with Dockerfile export.',
      'Built 100% client-side URDF/Xacro sanity validator detecting missing <inertial> tags, mm-vs-m STL mesh scale traps, broken joints, and unexpanded Xacro macros.',
      'Added CycloneDDS, FastDDS, and rmw_zenoh_cpp QoS XML/JSON5 generator for lossy Wi-Fi and high-rate 3D LiDAR links.',
      'Implemented transparent first-principles motor torque, gearbox, battery runtime, and slope traction sizing calculator.'
    ],
    links: [
      { label: 'Open Workbench', href: '/workbench/?tool=compat' },
      { label: 'Hardware Spec Matrix', href: '/compare/#hardware-matrix' }
    ]
  },
  {
    date: '2026-12-25',
    version: 'v2.3.0',
    category: 'Domains',
    title: 'L1–L3 Verification Tiers, Stack Gotchas & Staged 5-Domain Encyclopedia',
    summary:
      'Standardized L1 Doc-Checked, L2 Sim/CI-Verified, and L3 Hardware-Tested tiers alongside explicit Flagship Deep vs. Reference Blueprint domain depths.',
    highlights: [
      'Expanded Ground (ROS 2 / Nav2 / AMRs) and Humanoids & Physical AI (LeRobot / MuJoCo / Isaac Lab / Unitree SDK2) as Flagship Deep domain blueprints with BOM envelopes and pipeline diagrams.',
      'Structured Air (PX4 / ArduPilot), Water (BlueOS / ArduSub / DAVE), and Space (NASA F\' / cFS / Space ROS) cleanly as Reference Blueprints with contributor PR links.',
      'Surfaced concrete "What Breaks / Known Gotchas" cards across ROS middleware, JetPack coupling, and URDF scale pitfalls.'
    ],
    links: [
      { label: 'Ground Flagship Blueprint', href: '/domains/ground/' },
      { label: 'Humanoids Flagship Blueprint', href: '/domains/humanoids/' },
      { label: 'Interactive Learning Paths', href: '/paths/' }
    ]
  },
  {
    date: '2026-12-24',
    version: 'v2.2.0',
    category: 'Stacks',
    title: '98 Audited Open-Source Stacks + NASA cFS & Unitree SDK2 Integration',
    summary:
      'Added NASA Core Flight System (Apache-2.0) and Unitree SDK2 (BSD-3-Clause) with automated weekly GitHub API commit freshness and license integrity checks.',
    highlights: [
      'Separated SPDX license classifications cleanly: Open source (OSI), Open content (CC), Restricted, and Not verified.',
      'Enforced ROS distro support evidence linking against ros2/ros2_documentation Releases.rst.',
      'Deployed weekly GitHub Actions catalog health workflow (scripts/sync-github-health.mjs).'
    ],
    links: [
      { label: 'Verification Methodology', href: '/verification/' },
      { label: 'Explore 98 Stacks', href: '/explore/' }
    ]
  }
];
