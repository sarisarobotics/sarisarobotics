export type DomainSlug = 'uas' | 'agv' | 'space' | 'humanoid' | 'manipulator' | 'diy';

export type AutonomyStatus = 'flight-demo' | 'field-tested' | 'simulation' | 'not-started';

export interface AutonomyPipelineSpec {
  sense: string[];
  estimate: string[];
  plan: string[];
  act: string[];
}

export interface MissionEvidenceLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface AutonomyMission {
  slug: string;
  title: string;
  domain: DomainSlug;
  organization: string;
  affiliationLabel: string;
  dates: string;
  status: AutonomyStatus;
  statusDetail: string;
  myRole: string;
  problem: string;
  whatIDid: string[];
  techUsed: string[];
  result: string;
  evidenceLinks: MissionEvidenceLink[];
  confidentialityNote: string;
  featuredOnHome?: boolean;
  pipeline: AutonomyPipelineSpec;
}

export interface UasReferenceStackOutline {
  id: string;
  name: string;
  status: 'not-started';
  summary: string;
}

export interface DomainDefinition {
  slug: DomainSlug;
  code: string;
  name: string;
  shortName: string;
  overview: string;
  unstartedCopy?: string;
}

const STATUS_RANK: Record<AutonomyStatus, number> = {
  'flight-demo': 3,
  'field-tested': 2,
  simulation: 1,
  'not-started': 0
};

export const STATUS_LABELS: Record<AutonomyStatus, string> = {
  'flight-demo': 'Flight Demo',
  'field-tested': 'Field Tested',
  simulation: 'Simulation',
  'not-started': 'Mission not started'
};

export const DOMAINS: DomainDefinition[] = [
  {
    slug: 'uas',
    code: 'DOMAIN 01 · AERIAL',
    name: 'Uncrewed Aerial Systems (UAS)',
    shortName: 'UAS (Aerial)',
    overview:
      'Company-contributed autonomy programs spanning counter-UAS interception, moving-vehicle precision landing, multi-UAV swarm trajectories, decentralized fixed-wing formations, and enterprise BVLOS cargo delivery & smart docking.'
  },
  {
    slug: 'agv',
    code: 'DOMAIN 02 · GROUND',
    name: 'Autonomous Ground Vehicles (AGV)',
    shortName: 'AGV (Ground)',
    overview:
      'Autonomous passenger car simulation built in IPG CarMaker for Indian driving conditions, authoring sensor-fusion models and real-time scenarios with GNA Autoignite at SAE INDIA AUTONOM 2021.'
  },
  {
    slug: 'space',
    code: 'DOMAIN 03 · SPACE',
    name: 'Space Robotics & Orbital Autonomy',
    shortName: 'Space',
    overview: 'Orbital guidance, proximity operations, and planetary mobility work will be documented once the first program begins.',
    unstartedCopy: 'Awaiting launch window.'
  },
  {
    slug: 'humanoid',
    code: 'DOMAIN 04 · HUMANOID',
    name: 'Humanoid Locomotion & Whole-Body Control',
    shortName: 'Humanoid',
    overview: 'Bipedal balance, whole-body estimation, and locomotion pipelines have not been started yet.',
    unstartedCopy: 'First step not yet taken.'
  },
  {
    slug: 'manipulator',
    code: 'DOMAIN 05 · MANIPULATOR',
    name: 'Robotic Arms & Mobile Manipulation',
    shortName: 'Manipulator',
    overview: 'Arm kinematics, grasp planning, and visual servoing missions have not been started yet.',
    unstartedCopy: 'Nothing in the gripper yet.'
  },
  {
    slug: 'diy',
    code: 'DOMAIN 06 · DIY BENCH',
    name: 'DIY Robotics & Experimental Bench Builds',
    shortName: 'DIY',
    overview: 'Personal hardware builds and open bench prototypes will be logged here once active.',
    unstartedCopy: 'The bench is clear. For now.'
  }
];

