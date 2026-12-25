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
  'ros2',
  'pinocchio',
  'gtsam',
  'mujoco',
  'plotjuggler',
  'foxglove-mcap',
  'isaac-lab',
  'lerobot'
];

export const PHYSICAL_DOMAINS: PhysicalDomainSpec[] = [
  {
    slug: 'ground',
    name: 'Ground Robotics',
    shortLabel: 'Ground',
    code: 'UGV · AMR · AV',
    depthTier: 'flagship_deep',
    flagshipMiddleware: 'ROS 2 Lyrical / Jazzy · Nav2',
    productionExample: 'Amazon Proteus, Locus Origin, OTTO 1500 AMRs',
    tagline: 'Wheeled mobile robots, warehouse AMRs, off-road UGVs, and autonomous vehicles.',
    deck: 'Flagship Deep Blueprint: Canonical textbooks, version-checked Nav2 & Autoware stacks, BOM tiers, MCAP production pipelines, and wheel-slip failure modes.',
    nonRosReality: 'Production AV and agricultural stacks often bypass ROS nodes for zero-copy IPC, CycloneDDS/Zenoh, or real-time RTOS telemetry.',
    frameConvention: 'ROS REP-103 / REP-105 ENU (map -> odom -> base_link)',
    controlRates: '20–50 Hz local planner · 100–500 Hz wheel odometry',
    exploreFilterHref: '/explore/?domain=mobile_robotics',
    hardwareEnvelope: {
      compute: 'Raspberry Pi 5 / Intel NUC (ROS 2) to Jetson Orin NX / AGX (3D VSLAM + perception)',
      power: '24V / 48V LiFePO4 packs (400 Wh – 2.5 kWh); auto-docking contact plates',
      comms: 'Enterprise Wi-Fi 6/6E roaming via rmw_zenoh_cpp router + CANopen / EtherCAT motor bus',
      sensors: '2D/3D LiDAR + Wheel Quadrature Encoders + 6-axis IMU + Downward Depth Cameras',
      bomTiers: {
        hobby: '$350–$900 (Linorobot2 / TurtleBot-class Pi 5 + 2D LiDAR + differential gearmotors)',
        research: '$3,500–$12,000 (TurtleBot 4 / Clearpath Husky class + Orin Nano + D455 + 3D LiDAR)',
        production: '$25,000–$85,000 (ISO 3691-4 safety PLd LiDARs, CANopen servo drives, IP65 chassis)'
      }
    },
    productionPipeline: {
      title: 'Production Fleet AMR Architecture (ROS 2 + MCAP Ring Buffer)',
      nodes: [
        { step: 'Sensors & Wheel Bus', stack: '2D/3D LiDAR + IMU + CANopen', protocol: '100 Hz /scan · /imu · /odom' },
        { step: 'Edge Compute', stack: 'ros2_control + EKF + STVL Nav2', protocol: '50 Hz MPPI /map->odom->base' },
        { step: 'Health & Watchdogs', stack: 'Lifecycle Manager + Hardware E-Stop', protocol: 'ROS 2 Lifecycle + Safety PLd' },
        { step: 'Telemetry Ring Buffer', stack: 'Local MCAP + Foxglove over VPN', protocol: 'rmw_zenoh_cpp / WebSocket' }
      ],
      constraints: [
        'Use Best-Effort QoS + Zenoh router across Wi-Fi roaming cells to eliminate FastDDS discovery storms.',
        'Record 60-second circular MCAP slices locally so black-box collision post-mortems never depend on Wi-Fi.'
      ]
    },
    primer: {
      overview:
        'Ground mobility spans differential-drive warehouse AMRs, omnidirectional shop-floor platforms, Ackermann autonomous road vehicles, and RTK-guided field tractors. Unlike unconstrained 3D flight, ground systems rely heavily on contact kinematics, non-holonomic constraints, costmap inflation geometry, and fused wheel-IMU odometry to survive reflective floors, dynamic crowds, and outdoor terrain.',
      physicsFocus: [
        'Non-holonomic kinematics (differential drive, tricycle, Ackermann Steering & bicycle models) with slip-angle sensitivity.',
        'Transform tree discipline: map -> odom -> base_link separating discrete loop-closure jumps from continuous smooth local odometry.',
        '2D/3D costmap layering balancing static occupancy maps, voxel clearing sensors, and dynamic social/forklift obstacles.'
      ]
    },
    failureModes: [
      {
        title: 'Wheel-slip & caster-scrubbing odometry drift',
        audience: 'both',
        symptom: 'Robot pose rotates or overshoots on wet concrete, dock plates, or carpeted transitions even when wheel encoders report clean ticks.',
        rootCause: 'Pure wheel encoders observe motor shaft angles, not ground traction. Payload shifts change effective wheel radius and lateral scrub.',
        mitigation: 'Fuse wheel odometry with a yaw-rate IMU via Extended Kalman Filter (robot_localization) and scan-matching LiDAR odometry (KISS-ICP / slam_toolbox).'
      },
      {
        title: 'Planar 2D LiDAR blind spots (forklift tines & glass)',
        audience: 'production_ref',
        symptom: 'AMRs collide with low pallets, protruding forklift forks at 30 cm height, or glass partitions invisible to a single horizontal 2D scanner.',
        rootCause: 'Single-plane 2D scans slice one horizontal plane and drop specular reflections on glass.',
        mitigation: 'Mount downward-tilted depth cameras or 3D solid-state LiDARs feeding Spatio-Temporal Voxel Layer (STVL) costmap clearing observations.'
      },
      {
        title: 'Humble -> Jazzy ros2_control latency regressions',
        audience: 'production_ref',
        symptom: 'Following ROS 2 distro guides blindly produces CPU spikes or 10x controller update jitter after migrating hardware interfaces.',
        rootCause: 'Default realtime executor scheduling, QoS durability defaults, and hardware component lifecycle hooks differ across Humble, Jazzy, and Lyrical.',
        mitigation: 'Pin exact distro versions in CI, enforce isolated RT threads for controller_manager, and validate timing with PlotJuggler MCAP logs.'
      }
    ],
    books: [
      {
        title: 'Probabilistic Robotics',
        authors: 'Sebastian Thrun, Wolfram Burgard, Dieter Fox',
        accessType: 'Publisher Edition',
        audience: 'both',
        url: 'https://mitpress.mit.edu/9780262201629/probabilistic-robotics/',
        note: 'Foundational Bayes filter, EKF, particle filter (AMCL), and GraphSLAM mathematical reference.'
      },
      {
        title: 'State Estimation for Robotics',
        authors: 'Timothy D. Barfoot',
        accessType: 'Open PDF / Companion',
        audience: 'production_ref',
        url: 'https://asrl.utias.utoronto.ca/~tdb/bib/barfoot_ser17.pdf',
        note: 'Modern Lie-group SO(3)/SE(3) batch estimation and sliding-window filter formulations used in production SLAM.'
      },
      {
        title: 'Introduction to Autonomous Mobile Robots',
        authors: 'Roland Siegwart, Illah R. Nourbakhsh, Davide Scaramuzza',
        accessType: 'Publisher Edition',
        audience: 'learning_path',
        url: 'https://mitpress.mit.edu/9780262015356/introduction-to-autonomous-mobile-robots/',
        note: 'Accessible introduction to wheel kinematics, sensors, localization, and cognitive navigation.'
      }
    ],
    nativeResourceSlugs: [
      'nav2',
      'slam-toolbox',
      'robot-localization',
      'turtlebot-4',
      'autoware',
      'linorobot2',
      'spatio-temporal-voxel-layer',
      'agopengps',
      'openpilot'
    ],
    crossCuttingResourceSlugs: ['gtsam', 'kiss-icp', 'ros2-control', 'plotjuggler', 'gazebo-sim', 'foxglove-mcap'],
    courses: [
      {
        title: 'CSC477 — Introduction to Mobile Robotics (Fall 2026)',
        institution: 'University of Toronto',
        instructor: 'Prof. Florian Shkurti',
        audience: 'learning_path',
        url: 'https://csc477.github.io/2026F_website/',
        note: 'Current 2026 syllabus covering wheel kinematics, EKF localization, occupancy mapping, and path planning.'
      },
      {
        title: 'Robot Mapping & Photogrammetry Lectures',
        institution: 'University of Bonn',
        instructor: 'Prof. Cyrill Stachniss',
        audience: 'both',
        url: 'https://www.ipb.uni-bonn.de/teaching/',
        note: 'Gold-standard video lectures on EKF SLAM, FastSLAM, Least-Squares Graph SLAM, and ICP scan registration.'
      },
      {
        title: 'Autonomous Mobile Robots',
        institution: 'ETH Zurich ASL',
        instructor: 'Prof. Roland Siegwart & Margarita Chli',
        audience: 'learning_path',
        url: 'https://asl.ethz.ch/education/lectures/autonomous_mobile_robots.html',
        note: 'Classic university curriculum aligning theory with hardware lab assignments.'
      }
    ],
    deployments: [
      {
        organization: 'Amazon Robotics',
        system: 'Proteus, Hercules & Sequoia Fulfillment AMRs',
        environment: 'Fulfillment centers globally',
        specs: '1,000,000+ mobile robots operating across fulfillment networks',
        evidenceLabel: 'Audited Deployment',
        audience: 'production_ref',
        note: 'Uses fiducial + depth-vision safety fields, centralized fleet orchestration, and strict dynamic right-of-way arbitration.'
      },
      {
        organization: 'Locus Robotics',
        system: 'Locus Origin & Vector AMRs',
        environment: '3PL & retail distribution warehouses (350+ sites)',
        specs: 'Billions of collaborative human-robot picks logged at commercial sites',
        evidenceLabel: 'Verified Deployment',
        audience: 'production_ref',
        note: 'Multi-agent warehouse optimization integrated directly with enterprise WMS pick workflows.'
      },
      {
        organization: 'OTTO Motors / Rockwell Automation & Seegrid',
        system: 'Heavy Payload Industrial AMRs (OTTO 1500 / Palion)',
        environment: 'Automotive & Tier-1 manufacturing lines',
        specs: '1,500+ kg pallet & tugger payloads on shared factory aisles',
        evidenceLabel: 'Verified Deployment',
        audience: 'both',
        note: 'ISO 3691-4 safety-rated LiDAR fields paired with multi-floor traffic management.'
      }
    ],
    feeds: [
      {
        name: 'Weekly Robotics',
        kind: 'Weekly Digest',
        cadence: 'Weekly newsletter',
        url: 'https://www.weeklyrobotics.com/',
        note: 'Practitioner-curated open-source repositories, field deployments, and hardware breakdowns.'
      },
      {
        name: 'IEEE ICRA Conferences',
        kind: 'Conference',
        cadence: 'Annual (Spring)',
        url: 'https://www.ieee-ras.org/conferences-workshops/fully-sponsored/icra',
        note: 'Primary venue for mobile navigation, SLAM benchmarks, and off-road autonomy papers.'
      },
      {
        name: 'IEEE Spectrum Robotics',
        kind: 'Journalism',
        cadence: 'Ongoing technical features',
        url: 'https://spectrum.ieee.org/topic/robotics/',
        note: 'Deep-dive hardware and field engineering coverage across AMRs and autonomous vehicles.'
      }
    ],
    workbenchLinks: [
      { label: 'Diff-Drive Kinematics', href: '/workbench/?tool=diffdrive', purpose: 'Compute wheel RPM limits and turn radii' },
      { label: 'Nav2 Costmap Helper', href: '/workbench/?tool=costmap', purpose: 'Tune circumscribed & inflation radii' },
      { label: 'TF2 Frame Tree Inspector', href: '/workbench/?tool=tftree', purpose: 'Validate REP-105 map->odom->base_link transforms' }
    ]
  },
  {
    slug: 'air',
    name: 'Aerial Robotics',
    shortLabel: 'Air',
    code: 'UAV · VTOL · eVTOL',
    depthTier: 'reference_blueprint',
    flagshipMiddleware: 'PX4 BSD-3 · ArduPilot GPL-3',
    productionExample: 'Zipline Platform 2, Alphabet Wing, Skydio X10',
    tagline: 'Multirotors, fixed-wing aircraft, autonomous VTOLs, and GPS-denied swarms.',
    deck: 'Reference Blueprint: PX4 vs. ArduPilot licensing clarity, aerospace NED frame transformations, VIO drift mitigation, and SITL workflows.',
    nonRosReality: 'Core inner-loop attitude and EKF2/EKF3 state estimation run natively on PX4 (BSD-3-Clause) or ArduPilot (GPL-3.0) firmware on STM32/NuttX/ChibiOS—NOT inside ROS nodes.',
    frameConvention: 'MAVLink Aerospace NED (North-East-Down) <-> ROS REP-103 ENU',
    controlRates: '400–1,000 Hz inner attitude loop · 50–100 Hz offboard trajectory',
    exploreFilterHref: '/explore/?domain=aerial_robotics',
    legacyHubHref: '/aerial-robotics/',
    legacyHubLabel: 'Aerial Category Directory',
    hardwareEnvelope: {
      compute: 'STM32H753 Pixhawk 6X FCU + Jetson Orin NX / CM4 companion via 100M Ethernet uXRCE-DDS',
      power: '6S–12S LiPo / Li-Ion (100–800 Wh); strict >= 2.0:1 thrust-to-weight safety margin',
      comms: 'MAVLink2 telemetry radio (915 MHz / 2.4 GHz) + RC safety override + LTE/5G BVLOS link',
      sensors: 'Triple vibration-isolated IMUs + Barometer + GNSS/RTK + Global-Shutter Stereo VIO',
      bomTiers: {
        hobby: '$450–$1,100 (Holybro X500 + Pixhawk 6C + ELRS RC + Gazebo SITL rig)',
        research: '$2,800–$7,500 (Carbon quad/hex + Pixhawk 6X + Jetson Orin NX + Stereo/Livox Mid-360)',
        production: '$18,000–$90,000+ (NDAA-compliant Blue UAS avionics, parachute safety, BVLOS ADS-B)'
      }
    },
    productionPipeline: {
      title: 'Offboard UAV Companion Pipeline (PX4 + uXRCE-DDS)',
      nodes: [
        { step: 'Pixhawk 6X FCU', stack: 'PX4 EKF2 + Rate/Attitude Control', protocol: '1000 Hz DShot / NuttX RTOS' },
        { step: 'Ethernet DDS Link', stack: 'MicroXRCEAgent · Frame Transform', protocol: 'uXRCE-DDS (NED <-> ENU)' },
        { step: 'Companion Jetson', stack: 'VINS-Fusion / OpenVINS + EGO-Planner', protocol: '50 Hz TrajectorySetpoint' },
        { step: 'Safety & Replay', stack: 'RC Geofence Failsafe + ULog / MCAP', protocol: 'PlotJuggler ULog Review' }
      ],
      constraints: [
        'Never stream companion VIO over slow 57600 baud telemetry UART; use 100M Ethernet uXRCE-DDS or dedicated high-baud UART.',
        'Isolate proprietary commercial autonomy outside GPL-3.0 code or ship on BSD-3-Clause PX4.'
      ]
    },
    primer: {
      overview:
        'Aerial autonomy demands hard real-time stabilization on resource-constrained microcontroller flight controllers (Pixhawk FMUv5/6X), paired with companion computers (NVIDIA Jetson, Raspberry Pi CM4) handling visual-inertial odometry, collision avoidance, and mission planning over uXRCE-DDS or MAVLink.',
      physicsFocus: [
        'Thrust-to-weight sizing (>= 2.0:1 hover margin minimum), battery voltage sag under burst climb, and blade tip Mach/noise limits.',
        'Coordinate frame discipline: PX4/ArduPilot flight stacks speak aerospace NED + FRD body frames, whereas ROS 2 stacks speak ENU + FLU.',
        'Strict commercial license separation: PX4 permits proprietary downstream extensions (BSD-3-Clause) while ArduPilot requires copyleft source disclosure (GPL-3.0).'
      ]
    },
    failureModes: [
      {
        title: 'NED vs. ENU frame inversion on offboard setpoints',
        audience: 'both',
        symptom: 'Companion computer commands a climb or forward move, and the drone immediately flips or accelerates downward into the ground.',
        rootCause: 'Sending ROS ENU (+Z up, East-North-Up) vectors raw into PX4/MAVLink NED (+Z down, North-East-Down) without frame conversion or uXRCE-DDS FrameTransformer.',
        mitigation: 'Verify exact roll=180 deg, yaw=+90 deg quaternion mapping before field flight using SARISA Workbench and always dry-run in Gazebo SITL first.'
      },
      {
        title: 'GPL-3.0 vs. BSD-3-Clause license contamination in commercial UAVs',
        audience: 'production_ref',
        symptom: 'Compliance review blocks commercial product shipping because closed firmware modifications were compiled directly into a GPL-3.0 flight stack.',
        rootCause: 'Modifying core ArduPilot flight code without open-sourcing derivatives violates GPL-3.0 obligations, unlike permissive BSD-3-Clause PX4 firmware.',
        mitigation: 'Audit licensing upfront on every SARISA resource card; isolate proprietary autonomy in companion processes or build on BSD-3-Clause PX4.'
      },
      {
        title: 'GPS-denied VIO scale drift over featureless terrain',
        audience: 'production_ref',
        symptom: 'Visual-inertial estimators (VINS-Fusion / OpenVINS) diverge sharply over water, tall grass, dark tunnels, or vibrating airframes.',
        rootCause: 'IMU saturation from un-damped motor vibration plus poor visual feature parallax in uniform textures.',
        mitigation: 'Mechanically isolate the flight controller + synchronized camera rig, calibrate intrinsics/extrinsics rigorously, and add optical-flow/rangefinder redundancy.'
      }
    ],
    books: [
      {
        title: 'Small Unmanned Aircraft: Theory and Practice',
        authors: 'Randal W. Beard & Timothy W. McLain',
        accessType: 'Open PDF / Companion',
        audience: 'both',
        url: 'https://press.princeton.edu/books/hardcover/9780691149219/small-unmanned-aircraft',
        companionUrl: 'https://github.com/randybeard/uavbook',
        companionLabel: 'GitHub uavbook Code',
        note: 'The definitive textbook on fixed-wing dynamics, Dubins paths, vector-field following, and EKF guidance.'
      },
      {
        title: 'Introduction to Multicopter Design and Control',
        authors: 'Quan Quan',
        accessType: 'Open PDF / Companion',
        audience: 'learning_path',
        companionUrl: 'https://github.com/RFlySim/RflySim',
        companionLabel: 'RFlySim Companion Tools',
        note: 'Practical propulsion selection, cascade PID control, and PX4/Simulink modeling for multirotors.'
      }
    ],
    nativeResourceSlugs: [
      'uas-common-core',
      'uas-multirotor-autonomy-stack',
      'uas-fixed-wing-autonomy-stack',
      'uas-vtol-autonomy-stack',
      'uas-custom-frame-autonomy-stack',
      'px4-autopilot',
      'ardupilot',
      'mavsdk',
      'mavros',
      'px4-ros-com',
      'vins-fusion',
      'ego-planner-v2',
      'fast-planner',
      'mrs-uav-system',
      'pixhawk-hardware',
      'px4-documentation'
    ],
    crossCuttingResourceSlugs: ['open-vins', 'cosys-airsim', 'gazebo-sim', 'euroc-mav-dataset', 'livox-ros-driver2', 'kalibr'],
    courses: [
      {
        title: 'Visual Navigation for Autonomous Vehicles (VNAV)',
        institution: 'MIT Spark Lab',
        instructor: 'Prof. Luca Carlone',
        audience: 'production_ref',
        url: 'https://vnav.mit.edu/',
        note: 'Rigorous visual-inertial odometry, trajectory optimization, and onboard drone state estimation course.'
      },
      {
        title: 'ROS-Aerial Working Group Education Landscape',
        institution: 'ROS-Aerial Community',
        instructor: 'Kimberly McGuire & contributors',
        audience: 'learning_path',
        url: 'https://github.com/ROS-Aerial/aerial_robotic_landscape',
        note: 'Curated open map comparing PX4, ArduPilot, Crazyflie, simulation bridges, and aerial hardware.'
      },
      {
        title: 'PX4 Autopilot Official Development & Offboard Docs',
        institution: 'Dronecode Foundation',
        instructor: 'PX4 Maintainers',
        audience: 'both',
        url: 'https://docs.px4.io/main/en/',
        note: 'Up-to-date uXRCE-DDS ROS 2 architecture, EKF2 tuning, and safety fail-safe parameters.'
      }
    ],
    deployments: [
      {
        organization: 'Zipline',
        system: 'Platform 1 & Platform 2 Autonomous Delivery Aircraft',
        environment: 'Medical & commercial BVLOS routes (Rwanda, Ghana, US, Japan)',
        specs: '1M+ commercial autonomous deliveries · fixed-wing & zip-tether precision drop',
        evidenceLabel: 'Verified Deployment',
        audience: 'both',
        note: 'Demonstrates high-sortie fixed-wing/VTOL reliability with strict airspace deconfliction and automated pre-flight checks.'
      },
      {
        organization: 'Wing (Alphabet)',
        system: 'Hybrid VTOL + Fixed-Wing Delivery Fleet',
        environment: 'Suburban Australia, US, Ireland',
        specs: 'Hundreds of thousands of BVLOS residential deliveries under Part 135',
        evidenceLabel: 'Verified Deployment',
        audience: 'production_ref',
        note: 'Automated airspace UTM negotiation combined with lightweight fault-tolerant hover-to-cruise transitions.'
      },
      {
        organization: 'Skydio & Shield AI',
        system: 'Skydio X10 / V-BAT GPS-Denied Inspection & Defense',
        environment: 'Bridges, power grids, maritime & GPS-denied corridors',
        specs: 'Blue UAS / NDAA-compliant onboard visual SLAM obstacle avoidance',
        evidenceLabel: 'Vendor Claim',
        audience: 'production_ref',
        note: 'Note procurement boundaries around NDAA Sec. 848 / FCC Covered List rules alongside onboard VIO redundancy.'
      }
    ],
    feeds: [
      {
        name: 'AUVSI XPONENTIAL & Commercial Uncrewed Ecosystem',
        kind: 'Standards',
        cadence: 'Annual symposium + regulatory briefs',
        url: 'https://www.auvsi.org/',
        note: 'BVLOS FAA Part 108/135 regulatory updates, Green/Blue UAS frameworks, and airspace safety standards.'
      },
      {
        name: 'Weekly Robotics',
        kind: 'Weekly Digest',
        cadence: 'Weekly newsletter',
        url: 'https://www.weeklyrobotics.com/',
        note: 'Tracks new PX4 releases, open-source swarm planners, and flight hardware teardowns.'
      },
      {
        name: 'Robotics: Science and Systems (RSS)',
        kind: 'Conference',
        cadence: 'Annual summer proceedings',
        url: 'https://roboticsconference.org/',
        note: 'Minimum-snap trajectory planning, agile racing vision policies, and high-speed flight papers.'
      }
    ],
    workbenchLinks: [
      { label: 'UAV Thrust & Flight Endurance', href: '/workbench/?tool=uav', purpose: 'Check hover throttle % and battery flight time' },
      { label: 'NED <-> ENU Frame Converter', href: '/workbench/?tool=quaternion&preset=ned-enu', purpose: 'Compute exact PX4 NED to ROS ENU transforms' },
      { label: 'Sensor & Rosbag Sizing', href: '/workbench/?tool=bandwidth', purpose: 'Size stereo VIO + IMU onboard storage' }
    ]
  },
  {
    slug: 'water',
    name: 'Water & Subsea Robotics',
    shortLabel: 'Water',
    code: 'AUV · ROV · USV',
    depthTier: 'reference_blueprint',
    flagshipMiddleware: 'BlueOS · ArduSub · MOOS-IvP',
    productionExample: 'Kongsberg HUGIN AUVs, Saildrone USVs, BlueROV2',
    tagline: 'Remotely operated vehicles, untethered AUVs, surface vessels, and marine acoustics.',
    deck: 'Reference Blueprint: Hydrodynamic damping control, acoustic DVL/USBL localization without RF/GPS, ArduSub & BlueOS stacks, and MOOS-IvP autonomy.',
    nonRosReality: 'Autonomous underwater vehicles widely run MOOS-IvP, BlueOS/ArduSub, or custom C++ backseat drivers rather than standard ROS over Wi-Fi, because RF waves vanish within centimeters of seawater.',
    frameConvention: 'SNAME Hydrodynamic Body Axes + Local Acoustic Tangent Grid',
    controlRates: '50–200 Hz thruster mixer · 1–10 Hz acoustic DVL/USBL aiding',
    exploreFilterHref: '/explore/?domain=underwater_robotics',
    legacyHubHref: '/underwater-robotics/',
    legacyHubLabel: 'Underwater Category Directory',
    hardwareEnvelope: {
      compute: 'Raspberry Pi 4/5 (BlueOS Docker Extensions) + Navigator/Pixhawk FCU or NVIDIA Orin subsea canisters',
      power: '14.8V–25.2V Lithium-ion inside 100 m–6,000 m pressure-rated acrylic/titanium enclosures',
      comms: 'Neutrally buoyant HomePlug AV tether (ROV) or Acoustic Modem + Iridium/Starlink on surface (AUV/USV)',
      sensors: 'Doppler Velocity Log (DVL) + Depth Barometer + Multibeam/Scanning Sonar + Low-Light Optical',
      bomTiers: {
        hobby: '$1,500–$4,500 (Tethered inspection ROV kit + BlueOS + ArduSub + scanning sonar)',
        research: '$8,000–$35,000 (BlueROV2 Heavy + WaterLinked DVL A50 + Ping360 + Orca4 ROS 2)',
        production: '$150,000–$2M+ (6,000 m synthetic aperture sonar AUVs & offshore subsea fleets)'
      }
    },
    productionPipeline: {
      title: 'Subsea ROV / AUV Backseat Autonomy Architecture',
      nodes: [
        { step: 'Subsea Navigation', stack: 'DVL Bottom-Lock + IMU + Barometer', protocol: '1–10 Hz Acoustic Velocity Aiding' },
        { step: 'BlueOS / FCU Bus', stack: 'ArduSub + BlueOS Extensions (MAVLink2)', protocol: '200 Hz 6-DOF Thruster Mixer' },
        { step: 'Backseat Mission', stack: 'MOOS-IvP or Orca4 Nav2 Container', protocol: 'Waypoint & Acoustic Keep-Alive' },
        { step: 'Topside Console', stack: 'Ping-Viewer + Cockpit / QGC over Tether', protocol: 'HomePlug AV Ethernet Umbilical' }
      ],
      constraints: [
        'Every Wi-Fi telemetry command fails under 5 cm of seawater; verify vacuum O-ring seals before each deployment.',
        'Include passive syntactic positive buoyancy so loss of thruster power returns the vehicle safely to the surface.'
      ]
    },
    primer: {
      overview:
        'Subsea and marine robotics operate inside an electromagnetically opaque, high-pressure fluid medium. Engineers must model added mass, quadratic drag, buoyancy-gravity restoring moments, acoustic multipath noise, and watertight connector reliability across ROVs (tethered inspection), AUVs (untethered long-range survey), and USVs (surface craft).',
      physicsFocus: [
        '6-DOF Fossen marine craft equations incorporating added mass matrices, Coriolis hydrodynamic terms, and tether drag.',
        'Acoustic localization stack: MEMS IMU + pressure depth sensor + Doppler Velocity Log (DVL) bottom-lock + Ultra-Short Baseline (USBL) beacons.',
        'Tether management, neutrally buoyant umbilical drag, slip-ring bandwidth constraints, and anodic galvanic corrosion protection.'
      ]
    },
    failureModes: [
      {
        title: 'Total underwater RF and GPS blackout',
        audience: 'both',
        symptom: 'Wi-Fi telemetry drops at 5 cm depth and GPS fixes vanish immediately on submergence; dead-reckoned IMU diverges within minutes.',
        rootCause: 'Conductive seawater attenuates GHz RF wavelengths exponentially; low-cost MEMS IMUs cannot integrate acceleration un-aided.',
        mitigation: 'Surface periodically for GPS fix on AUVs or integrate DVL bottom-track velocity, depth barometer, and acoustic USBL/modem updates.'
      },
      {
        title: 'Tether entanglement & ROV drag instability',
        audience: 'learning_path',
        symptom: 'Light inspection ROV loses heading authority or drifts off target in even 1–2 knot coastal currents.',
        rootCause: 'High cross-sectional drag of poorly routed neutral tethers pulls asymmetrically on the aft frame.',
        mitigation: 'Switch to thin fiber-optic micro-tethers, attach syntactic float blocks carefully, and tune thruster allocation matrices for cross-flow rejection.'
      },
      {
        title: 'O-ring intrusion & stale documentation traps (ardusub-gitbook EOL)',
        audience: 'production_ref',
        symptom: 'Following outdated ArduSub Wiki links or skipping vacuum O-ring checks causes pressure-enclosure floods or deprecated Companion OS setups.',
        rootCause: 'Legacy Companion OS images and ardusub-gitbook tutorials predate modern BlueOS Docker extensions and MAVLink2 endpoints.',
        mitigation: 'Use actively maintained BlueOS images, run negative-pressure vacuum leak tests before every dive, and check Ping-Viewer/DAVE tooling.'
      }
    ],
    books: [
      {
        title: 'Handbook of Marine Craft Hydrodynamics and Motion Control',
        authors: 'Thor I. Fossen',
        accessType: 'Open PDF / Companion',
        audience: 'production_ref',
        companionUrl: 'https://github.com/cybergalactic/MSS',
        companionLabel: 'GitHub Fossen MSS Library',
        note: 'The global reference for 6-DOF marine equations of motion, wave disturbances, and thruster allocation.'
      },
      {
        title: 'Underwater Robots (Springer Tracts in Advanced Robotics)',
        authors: 'Gianluca Antonelli',
        accessType: 'Publisher Edition',
        audience: 'both',
        note: 'Detailed mathematical treatment of fault-tolerant thruster allocation, manipulator-vehicle coupling, and subsea docking.'
      }
    ],
    nativeResourceSlugs: ['blueos', 'orca4-bluerov2', 'project-dave-sim', 'ping-viewer'],
    crossCuttingResourceSlugs: ['ardupilot', 'nav2', 'gazebo-sim', 'plotjuggler', 'gtsam'],
    courses: [
      {
        title: 'MIT 2.680 — Marine Autonomy, Sensing & Communications',
        institution: 'MIT Department of Mechanical Engineering (PavLab)',
        instructor: 'Dr. Michael R. Benjamin & Prof. Henrik Schmidt',
        audience: 'both',
        url: 'https://oceanai.mit.edu/2.680/syllabus/',
        note: 'Premier university course on MOOS-IvP autonomy behaviors, acoustic communications, and multi-USV/UUV COLREGS missions.'
      },
      {
        title: 'MOOS-IvP Open Autonomy Documentation & Helm Guide',
        institution: 'MIT Marine Autonomy Lab',
        instructor: 'Michael Benjamin et al.',
        audience: 'production_ref',
        url: 'https://oceanai.mit.edu/moos-ivp/pmwiki/pmwiki.php',
        note: 'Standard non-ROS behavior-based backseat autonomy architecture used on naval and research AUVs.'
      },
      {
        title: 'ArduSub & Blue Robotics Developer Guides',
        institution: 'Blue Robotics',
        instructor: 'BlueOS / ArduSub Maintainers',
        audience: 'learning_path',
        url: 'https://www.ardusub.com/',
        note: 'Hands-on setup from dry-bench ESC testing through BlueOS extensions and tether network configuration.'
      }
    ],
    deployments: [
      {
        organization: 'Kongsberg Discovery',
        system: 'HUGIN Superior & HUGIN Endurance AUVs',
        environment: 'Offshore pipeline survey & 6,000 m abyssal mapping',
        specs: 'Synthetic aperture sonar · up to 15 days / 2,200 km endurance claims',
        evidenceLabel: 'Verified Deployment',
        audience: 'production_ref',
        note: 'Industry standard for commercial deep-water seabed survey and inertial-DVL aided navigation.'
      },
      {
        organization: 'Anduril Industries',
        system: 'Dive-LD Large Displacement AUV',
        environment: 'Subsea defense, hydrography & seafloor infrastructure monitoring',
        specs: '6,000 m rated pressure hull · modular mission payload bay',
        evidenceLabel: 'Vendor Claim',
        audience: 'production_ref',
        note: '3D-printed free-flooded outer fairing architecture paired with modular payload autonomy.'
      },
      {
        organization: 'Saildrone & Blue Robotics BlueROV2 Fleets',
        system: 'USV Ocean Telemetry & Inspect-Class ROVs',
        environment: 'Ocean hurricane science, coral reef & aquaculture inspection',
        specs: 'Open-ecosystem BlueROV2 used across thousands of university labs & commercial dive teams',
        evidenceLabel: 'Verified Deployment',
        audience: 'both',
        note: 'Demonstrates the split between long-endurance solar/wind USVs and agile tethered inspection ROVs.'
      }
    ],
    feeds: [
      {
        name: 'MIT PavLab / MOOS-IvP Releases',
        kind: 'Standards',
        cadence: 'Semester & release updates',
        url: 'https://oceanai.mit.edu/2.680/syllabus/',
        note: 'Acoustic front-seat/back-seat mission updates and multi-vehicle marine autonomy benchmarks.'
      },
      {
        name: 'Blue Robotics Learn & Community Guides',
        kind: 'Standards',
        cadence: 'Ongoing hardware & BlueOS updates',
        url: 'https://bluerobotics.com/learn/',
        note: 'Practical subsea waterproofing specs, DVL integrations, and thruster curves.'
      },
      {
        name: 'AUVSI Maritime & Autonomy Coverage',
        kind: 'Conference',
        cadence: 'Annual maritime workshops',
        url: 'https://www.auvsi.org/',
        note: 'Uncrewed surface & subsurface regulatory frameworks and offshore survey operations.'
      }
    ],
    workbenchLinks: [
      { label: 'URDF Hydrodynamic Inertia', href: '/workbench/?tool=inertia', purpose: 'Compute rigid-body inertia tensors for ROV hulls' },
      { label: 'TF2 Marine Frame Tree', href: '/workbench/?tool=tftree', purpose: 'Inspect DVL & sonar sensor mounting offsets' },
      { label: 'Sensor & Acoustic Bandwidth', href: '/workbench/?tool=bandwidth', purpose: 'Estimate optical + multibeam sonar logging rates' }
    ]
  },
  {
    slug: 'space',
    name: 'Space & Planetary Robotics',
    shortLabel: 'Space',
    code: 'Orbital · Rover · Flight SW',
    depthTier: 'reference_blueprint',
    flagshipMiddleware: 'NASA F\' · NASA cFS · Space ROS',
    productionExample: 'NASA Ingenuity/Perseverance, ISS Astrobee, MDA Canadarm3',
    tagline: 'Flight-qualified spacecraft buses, planetary rovers, ISS free-flyers, and Space ROS.',
    deck: 'Reference Blueprint: NASA F Prime (F\'), Core Flight System (cFS), deterministic Space ROS distributions, radiation-hardened compute constraints, and orbital servicing deployments.',
    nonRosReality: 'Heritage flight software relies overwhelmingly on NASA F\' (C++ embedded components) and NASA cFS (Apache-2.0 C/OSAL) under NPR 7150 verification; Space ROS adds a deterministic qualification layer atop ROS 2.',
    frameConvention: 'J2000 ECI Inertial · Body / Rocker-Bogie Rover Frames · CCSDS Time',
    controlRates: '1–10 Hz attitude determination & safe-mode · sub-Hz Earth telemetry loops',
    exploreFilterHref: '/explore/?domain=space_robotics',
    legacyHubHref: '/space-robotics/',
    legacyHubLabel: 'Space Category Directory',
    hardwareEnvelope: {
      compute: 'Rad-tolerant LEON4 / RAD750 / Cortex-R52 flight controllers paired with Space-grade FPGA / SoC vision accelerators',
      power: 'Solar arrays + Radiation-tested Li-Ion battery buses under strict thermal heater duty cycles',
      comms: 'S/X/Ka-band CCSDS packetized deep-space relay with multi-second to 20-minute round-trip latency',
      sensors: 'Star Trackers + Rad-Hard Sun Sensors + Hazard Avoidance Stereo Cameras + Rim/Orbital LiDAR',
      bomTiers: {
        hobby: '$500–$2,500 (NASA JPL Open Source Rover aluminum rocker-bogie + F Prime on Raspberry Pi)',
        research: '$15,000–$65,000 (Air-bearing microgravity testbeds + Space ROS Jazzy + cFS QEMU HITL)',
        production: '$500,000–Flight Class (NPR 7150 certified rad-hardened avionics & vacuum-qualified actuators)'
      }
    },
    productionPipeline: {
      title: 'Flight-Qualified Spacecraft & Rover Control Architecture',
      nodes: [
        { step: 'Avionics Bus', stack: 'Star Tracker + IMU + Wheel Encoders', protocol: 'CCSDS / SpaceWire / MIL-STD-1553' },
        { step: 'Deterministic FSW', stack: 'NASA cFS (OSAL) or F\' Components', protocol: 'Static Allocation RTEMS / Linux' },
        { step: 'FDIR & Watchdogs', stack: 'Fault Detection, Isolation & Safe Mode', protocol: 'NPR 7150 Command Sequencing' },
        { step: 'Payload Autonomy', stack: 'Space ROS Jazzy High-Level Planning', protocol: 'Delayed Ground Telemetry Replay' }
      ],
      constraints: [
        'Keep safety-critical FDIR inside static C/C++ (cFS/F\') isolated from dynamic memory allocations in vision payloads.',
        'Account for lunar/Mars razor-sharp lighting and zero atmospheric scattering in every perception dataset.'
      ]
    },
    primer: {
      overview:
        'Space robotics engineers build autonomous software and mechanisms that must execute years after launch without physical servicing. Ground-in-the-loop teleoperation suffers round-trip latencies from seconds (Earth-Moon) to tens of minutes (Mars), forcing onboard fault detection, isolation and recovery (FDIR), deterministic memory allocation, and photorealistic regolith / orbital lighting simulation.',
      physicsFocus: [
        'Microgravity free-floating base dynamics (momentum conservation during manipulator slews on satellites / ISS Astrobee).',
        'Terramechanics & rocker-bogie wheel sinkage across soft Martian regolith with strict thermal/power duty cycles.',
        'Deterministic flight software engineering: static allocation, command validation, packetized telemetry (CCSDS), and FDIR fault trees.'
      ]
    },
    failureModes: [
      {
        title: 'Radiation-hardened compute & memory ceiling shock',
        audience: 'production_ref',
        symptom: 'A vision/planning algorithm runs smoothly at 60 Hz on a laptop GPU, then fails timing budgets completely on flight-qualified LEON4 or RAD750 processors.',
        rootCause: 'Radiation-tolerant flight CPUs trail consumer silicon by 10–15 years in single-thread IPC and lack consumer discrete GPUs without shielding.',
        mitigation: 'Separate real-time F Prime / cFS core flight safety software from experimental high-compute payloads, profiling every allocation deterministically.'
      },
      {
        title: 'Light-time latency & occultation loss-of-signal traps',
        audience: 'both',
        symptom: 'Reactive ground operator loops overfit fast updates and drive rovers or robotic arms into hazards during comm blackouts.',
        rootCause: 'Deep-space RTT exceeds minutes; relay orbiters pass behind planetary horizons unpredictably.',
        mitigation: 'Enforce time-tagged command sequences, onboard visual hazard avoidance (AutoNav style), and hardware watchdog safe-mode fallbacks.'
      },
      {
        title: 'Harsh specular lighting & zero-atmospheric scattering in simulation',
        audience: 'learning_path',
        symptom: 'Stereo matching trained on Earth outdoor textures breaks on lunar South Pole razor-sharp shadows and regolith backscatter.',
        rootCause: 'Standard Gazebo shaders assume atmospheric ambient fill light rather than un-diffused solar incidence and retroreflective dust.',
        mitigation: 'Benchmark perception in ray-traced Space ROS / Isaac environments calibrated against lunar & Martian albedo curves.'
      }
    ],
    books: [
      {
        title: 'NASA Core Flight System (cFS) & F Prime Architecture Manuals',
        authors: 'NASA Goddard Space Flight Center & Jet Propulsion Laboratory',
        accessType: 'Free Open Text',
        audience: 'both',
        url: 'https://fprime.jpl.nasa.gov/',
        companionUrl: 'https://github.com/nasa/cFS/blob/main/README.md',
        companionLabel: 'NASA cFS Documentation',
        note: 'Official flight-proven software architecture guides covering OSAL, component code generation, and fault management.'
      },
      {
        title: 'Space Robotics (Chapter 55 — Springer Handbook of Robotics)',
        authors: 'Kazuya Yoshida, Brian Wilcox, Gerd Hirzinger, Roberto Lampariello',
        accessType: 'Publisher Edition',
        audience: 'production_ref',
        note: 'Foundational reference on orbital free-flyers, continuum capture dynamics, and planetary mobility mechanisms.'
      }
    ],
    nativeResourceSlugs: [
      'nasa-cfs',
      'nasa-fprime',
      'space-ros',
      'nasa-astrobee',
      'nasa-jpl-open-source-rover'
    ],
    crossCuttingResourceSlugs: ['gazebo-sim', 'open3d', 'pinocchio', 'ros2', 'plotjuggler'],
    courses: [
      {
        title: 'Stanford AA274A — Principles of Robot Autonomy I',
        institution: 'Stanford University Autonomous Systems Lab',
        instructor: 'Prof. Marco Pavone',
        audience: 'both',
        url: 'https://web.stanford.edu/class/aa274a/',
        note: 'Covers aerospace autonomy pipelines from kinematics and EKF state estimation to probabilistic planning and vision.'
      },
      {
        title: 'MIT 16.410 — Principles of Autonomy and Decision Making',
        institution: 'MIT OpenCourseWare',
        instructor: 'Prof. Brian Williams',
        audience: 'learning_path',
        url: 'https://ocw.mit.edu/courses/16-410-principles-of-autonomy-and-decision-making-fall-2010/',
        note: 'Classic spacecraft model-based reasoning, temporal planning, and fault-diagnostic executives.'
      },
      {
        title: 'Space ROS Curated Ecosystem & Awesome Space Robotics',
        institution: 'Open Robotics / Blue Origin / Andrej Orsula',
        instructor: 'Space ROS Maintainers',
        audience: 'both',
        url: 'https://space.ros.org/',
        note: 'Traceable ROS 2 Jazzy space qualification builds alongside Space ROS & regolith simulation repos.'
      }
    ],
    deployments: [
      {
        organization: 'NASA Jet Propulsion Laboratory (JPL)',
        system: 'Perseverance AutoNav, Ingenuity (F\') & ISS Astrobee Free-Flyers',
        environment: 'Martian surface & International Space Station interior',
        specs: '72 Martian flights executed by Ingenuity running open-source F Prime flight framework',
        evidenceLabel: 'Audited Deployment',
        audience: 'both',
        note: 'Publicly documented open-source flight architecture directly proven on Mars and low Earth orbit.'
      },
      {
        organization: 'MDA Space',
        system: 'Canadarm3 Autonomous Lunar Gateway Manipulator',
        environment: 'Cis-lunar Gateway orbit',
        specs: 'Supervised autonomous servicing under multi-second lunar round-trip latency',
        evidenceLabel: 'Verified Deployment',
        audience: 'production_ref',
        note: 'Demonstrates collision-checked autonomous orbital grapple and external payload maintenance.'
      },
      {
        organization: 'Astroscale, Starfish Space & GITAI',
        system: 'Commercial On-Orbit Servicing & Active Debris Removal',
        environment: 'LEO & GEO satellite servicing corridors',
        specs: 'Relative proximity navigation, non-cooperative target rendezvous & robotic capture',
        evidenceLabel: 'Vendor Claim',
        audience: 'production_ref',
        note: 'Rapidly growing commercial orbital robotics sector requiring deterministic guidance and proximity sensors.'
      }
    ],
    feeds: [
      {
        name: 'Awesome Space Robotics (AndrejOrsula)',
        kind: 'Standards',
        cadence: 'Actively maintained GitHub index',
        url: 'https://github.com/AndrejOrsula/awesome-space-robotics',
        note: 'CC0-1.0 curated directory of orbital sims, planetary datasets, and flight frameworks.'
      },
      {
        name: 'arXiv Robotics (cs.RO)',
        kind: 'Preprints',
        cadence: 'Daily preprints',
        url: 'https://arxiv.org/list/cs.RO/recent',
        note: 'Latest orbital pose estimation, lunar SLAM, and zero-G manipulation research preprints.'
      },
      {
        name: 'Robotics: Science and Systems (RSS)',
        kind: 'Conference',
        cadence: 'Annual proceedings',
        url: 'https://roboticsconference.org/',
        note: 'Tracks field and space autonomy workshops alongside benchmark perception releases.'
      }
    ],
    workbenchLinks: [
      { label: 'Quaternion / Orbital Attitude', href: '/workbench/?tool=quaternion', purpose: 'Convert spacecraft body attitude quaternions and RPY' },
      { label: 'Rigid-Body Inertia Tensor', href: '/workbench/?tool=inertia', purpose: 'Validate microsatellite and manipulator inertia props' },
      { label: 'Telemetry Link Sizing', href: '/workbench/?tool=bandwidth', purpose: 'Budget stereo vision frames vs deep-space downlink' }
    ]
  },
  {
    slug: 'humanoids',
    name: 'Humanoids & Legged Robotics',
    shortLabel: 'Humanoids',
    code: 'Bipeds · Whole-Body · VLA',
    depthTier: 'flagship_deep',
    flagshipMiddleware: 'MuJoCo · Isaac Lab · Unitree SDK2 · LeRobot',
    productionExample: 'Agility Digit (65k+ hrs), Electric Atlas, Unitree G1',
    tagline: 'Bipedal locomotion, whole-body MPC, GPU sim-to-real RL, and generalist dexterous manipulation.',
    deck: 'Flagship Deep Blueprint: NVIDIA Isaac Lab and DeepMind MuJoCo stacks, Unitree SDK2 / CycloneDDS drivers, LeRobot VLA policies, sim-to-real failure modes, and audited deployment clarity.',
    nonRosReality: 'High-rate 500–1,000 Hz whole-body joint torque control and GPU reinforcement learning run directly over CycloneDDS (`unitree_sdk2`), `Pinocchio` RBDL, and PyTorch/JAX (`IsaacLab`, `MuJoCo`, `LeRobot`) rather than heavyweight ROS nodelets.',
    frameConvention: 'Pinocchio / MuJoCo Floating-Base World-to-Pelvis SE(3) Frames',
    controlRates: '500–1,000 Hz joint PD/torque inner loop · 50–100 Hz RL/MPC policy',
    exploreFilterHref: '/explore/?domain=humanoids',
    hardwareEnvelope: {
      compute: 'Real-time x86/ARM servo host (1 kHz CycloneDDS) + NVIDIA Jetson Orin NX/AGX for 30 Hz VLA / vision inference',
      power: '48V–54V high-discharge packs; 90 min–4 hr runtime under continuous quasi-direct-drive knee torque',
      comms: 'Deterministic 1 kHz EtherCAT or CycloneDDS RT over shielded GbE bus between actuators & MCU',
      sensors: 'Joint Absolute Encoders + Pelvis/IMU + Egocentric Stereo RGB-D + Wrist Force/Torque & Tactile Arrays',
      bomTiers: {
        hobby: '$400–$1,600 (SO-101 / LeRobot bimanual leader-follower arms for tabletop VLA imitation)',
        research: '$16,000–$45,000 (Unitree G1 EDU + Isaac Lab GPU sim-to-real + MuJoCo Menagerie assets)',
        production: '$150,000–Commercial RaaS (Factory fleet tote-handlers with certified BMS & thermal derating)'
      }
    },
    productionPipeline: {
      title: 'Sim-to-Real Whole-Body Locomotion & VLA Control Architecture',
      nodes: [
        { step: 'GPU RL / VLA Train', stack: 'Isaac Lab + MuJoCo MJX + LeRobot', protocol: 'Domain-Randomized Policies (ONNX)' },
        { step: 'Whole-Body MPC', stack: 'Pinocchio + OCS2 (50–100 Hz)', protocol: 'Zero-Copy Pelvis / CoM Reference' },
        { step: '1 kHz Servo Bus', stack: 'Unitree SDK2 / CycloneDDS RT', protocol: '1000 Hz PD + Torque Actuators' },
        { step: 'Sim-vs-Real Audit', stack: 'PlotJuggler + MCAP Joint Traces', protocol: 'Thermal Derate & Audited Uptime' }
      ],
      constraints: [
        'Inject realistic 2–4 ms bus delay & armature reflected inertia during RL training to prevent aluminum joint oscillations on hardware.',
        'Track audited task share (e.g., Unitree 9.01% disclosure) separately from curated marketing reels.'
      ]
    },
    primer: {
      overview:
        'Humanoids and dynamic legged systems sit at the frontier of underactuated control, high-DOF rigid-body dynamics, and Vision-Language-Action (VLA) foundation models. Bridging the 90-minute battery window and hardware fragility gap requires accurate actuator friction identification, GPU-parallel domain randomization in Isaac Lab or MuJoCo, and transparent scrutiny between staged demo clips and audited industrial throughput.',
      physicsFocus: [
        'Floating-base rigid-body dynamics, Zero-Moment Point (ZMP), Centroidal Momentum MPC, and Contact Implicit Trajectory Optimization.',
        'Sim-to-real actuator modeling: motor rotor reflected inertia, gearbox backlash, joint torque saturation, and latency randomization.',
        'Bimanual Vision-Language-Action (VLA) & diffusion policies (LeRobot, Octo, OpenVLA, openpi) grounded in synchronized egocentric vision and tactile feedback.'
      ]
    },
    failureModes: [
      {
        title: 'Vendor demo hype vs. audited production revenue & throughput',
        audience: 'production_ref',
        symptom: 'Marketing reels suggest factories run autonomous humanoid fleets today, misleading procurement and curriculum priorities.',
        rootCause: 'Cherry-picked 1x-speed teleoperated or tightly scripted clips omit intervention intervals and human supervision ratios.',
        mitigation: 'Separate audited disclosures (for example, Unitree\'s audited filing noting industrial humanoid tasks were 9.01% of humanoid revenue) and logged hours (Agility Digit 65k+ hrs) from unverified vendor claims.'
      },
      {
        title: 'Actuator thermal runaway, hand fragility & 90 min–4 hr battery walls',
        audience: 'production_ref',
        symptom: 'Static standing or repetitive parcel manipulation overheats knee/hip quasi-direct drives or fails multi-DOF tendons within shifts.',
        rootCause: 'Gravity compensation on bent knees consumes continuous I^2R copper losses without mechanical locking, while compact finger actuators endure peak impact loads.',
        mitigation: 'Enforce joint thermal derating in RL rewards, exploit straight-leg kinematics during stance, and keep hot-swap power packs.'
      },
      {
        title: 'Sim-to-real transfer collapse from idealized PD gains',
        audience: 'both',
        symptom: 'A biped walks effortlessly in simulation, then oscillates violently or snaps ankle end-stops on physical aluminum.',
        rootCause: 'Unmodeled communication bus jitter (1–4 ms CycloneDDS delay), gearbox compliance, and foot-contact stiffness mismatch.',
        mitigation: 'Inject realistic action delays, randomize motor strength/damping, and replay physical joint logs side-by-side against MuJoCo rollouts in PlotJuggler.'
      }
    ],
    books: [
      {
        title: 'Underactuated Robotics: Algorithms for Walking, Running, Swimming, Flying, and Manipulation',
        authors: 'Russ Tedrake (MIT CSAIL)',
        accessType: 'Free Open Text',
        audience: 'both',
        url: 'https://underactuated.csail.mit.edu/',
        note: 'Open web textbook with executable notebooks covering SLIP walkers, LQR, trajectory optimization, and RL.'
      },
      {
        title: 'Robotic Manipulation: Perception, Planning, and Control',
        authors: 'Russ Tedrake (MIT CSAIL)',
        accessType: 'Free Open Text',
        audience: 'learning_path',
        url: 'https://manipulation.csail.mit.edu/',
        note: 'Open companion text bridging 3D pose estimation, force control, and diffusion/VLA imitation learning.'
      },
      {
        title: 'Rigid Body Dynamics Algorithms',
        authors: 'Roy Featherstone',
        accessType: 'Publisher Edition',
        audience: 'production_ref',
        note: 'The mathematical bible for Featherstone ABA/RNEA spatial vector algebra powering Pinocchio and MuJoCo.'
      }
    ],
    nativeResourceSlugs: ['unitree-sdk2', 'unitree-ros2', 'unitree-rl-gym', 'ocs2'],
    crossCuttingResourceSlugs: ['isaac-lab', 'mujoco', 'pinocchio', 'lerobot', 'openvla', 'openpi', 'mujoco-menagerie', 'plotjuggler'],
    courses: [
      {
        title: 'Stanford CS223A — Introduction to Robotics',
        institution: 'Stanford University',
        instructor: 'Prof. Oussama Khatib',
        audience: 'learning_path',
        url: 'https://web.stanford.edu/class/cs223a/',
        note: 'Canonical whole-body operational space formulation, dynamics, and multi-DOF manipulator kinematics.'
      },
      {
        title: 'SKKU IsaacLab Hands-On RL Tutorial',
        institution: 'Lab of AI & Robotics (GitHub Open Curriculum)',
        instructor: 'Open Contributors',
        audience: 'both',
        url: 'https://github.com/Lab-of-AI-and-Robotics/IsaacLab-Tutorial',
        note: 'Step-by-step GPU vectorized locomotion and policy training workflow using current Isaac Lab APIs.'
      },
      {
        title: 'MIT Underactuated Robotics Video Lectures',
        institution: 'MIT CSAIL',
        instructor: 'Prof. Russ Tedrake',
        audience: 'both',
        url: 'https://underactuated.csail.mit.edu/',
        note: 'Full recorded lecture series matched chapter-for-chapter with the open textbook.'
      }
    ],
    deployments: [
      {
        organization: 'Agility Robotics & GXO Logistics',
        system: 'Digit Commercial Bipedal Tote Handler',
        environment: 'Flowery Branch, GA warehouse commercial operations',
        specs: '65,000+ logged commercial deployment hours moving plastic totes',
        evidenceLabel: 'Audited Deployment',
        audience: 'production_ref',
        note: 'Longest-running live RaaS commercial humanoid deployment in structured conveyor-to-AMR logistics.'
      },
      {
        organization: 'Unitree Robotics',
        system: 'Unitree G1 & H1 Platforms',
        environment: 'Research labs, teleop data collection & pilot industrial trials',
        specs: 'Audited disclosure cited 9.01% industrial task share of humanoid revenue',
        evidenceLabel: 'Audited Disclosure',
        audience: 'both',
        note: 'Crucial reminder to separate viral parkour demos from audited commercial task mix; widely adopted as an affordable SDK2 RL research chassis.'
      },
      {
        organization: 'Boston Dynamics, Figure AI & Apptronik Pilots',
        system: 'Electric Atlas (Hyundai), Figure 03 (BMW), Apollo (Mercedes/Jabil)',
        environment: 'Automotive assembly & parts-kitting pilot cells',
        specs: 'Supervised factory evaluation pilots targeting dexterous line-side tote sorting',
        evidenceLabel: 'Vendor Claim',
        audience: 'production_ref',
        note: 'Active late-2026 automotive factory pilots transitioning from isolated proofs-of-concept toward uptime benchmarks.'
      }
    ],
    feeds: [
      {
        name: 'Conference on Robot Learning (CoRL)',
        kind: 'Conference',
        cadence: 'Annual proceedings',
        url: 'https://www.corl.org/',
        note: 'Flagship venue for VLA foundation models, diffusion policies, and sim-to-real whole-body control.'
      },
      {
        name: 'IEEE-RAS Humanoids Conference',
        kind: 'Conference',
        cadence: 'Annual proceedings',
        url: 'https://www.ieee-ras.org/conferences-workshops/fully-sponsored/humanoids',
        note: 'Dedicated venue for bipedal balance, contact-rich walking, and dexterous hand hardware.'
      },
      {
        name: 'Humanoids Daily — 2026 Year in Review',
        kind: 'Journalism',
        cadence: 'Sector synthesis',
        url: 'https://www.humanoidsdaily.com/features/humanoid-robotics-physical-ai-2026-year-in-review',
        note: 'Commercial pilot tracking, hardware launches, and VLA ecosystem inflection points.'
      }
    ],
    workbenchLinks: [
      { label: 'URDF Rigid-Body Inertia', href: '/workbench/?tool=inertia', purpose: 'Validate torso, thigh, and link mass/inertia tensors' },
      { label: 'TF2 Whole-Body Tree', href: '/workbench/?tool=tftree', purpose: 'Inspect floating pelvis and end-effector frames' },
      { label: '3D Frame Viewer', href: '/workbench/?tool=inspector', purpose: 'Explore interactive 3D kinematic joint axes locally' }
    ]
  }
];

export function getPhysicalDomainBySlug(slug: string): PhysicalDomainSpec | undefined {
  return PHYSICAL_DOMAINS.find((d) => d.slug === slug);
}
