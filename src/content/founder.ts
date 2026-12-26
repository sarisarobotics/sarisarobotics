export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  mode: string;
  summary: string;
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

export type MissionCategory =
  | 'Counter-UAS & Defense'
  | 'BVLOS Delivery'
  | 'Swarm & Sim'
  | 'Vision & ROS SDKs';

export interface MissionArchitectureStage {
  stage: 'Sensors' | 'Perception' | 'State Estimation' | 'Planning' | 'Control' | 'Actuation';
  detail: string;
}

export interface MissionCaseSpec {
  id: string;
  code: string;
  period: string;
  featured: boolean;
  organization: string;
  category: MissionCategory;
  title: string;
  tagline: string;
  brief: string;
  outcomes: string;
  stack: string[];
  image: string;
  alt: string;
  architecture: MissionArchitectureStage[];
  primaryLink: {
    label: string;
    href: string;
    external?: boolean;
  };
  secondaryLink?: {
    label: string;
    href: string;
    external?: boolean;
  };
}

export const FOUNDER_PROFILE = {
  name: 'Sarisa Sai Dinesh',
  shortMark: 'DINESH SARISA',
  brandMark: 'SARISA ROBOTICS',
  role: 'Robotics Software Engineer · UAS Autonomy SaaS & Contract Engineering',
  tagline: 'Autonomous flight stacks built for contested, GPS-denied & BVLOS skies.',
  summary:
    'Robotics Software Engineer with 3+ years developing UAV autonomy across counter-UAS interception, precision autonomous delivery, and multi-UAV swarms. Production work spans perception, SLAM, B-spline motion planning, PID/MPC control, Kalman/EKF/UKF state estimation, and ROS/ROS 2 integration.',
  location: 'Visakhapatnam & Hyderabad, India · Remote Worldwide',
  availability: 'Available for Commercial UAS SaaS Licensing & Contract Engineering',
  experienceYears: '3+ Years UAV Autonomy',
  email: 'sarisasaidinesh2536@gmail.com',
  phones: ['+91 91213 32536', '+91 86888 04614'],
  githubPersonalUrl: 'https://github.com/Dinesh25s',
  githubOrgUrl: 'https://github.com/sarisarobotics',
  linkedinUrl: 'https://www.linkedin.com/in/sarisa-sai-dinesh',
  resumePdfUrl: '/Sarisa_Sai_Dinesh_Resume.pdf',
  githubHandle: 'Dinesh25s',
  avatarImage: '/images/dinesh-portrait-dark.jpg',
  avatarSourceUrl: 'https://avatars.githubusercontent.com/u/103099437?v=4',
  heroImage: '/images/hero-uas-portal.jpg',
  swarmImage: '/images/swarm-vtol-formation.jpg',
  education: {
    degree: 'Bachelor of Technology in Mechatronics Engineering',
    institution: 'GNA University, Phagwara, Punjab',
    period: 'July 2019 – May 2023',
    achievement: 'Team Vice Captain, GNA Autoignite · All India Rank 4 at SAE INDIA AUTONOM 2021'
  }
} as const;

export const HERO_KPIS = [
  { value: '3+ YRS', label: 'UAV Autonomy' },
  { value: '4 IDEX', label: 'IAF & Navy Demos' },
  { value: 'AIR 4', label: 'SAE AUTONOM 2021' },
  { value: '5 SDKs', label: 'SARISA UAS Suite' }
] as const;

export const TECHNICAL_SKILL_GROUPS: Array<{ code: string; label: string; items: string[] }> = [
  {
    code: '01',
    label: 'Robotics Frameworks',
    items: ['ROS / ROS 2', 'ArduPilot', 'PX4 Autopilot', 'Gazebo / Ignition', 'RViz', 'Micro XRCE-DDS']
  },
  {
    code: '02',
    label: 'State Estimation',
    items: ['EKF', 'UKF', 'Kalman Filter', 'Low-Pass Filtering', 'Multi-Sensor Fusion', 'VINS']
  },
  {
    code: '03',
    label: 'Control & Planning',
    items: ['PID / MPC / LQR', 'B-Spline Planning', 'Trajectory Tracking', 'Dubins & TECS', 'Allocation']
  },
  {
    code: '04',
    label: 'Perception & Edge AI',
    items: ['OpenCV', 'GPU Vision', 'AprilTag', 'PyTorch', 'ONNX Runtime', 'GStreamer / FFmpeg']
  },
  {
    code: '05',
    label: 'Simulation & Validation',
    items: ['Gazebo Harmonic', 'Isaac Sim', 'SITL / HITL', 'IPG CarMaker', 'Monte Carlo']
  },
  {
    code: '06',
    label: 'Languages & Embedded',
    items: ['C++', 'C', 'Python', 'OOP & Linux', 'NVIDIA Jetson', 'Camera / LiDAR / IMU Drivers']
  }
];