export const SARISA_UAS_REFERENCE_STACKS: UasReferenceStackOutline[] = [
  {
    id: 'uas-common-core',
    name: 'Common Core',
    status: 'not-started',
    summary: 'Shared coordinate frames, middleware interfaces, and failsafe state conventions — Mission not started.'
  },
  {
    id: 'uas-multi-rotor',
    name: 'Multi-Rotor',
    status: 'not-started',
    summary: 'Hover, waypoint guidance, precision landing, and perception integration — Mission not started.'
  },
  {
    id: 'uas-fixed-wing',
    name: 'Fixed-Wing',
    status: 'not-started',
    summary: 'Cruise navigation and decentralized multi-aircraft formation scaffolding — Mission not started.'
  },
  {
    id: 'uas-vtol',
    name: 'VTOL',
    status: 'not-started',
    summary: 'Vertical-to-cruise transition supervision and recovery logic — Mission not started.'
  },
  {
    id: 'uas-custom-frame',
    name: 'Custom Frame',
    status: 'not-started',
    summary: 'Non-standard airframe control mixing and payload configuration — Mission not started.'
  }
];

export const AUTONOMY_MISSIONS: AutonomyMission[] = [
  {
    slug: 'x-terminator-counter-uas-interception',
    title: 'X-Terminator (IDEX) — Non-Kinetic Counter-UAS',
    domain: 'uas',
    organization: 'Arka Aerospace · Hyderabad',
    affiliationLabel: 'Organization project (worked as Robotics Software Engineer at Arka Aerospace)',
    dates: 'June 2024 – Present · Onsite',
    status: 'flight-demo',
    statusDetail: 'Indian Air Force (IAF) Demo · Jodhpur · Four IDEX Milestones',
    myRole: 'Robotics Software Engineer — Interceptor Autonomy, B-Spline Path Planning & GCS/C2',
    problem:
      'Position an autonomous non-kinetic net-interceptor UAV relative to a live aerial threat using fused radar and optical target cues so net deployment succeeds reliably.',
    whatIDid: [
      'Developed autonomy algorithms for the net interceptor UAV and used B-spline motion planning to position the aircraft relative to the target for net deployment.',
      'Integrated custom AI drone detection and tracking with ASAR radar to identify targets and align them with the net deployment zone.',
      'Built GCS / C2 interfaces for UAV communications, telemetry monitoring, and mission commands.',
      'Completed four IDEX milestones and supported an Indian Air Force demonstration in Jodhpur.'
    ],
    techUsed: [
      'C++',
      'Python',
      'ROS / ROS 2',
      'B-Spline Motion Planning',
      'OpenCV',
      'PyTorch / ONNX Runtime',
      'ASAR Radar',
      'GCS / C2'
    ],
    result:
      'Completed four IDEX program milestones and supported a live Indian Air Force demonstration at Jodhpur.',
    evidenceLinks: [
      { label: 'Domain: Aerial (UAS)', href: '/autonomy/uas/' },
      { label: 'Resume & CV Dossier', href: '/about/' }
    ],
    confidentialityNote:
      'X-Terminator is an Arka Aerospace program. Aircraft platform, radar hardware details, tuning gains, and classified operational parameters remain the property of Arka Aerospace; only public resume-level engineering scope is shown here.',
    featuredOnHome: true,
    pipeline: {
      sense: ['Optical Camera Feed', 'ASAR Radar Tracks', 'IMU & Telemetry'],
      estimate: ['AI Drone Detection & Tracking', 'Radar–Vision Alignment'],
      plan: ['Relative Interceptor Positioning', 'B-Spline Trajectory Planner'],
      act: ['GCS / C2 Mission Commands', 'Net Deployment Zone Alignment']
    }
  },
  {
    slug: 'elastic-copter-moving-deck-precision-landing',
    title: 'Elastic Copter (IDEX) — Configurable UAS & Precision Landing',
    domain: 'uas',
    organization: 'Arka Aerospace · Hyderabad',
    affiliationLabel: 'Organization project (worked as Robotics Software Engineer at Arka Aerospace)',
    dates: 'June 2024 – Present · Onsite',
    status: 'flight-demo',
    statusDetail: 'Demonstrated to the Indian Navy (IDEX)',
    myRole: 'Robotics Software Engineer — Fixed/Moving Precision Landing & Onboard AI Detection',
    problem:
      'Execute reliable autonomous landing on both stationary sites and moving vehicles while running onboard multi-class visual detection across dynamic flight scenes.',
    whatIDid: [
      'Developed precision landing autonomy supporting both fixed landing sites and moving vehicles.',
      'Trained and integrated an onboard AI vision detector for people, cars, and drones.',
      'Connected vision inference outputs cleanly to onboard autonomy modes and validated full system recovery.'
    ],
    techUsed: [
      'C++',
      'Python',
      'ROS / ROS 2',
      'OpenCV',
      'GPU-Accelerated Vision',
      'PyTorch / ONNX Runtime',
      'GStreamer / FFmpeg'
    ],
    result: 'Successfully demonstrated configurable precision landing and onboard detection to the Indian Navy.',
    evidenceLinks: [
      { label: 'Domain: Aerial (UAS)', href: '/autonomy/uas/' },
      { label: 'Services: Precision Landing', href: '/freelance/#precision-landing' }
    ],
    confidentialityNote:
      'Elastic Copter is an Arka Aerospace program. Airframe design, training datasets, and naval test parameters belong to Arka Aerospace and are omitted to respect client and program confidentiality.',
    featuredOnHome: true,
    pipeline: {
      sense: ['Onboard Optical Camera', 'LiDAR / IMU Drivers', 'Platform State'],
      estimate: ['People / Car / Drone AI Detector', 'Relative Pad Offset Estimate'],
      plan: ['Fixed & Moving-Vehicle Approach', 'Closed-Loop Descent Guidance'],
      act: ['Autonomy Flight Controller Bridge', 'Terminal Precision Touchdown']
    }
  },
  {
    slug: 'skye-air-bvlos-delivery-docking',
    title: 'Enterprise BVLOS Delivery, 4G Telemetry & Smart Docking',
    domain: 'uas',
    organization: 'Skye Air Mobility · Gurugram',
    affiliationLabel: 'Organization project (worked as UAS Research & Development Engineer at Skye Air Mobility)',
    dates: 'March 2023 – June 2024 · Onsite',
    status: 'field-tested',
    statusDetail: 'Enterprise Field Operations · Precision Hover, 4G & Cargo Docking',
    myRole: 'UAS Research and Development Engineer — Hover, Landing, 4G Link & Autonomous Docking',
    problem:
      'Deliver parcels autonomously beyond visual line of sight with dependable precision hover, continuous cellular telemetry, and automated cargo-bay storage.',
    whatIDid: [
      'Developed precision-landing and hovering features for autonomous UAS delivery operations.',
      'Developed a 4G communication module for continuous UAS connectivity integrated with AWS IoT telemetry.',
      'Engineered an autonomous docking system for secure delivery-box storage.',
      'Collaborated with cross-functional hardware and software teams to improve product quality, reduce manufacturing costs, and deliver concurrent milestones on schedule.'
    ],
    techUsed: ['Python', 'ArduPilot', 'DroneKit', 'AWS IoT', 'OpenCV', '4G Telemetry'],
    result:
      'Delivered field-tested hover, precision landing, continuous 4G telemetry connectivity, and smart parcel-box docking systems across delivery aircraft.',
    evidenceLinks: [
      { label: 'Domain: Aerial (UAS)', href: '/autonomy/uas/' },
      { label: 'Resume & CV Dossier', href: '/about/' }
    ],
    confidentialityNote:
      'Developed as UAS Research and Development Engineer at Skye Air Mobility. Commercial airframe blueprints, dock mechanical CAD, and proprietary fleet operations remain Skye Air Mobility IP.',
    featuredOnHome: true,
    pipeline: {
      sense: ['Vision Pad Sensor', 'ArduPilot State Stream', '4G Link Telemetry'],
      estimate: ['Hover Drift & Offset Estimate', 'AWS IoT Connection Monitor'],
      plan: ['Approach & Hover Stabilization', 'Dock Alignment Sequence'],
      act: ['DroneKit / ArduPilot Control', 'Autonomous Delivery-Box Latch']
    }
  },
  {
    slug: 'operation-sindoor-uav-swarm',
    title: 'Operation Sindoor — Multi-UAV Swarm Trajectories',
    domain: 'uas',
    organization: 'Arka Aerospace · Hyderabad',
    affiliationLabel: 'Organization project (worked as Robotics Software Engineer at Arka Aerospace)',
    dates: 'June 2024 – Present · Onsite',
    status: 'simulation',
    statusDetail: 'Validated in Simulation · Indian Army Mission Scenarios',
    myRole: 'Robotics Software Engineer — Multi-UAV Trajectory & Formation Autonomy',
    problem:
      'Coordinate multi-aircraft trajectories and formation patterns tailored to tactical Indian Army mission scenarios before field commitment.',
    whatIDid: [
      'Developed and tested multi-UAV trajectories and formation patterns for Indian Army mission scenarios.',
      'Validated inter-aircraft coordination and timing end-to-end inside simulation.'
    ],
    techUsed: ['C++', 'Python', 'ROS / ROS 2', 'Gazebo / Ignition', 'B-Spline Motion Planning', 'SITL Simulation'],
    result: 'Validated coordinated multi-UAV formation execution in simulation across test scenarios.',
    evidenceLinks: [
      { label: 'Domain: Aerial (UAS)', href: '/autonomy/uas/' },
      { label: 'All Missions', href: '/missions/' }
    ],
    confidentialityNote:
      'Arka Aerospace engineering program. Tactical scenarios, mission geometries, and internal swarm parameters are confidential to Arka Aerospace and defense stakeholders.',
    pipeline: {
      sense: ['Simulated Swarm States', 'Mission Formation Inputs'],
      estimate: ['Relative Agent Spacing', 'Formation Error Bounds'],
      plan: ['Multi-UAV B-Spline Trajectories', 'Formation Geometry Selector'],
      act: ['Simulated Flight Controllers', 'Coordinated Group Maneuvers']
    }
  },
  {
    slug: 'decentralized-fixed-wing-swarm-coordination',
    title: 'Fixed-Wing UAV — Decentralized Swarm Coordination',
    domain: 'uas',
    organization: 'Arka Aerospace · Hyderabad',
    affiliationLabel: 'Organization project (worked as Robotics Software Engineer at Arka Aerospace)',
    dates: 'June 2024 – Present · Onsite',
    status: 'simulation',
    statusDetail: 'Validated in Simulation · Dynamic Join/Leave & Collision Avoidance',
    myRole: 'Robotics Software Engineer — Decentralized Fixed-Wing Swarm & Avoidance',
    problem:
      'Coordinate fixed-wing aircraft in a swarm without centralized dependency while handling dynamic aircraft joining/leaving and collision avoidance.',
    whatIDid: [
      'Developed decentralized fixed-wing swarm coordination supporting configurable formations.',
      'Implemented dynamic UAV addition and removal during formation flight along with active collision avoidance.'
    ],
    techUsed: ['C++', 'Python', 'ROS / ROS 2', 'Gazebo / Ignition', 'Isaac Sim', 'EKF / UKF Estimation'],
    result: 'Validated configurable fixed-wing formations, dynamic UAV addition/removal, and collision avoidance in simulation.',
    evidenceLinks: [
      { label: 'Domain: Aerial (UAS)', href: '/autonomy/uas/' },
      { label: 'All Missions', href: '/missions/' }
    ],
    confidentialityNote:
      'Arka Aerospace R&D program. Aircraft airspeed envelopes, inter-agent radio protocols, and internal control gains remain proprietary to Arka Aerospace.',
    pipeline: {
      sense: ['Local Peer State Exchange', 'Fixed-Wing Airframe Telemetry'],
      estimate: ['Neighbor Track Prediction', 'Decentralized Formation Frame'],
      plan: ['Configurable Formation Solver', 'Dynamic Add/Remove & Avoidance'],
      act: ['Fixed-Wing Guidance Setpoints', 'Safe Deconflicted Cruise']
    }
  },
  {
    slug: 'sae-india-autonom-2021-agv',
    title: 'Autonomous Passenger Car Simulation — SAE INDIA AUTONOM 2021',
    domain: 'agv',
    organization: 'GNA Autoignite · GNA University, Phagwara',
    affiliationLabel: 'Student competition project (Team Vice Captain, 10-member GNA Autoignite team)',
    dates: 'October 2021 – July 2022 · Onsite',
    status: 'simulation',
    statusDetail: 'Round 3 Finalist · All-India Rank 4 (SAE INDIA AUTONOM 2021)',
    myRole: 'Team Vice Captain (10 members) — IPG CarMaker Scenarios & Sensor Fusion Models',
    problem:
      'Build from-scratch sensor-fusion pipelines and real-time simulation scenarios reflecting heterogeneous Indian road traffic for SAE INDIA AUTONOM 2021.',
    whatIDid: [
      'Contributed to an autonomous car for Indian driving conditions using IPG CarMaker, developing real-time road scenarios and sensor-fusion models from scratch.',
      'Led coordination and project management for the 10-member GNA Autoignite team as Vice Captain across Round 3 milestones.'
    ],
    techUsed: ['IPG CarMaker', 'C++', 'Python', 'Sensor Fusion Models', 'Real-Time Simulation'],
    result: 'Advanced to Round 3 and placed 4th nationally (AIR 4) at SAE INDIA AUTONOM 2021.',
    evidenceLinks: [
      { label: 'Domain: Ground (AGV)', href: '/autonomy/agv/' },
      { label: 'Resume & CV Dossier', href: '/about/' }
    ],
    confidentialityNote:
      'Academic competition vehicle model developed by Team GNA Autoignite at GNA University using licensed IPG CarMaker simulation software for SAE INDIA AUTONOM 2021.',
    pipeline: {
      sense: ['CarMaker Camera & Radar Bus', 'Indian Road Traffic Actors'],
      estimate: ['Custom From-Scratch Sensor Fusion', 'Ego & Obstacle State Estimate'],
      plan: ['Lane & Traffic Behavior Logic', 'Path & Speed Command Generator'],
      act: ['IPG CarMaker Vehicle Dynamics', 'Real-Time Scenario Validation']
    }
  }
];

