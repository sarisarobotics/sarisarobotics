export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  mode: string;
  stack: string[];
  programs: Array<{
    name: string;
    scope: string;
    highlights: string[];
  }>;
}

export interface ServiceOffering {
  code: string;
  title: string;
  engagement: string;
  summary: string;
  deliverables: string[];
  href: string;
}

export interface DeckCardSpec {
  id: string;
  code: string;
  category: string;
  title: string;
  subtitle: string;
  summary: string;
  stackTags: string[];
  metaLeft: string;
  metaRight: string;
  image: string;
  href: string;
  actionLabel: string;
}

export const FOUNDER_PROFILE = {
  name: 'Sarisa Sai Dinesh',
  shortMark: 'DINESH SARISA',
  brandMark: 'SARISA ROBOTICS',
  role: 'Robotics Software Engineer · UAS Autonomy SaaS & Freelance',
  tagline: 'Autonomous flight stacks for counter-UAS, delivery & swarms.',
  summary:
    'Robotics Software Engineer with 3+ years developing UAV autonomy across counter-UAS interception, precision autonomous delivery, and multi-UAV swarms. Production work spans perception, SLAM, B-spline motion planning, PID/MPC control, Kalman/EKF/UKF state estimation, and ROS/ROS 2 integration.',
  location: 'Visakhapatnam & Hyderabad, India · Remote Worldwide',
  availability: 'Available for Commercial UAS SaaS Licensing & Contract Engineering',
  experienceYears: '3+ Years UAV Autonomy',
  email: 'sarisasaidinesh2536@gmail.com',
  phones: ['+91 91213 32536', '+91 86888 04614'],
  githubPersonalUrl: 'https://github.com/Dinesh25s',
  githubOrgUrl: 'https://github.com/sarisarobotics',
  githubHandle: 'Dinesh25s',
  avatarImage: '/images/dinesh-portrait-dark.jpg',
  avatarSourceUrl: 'https://avatars.githubusercontent.com/u/103099437?v=4',
  heroImage: '/images/hero-uas-portal.jpg',
  education: {
    degree: 'Bachelor of Technology in Mechatronics Engineering',
    institution: 'GNA University, Phagwara, Punjab',
    period: 'July 2019 – May 2023'
  }
} as const;

export const TECHNICAL_SKILL_GROUPS: Array<{ label: string; items: string[] }> = [
  {
    label: 'Programming & OS',
    items: ['C++', 'C', 'Python', 'OOP', 'Linux', 'Git / GitHub', 'Debugging']
  },
  {
    label: 'Autonomy & Control',
    items: ['ROS / ROS 2', 'SLAM & Perception', 'B-Spline Planning', 'PID / MPC', 'Kalman / EKF / UKF']
  },
  {
    label: 'Vision & Sensors',
    items: ['OpenCV', 'GPU Vision', 'PyTorch', 'ONNX Runtime', 'GStreamer / FFmpeg', 'Camera / LiDAR / IMU']
  },
  {
    label: 'Simulation & Autopilot',
    items: ['Gazebo / Ignition', 'Isaac Sim', 'RViz', 'SITL / HITL', 'ArduPilot / PX4', 'DroneKit', 'Embedded Bring-Up']
  }
];

