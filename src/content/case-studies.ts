import type { EngineeringCaseStudy } from '../types/robotics';

export const ENGINEERING_CASE_STUDIES: EngineeringCaseStudy[] = [
  {
    slug: 'x-terminator-counter-uas-interception',
    code: 'MSN-01',
    title: 'X-Terminator: Non-Kinetic Counter-UAS Radar-Vision Interception',
    domain: 'aerial_robotics',
    kind: 'mission_case_study',
    evidence_badge: 'IAF Flight Demo',
    organization: 'Arka Aerospace · Defense Counter-UAS (IDEX)',
    contribution:
      'Engineered the autonomous pursuit & B-spline trajectory guidance pipeline, fused custom PyTorch/ONNX drone tracking with ASAR radar tracks via EKF/UKF relative state estimation, and built GCS/C2 mission telemetry & command handling.',
    architecture_stages: [
      { stage: 'Sensors', detail: 'ASAR Radar + Electro-Optical Camera + Dual IMU / GNSS' },
      { stage: 'Perception', detail: 'Custom ONNX/PyTorch aerial target detector + radar track association' },
      { stage: 'State Estimation', detail: 'EKF/UKF relative target velocity & intercept corridor prediction' },
      { stage: 'Planning', detail: 'Dynamic C2-bounded B-spline terminal alignment to net deployment box' },
      { stage: 'Control', detail: 'High-rate offboard setpoint tracking & GCS/C2 state arbitration' },
      { stage: 'Actuation', detail: 'Multi-rotor interceptor propulsion & non-kinetic net release trigger' }
    ],
    symptom:
      'Neutralizing fast-maneuvering unauthorized multirotors non-kinetically requires closing relative velocity smoothly while keeping the target inside both the radar track gate and the narrow optical net-deployment envelope.',
    root_cause:
      'Pure reactive line-of-sight pursuit overshoots under cross-axis target maneuvers and lags when optical detection drops momentarily in clutter or glare without radar-backed state prediction.',
    resolution_steps: [
      'Fused ASAR radar range/azimuth measurements with onboard optical detections inside a relative EKF/UKF tracker to bridge momentary visual dropouts.',
      'Generated continuous B-spline pursuit trajectories constrained by interceptor tilt, acceleration, and terminal approach angle rather than raw proportional step commands.',
      'Integrated a GCS/C2 communications layer for operator arming, mission corridor authorization, and automated abort/RTL failsafes.',
      'Validated terminal alignment across simulation benches before live flight trials across four official IDEX milestones.'
    ],
    metrics_verified:
      'Flight-demonstrated program: completed 4 official IDEX milestones and supported a live Indian Air Force demonstration in Jodhpur. Quantitative tracking error and radar latency figures remain proprietary to Arka Aerospace.',
    evidence_note:
      'Flight demo scope verified against Arka Aerospace employment dossier; proprietary sensor logs and defense footage are withheld under employer confidentiality.',
    related_resource_slugs: ['uas-multirotor-autonomy-stack', 'uas-common-core', 'px4-autopilot', 'gazebo-sim'],
    workbench_tool_href: '/workbench/?tool=uav',
    workbench_tool_label: 'Check Interceptor Thrust-to-Weight',
    last_verified_at: '2026-12-26T00:00:00Z'
  },
  {
    slug: 'elastic-copter-moving-deck-precision-landing',
    code: 'MSN-02',
    title: 'Elastic Copter: Moving-Platform Precision Landing & Edge Perception',
    domain: 'aerial_robotics',
    kind: 'mission_case_study',
    evidence_badge: 'Navy Flight Demo',
    organization: 'Arka Aerospace · Configurable Maritime & Tactical UAS',
    contribution:
      'Developed closed-loop precision landing algorithms for both stationary pads and moving surface vehicles, and trained/deployed the onboard multi-class vision pipeline (people, vehicles, hostile drones) over GStreamer/FFmpeg.',
    architecture_stages: [
      { stage: 'Sensors', detail: 'Downward gimbal EO camera + laser rangefinder + FCU IMU/GNSS' },
      { stage: 'Perception', detail: 'Fiducial / pad lock + custom PyTorch/ONNX multi-class detector over GStreamer' },
      { stage: 'State Estimation', detail: 'Relative deck-to-airframe velocity EKF compensating platform drift' },
      { stage: 'Planning', detail: 'Vertical glideslope approach funnel with automated wave-off envelope' },
      { stage: 'Control', detail: 'Closed-loop touchdown alignment & damped descent velocity commands' },
      { stage: 'Actuation', detail: 'Offboard FCU velocity/position interface & landing gear touchdown interlock' }
    ],
    symptom:
      'Hover-to-touchdown on moving surface vehicles or pitched maritime decks fails with standard GPS-only RTL because static waypoints lag behind vehicle motion and ground-effect turbulence induces lateral drift.',
    root_cause:
      'Decoupled GPS RTL loops lack high-rate relative velocity feedback against the moving target pad and lack an automated wave-off state when visual lock falls out of capture bounds near touchdown.',
    resolution_steps: [
      'Ingested low-latency GStreamer/FFmpeg video streams into an onboard vision pipeline estimating relative pad offset and velocity in ROS 2.',
      'Closed the terminal descent loop using rangefinder-stabilized vertical velocity paired with horizontal relative-velocity tracking.',
      'Trained and quantized an onboard multi-class detector (people, cars, drones) for real-time edge inference alongside landing guidance.',
      'Implemented wave-off climb recovery when target lock confidence or lateral corridor bounds violate final approach thresholds.'
    ],
    metrics_verified:
      'Flight-demonstrated program: demonstrated live moving-platform precision landing and onboard multi-class detection to the Indian Navy. Raw naval flight logs remain confidential.',
    evidence_note:
      'Demo milestones documented on CV and Arka Aerospace project record; quantitative landing CEP and defense imagery are withheld per employer NDA.',
    related_resource_slugs: ['uas-common-core', 'uas-multirotor-autonomy-stack', 'px4-autopilot', 'ardupilot'],
    workbench_tool_href: '/workbench/?tool=bandwidth',
    workbench_tool_label: 'Size GStreamer Camera Bandwidth',
    last_verified_at: '2026-12-26T00:00:00Z'
  },
  {
    slug: 'decentralized-fixed-wing-swarm-coordination',
    code: 'MSN-03',
    title: 'Operation Sindoor & Decentralized Fixed-Wing Swarm Coordination',
    domain: 'aerial_robotics',
    kind: 'mission_case_study',
    evidence_badge: 'Simulation Validated',
    organization: 'Arka Aerospace · Multi-UAV Swarm Autonomy',
    contribution:
      'Designed multi-UAV formation trajectory planners for Indian Army mission scenarios and architected decentralized fixed-wing swarm coordination supporting dynamic aircraft join/leave and airspace collision avoidance.',
    architecture_stages: [
      { stage: 'Sensors', detail: 'Peer inter-agent state broadcast + onboard IMU / airspeed / GNSS' },
      { stage: 'Perception', detail: 'Neighbor trajectory ingestion & conflict envelope evaluation' },
      { stage: 'State Estimation', detail: 'Distributed relative neighbor pose tracking across dynamic swarm roster' },
      { stage: 'Planning', detail: 'Configurable formation slots + curvature-bounded Dubins corridors' },
      { stage: 'Control', detail: 'L1 crosswind guidance & decentralized velocity consensus' },
      { stage: 'Actuation', detail: 'Multi-agent fixed-wing & rotary autopilot command mixers' }
    ],
    symptom:
      'Centralized GCS-scheduled multi-UAV formations suffer single-point link failure under tactical RF loss and break formation geometry when fixed-wing aircraft enter or leave mid-mission.',
    root_cause:
      'Fixed-wing aircraft cannot hover to wait for peers, requiring continuous minimum-turn-radius (Dubins) deconfliction and decentralized slot reassignment whenever peer heartbeats drop or new nodes join.',
    resolution_steps: [
      'Replaced ground-station-only path scheduling with peer-to-peer relative state sharing and local altitude/lateral conflict separation.',
      'Bounded path transitions with fixed-wing Dubins minimum-turn radii and airspeed-aware TECS/L1 tracking so wingmen never stall trying to close spacing.',
      'Implemented dynamic node join/leave slot reallocation so loss of any single aircraft triggers clean neighbor handoff without collapsing the formation.',
      'Validated multi-agent trajectories and deconfliction rules across Gazebo/Isaac Sim scenarios.'
    ],
    metrics_verified:
      'Simulation-validated: cooperative Indian Army mission trajectories (Operation Sindoor) and dynamic fixed-wing join/leave separation verified in multi-agent simulation.',
    evidence_note:
      'All swarm validation metrics derive from multi-agent simulation runs (Gazebo / Isaac Sim); tactical RF link parameters are proprietary.',
    related_resource_slugs: ['uas-fixed-wing-autonomy-stack', 'uas-vtol-autonomy-stack', 'ros2', 'gazebo-sim'],
    workbench_tool_href: '/workbench/?tool=dds',
    workbench_tool_label: 'Tune Multi-UAV DDS / Zenoh QoS',
    last_verified_at: '2026-12-26T00:00:00Z'
  },
  {
    slug: 'skye-air-bvlos-delivery-docking',
    code: 'MSN-04',
    title: 'Autonomous BVLOS Parcel Delivery, 4G AWS IoT & Smart Docking',
    domain: 'aerial_robotics',
    kind: 'mission_case_study',
    evidence_badge: 'Flight Tested',
    organization: 'Skye Air Mobility · Commercial Aerial Logistics',
    contribution:
      'Developed OpenCV vision-assisted precision landing and low-altitude hover stabilization on ArduPilot/DroneKit, built the 4G LTE AWS IoT telemetry link for continuous BVLOS operations, and engineered the autonomous cargo-bay docking system.',
    architecture_stages: [
      { stage: 'Sensors', detail: 'Downward optical camera + rangefinder + 4G LTE cellular modem' },
      { stage: 'Perception', detail: 'OpenCV landing marker detection & horizontal centering offset' },
      { stage: 'State Estimation', detail: 'ArduPilot EKF paired with filtered visual landing target vectors' },
      { stage: 'Planning', detail: 'Terminal precision-descent envelope + AWS IoT BVLOS dispatch triggers' },
      { stage: 'Control', detail: 'DroneKit / MAVLink guided hover stabilization & flare alignment' },
      { stage: 'Actuation', detail: 'Electromechanical parcel bay latching & autonomous dock lock' }
    ],
    symptom:
      'Commercial BVLOS parcel deliveries require zero-operator touchdown inside compact sky-hub docking stations while maintaining uninterrupted telemetry beyond radio-line-of-sight range.',
    root_cause:
      'Standard consumer telemetry radios drop out behind urban structures and standard GPS accuracy causes off-center touchdowns that miss mechanical parcel latches.',
    resolution_steps: [
      'Built an OpenCV downward-marker centering loop driving ArduPilot GUIDED velocity setpoints via DroneKit/MAVLink for consistent pad alignment.',
      'Integrated a 4G cellular telemetry module publishing encrypted flight state and receiving dispatch commands over AWS IoT Core for continuous BVLOS command.',
      'Co-engineered an electromechanical autonomous docking and cargo storage mechanism with avionics/mechanical teams to secure payloads reliably at lower BOM cost.'
    ],
    metrics_verified:
      'Flight-tested commercial R&D: shipped precision landing, 4G AWS IoT telemetry, and automated parcel docking while reducing subsystem manufacturing cost.',
    evidence_note:
      'Verified against Skye Air Mobility R&D engineering role (Mar 2023 – Jun 2024); internal flight-hour counts and CAD drawings remain Skye Air proprietary.',
    related_resource_slugs: ['ardupilot', 'mavros', 'uas-common-core', 'uas-custom-frame-autonomy-stack'],
    workbench_tool_href: '/workbench/?tool=uav',
    workbench_tool_label: 'Model Delivery Payload Hover Margin',
    last_verified_at: '2026-12-26T00:00:00Z'
  },
  {
    slug: 'px4-offboard-ned-enu-attitude-hazard',
    code: 'NOTE-01',
    title: 'Design Note: Preventing PX4 Offboard Flip-on-Takeoff With Frame Isolation',
    domain: 'aerial_robotics',
    kind: 'architecture_note',
    evidence_badge: 'Architecture Design Note',
    organization: 'SARISA Engineering Standard · UAS_Common_Core',
    contribution:
      'Reference boundary contract isolating PX4/ArduPilot NED-FRD coordinates from ROS 2 REP-103 ENU-FLU frames inside uas_flight_bridge.',
    symptom:
      'Companion ROS 2 offboard scripts publish ENU +Z coordinates directly into PX4 NED frames without sign conversion, or confuse TrajectorySetpoint fields (position, velocity, acceleration, yaw, yawspeed) with quaternion attitude targets.',
    root_cause:
      'PX4 and ArduPilot internally operate in aerospace NED (North-East-Down world) and FRD (Forward-Right-Down body), whereas ROS 2 REP-103 standardizes ENU (East-North-Up) and FLU (Forward-Left-Up). Allowing planners to touch raw flight-controller coordinates causes catastrophic takeoff sign inversions.',
    resolution_steps: [
      'Route all companion-to-FCU commands strictly through UAS_Common_Core uas_flight_bridge instead of writing ad-hoc transforms in planners.',
      'Validate target NED <-> ENU quaternion transformations interactively in Workbench Quaternion Converter (?preset=ned-enu).',
      'Enforce >= 5 Hz OffboardControlMode heartbeat streaming in Gazebo SITL before switching offboard mode.',
      'Confirm altitude sign and heading convergence in Gazebo gz_x500 SITL telemetry prior to props-off bench testing.'
    ],
    metrics_verified:
      'Design & message-contract specification derived from PX4 TrajectorySetpoint.msg contracts and UAS_Common_Core uas_flight_bridge frame conventions.',
    evidence_note: 'Architecture design note & SITL checklist (not a flight-log postmortem).',
    related_resource_slugs: ['uas-common-core', 'px4-autopilot', 'px4-ros-com', 'mavsdk', 'gazebo-sim'],
    workbench_tool_href: '/workbench/?tool=quaternion&preset=ned-enu',
    workbench_tool_label: 'Inspect NED ↔ ENU Quaternions',
    last_verified_at: '2026-12-26T00:00:00Z'
  },
  {
    slug: 'vtol-back-transition-timeout-recovery',
    code: 'NOTE-02',
    title: 'Design Note: Abort-Safe QuadPlane VTOL Transitions Under Crosswind Shear',
    domain: 'aerial_robotics',
    kind: 'architecture_note',
    evidence_badge: 'Architecture Design Note',
    organization: 'SARISA Engineering Standard · UAS_Vtol_Autonomy_Stack',
    contribution:
      'Airspeed-gated transition state machine specification preventing premature lift-motor shutdown under gusting crosswinds.',
    symptom:
      'Autonomous VTOL aircraft stall or lose excessive altitude during hover-to-fixed-wing transition in gusting crosswinds when lift motors shut down prematurely.',
    root_cause:
      'Timer-only transition commands ignore actual pitot airspeed deficits and fail to revert to multicopter hover authority when minimum airspeed gates are missed.',
    resolution_steps: [
      'Enforce climb above min_transition_altitude_m (20.0 m) inside UAS_Vtol_Autonomy_Stack transition_manager before pitching nose down.',
      'Gate lift-motor ramp-down strictly on measured pitot airspeed reaching target_transition_airspeed_mps (15.0 m/s).',
      'Set max_transition_duration_s to 12.0 s with abort_to_hover_on_timeout: true to restore multirotor lift automatically.',
      'Validate front and back transitions in headwind and crosswind Gazebo gz_standard_vtol scenarios.'
    ],
    metrics_verified:
      'Design & parameter envelope specification from UAS_Vtol_Autonomy_Stack transition_manager safety interlocks (15.0 m/s airspeed gate, 20.0 m altitude floor, 12.0 s abort timeout).',
    evidence_note: 'Architecture design note & Gazebo SITL test matrix (not a flight-log postmortem).',
    related_resource_slugs: ['uas-vtol-autonomy-stack', 'uas-common-core', 'px4-autopilot', 'ardupilot', 'gazebo-sim'],
    workbench_tool_href: '/workbench/?tool=uav',
    workbench_tool_label: 'Verify VTOL Hover Thrust Margin',
    last_verified_at: '2026-12-26T00:00:00Z'
  }
];
