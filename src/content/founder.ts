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
  topicId: string;
  title: string;
  engagement: string;
  duration: string;
  startingPrice: string;
  summary: string;
  deliverables: string[];
  href: string;
}

export interface FreelancePackage {
  id: string;
  anchor: string;
  topicId: string;
  code: string;
  title: string;
  duration: string;
  startingPrice: string;
  bestFor: string;
  summary: string;
  deliverables: string[];
  scopeBoundary: string;
  clientInputs: string[];
  proofLabel: string;
  proofHref: string;
  ctaHref: string;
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
  evidenceBadge: string;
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
  shortMark: 'SARISA SAI DINESH',
  brandMark: 'SARISA ROBOTICS',
  role: 'Freelance UAV Autonomy Engineer (PX4, ArduPilot, ROS & ROS\u00A02)',
  tagline: 'Freelance UAV autonomy engineer building PX4, ArduPilot, ROS & ROS\u00A02 flight systems.',
  summary:
    'UAV autonomy engineer with 3+ years across PX4, ArduPilot, ROS, and ROS\u00A02. I build and validate precision landing, offboard control, edge perception, and multi-UAV swarm features in SITL and on hardware — previously at Skye Air Mobility, currently at Arka Aerospace.',
  location: 'Visakhapatnam & Hyderabad, India · Remote Worldwide',
  availability: 'Available for Fixed-Scope UAV Autonomy Sprints & Technical Audits',
  experienceYears: '3+ Years UAV Autonomy',
  email: 'sarisasaidinesh2536@gmail.com',
  phones: ['+91 91213 32536', '+91 86888 04614'],
  githubPersonalUrl: 'https://github.com/Dinesh25s',
  githubOrgUrl: 'https://github.com/sarisarobotics',
  githubPlatformRepoUrl: 'https://github.com/sarisarobotics/sarisarobotics',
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
  { value: '3+ YRS', label: 'PX4, ROS & ROS\u00A02' },
  { value: '4 IDEX', label: 'IAF & Navy Demos' },
  { value: 'AIR 4', label: 'SAE AUTONOM 2021' },
  { value: '24H', label: 'Brief Response SLA' }
] as const;