export const CAREER_EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'arka-aerospace',
    role: 'Robotics Software Engineer',
    organization: 'Arka Aerospace',
    location: 'Hyderabad',
    period: 'Jun 2024 – Present',
    mode: 'Onsite',
    stack: [
      'C++',
      'Python',
      'ROS / ROS 2',
      'OpenCV',
      'PyTorch / ONNX Runtime',
      'GStreamer / FFmpeg',
      'Gazebo / Isaac Sim',
      'LiDAR / Camera / IMU'
    ],
    programs: [
      {
        name: 'X-Terminator (IDEX) — Non-Kinetic Counter-UAS',
        scope: '4 IDEX Milestones · Indian Air Force Demo (Jodhpur)',
        highlights: [
          'Developed autonomy algorithms and B-spline trajectory planning to align a net interceptor UAV cleanly onto moving aerial targets.',
          'Integrated custom AI drone detection/tracking with ASAR radar tracks for terminal net deployment alignment.',
          'Built GCS/C2 telemetry, mission command dispatch, and supported field demonstrations for the Indian Air Force in Jodhpur.'
        ]
      },
      {
        name: 'Elastic Copter (IDEX) — Configurable UAS',
        scope: 'Indian Navy Demo · Moving-Vehicle Precision Landing',
        highlights: [
          'Developed vision-guided precision landing for fixed pads and moving surface platforms.',
          'Trained and deployed multi-class AI detectors for people, vehicles, and drones on onboard compute; demonstrated to the Indian Navy.'
        ]
      },
      {
        name: 'Operation Sindoor — UAV Swarm',
        scope: 'Indian Army Mission Autonomy',
        highlights: [
          'Engineered and validated multi-UAV swarm trajectories and formation coordination inside high-fidelity simulation.'
        ]
      },
      {
        name: 'Fixed-Wing UAV — Decentralized Swarm',
        scope: 'Multi-Agent Airspace Coordination',
        highlights: [
          'Built decentralized fixed-wing swarm coordination supporting configurable formations, dynamic node join/leave, and collision avoidance.'
        ]
      }
    ]
  },
  {
    id: 'skye-air',
    role: 'UAS Research and Development Engineer',
    organization: 'Skye Air Mobility',
    location: 'Gurugram',
    period: 'Mar 2023 – Jun 2024',
    mode: 'Onsite',
    stack: ['Python', 'AWS IoT', 'OpenCV', 'ArduPilot', 'DroneKit'],
    programs: [
      {
        name: 'Autonomous UAV Delivery & Smart Docking',
        scope: 'BVLOS Logistics · 4G Cloud Telemetry',
        highlights: [
          'Engineered vision-assisted precision landing and hover hold routines for autonomous parcel delivery UAVs.',
          'Built an onboard 4G connectivity telemetry module (AWS IoT) alongside an autonomous docking mechanism for secure package storage.',
          'Partnered across avionics, mechanical, and ops teams to cut unit BOM cost and ship concurrent hardware milestones.'
        ]
      }
    ]
  },
  {
    id: 'gna-autoignite',
    role: 'Team Vice Captain, GNA Autoignite',
    organization: 'GNA University',
    location: 'Phagwara',
    period: 'Oct 2021 – Jul 2022',
    mode: 'Onsite',
    stack: ['IPG CarMaker', 'Sensor Fusion', 'C++', 'System Modeling'],
    programs: [
      {
        name: 'SAE INDIA AUTONOM 2021 — Autonomous Vehicle',
        scope: 'Placed 4th Nationally · Round 3 Finalist (10-Member Team)',
        highlights: [
          'Developed real-time driving scenarios and from-scratch sensor-fusion models calibrated for Indian traffic conditions in IPG CarMaker.',
          'Co-led a 10-engineer multidisciplinary team to 4th place nationwide at SAE INDIA AUTONOM 2021.'
        ]
      }
    ]
  }
];

