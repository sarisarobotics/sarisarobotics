export interface CareerEntry {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  mode: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface TechnicalSkillGroup {
  category: string;
  items: string[];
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

export const FOUNDER_PROFILE = {
  name: 'Sarisa Sai Dinesh',
  brand: 'SARISA Robotics',
  role: 'Robotics & Autonomy Engineer',
  headline: 'Robotics & Autonomy Engineer',
  location: 'Visakhapatnam & Hyderabad, India',
  homeLocation: 'Visakhapatnam, Andhra Pradesh',
  email: 'sarisasaidinesh2536@gmail.com',
  phones: ['+91 91213 32536', '+91 86888 04614'],
  githubPersonalUrl: 'https://github.com/Dinesh25s',
  githubOrgUrl: 'https://github.com/sarisarobotics',
  githubPlatformRepoUrl: 'https://github.com/sarisarobotics/sarisarobotics',
  linkedinUrl: 'https://www.linkedin.com/in/sarisa-sai-dinesh',
  linkedinLabel: 'linkedin.com/in/sarisa-sai-dinesh',
  githubHandle: 'Dinesh25s',
  avatarImage: '/images/dinesh-portrait-dark.webp',
  avatarFallbackImage: '/images/dinesh-portrait-dark.jpg',
  avatarOriginalImage: '/images/dinesh-github-avatar.jpg',
  resumePdfUrl: '/Sarisa_Sai_Dinesh_Resume.pdf',
  summary:
    'Robotics Software Engineer with 3+ years developing UAV autonomy for counter-UAS, delivery, and swarm projects. Experience spans perception, SLAM, navigation, motion planning, control, sensor fusion/state estimation, and ROS/ROS\u00A02 integration.',
  heroBio:
    'Three years building perception, state estimation, closed-loop guidance, precision landing, and swarm coordination across defense and enterprise UAV platforms — currently at Arka Aerospace, previously at Skye Air Mobility.',
  education: {
    degree: 'Bachelor of Technology in Mechatronics Engineering',
    institution: 'GNA University, Phagwara, Punjab',
    period: 'July 2019 – May 2023'
  },
  softSkills: [
    'Communication',
    'Collaboration',
    'Teamwork',
    'Leadership',
    'Problem-solving',
    'Critical thinking',
    'Project management',
    'Time management'
  ]
} as const;

export const TECHNICAL_SKILL_GROUPS: TechnicalSkillGroup[] = [
  {
    category: 'Programming & OS',
    items: ['C++', 'C', 'Python', 'OOP', 'Linux', 'Git / GitHub', 'Open-source contributions', 'Debugging']
  },
  {
    category: 'Robotics & Autonomy',
    items: [
      'ROS / ROS 2',
      'Perception',
      'SLAM',
      'Navigation',
      'B-spline motion planning',
      'PID / MPC control',
      'Sensor fusion / state estimation (Kalman, EKF, UKF)'
    ]
  },
  {
    category: 'Vision & Sensors',
    items: [
      'OpenCV',
      'GPU-accelerated vision',
      'PyTorch',
      'ONNX Runtime',
      'GStreamer',
      'FFmpeg',
      'Camera / LiDAR / IMU drivers'
    ]
  },
  {
    category: 'Simulation & Systems',
    items: [
      'Gazebo',
      'Ignition Gazebo',
      'Isaac Sim',
      'RViz',
      'SITL / HITL',
      'ArduPilot',
      'DroneKit',
      'Embedded systems',
      'Platform bring-up',
      'System-level problem solving'
    ]
  }
];

export const CAREER_EXPERIENCE: CareerEntry[] = [
  {
    id: 'arka-aerospace',
    role: 'Robotics Software Engineer',
    organization: 'Arka Aerospace',
    location: 'Hyderabad',
    period: 'June 2024 – Present',
    mode: 'Onsite',
    current: true,
    summary:
      'Developing autonomy, perception, radar fusion, B-spline planning, precision landing, and multi-UAV swarm systems for defense and industrial UAV programs.',
    highlights: [
      'X-Terminator (IDEX) Counter-UAS: B-spline interceptor planning, AI detection/tracking fused with ASAR radar, GCS/C2 comms, four IDEX milestones, Indian Air Force demonstration in Jodhpur.',
      'Elastic Copter (IDEX) Configurable UAS: Precision landing for fixed sites and moving vehicles; trained/integrated AI detector for people, cars, and drones; demonstrated to the Indian Navy.',
      'Operation Sindoor UAV Swarm: Developed and tested multi-UAV trajectories and formations for Indian Army missions in simulation.',
      'Fixed-Wing Decentralized Swarm: Configurable formations, dynamic UAV addition/removal, and collision avoidance validated in simulation.'
    ],
    stack: [
      'C++',
      'Python',
      'ROS / ROS 2',
      'Linux',
      'OpenCV',
      'PyTorch / ONNX Runtime',
      'GStreamer / FFmpeg',
      'Gazebo / Ignition / Isaac Sim'
    ]
  },
  {
    id: 'skye-air-mobility',
    role: 'UAS Research and Development Engineer',
    organization: 'Skye Air Mobility',
    location: 'Gurugram',
    period: 'March 2023 – June 2024',
    mode: 'Onsite',
    summary:
      'Engineered precision landing, hover control, 4G continuous telemetry connectivity, and automated cargo docking systems for autonomous delivery drones.',
    highlights: [
      'Developed precision-landing and hovering features for autonomous UAS delivery operations.',
      'Developed a 4G communication module for continuous UAS connectivity and an autonomous docking system for secure delivery-box storage.',
      'Collaborated cross-functionally to integrate technologies, improve product quality, reduce manufacturing costs, and deliver concurrent projects on deadline.'
    ],
    stack: ['Python', 'AWS IoT', 'OpenCV', 'ArduPilot', 'DroneKit']
  },
  {
    id: 'gna-autoignite',
    role: 'Team Vice Captain, GNA Autoignite',
    organization: 'GNA University',
    location: 'Phagwara, Punjab',
    period: 'October 2021 – July 2022',
    mode: 'Onsite',
    summary:
      'Built autonomous driving simulation scenarios and sensor-fusion pipelines for Indian road conditions while co-leading a 10-member university competition team.',
    highlights: [
      'Contributed to an autonomous car for Indian conditions using IPG CarMaker, authoring real-time scenarios and sensor-fusion models from scratch.',
      'Advanced to Round 3 and placed 4th nationally at SAE INDIA AUTONOM 2021.',
      'Supported coordination and project management for a 10-member engineering team as Vice Captain.'
    ],
    stack: ['IPG CarMaker', 'Sensor Fusion', 'Real-Time Simulation', 'C++ / Python']
  }
];

export const FREELANCE_PACKAGES: FreelancePackage[] = [
  {
    id: 'audit',
    anchor: 'audit',
    topicId: 'audit',
    code: 'PKG-01 · ARCHITECTURE AUDIT',
    title: 'Autonomy & Codebase Audit',
    duration: '1 Week Fixed Scope',
    startingPrice: 'Fixed-Scope Audit',
    bestFor: 'Robotics & UAV teams preparing an autonomy stack for SITL or field trials',
    summary:
      'Thorough engineering review of your ROS / ROS\u00A02 nodes, state estimation pipelines (Kalman/EKF/UKF), control loops, failsafe logic, and simulation repeatability before field testing.',
    deliverables: [
      'Written engineering findings report prioritized by flight & operational risk',
      'Review of ROS / ROS\u00A02 node graphs, estimation health, and failsafe transitions',
      'Walkthrough session with concrete refactoring and verification steps'
    ],
    scopeBoundary: 'Code & architecture audit with prioritized fix list; implementation sprint quoted separately if needed.',
    clientInputs: ['Repository access or zipped workspace', 'ArduPilot / autopilot config', 'Target mission profile'],
    proofLabel: 'Inspect X-Terminator Mission Brief',
    proofHref: '/missions/x-terminator-counter-uas-interception/',
    ctaHref: '/contact/?topic=audit'
  },
  {
    id: 'sitl-sprint',
    anchor: 'sitl-sprint',
    topicId: 'sitl-sprint',
    code: 'PKG-02 · 2-WEEK SPRINT',
    title: 'Simulation Prototype Sprint',
    duration: '2 Weeks Fixed Scope',
    startingPrice: 'Fixed-Scope Milestone',
    bestFor: 'Teams validating a targeted guidance, mission, or swarm behavior cleanly in simulation',
    summary:
      'A reproducible Gazebo / Ignition / Isaac Sim + ArduPilot or ROS\u00A02 implementation covering one focused capability — trajectory planning, formation logic, or automated mission execution.',
    deliverables: [
      'Clean C++ / Python ROS\u00A02 package with structured launch configuration',
      'Reproducible Gazebo / Ignition / Isaac Sim test scenario + run guide',
      'Recorded simulation walkthrough and handoff documentation'
    ],
    scopeBoundary: 'Validated in SITL/simulation with clean autopilot interfaces; field hardware tuning scoped separately.',
    clientInputs: ['Target autopilot & ROS / ROS\u00A02 distro', 'Vehicle kinematics or URDF', 'Single target mission scenario'],
    proofLabel: 'Inspect Fixed-Wing Swarm Mission',
    proofHref: '/missions/decentralized-fixed-wing-swarm-coordination/',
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
    bestFor: 'Delivery UAVs, pad recovery systems, and automated docking bays',
    summary:
      'Closed-loop visual target tracking and descent guidance for stationary pads or moving platforms integrated cleanly with ArduPilot / DroneKit or ROS\u00A02 control loops.',
    deliverables: [
      'Downward camera calibration & target-pose estimation pipeline (OpenCV / PyTorch)',
      'Precision hover & closed-loop approach controller with aborted-approach recovery',
      'SITL validation + props-off bench test procedure'
    ],
    scopeBoundary: 'Covers autonomy software & camera calibration; mechanical dock hardware handled by client team.',
    clientInputs: ['Camera / rangefinder sensor specs', 'Target pad dimensions & operating envelope', 'Onboard compute target'],
    proofLabel: 'Inspect Elastic Copter & Skye Air Missions',
    proofHref: '/missions/elastic-copter-moving-deck-precision-landing/',
    ctaHref: '/contact/?topic=precision-landing'
  },
  {
    id: 'perception-poc',
    anchor: 'perception-poc',
    topicId: 'perception-poc',
    code: 'PKG-04 · ONBOARD VISION',
    title: 'Onboard Vision & GStreamer Pipeline',
    duration: '2–3 Weeks',
    startingPrice: 'Fixed-Scope PoC',
    bestFor: 'Teams integrating low-latency GStreamer/FFmpeg camera pipelines with ONNX or PyTorch detection',
    summary:
      'End-to-end camera/LiDAR ingest using GStreamer or FFmpeg paired with GPU-accelerated OpenCV, PyTorch, or ONNX Runtime detection feeding ROS\u00A02 target tracks.',
    deliverables: [
      'GStreamer / FFmpeg ingest + ROS\u00A02 detection publisher node',
      'ONNX Runtime / PyTorch inference wrapper profiled for frame latency on target Linux hardware',
      'Sample recorded test bag/stream verification & integration guide'
    ],
    scopeBoundary: 'Integrates existing or client-provided model weights; custom dataset collection quoted separately.',
    clientInputs: ['Camera / RTSP stream format', 'Target Linux companion compute specs', 'Target object classes & frame-rate goals'],
    proofLabel: 'Inspect X-Terminator Vision Fusion',
    proofHref: '/missions/x-terminator-counter-uas-interception/',
    ctaHref: '/contact/?topic=perception-poc'
  }
];