export const TECHNICAL_SKILL_GROUPS: Array<{ code: string; label: string; items: string[] }> = [
  {
    code: '01',
    label: 'Robotics Frameworks',
    items: ['ROS (Noetic)', 'ROS 2 (Humble / Jazzy)', 'PX4 Autopilot', 'ArduPilot', 'Gazebo / Ignition', 'Micro XRCE-DDS']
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
    evidenceBadge: 'IAF Flight Demo',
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
      label: 'Read Mission Case Study',
      href: '/case-studies/x-terminator-counter-uas-interception/'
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
    evidenceBadge: 'Navy Flight Demo',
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
      label: 'Read Mission Case Study',
      href: '/case-studies/elastic-copter-moving-deck-precision-landing/'
    },
    secondaryLink: {
      label: 'Book Precision Landing Sprint',
      href: '/freelance/#precision-landing'
    }
  },
  {
    id: 'op-sindoor-fixed-swarm',
    code: 'MSN-03 · SWARM OPS',
    period: '2024 – Present',
    featured: true,
    evidenceBadge: 'Simulation Validated',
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
      label: 'Read Mission Case Study',
      href: '/case-studies/decentralized-fixed-wing-swarm-coordination/'
    },
    secondaryLink: {
      label: 'Fixed-Wing Stack Docs',
      href: '/resources/uas-fixed-wing-autonomy-stack/'
    }
  },
  {
    id: 'skye-air-delivery',
    code: 'MSN-04 · SKYE AIR',
    period: 'Mar 2023 – Jun 2024',
    featured: true,
    evidenceBadge: 'Flight Tested',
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
      label: 'Read Mission Case Study',
      href: '/case-studies/skye-air-bvlos-delivery-docking/'
    },
    secondaryLink: {
      label: 'Request BVLOS Consulting',
      href: '/contact/?topic=precision-landing'
    }
  },
  {
    id: 'sae-autonom-2021',
    code: 'MSN-05 · AUTONOM',
    period: 'Oct 2021 – Jul 2022',
    featured: false,
    evidenceBadge: 'Competition · AIR 4',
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
    id: 'sarisa-open-workbench',
    code: 'MSN-06 · OPEN PLATFORM',
    period: '2024 – 2026',
    featured: false,
    evidenceBadge: 'Open Platform',
    organization: 'SARISA Robotics · Public Engineering Platform',
    category: 'Vision & ROS SDKs',
    title: 'SARISA UAV Engineering Workbench & NED/ENU Reference',
    tagline: '13 verified browser-local UAV calculators + PX4/ArduPilot NED ↔ ENU math library',
    brief:
      'Open-source TypeScript & Three.js engineering platform implementing unit-tested quaternion/Euler REP-103 transforms, UAV thrust-to-weight endurance estimators, URDF inertia validation, and DDS/Zenoh QoS generators.',
    outcomes:
      '43/43 automated unit tests verifying kinematics, propulsion sizing, and NED ↔ ENU bridge safety without uploading client files.',
    stack: ['PX4 NED/ENU', 'ROS 2 Humble/Jazzy', 'uXRCE-DDS', 'Three.js', 'TypeScript', 'Vitest'],
    image: '/images/robotics/lidar-compute.jpg',
    alt: 'LiDAR perception and embedded ROS 2 flight compute node',
    architecture: [
      { stage: 'Sensors', detail: 'Camera / LiDAR throughput & MCAP rosbag bandwidth sizing' },
      { stage: 'Perception', detail: 'URDF/Xacro inertia & link-tree sanity validation' },
      { stage: 'State Estimation', detail: 'Strict NED/FRD ↔ ENU/FLU quaternion & SO(3) verification' },
      { stage: 'Planning', detail: 'Multi-layer PX4 / ArduPilot / ROS 2 stack compatibility synthesis' },
      { stage: 'Control', detail: 'uXRCE-DDS / rmw_zenoh_cpp QoS profile generation' },
      { stage: 'Actuation', detail: 'UAV TWR, hover throttle, and LiPo endurance envelope checks' }
    ],
    primaryLink: {
      label: 'Inspect Public GitHub Repo',
      href: 'https://github.com/sarisarobotics/sarisarobotics',
      external: true
    },
    secondaryLink: {
      label: 'Launch UAV Workbench',
      href: '/workbench/?tool=uav'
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
    stack: ['ROS', 'ArduPilot', 'DroneKit', 'OpenCV', 'Python', 'AWS IoT'],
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
    code: 'PKG-01',
    topicId: 'audit',
    title: 'Paid Autonomy & Architecture Audit',
    engagement: 'Fixed-Scope Entry · PX4 / ArduPilot / ROS & ROS 2',
    duration: '5–7 Business Days',
    startingPrice: 'Fixed Fee',
    summary:
      'Architecture review of your PX4/ArduPilot + ROS or ROS 2 workspace, REP-103 NED/ENU frame checks, DDS/Zenoh QoS, failsafe gates, and SITL readiness.',
    deliverables: ['Written findings + prioritized fix backlog', 'NED/ENU & failsafe edge-case checklist', '60-min walkthrough call'],
    href: '/contact/?topic=audit'
  },
  {
    code: 'PKG-02',
    topicId: 'sitl-sprint',
    title: 'Gazebo + PX4/ArduPilot SITL Sprint',
    engagement: 'Freelance Sprint · Offboard Control & Guidance',
    duration: '2 Weeks Fixed Scope',
    startingPrice: 'Fixed-Scope Milestone',
    summary:
      'Reproducible Gazebo + PX4 or ArduPilot + ROS / ROS 2 package implementing one targeted capability — offboard waypoints, corridor avoidance, or VTOL transition.',
    deliverables: ['ROS / ROS 2 C++/Python nodes + Dockerfile', 'Automated Gazebo SITL pass/fail run', 'Simulation clip & integration README'],
    href: '/contact/?topic=sitl-sprint'
  },
  {
    code: 'PKG-03',
    topicId: 'precision-landing',
    title: 'Precision Landing & Moving-Pad Module',
    engagement: 'Freelance Sprint · BVLOS Delivery & Recovery',
    duration: '3–4 Weeks',
    startingPrice: 'Milestone-Based',
    summary:
      'AprilTag or custom visual-marker precision landing integrated into PX4 offboard or ArduPilot GUIDED loops with wave-off recovery and rangefinder fusion.',
    deliverables: ['Camera calibration & ROS 2 pose estimator', 'Closed-loop landing + wave-off FSM', 'SITL + bench test guide'],
    href: '/contact/?topic=precision-landing'
  },
  {
    code: 'PKG-04',
    topicId: 'perception-poc',
    title: 'Onboard Edge Vision & GStreamer Pipeline',
    engagement: 'Freelance Sprint · Jetson Orin & Target Tracking',
    duration: '2–3 Weeks',
    startingPrice: 'Fixed-Scope PoC',
    summary:
      'Low-latency TensorRT / ONNX Runtime / PyTorch detection and GStreamer/RTSP video pipelines benchmarked on your NVIDIA Jetson or Linux companion SBC.',
    deliverables: ['GStreamer / RTSP capture + detection node', 'ONNX/TensorRT FPS & latency benchmark', 'GCS overlay stream & rosbag check'],
    href: '/contact/?topic=perception-poc'
  }
];

