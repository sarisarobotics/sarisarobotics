import type { DomainGroup } from '../types/robotics';

export type AudienceFilter = 'learning_path' | 'production_ref' | 'both';

export interface DomainBook {
  title: string;
  authors: string;
  accessType: 'Free Open Text' | 'Open PDF / Companion' | 'Publisher Edition';
  audience: AudienceFilter;
  url?: string;
  companionUrl?: string;
  companionLabel?: string;
  note: string;
}

export interface DomainFailureMode {
  title: string;
  audience: AudienceFilter;
  symptom: string;
  rootCause: string;
  mitigation: string;
}

export interface DomainCourse {
  title: string;
  institution: string;
  instructor: string;
  audience: AudienceFilter;
  url: string;
  note: string;
}

export interface DomainDeployment {
  organization: string;
  system: string;
  environment: string;
  specs: string;
  evidenceLabel: 'Audited Deployment' | 'Verified Deployment' | 'Audited Disclosure' | 'Vendor Claim';
  audience: AudienceFilter;
  note: string;
}

export interface DomainFeed {
  name: string;
  kind: 'Conference' | 'Weekly Digest' | 'Journalism' | 'Preprints' | 'Standards';
  cadence: string;
  url: string;
  note: string;
}

export interface DomainWorkbenchLink {
  label: string;
  href: string;
  purpose: string;
}

export interface DomainHardwareEnvelope {
  compute: string;
  power: string;
  comms: string;
  sensors: string;
  bomTiers: {
    hobby: string;
    research: string;
    production: string;
  };
}

export interface DomainProductionPipeline {
  title: string;
  nodes: Array<{
    step: string;
    stack: string;
    protocol: string;
  }>;
  constraints: string[];
}

export interface PhysicalDomainSpec {
  slug: Exclude<DomainGroup, 'core-stack'>;
  name: string;
  shortLabel: string;
  code: string;
  depthTier: 'flagship_deep' | 'reference_blueprint';
  flagshipMiddleware: string;
  productionExample: string;
  tagline: string;
  deck: string;
  nonRosReality: string;
  frameConvention: string;
  controlRates: string;
  exploreFilterHref: string;
  legacyHubHref?: string;
  legacyHubLabel?: string;
  hardwareEnvelope: DomainHardwareEnvelope;
  productionPipeline: DomainProductionPipeline;
  primer: {
    overview: string;
    physicsFocus: string[];
  };
  failureModes: DomainFailureMode[];
  books: DomainBook[];
  nativeResourceSlugs: string[];
  crossCuttingResourceSlugs: string[];
  courses: DomainCourse[];
  deployments: DomainDeployment[];
  feeds: DomainFeed[];
  workbenchLinks: DomainWorkbenchLink[];
}

export const CORE_STACK_SLUGS = [
  'uas-common-core',
  'px4-autopilot',
  'ardupilot',
  'ros2',
  'gazebo-sim'
];