export const ACTIVE_MISSIONS: MissionCaseSpec[] = [
  {
    id: 'interception-drone',
    code: 'MSN-01 · ARKA IDEX',
    period: '2024 – Present',
    featured: true,
    organization: 'Arka Aerospace · Defense Counter-UAS',
    category: 'Counter-UAS & Defense',
    title: 'X-Terminator — Autonomous Interception Drone',
    tagline: 'B-spline terminal pursuit + ASAR radar & vision fusion for non-kinetic net interception',
    brief:
      'End-to-end autonomy architecture for a non-kinetic net interceptor UAV: real-time B-spline trajectory generation, custom AI target detection fused with ASAR radar tracks, GCS/C2 mission orchestration, and EKF/UKF state estimation on embedded Linux.',
    outcomes:
      'Completed four official IDEX milestones and supported a live Indian Air Force demonstration in Jodhpur.',
    stack: ['ROS / ROS 2', 'C++', 'Python', 'B-Spline Planner', 'ASAR Radar', 'PyTorch / ONNX', 'EKF / UKF'],
    image: '/images/hero-uas-portal.jpg',
    alt: 'Carbon-fiber counter-UAS quadrotor interceptor hovering in lidar-lit obsidian hangar',
    architecture: [
      { stage: 'Sensors', detail: 'ASAR Radar + Electro-Optical Camera + Dual IMU / GNSS' },
      { stage: 'Perception', detail: 'GPU-accelerated target detector + radar track association' },
      { stage: 'State Estimation', detail: 'EKF / UKF relative target velocity & intercept corridor prediction' },
      { stage: 'Planning', detail: 'Dynamic B-spline terminal intercept & net deployment zone alignment' },
      { stage: 'Control', detail: 'High-rate offboard trajectory tracking & GCS/C2 command arbitration' },
      { stage: 'Actuation', detail: 'Multi-rotor interceptor propulsion + net deployment trigger' }
    ],
    primaryLink: {
      label: 'Read Multi-Rotor Architecture Guide',
      href: '/guides/uas-multirotor-gnss-denied-and-swarm-roadmap/'
    },
    secondaryLink: {
      label: 'Explore Multi-Rotor SDK',
      href: '/resources/uas-multirotor-autonomy-stack/'
    }
  },
  {
    id: 'elastic-copter',
    code: 'MSN-02 · NAVY IDEX',
    period: '2024 – Present',
    featured: true,
    organization: 'Arka Aerospace · Configurable UAS',
    category: 'Counter-UAS & Defense',
    title: 'Elastic Copter — Moving-Platform Precision Recovery',
    tagline: 'Vision-guided deck landing on fixed pads & moving vehicles + multi-class onboard detector',
    brief:
      'Developed robust precision landing pipelines for configurable rotary-wing platforms touching down on fixed and moving surface vehicles, paired with custom trained AI models detecting people, cars, and hostile drones over GStreamer/FFmpeg feeds.',
    outcomes:
      'Demonstrated live precision landing and multi-class aerial perception capabilities to the Indian Navy.',
    stack: ['ROS 2', 'OpenCV', 'GPU Vision', 'GStreamer / FFmpeg', 'PyTorch / ONNX', 'C++', 'Python'],
    image: '/images/robotics/avionics.jpg',
    alt: 'Companion compute module and flight controller avionics hardware',
    architecture: [
      { stage: 'Sensors', detail: 'Downward gimbal camera + LiDAR rangefinder + IMU/GNSS' },
      { stage: 'Perception', detail: 'AprilTag deck lock + multi-class detector (people / cars / drones)' },
      { stage: 'State Estimation', detail: 'Relative deck-to-airframe velocity EKF over GStreamer pipeline' },
      { stage: 'Planning', detail: 'Vertical approach glideslope & wave-off re-entry envelope' },
      { stage: 'Control', detail: 'Closed-loop touchdown alignment & descent rate damping' },
      { stage: 'Actuation', detail: 'PX4 / ArduPilot offboard velocity setpoints' }
    ],
    primaryLink: {
      label: 'Inspect Common Core Bridge',
      href: '/resources/uas-common-core/'
    },
    secondaryLink: {
      label: 'UAV Engineering Workbench',
      href: '/workbench/?tool=uav'
    }
  },
  {
    id: 'op-sindoor-fixed-swarm',
    code: 'MSN-03 · SWARM OPS',
    period: '2024 – Present',
    featured: true,
    organization: 'Arka Aerospace · Multi-UAV Coordination',
    category: 'Swarm & Sim',
    title: 'Operation Sindoor & Decentralized Fixed-Wing Swarm',
    tagline: 'Multi-UAV formation geometry, dynamic node join/leave & decentralized collision avoidance',
    brief:
      'Engineered multi-UAV swarm trajectories and configurable formations validated across Indian Army mission scenarios, alongside decentralized fixed-wing swarm coordination supporting dynamic aircraft addition/removal and airspace separation.',
    outcomes:
      'Validated cooperative mission trajectories and collision-free decentralized formation handoffs in multi-agent simulation.',
    stack: ['ROS 2', 'Gazebo / Ignition', 'Isaac Sim', 'C++', 'Fixed-Wing TECS', 'Collision Avoidance'],
    image: '/images/swarm-vtol-formation.jpg',
    alt: 'Autonomous fixed-wing hybrid VTOL leading stealth multi-rotor wingmen over dusk test runway',
    architecture: [
      { stage: 'Sensors', detail: 'Inter-agent state broadcast link + onboard IMU / airspeed / GNSS' },
      { stage: 'Perception', detail: 'Peer trajectory ingestion & airspace conflict envelope check' },
      { stage: 'State Estimation', detail: 'Distributed relative neighbor pose tracking across dynamic nodes' },
      { stage: 'Planning', detail: 'Configurable formation geometry + Curvature-bounded Dubins paths' },
      { stage: 'Control', detail: 'L1 crosswind lateral guidance & decentralized velocity consensus' },
      { stage: 'Actuation', detail: 'Multi-agent fixed-wing & rotary autopilot mixers' }
    ],
    primaryLink: {
      label: 'Fixed-Wing Swarm Stack',
      href: '/resources/uas-fixed-wing-autonomy-stack/'
    },
    secondaryLink: {
      label: 'Hybrid VTOL Stack',
      href: '/resources/uas-vtol-autonomy-stack/'
    }
  },
  {
    id: 'skye-air-delivery',
    code: 'MSN-04 · SKYE AIR',
    period: 'Mar 2023 – Jun 2024',
    featured: true,
    organization: 'Skye Air Mobility · Gurugram',
    category: 'BVLOS Delivery',
    title: 'Autonomous BVLOS Delivery, 4G Telemetry & Docking',
    tagline: 'Precision hover/landing, AWS IoT 4G command link & automated cargo bay latching',
    brief:
      'Developed vision-assisted precision landing and low-altitude hover stabilization for commercial delivery UAVs using OpenCV, ArduPilot, and DroneKit. Built continuous 4G BVLOS telemetry via AWS IoT and an autonomous cargo-storage docking mechanism.',
    outcomes:
      'Shipped field-tested delivery precision landing, 4G BVLOS connectivity, and automated cargo latching while lowering subsystem manufacturing cost.',
    stack: ['ArduPilot', 'DroneKit', 'OpenCV', 'Python', 'AWS IoT', '4G LTE BVLOS', 'Docking Hardware'],
    image: '/images/robotics/hub.jpg',
    alt: 'Autonomous delivery drone hardware and field logistics setup',
    architecture: [
      { stage: 'Sensors', detail: 'Nadir optical camera + rangefinder + 4G LTE modem link' },
      { stage: 'Perception', detail: 'OpenCV landing pad marker extraction & centering vector' },
      { stage: 'State Estimation', detail: 'ArduPilot EKF + visual position offset correction' },
      { stage: 'Planning', detail: 'Terminal descent profile + AWS IoT fleet dispatch triggers' },
      { stage: 'Control', detail: 'DroneKit / MAVLink guided precision hover & flare' },
      { stage: 'Actuation', detail: 'Landing skids & motorized electromechanical parcel docking latch' }
    ],
    primaryLink: {
      label: 'Custom Frame & Bring-Up Docs',
      href: '/resources/uas-custom-frame-autonomy-stack/'
    },
    secondaryLink: {
      label: 'Request BVLOS Consulting',
      href: '/contact/?topic=uas-evaluation'
    }
  },
  {
    id: 'sae-autonom-2021',
    code: 'MSN-05 · AUTONOM',
    period: 'Oct 2021 – Jul 2022',
    featured: true,
    organization: 'GNA University · Team Vice Captain',
    category: 'Swarm & Sim',
    title: 'SAE INDIA AUTONOM 2021 — All India Rank 4',
    tagline: 'Custom IPG CarMaker sensor fusion & Indian road navigation stack',
    brief:
      'As Team Vice Captain of GNA Autoignite (10-member engineering team), architected sensor-fusion models from scratch and built real-time scenarios calibrated for unstructured Indian road traffic in IPG CarMaker.',
    outcomes:
      'Advanced to Round 3 and achieved All India Rank 4 nationally at SAE INDIA AUTONOM 2021.',
    stack: ['IPG CarMaker', 'Sensor Fusion', 'C++', 'System Modeling', 'Scenario Sim', 'Leadership'],
    image: '/images/robotics/sim-arena.jpg',
    alt: 'Autonomous vehicle sensor fusion and traffic simulation environment',
    architecture: [
      { stage: 'Sensors', detail: 'Synthetic Camera + LiDAR + Radar + Ego Wheel Odometry' },
      { stage: 'Perception', detail: 'Custom multi-object detection tailored to unstructured Indian lanes' },
      { stage: 'State Estimation', detail: 'From-scratch multi-sensor object tracking & ego state fusion' },
      { stage: 'Planning', detail: 'Dynamic obstacle avoidance & lane behavior decision engine' },
      { stage: 'Control', detail: 'Longitudinal & lateral vehicle path controller in IPG CarMaker' },
      { stage: 'Actuation', detail: 'Simulated steering torque, throttle & braking plant' }
    ],
    primaryLink: {
      label: 'Read Full Resume Dossier',
      href: '/about/'
    },
    secondaryLink: {
      label: 'Open Architecture Builder',
      href: '/discover/'
    }
  },
  {
    id: 'github-sdk-repositories',
    code: 'MSN-06 · GITHUB + SDK',
    period: '2023 – 2026',
    featured: false,
    organization: 'SARISA Robotics & github.com/Dinesh25s',
    category: 'Vision & ROS SDKs',
    title: 'Modular SARISA UAS SDK Suite & GitHub Repositories',
    tagline: '5 ROS 2 flight autonomy packages + RoboAtlas taxonomy + Turtlesim swarm & OpenCV',
    brief:
      'Commercial SARISA aerial packages (Common Core, Multi-Rotor, Fixed-Wing, VTOL Hybrid, Custom Frame) alongside public GitHub implementations spanning Turtlesim leader-follower swarm control, OpenCV vision pipelines, and RoboAtlas.',
    outcomes:
      'Unified NED ↔ ENU bridge architecture documented across interactive ROS 2 blogs, compare matrices, and 13 browser-local math calculators.',
    stack: ['ROS 2 Humble/Jazzy', 'uXRCE-DDS', 'MAVROS', 'Turtlesim', 'OpenCV', 'TypeScript'],
    image: '/images/robotics/lidar-compute.jpg',
    alt: 'LiDAR perception and embedded ROS 2 flight compute node',
    architecture: [
      { stage: 'Sensors', detail: 'Stereo / Depth Camera + 3D LiDAR + Pixhawk IMU' },
      { stage: 'Perception', detail: 'ESDF occupancy mapping + OpenCV real-time vision pipelines' },
      { stage: 'State Estimation', detail: 'Strict NED/FRD ↔ ENU/FLU frame boundary inside uas_flight_bridge' },
      { stage: 'Planning', detail: 'Turtlesim swarm formation + RRT* / B-spline local planners' },
      { stage: 'Control', detail: 'Modular PX4 Micro XRCE-DDS & ArduPilot MAVROS controllers' },
      { stage: 'Actuation', detail: 'Parametric quad/hex/fixed-wing/VTOL mixer tables + safety gates' }
    ],
    primaryLink: {
      label: 'Inspect Turtlesim Swarm Repo',
      href: 'https://github.com/Dinesh25s/Turtlesim_operations',
      external: true
    },
    secondaryLink: {
      label: 'View OpenCV Vision Repo',
      href: 'https://github.com/Dinesh25s/Face_Recognigation_using_Open_CV_with_Python',
      external: true
    }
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
    summary:
      'Building autonomy algorithms, multi-sensor fusion, B-spline terminal pursuit, and swarm coordination for defense counter-UAS and configurable aerial platforms.',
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
          'Developed autonomy algorithms and B-spline planning to position a net interceptor UAV relative to moving aerial targets.',
          'Integrated custom AI drone detection/tracking with ASAR radar to align targets with the net deployment zone.',
          'Built GCS/C2 for UAV communications, telemetry, and mission commands; completed 4 IDEX milestones and supported an Indian Air Force demonstration in Jodhpur.'
        ]
      },
      {
        name: 'Elastic Copter (IDEX) — Configurable UAS',
        scope: 'Indian Navy Demo · Moving-Vehicle Precision Landing',
        highlights: [
          'Developed precision landing algorithms for both fixed sites and moving vehicles.',
          'Trained and integrated an onboard AI detector for people, cars, and drones; demonstrated to the Indian Navy.'
        ]
      },
      {
        name: 'Operation Sindoor — UAV Swarm',
        scope: 'Indian Army Mission Autonomy',
        highlights: [
          'Developed and tested multi-UAV trajectories and formation flights for Indian Army missions; validated coordination in simulation.'
        ]
      },
      {
        name: 'Fixed-Wing UAV — Decentralized Swarm',
        scope: 'Multi-Agent Airspace Coordination',
        highlights: [
          'Developed decentralized fixed-wing swarm coordination supporting configurable formations, dynamic UAV addition/removal, and collision avoidance.'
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
    summary:
      'Engineered precision visual landing, 4G BVLOS cloud telemetry, and automated parcel docking mechanisms for commercial aerial logistics.',
    stack: ['Python', 'AWS IoT', 'OpenCV', 'ArduPilot', 'DroneKit'],
    programs: [
      {
        name: 'Autonomous UAV Delivery & Smart Docking',
        scope: 'BVLOS Logistics · 4G Cloud Telemetry',
        highlights: [
          'Developed precision-landing and hover features for autonomous UAS delivery.',
          'Developed a 4G connectivity module (AWS IoT) for continuous UAS telemetry and an autonomous docking system for secure delivery-box storage.',
          'Collaborated across avionics, mechanical, and ops teams to improve reliability, cut manufacturing costs, and deliver concurrent R&D milestones.'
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
    summary:
      'Led a 10-engineer multidisciplinary team to Round 3 and All India Rank 4 at SAE INDIA AUTONOM 2021 using IPG CarMaker.',
    stack: ['IPG CarMaker', 'Sensor Fusion', 'C++', 'System Modeling'],
    programs: [
      {
        name: 'SAE INDIA AUTONOM 2021 — Autonomous Vehicle',
        scope: 'Placed 4th Nationally · Round 3 Finalist (10-Member Team)',
        highlights: [
          'Contributed to an autonomous car for Indian traffic conditions using IPG CarMaker, including real-time scenarios and sensor-fusion models built from scratch.',
          'Reached Round 3 and placed 4th nationally at SAE INDIA AUTONOM 2021 while coordinating engineering schedules for 10 members.'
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
    deliverables: ['ONNX Runtime / PyTorch inference', 'Camera-IMU hardware sync', 'GCS/C2 operator feeds'],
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
    image: '/images/swarm-vtol-formation.jpg',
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