export const FREELANCE_PACKAGES: FreelancePackage[] = [
  {
    id: 'audit',
    anchor: 'audit',
    topicId: 'audit',
    code: 'PKG-01 · 1-WEEK AUDIT',
    title: 'Paid Autonomy & Architecture Audit',
    duration: '5–7 Business Days',
    startingPrice: 'Fixed Fee (Scoped by Stack Size)',
    bestFor: 'Agri-tech, inspection & drone startups preparing for field trials',
    summary:
      'Deep technical review of your PX4/ArduPilot + ROS or ROS 2 codebase, NED↔ENU frame boundaries, DDS/Zenoh QoS, failsafe gates, and SITL setup before expensive flight damage.',
    deliverables: [
      'Written engineering findings report + prioritized P0/P1 fix backlog',
      'Coordinate-frame (NED/FRD ↔ ENU/FLU) & failsafe edge-case checklist',
      '60-minute architecture walkthrough call with your flight software team'
    ],
    scopeBoundary: 'Code/architecture review & fix roadmap; implementation sprints scoped separately if needed.',
    clientInputs: ['Git access or zipped ROS / ROS 2 workspace', 'Autopilot param file (.params / PX4 params)', 'Target mission profile'],
    proofLabel: 'Inspect Sample NED/ENU & VTOL Design Notes',
    proofHref: '/case-studies/px4-offboard-ned-enu-attitude-hazard/',
    ctaHref: '/contact/?topic=audit'
  },
  {
    id: 'sitl-sprint',
    anchor: 'sitl-sprint',
    topicId: 'sitl-sprint',
    code: 'PKG-02 · 2-WEEK SPRINT',
    title: 'Gazebo + PX4/ArduPilot SITL Prototype Sprint',
    duration: '2 Weeks Fixed Scope',
    startingPrice: 'Fixed-Scope Milestone',
    bestFor: 'Early-stage drone teams needing one working autonomy capability fast',
    summary:
      'A working, reproducible Gazebo + PX4 or ArduPilot + ROS / ROS 2 implementation of one targeted mission feature — offboard waypoints, corridor avoidance, or VTOL transitions.',
    deliverables: [
      'Clean ROS / ROS 2 C++/Python package with pinned Dockerfile & launch files',
      'Reproducible Gazebo SITL test world + automated pass/fail run script',
      'Recorded simulation walkthrough + integration README'
    ],
    scopeBoundary: 'Validated in SITL with clean FCU bridge; optional hardware bench extension quoted per airframe.',
    clientInputs: ['Target autopilot (PX4 or ArduPilot) & ROS / ROS 2 distro', 'Airframe geometry / mass', 'Single target scenario'],
    proofLabel: 'View Operation Sindoor Swarm Case Study',
    proofHref: '/case-studies/decentralized-fixed-wing-swarm-coordination/',
    ctaHref: '/contact/?topic=sitl-sprint'
  },
  {
    id: 'precision-landing',
    anchor: 'precision-landing',
    topicId: 'precision-landing',
    code: 'PKG-03 · LANDING & DOCKING',
    title: 'Precision Landing & Moving-Pad Module',
    duration: '3–4 Weeks',
    startingPrice: 'Milestone-Based',
    bestFor: 'BVLOS delivery, maritime deck recovery & automated charging docks',
    summary:
      'AprilTag or custom visual-marker precision landing integrated into PX4 offboard or ArduPilot GUIDED/PRECISION_LAND loops with wave-off recovery and rangefinder fusion.',
    deliverables: [
      'Downward camera calibration + marker/pad pose estimator in ROS 2',
      'Closed-loop landing controller + wave-off safety state machine',
      'SITL validation + props-off / tethered bench verification guide'
    ],
    scopeBoundary: 'Covers autonomy software & camera calibration; mechanical dock fabrication handled by client team.',
    clientInputs: ['Camera/rangefinder hardware specs', 'Target pad size & approach wind envelope', 'Companion SBC (Jetson/RPi)'],
    proofLabel: 'Read Elastic Copter & Skye Air Case Studies',
    proofHref: '/case-studies/elastic-copter-moving-deck-precision-landing/',
    ctaHref: '/contact/?topic=precision-landing'
  },
  {
    id: 'perception-poc',
    anchor: 'perception-poc',
    topicId: 'perception-poc',
    code: 'PKG-04 · EDGE AI ON JETSON',
    title: 'Onboard Edge Vision & GStreamer Pipeline',
    duration: '2–3 Weeks',
    startingPrice: 'Fixed-Scope PoC',
    bestFor: 'Edge-AI UAV teams running detection/tracking over GStreamer on Jetson',
    summary:
      'End-to-end GStreamer/FFmpeg ingest paired with TensorRT / ONNX Runtime / PyTorch detection and ROS\u00A02 target tracks, benchmarked for real frame latency on your companion computer.',
    deliverables: [
      'Low-latency GStreamer/RTSP capture + ROS\u00A02 detection publisher node',
      'ONNX/TensorRT inference wrapper with measured FPS & latency profile',
      'C2/GCS overlay stream & sample bag/clip verification'
    ],
    scopeBoundary: 'Uses pre-trained or client-supplied weights; custom dataset labeling quoted separately.',
    clientInputs: ['Camera/RTSP stream format', 'Target Jetson/x86 hardware', 'Target object classes & min FPS'],
    proofLabel: 'See X-Terminator Counter-UAS Case Study',
    proofHref: '/case-studies/x-terminator-counter-uas-interception/',
    ctaHref: '/contact/?topic=perception-poc'
  }
];