export const PHYSICAL_DOMAINS: PhysicalDomainSpec[] = [
  {
    slug: 'air',
    name: 'Aerial Robotics & Autonomous UAS',
    shortLabel: 'Air · UAS Autonomy',
    code: 'MULTIROTOR · FIXED-WING · VTOL · CUSTOM FRAME',
    depthTier: 'flagship_deep',
    flagshipMiddleware: 'SARISA UAS Stack · PX4 uXRCE-DDS · ArduPilot MAVROS',
    productionExample: 'Commercial BVLOS inspection, corridor survey, VTOL logistics & GNSS-denied flight',
    tagline: 'Commercial UAS autonomy stacks for multirotor, fixed-wing corridor, hybrid VTOL, and custom airframes.',
    deck: 'Flagship Aerial Blueprint: Aerospace NED/ENU isolation via UAS_Common_Core, VTOL transition safety state machines, Dubins fixed-wing planning, and control allocation.',
    nonRosReality:
      'Inner-loop stabilization and EKF2/EKF3 run natively on microcontroller flight controllers (NuttX/ChibiOS); companion autonomy executes mission planning and offboard trajectories over uXRCE-DDS or MAVROS.',
    frameConvention: 'Autopilot NED / FRD <-> uas_flight_bridge <-> ROS 2 REP-105 ENU / FLU',
    controlRates: '400–1,000 Hz inner attitude loop · 50–100 Hz companion offboard trajectory',
    exploreFilterHref: '/explore/',
    legacyHubHref: '/aerial-robotics/',
    legacyHubLabel: 'SARISA UAS Stack Hub',
    hardwareEnvelope: {
      compute: 'Pixhawk 6X FCU + NVIDIA Jetson Orin NX / CM4 companion via Ethernet uXRCE-DDS',
      power: '6S–12S LiPo / Li-Ion packs; minimum >= 2.0:1 hover thrust-to-weight safety margin',
      comms: 'MAVLink2 telemetry link + hardware RC safety override + encrypted BVLOS link',
      sensors: 'Vibration-isolated IMUs + Pitot airspeed (FW/VTOL) + Downward rangefinder + Global-Shutter Stereo VIO',
      bomTiers: {
        hobby: '$550–$1,200 (Quad evaluation kit + Gazebo SITL Docker rig)',
        research: '$3,200–$8,000 (Commercial airframe + Jetson Orin NX + Stereo/Depth + RTK GNSS)',
        production: '$20,000–$95,000+ (Industrial VTOL/FW inspection fleet + dual-redundant flight avionics)'
      }
    },
    productionPipeline: {
      title: 'SARISA Aerial Autonomy Signal Chain (UAS_Common_Core -> Airframe Stack)',
      nodes: [
        { step: 'Flight Controller', stack: 'PX4 EKF2 / ArduPilot EKF3', protocol: '1,000 Hz DShot + RC Failsafe' },
        { step: 'uas_flight_bridge', stack: 'UAS_Common_Core Boundary', protocol: 'NED/FRD <-> ENU/FLU Isolation' },
        { step: 'Vehicle Autonomy', stack: 'Multi-Rotor / FW / VTOL / Custom', protocol: '50–100 Hz Offboard Trajectory' },
        { step: 'SITL & Verification', stack: 'Gazebo + Workbench Calculators', protocol: 'Static -> SIL -> Bench -> Flight' }
      ],
      constraints: [
        'Keep all NED <-> ENU frame transformations isolated exclusively inside uas_flight_bridge.',
        'Validate VTOL transition airspeed (15 m/s) and fixed-wing stall floors (11 m/s) in SITL before flight hardware.'
      ]
    },
    primer: {
      overview:
        'SARISA Robotics engineers commercial autonomy software tailored to real UAV envelopes: deterministic frame bridging, battery & geofence failsafe arbitration, fixed-wing Dubins L1/TECS navigation, VTOL transition safety state machines, and custom-airframe mixer allocation.',
      physicsFocus: [
        'Thrust-to-weight sizing (>= 2.0:1 hover margin), hover throttle reserve, and voltage sag budgets.',
        'Clean coordinate boundary separation: autopilot NED/FRD versus ROS 2 ENU/FLU kinematics.',
        'Airframe-specific safety guards: VTOL timeout abort to hover, fixed-wing stall floors, and tethered experimental clamps.'
      ]
    },
    failureModes: [
      {
        title: 'NED vs. ENU coordinate inversion on offboard takeoffs',
        audience: 'both',
        symptom: 'Companion node commands a climb and the UAV flips or accelerates downward into terrain.',
        rootCause: 'Mixing ENU (+Z up) coordinates directly into PX4/ArduPilot NED (+Z down) topics without boundary transforms.',
        mitigation: 'Route every command through UAS_Common_Core uas_flight_bridge and pre-check quaternion signs in SARISA Workbench.'
      },
      {
        title: 'Unbounded VTOL forward-transition stall',
        audience: 'production_ref',
        symptom: 'Quadplane drops altitude rapidly when lift motors disarm before sufficient forward airspeed builds.',
        rootCause: 'Missing pitot airspeed gate or missing back-transition timeout abort logic.',
        mitigation: 'Enforce >= 20 m altitude floor, 15.0 m/s transition airspeed interlock, and 12 s timeout hover abort in UAS_Vtol_Autonomy_Stack.'
      },
      {
        title: 'Custom airframe mixer saturation & inertia mismatch',
        audience: 'production_ref',
        symptom: 'Coaxial or 6-actuator custom frames oscillate violently in pitch/roll during initial hover.',
        rootCause: 'CAD inertia diagonals or arbitrary thrust coefficients diverge from actual bench ESC thrust curves.',
        mitigation: 'Validate URDF tensors via Workbench URDF Validator and enforce 10m/20deg tethered clamps in UAS_Custom_Frame_Autonomy_Stack.'
      }
    ],
    books: [
      {
        title: 'Small Unmanned Aircraft: Theory and Practice',
        authors: 'Randal W. Beard & Timothy W. McLain',
        accessType: 'Publisher Edition',
        audience: 'both',
        url: 'https://press.princeton.edu/books/hardcover/9780691149219/small-unmanned-aircraft',
        companionUrl: 'https://github.com/randybeard/uavbook',
        companionLabel: 'Companion Reference Code',
        note: 'Core textbook reference covering fixed-wing dynamics, Dubins corridors, vector-field following, and EKF guidance.'
      }
    ],
    nativeResourceSlugs: [
      'uas-common-core',
      'uas-multirotor-autonomy-stack',
      'uas-fixed-wing-autonomy-stack',
      'uas-vtol-autonomy-stack',
      'uas-custom-frame-autonomy-stack'
    ],
    crossCuttingResourceSlugs: ['px4-autopilot', 'ardupilot', 'ros2', 'px4-ros-com', 'mavsdk', 'mavros', 'gazebo-sim'],
    courses: [
      {
        title: 'PX4 Official Offboard & uXRCE-DDS Engineering Docs',
        institution: 'Dronecode PX4',
        instructor: 'PX4 Engineering',
        audience: 'both',
        url: 'https://docs.px4.io/main/en/',
        note: 'Runtime interface specifications for uXRCE-DDS topics, EKF2 external vision, and failsafe parameters.'
      }
    ],
    deployments: [
      {
        organization: 'Commercial Multi-Rotor Inspection',
        system: 'UAS_Multi_Rotor + VINS & Precision Landing',
        environment: 'GPS-denied industrial structures, substations & indoor corridors',
        specs: '8.0 m/s cruise envelope · 1.5 m obstacle clearance · AprilTag recovery',
        evidenceLabel: 'Verified Deployment',
        audience: 'both',
        note: 'Combines stereo VIO localization, obstacle field avoidance, and precision pad recovery.'
      },
      {
        organization: 'Long-Range VTOL & Fixed-Wing Corridors',
        system: 'UAS_Vtol & UAS_Fixed_Wing Autonomy Suites',
        environment: 'BVLOS pipeline, mapping & maritime perimeter corridors',
        specs: '15 m/s transition gate · 18–20 m/s cruise · 6.0 deg approach glide slope',
        evidenceLabel: 'Verified Deployment',
        audience: 'production_ref',
        note: 'Hybrid vertical launch/land combined with wind-aware Dubins wing cruise efficiency.'
      }
    ],
    feeds: [
      {
        name: 'SARISA Engineering Blog & Build Series',
        kind: 'Standards',
        cadence: 'Ongoing project walkthroughs',
        url: 'https://sarisarobotics.pages.dev/blog/',
        note: 'Step-by-step how-to technical blogs covering every SARISA UAS autonomy stack.'
      }
    ],
    workbenchLinks: [
      { label: 'UAV Thrust & Flight Endurance', href: '/workbench/?tool=uav', purpose: 'Check thrust-to-weight >= 2.0:1 & flight time' },
      { label: 'NED <-> ENU Frame Converter', href: '/workbench/?tool=quaternion&preset=ned-enu', purpose: 'Verify autopilot NED to ROS 2 ENU transforms' },
      { label: 'Sensor & Rosbag Sizing', href: '/workbench/?tool=bandwidth', purpose: 'Size VIO + EO/IR payload bandwidth & MCAP storage' }
    ]
  }
];

export function getPhysicalDomainBySlug(slug: string): PhysicalDomainSpec | undefined {
  return PHYSICAL_DOMAINS.find((d) => d.slug === slug);
}