export const SAAS_AND_FREELANCE_OFFERINGS: ServiceOffering[] = [
  {
    code: 'SRV-01',
    title: 'UAS Autonomy Stack Licensing (SaaS SDK)',
    engagement: 'Commercial Stack Access · PX4 / ArduPilot / ROS 2',
    summary:
      'Production-hardened ROS 2 autonomy packages covering Common Core NED/ENU flight bridging, Multi-Rotor VINS/DSMAC/Swarm, Fixed-Wing Dubins/TECS, and VTOL transition safety.',
    deliverables: ['uas_flight_bridge + safety_manager', 'Gazebo Harmonic SITL harness', 'Containerized Humble/Jazzy builds'],
    href: '/aerial-robotics/'
  },
  {
    code: 'SRV-02',
    title: 'Bespoke UAV Autonomy & B-Spline Planning',
    engagement: 'Freelance Contract · Defense, Counter-UAS & Inspection',
    summary:
      'Custom C++/Python guidance loops, offboard interceptor planning, moving-platform precision landing, and MAVLink/DDS autopilot bridge integration.',
    deliverables: ['C++20 / ROS 2 offboard nodes', 'EKF2 / VIO state estimation', 'HIL bench validation'],
    href: '/contact/?topic=uas-evaluation'
  },
  {
    code: 'SRV-03',
    title: 'Onboard Vision, PyTorch/ONNX & GStreamer Pipelines',
    engagement: 'Freelance Contract · Edge AI & Tracking',
    summary:
      'Low-latency GPU-accelerated object detection, radar/vision target association, and RTSP/GStreamer video pipelines on Jetson Orin & Linux companions.',
    deliverables: ['ONNX Runtime / TensorRT pipelines', 'Camera-IMU hardware sync', 'GCS/C2 operator feeds'],
    href: '/guides/uas-multirotor-gnss-denied-and-swarm-roadmap/'
  },
  {
    code: 'SRV-04',
    title: 'Simulation Validation & Custom Frame Bring-Up',
    engagement: 'Fixed-Scope Sprint · SITL/HITL to Flight Readiness',
    summary:
      'End-to-end Gazebo/Ignition/Isaac Sim digital twins, custom propulsion mixer derivation, chirp/doublet Sys-ID, and browser-local flight parameter verification.',
    deliverables: ['URDF/SDF + inertia checks', 'Tethered envelope bring-up', 'Mission fail-safe audit'],
    href: '/workbench/?tool=uav'
  }
];

export const GITHUB_PERSONAL_REPOS = [
  {
    name: 'Portfolio',
    url: 'https://github.com/Dinesh25s/Portfolio',
    tech: 'TypeScript',
    note: 'Personal engineering portfolio & project index'
  },
  {
    name: 'RoboAtlas-wiki & RoboAtlas',
    url: 'https://github.com/Dinesh25s/RoboAtlas-wiki',
    tech: 'TypeScript / JS',
    note: 'Structured robotics software & reference taxonomy'
  },
  {
    name: 'Turtlesim_operations',
    url: 'https://github.com/Dinesh25s/Turtlesim_operations',
    tech: 'ROS / Python',
    note: 'Programmed ROS tasks & leader-follower swarm control'
  },
  {
    name: 'Face_Recognigation_using_Open_CV_with_Python',
    url: 'https://github.com/Dinesh25s/Face_Recognigation_using_Open_CV_with_Python',
    tech: 'OpenCV / Python',
    note: 'Real-time webcam identity detection & OpenCV pipeline'
  }
] as const;