export const GITHUB_PERSONAL_REPOS = [
  {
    name: 'sarisarobotics/sarisarobotics',
    url: 'https://github.com/sarisarobotics/sarisarobotics',
    tech: 'TypeScript · Three.js · Vitest',
    note: 'Open UAV engineering workbench (13 calculators, REP-103 NED↔ENU quaternion math, URDF validator, and 43 unit tests)'
  },
  {
    name: 'Dinesh25s/RoboAtlas-wiki',
    url: 'https://github.com/Dinesh25s/RoboAtlas-wiki',
    tech: 'TypeScript · Robotics Docs',
    note: 'Structured robotics software reference wiki & domain compatibility taxonomy'
  },
  {
    name: 'Dinesh25s/RoboAtlas',
    url: 'https://github.com/Dinesh25s/RoboAtlas',
    tech: 'JavaScript · Stack Index',
    note: 'Curated index of robotics stacks, simulators, papers, and control references'
  }
] as const;

export const PORTAL_DECK_CARDS: DeckCardSpec[] = [
  {
    id: 'deck-uas-common-core',
    code: 'UAS-01 · CORE SDK',
    category: 'SARISA Commercial Stack',
    title: 'UAS_Common_Core',
    subtitle: 'NED ↔ ENU Bridge · Safety · Missions',
    summary:
      'Isolates every autopilot NED/FRD conversion inside uas_flight_bridge while enforcing 120m geofences, 25% battery RTL failsafes, and reusable mission FSMs.',
    stackTags: ['ROS 2 Humble/Jazzy', 'PX4 uXRCE-DDS', 'ArduPilot MAVROS'],
    metaLeft: '3 CORE MODULES',
    metaRight: 'EVAL ACCESS',
    image: '/images/robotics/avionics.jpg',
    href: '/resources/uas-common-core/',
    actionLabel: 'Open Stack Docs'
  },
  {
    id: 'deck-x-terminator',
    code: 'FLD-01 · ARKA IDEX',
    category: 'IAF Flight Demo',
    title: 'X-Terminator (IDEX)',
    subtitle: 'Non-Kinetic Interceptor · IAF Demo',
    summary:
      'B-spline interception trajectories paired with custom AI drone tracking + ASAR radar target alignment and live GCS/C2 mission telemetry — demonstrated to the Indian Air Force in Jodhpur.',
    stackTags: ['B-Spline Planner', 'PyTorch / ONNX', 'ASAR Radar Fusion'],
    metaLeft: '4 IDEX MILESTONES',
    metaRight: 'IAF JODHPUR',
    image: '/images/hero-uas-portal.jpg',
    href: '/case-studies/x-terminator-counter-uas-interception/',
    actionLabel: 'Read Case Study'
  },
  {
    id: 'deck-multirotor',
    code: 'UAS-02 · MULTI-ROTOR',
    category: 'SARISA Commercial Stack',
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
    category: 'Navy Flight Demo',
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
    category: 'SARISA Commercial Stack',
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
    category: 'Flight Tested',
    title: 'Skye Air & Custom Frame',
    subtitle: '4G AWS IoT Docking · Mixer Sys-ID',
    summary:
      'Autonomous delivery hover/docking with 4G cloud telemetry (Skye Air Mobility) plus parametric CAD/URDF mixer allocation, chirp/doublet sys-ID, and 10m tethered clamps.',
    stackTags: ['ArduPilot / DroneKit', 'AWS IoT / 4G', 'Control Allocation'],
    metaLeft: 'BVLOS + SYS-ID',
    metaRight: 'FLIGHT TESTED',
    image: '/images/robotics/hub.jpg',
    href: '/case-studies/skye-air-bvlos-delivery-docking/',
    actionLabel: 'Read Case Study'
  }
];