export function getMissionsByDomain(domain: DomainSlug): AutonomyMission[] {
  return AUTONOMY_MISSIONS.filter((mission) => mission.domain === domain);
}

export function getDomainStatus(domain: DomainSlug): AutonomyStatus {
  const domainMissions = getMissionsByDomain(domain);
  if (domainMissions.length === 0) return 'not-started';
  return domainMissions.reduce<AutonomyStatus>((best, cur) => {
    return STATUS_RANK[cur.status] > STATUS_RANK[best] ? cur.status : best;
  }, 'not-started');
}

export function getDomainWithComputedStatus(domain: DomainDefinition) {
  const missions = getMissionsByDomain(domain.slug);
  const status = getDomainStatus(domain.slug);
  return {
    ...domain,
    status,
    statusLabel: STATUS_LABELS[status],
    missionCount: missions.length,
    missions,
    referenceStacks: domain.slug === 'uas' ? SARISA_UAS_REFERENCE_STACKS : []
  };
}

export function getAllDomainsWithStatus() {
  return DOMAINS.map(getDomainWithComputedStatus);
}

export function getMissionBySlug(slug: string): AutonomyMission | undefined {
  return AUTONOMY_MISSIONS.find((mission) => mission.slug === slug);
}

export function getFeaturedMissions(): AutonomyMission[] {
  return AUTONOMY_MISSIONS.filter((mission) => mission.featuredOnHome);
}