export const PORTAL_DECK_CARDS: DeckCardSpec[] = [
  {
    id: 'deck-uas-common-core',
    code: 'UAS-01 · CORE SDK',
    category: 'SARISA SaaS Stack',
    title: 'UAS_Common_Core',
    subtitle: 'NED ↔ ENU Bridge · Safety · Missions',
    summary:
      'Isolates every autopilot NED/FRD conversion inside uas_flight_bridge while enforcing 120m geofences, 25% battery RTL failsafes, and reusable mission FSMs.',
    stackTags: ['ROS 2 Humble/Jazzy', 'PX4 uXRCE-DDS', 'ArduPilot MAVROS'],
    metaLeft: '3 CORE MODULES',
    metaRight: 'COMMERCIAL SAAS',
    image: '/images/robotics/avionics.jpg',
    href: '/resources/uas-common-core/',
    actionLabel: 'Open Stack Docs'
  },
  {
    id: 'deck-x-terminator',
    code: 'FLD-01 · ARKA IDEX',
    category: 'Counter-UAS Production',
    title: 'X-Terminator (IDEX)',
    subtitle: 'Non-Kinetic Interceptor · IAF Demo',
    summary:
      'B-spline interception trajectories paired with custom AI drone tracking + ASAR radar target alignment and live GCS/C2 mission telemetry — demonstrated to the Indian Air Force in Jodhpur.',
    stackTags: ['B-Spline Planner', 'PyTorch / ONNX', 'ASAR Radar Fusion'],
    metaLeft: '4 IDEX MILESTONES',
    metaRight: 'IAF JODHPUR',
    image: '/images/hero-uas-portal.jpg',
    href: '/guides/uas-multirotor-gnss-denied-and-swarm-roadmap/',
    actionLabel: 'View Architecture'
  },
  {
    id: 'deck-multirotor',
    code: 'UAS-02 · MULTI-ROTOR',
    category: 'SARISA SaaS Stack',
    title: 'UAS_Multi_Rotor',
    subtitle: 'VINS · DSMAC · Swarm · Intercept',
    summary:
      'Offboard multirotor autonomy housing 4 R&D tracks: GPS-denied VINS odometry, terrain-relative DSMAC localization, decentralized peer swarms, and high-rate pursuit guidance.',
    stackTags: ['ESDF / RRT*', 'OpenCV VIO', 'Gazebo x500 SITL'],
    metaLeft: '4 R&D TRACKS',
    metaRight: 'GNSS-DENIED',
    image: '/images/robotics/lidar-compute.jpg',
    href: '/resources/uas-multirotor-autonomy-stack/',
    actionLabel: 'Inspect Multi-Rotor'
  },
  {
    id: 'deck-elastic-copter',
    code: 'FLD-02 · NAVY & ARMY',
    category: 'Field Defense Autonomy',
    title: 'Elastic Copter & Op Sindoor',
    subtitle: 'Precision Landing · Swarm Missions',
    summary:
      'Moving-vehicle precision landing with custom people/vehicle/drone AI detectors demonstrated to the Indian Navy, plus multi-UAV swarm trajectories for Indian Army missions.',
    stackTags: ['GStreamer / FFmpeg', 'GPU Vision', 'Multi-UAV Swarm'],
    metaLeft: 'INDIAN NAVY / ARMY',
    metaRight: 'ARKA AEROSPACE',
    image: '/images/robotics/sim-arena.jpg',
    href: '/aerial-robotics/#multirotor-modules',
    actionLabel: 'Explore Modules'
  },
  {
    id: 'deck-fixed-wing-vtol',
    code: 'UAS-03/04 · FIXED & VTOL',
    category: 'SARISA SaaS Stack',
    title: 'Fixed-Wing & Hybrid VTOL',
    subtitle: 'Dubins TECS · Abort-Safe Transition',
    summary:
      'Curvature-bounded Dubins corridors with 11 m/s stall protection and L1 crosswind rejection alongside 15 m/s airspeed-gated quadplane transitions with hover-abort recovery.',
    stackTags: ['L1 / TECS', 'Decentralized Swarm', '12s Timeout Abort'],
    metaLeft: 'DUAL AIRFRAME',
    metaRight: 'CORRIDOR + VTOL',
    image: '/images/robotics/drone.jpg',
    href: '/resources/uas-vtol-autonomy-stack/',
    actionLabel: 'Open VTOL Docs'
  },
  {
    id: 'deck-skye-custom',
    code: 'FLD-03 · SKYE AIR + CUSTOM',
    category: 'Delivery & Custom Frame',
    title: 'Skye Air & Custom Frame',
    subtitle: '4G AWS IoT Docking · Mixer Sys-ID',
    summary:
      'Autonomous delivery hover/docking with 4G cloud telemetry (Skye Air Mobility) plus parametric CAD/URDF mixer allocation, chirp/doublet sys-ID, and 10m tethered clamps.',
    stackTags: ['ArduPilot / DroneKit', 'AWS IoT / 4G', 'Control Allocation'],
    metaLeft: 'BVLOS + SYS-ID',
    metaRight: 'PRODUCTION PROVEN',
    image: '/images/robotics/hub.jpg',
    href: '/resources/uas-custom-frame-autonomy-stack/',
    actionLabel: 'View Custom Frame'
  }
];
