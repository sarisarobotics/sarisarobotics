export interface UasStackSpec {
  id: string;
  slug: string;
  repoName: string;
  bringupPackage: string;
  githubUrl: string;
  githubDocsUrl: string;
  vehicleClass: string;
  categoryLabel: 'Common Core' | 'Multi-Rotor' | 'Fixed-Wing' | 'VTOL Hybrid' | 'Custom Frame';
  middleware: string;
  rosDistros: string[];
  accessModel: 'Commercial SaaS · Eval Access';
  maintainer: string;
  whatItDoes: string;
  summary: string;
  frameChain: string;
  sitlTargets: string[];
  modules: Array<{ name: string; role: string }>;
  paramsHighlights: Array<{ key: string; value: string }>;
  yamlSnippet: string;
  quickstartCmd: string;
  dockerCmd: string;
  blogSlug: string;
  blogTitle: string;
  workbenchHref: string;
  workbenchLabel: string;
}

export interface MultiRotorRoadmapTrack {
  id: string;
  folderName: string;
  title: string;
  focusArea: string;
  status: 'Active R&D · Multi-Rotor Module';
  whatItDoes: string;
  summary: string;
  pipelineNotes: string[];
  relatedCatalogSlugs: string[];
  workbenchHref: string;
}

export const UAS_ENGINEERING_STACKS: UasStackSpec[] = [
  {
    id: 'uas-common-core',
    slug: 'uas-common-core',
    repoName: 'UAS_Common_Core',
    bringupPackage: 'uas_common_bringup',
    githubUrl: '/contact/?topic=srv-01&stack=uas-common-core',
    githubDocsUrl: '/guides/uas-common-core-ned-enu-bridge-architecture/',
    vehicleClass: 'Shared Flight Bridge, Safety & Mission Core',
    categoryLabel: 'Common Core',
    middleware: 'ROS 2 + PX4 (Micro XRCE-DDS / px4_msgs, MAVSDK) & ArduPilot (MAVROS / DDS)',
    rosDistros: ['Humble', 'Jazzy'],
    accessModel: 'Commercial SaaS · Eval Access',
    maintainer: 'SARISA Robotics (Sarisa Sai Dinesh)',
    whatItDoes:
      'Isolates autopilot NED/FRD transforms inside a single uas_flight_bridge boundary, enforces geofence/battery failsafe arbitration, and drives reusable mission state machines across every SARISA UAV stack.',
    summary:
      'Shared flight autonomy core enforcing strict NED/FRD ↔ ENU/FLU frame conversion boundaries, geofence/battery failsafe arbitration, and reusable mission state machines.',
    frameChain: 'PX4/ArduPilot (NED/FRD) <-> uas_flight_bridge <-> ROS 2 ENU/FLU (map -> odom -> base_link)',
    sitlTargets: ['PX4 SITL (uxrce_dds_client)', 'ArduPilot SITL (sim_vehicle.py + MAVROS)'],
    modules: [
      {
        name: 'uas_flight_bridge/',
        role: 'Exclusive autopilot adapter isolating NED/FRD ↔ ENU/FLU conversions and telemetry normalization.'
      },
      {
        name: 'uas_safety_manager/',
        role: 'Geofence enforcement (120 m alt / 500 m radius), battery reserve thresholds, and RTL/Land failsafe arbitration.'
      },
      {
        name: 'uas_mission_core/',
        role: 'Reusable waypoint/corridor mission state machine and structured telemetry publisher.'
      }
    ],
    paramsHighlights: [
      { key: 'autopilot_backend', value: 'px4_xrce_dds | mavsdk | ardupilot_mavros' },
      { key: 'telemetry_timeout_s', value: '2.0 s' },
      { key: 'geofence_limits', value: '120 m AGL · 500 m radius' },
      { key: 'battery_failsafe', value: '25% RTL · 15% Land' }
    ],
    yamlSnippet: `uas_common:
  ros__parameters:
    autopilot_backend: "px4_xrce_dds"
    use_sim_time: true
    frame_id_map: "map"
    frame_id_base: "base_link"
    telemetry_timeout_s: 2.0
    geofence: { enabled: true, max_altitude_m: 120.0, max_radius_m: 500.0 }
    battery: { rtl_voltage_pct: 25.0, land_voltage_pct: 15.0 }`,
    quickstartCmd: `# Request private evaluation archive / deploy key at /contact/?topic=srv-01
# Unpack UAS_Common_Core into ~/ros2_ws/src/
source /opt/ros/humble/setup.bash
rosdep install --from-paths src --ignore-src -r -y
colcon build --symlink-install --packages-up-to uas_common_bringup`,
    dockerCmd: `docker build --build-arg ROS_DISTRO=humble -t sarisa/uas_common_core -f docker/Dockerfile .`,
    blogSlug: 'uas-common-core-ned-enu-bridge-architecture',
    blogTitle: 'How to Run UAS_Common_Core: Isolating NED/ENU Frames & Safety Arbitration',
    workbenchHref: '/workbench/?tool=quaternion&preset=ned-enu',
    workbenchLabel: 'Inspect NED ↔ ENU Math'
  },
  {
    id: 'uas-multirotor',
    slug: 'uas-multirotor-autonomy-stack',
    repoName: 'UAS_Multi_Rotor_Autonomy_Stack',
    bringupPackage: 'uas_multirotor_bringup',
    githubUrl: '/contact/?topic=srv-01&stack=uas-multirotor-autonomy-stack',
    githubDocsUrl: '/guides/uas-multirotor-gnss-denied-and-swarm-roadmap/',
    vehicleClass: 'Multirotor (quad_x | hex_x | octo_x)',
    categoryLabel: 'Multi-Rotor',
    middleware: 'ROS 2 + PX4 (Micro XRCE-DDS / MAVSDK) or ArduPilot (MAVROS)',
    rosDistros: ['Humble', 'Jazzy'],
    accessModel: 'Commercial SaaS · Eval Access',
    maintainer: 'SARISA Robotics (Sarisa Sai Dinesh)',
    whatItDoes:
      'Executes offboard multirotor flight, depth/LiDAR obstacle avoidance, GNSS-denied visual/inertial localization, and precision AprilTag landing — plus 4 specialized autonomy sub-tracks.',
    summary:
      'Commercial multirotor stack for offboard flight, obstacle avoidance, VIO/GNSS-denied navigation, and precision landing — housing 4 specialized autonomy tracks.',
    frameChain: 'map (ENU) -> odom -> base_link (FLU) -> camera_link / lidar_link / rangefinder_link',
    sitlTargets: ['PX4 SITL (gz_x500)', 'ArduPilot Copter SITL'],
    modules: [
      {
        name: 'perception/',
        role: 'Depth/LiDAR/stereo obstacle detection and landing-pad / AprilTag target detection.'
      },
      {
        name: 'localization/',
        role: 'EKF, VIO, and LiDAR-inertial state fusion for GNSS-denied environments.'
      },
      {
        name: 'planning/',
        role: 'Local 3D trajectory planning (ESDF / RRT* / B-spline) and global waypoint graphs.'
      },
      {
        name: 'control/',
        role: 'Offboard position, velocity, and trajectory setpoint interface into flight controller.'
      },
      {
        name: 'mission/',
        role: 'Takeoff, survey/inspection, precision landing, and failsafe RTL state machine.'
      }
    ],
    paramsHighlights: [
      { key: 'frame_layout', value: 'quad_x | hex_x | octo_x' },
      { key: 'max_horizontal_speed', value: '8.0 m/s (climb 3.0 / descent 2.0)' },
      { key: 'min_obstacle_distance', value: '1.5 m' },
      { key: 'takeoff_max_alt', value: '3.0 m takeoff · 120.0 m ceiling' }
    ],
    yamlSnippet: `uas_multirotor:
  ros__parameters:
    vehicle_class: "multirotor"
    frame_layout: "quad_x"
    autopilot_backend: "px4_xrce_dds"
    use_sim_time: true
    limits:
      max_horizontal_speed_mps: 8.0
      max_ascent_speed_mps: 3.0
      max_descent_speed_mps: 2.0
    safety:
      enable_obstacle_avoidance: true
      min_obstacle_distance_m: 1.5`,
    quickstartCmd: `# Request private evaluation archive / deploy key at /contact/?topic=srv-01
# Unpack UAS_Multi_Rotor_Autonomy_Stack into ~/ros2_ws/src/
source /opt/ros/humble/setup.bash
rosdep install --from-paths src --ignore-src -r -y
colcon build --symlink-install --packages-up-to uas_multirotor_bringup`,
    dockerCmd: `docker build --build-arg ROS_DISTRO=humble -t sarisa/uas_multirotor -f docker/Dockerfile .`,
    blogSlug: 'uas-multirotor-gnss-denied-and-swarm-roadmap',
    blogTitle: 'How to Build Multi-Rotor Autonomy: Offboard Hover, VINS, DSMAC & Swarms',
    workbenchHref: '/workbench/?tool=uav',
    workbenchLabel: 'UAV Thrust & Hover Tool'
  },
  {
    id: 'uas-fixed-wing',
    slug: 'uas-fixed-wing-autonomy-stack',
    repoName: 'UAS_Fixed_Wing_Autonomy_Stack',
    bringupPackage: 'uas_fixed_wing_bringup',
    githubUrl: '/contact/?topic=srv-01&stack=uas-fixed-wing-autonomy-stack',
    githubDocsUrl: '/guides/uas-fixed-wing-dubins-tecs-corridor-autonomy/',
    vehicleClass: 'Fixed-Wing Aircraft',
    categoryLabel: 'Fixed-Wing',
    middleware: 'ROS 2 + PX4 (Micro XRCE-DDS / MAVSDK) or ArduPilot (MAVROS)',
    rosDistros: ['Humble', 'Jazzy'],
    accessModel: 'Commercial SaaS · Eval Access',
    maintainer: 'SARISA Robotics (Sarisa Sai Dinesh)',
    whatItDoes:
      'Plans curvature-bounded Dubins flight corridors, rejects crosswind drift via pitot airspeed + GNSS fusion, and commands L1/TECS loops with strict 11 m/s stall protection and 6-deg glide landings.',
    summary:
      'Airspeed-aware fixed-wing autonomy stack integrating stall protection, Dubins minimum-turn planning, wind estimation, and L1/TECS corridor tracking.',
    frameChain: 'map (ENU) -> odom -> base_link (FLU) -> pitot_link / payload_gimbal_link',
    sitlTargets: ['PX4 SITL (gz_advanced_plane / plane)', 'ArduPilot Plane SITL'],
    modules: [
      {
        name: 'perception/',
        role: 'EO/IR target tracking, terrain/runway obstacle awareness, and ADS-B DAA inputs.'
      },
      {
        name: 'localization/',
        role: 'GNSS + IMU + pitot airspeed + online wind vector estimation fusion.'
      },
      {
        name: 'planning/',
        role: 'Minimum-turn-radius Dubins corridors, loiter orbits, and wind-aware energy routing.'
      },
      {
        name: 'control/',
        role: 'Airspeed, altitude, and roll command generation feeding inner L1/TECS controller loops.'
      },
      {
        name: 'mission/',
        role: 'Catapult/hand/runway launch, cruise legs, rally loiters, and 6-deg glide-slope landing.'
      }
    ],
    paramsHighlights: [
      { key: 'airspeed_envelope', value: 'Stall 11.0 · Cruise 18.0 · Max 28.0 m/s' },
      { key: 'min_turn_radius_m', value: '45.0 m (max bank 35 deg)' },
      { key: 'loiter_radius_m', value: '60.0 m' },
      { key: 'approach_glide_slope', value: '6.0 deg (ardupilot_mavros / px4)' }
    ],
    yamlSnippet: `uas_fixed_wing:
  ros__parameters:
    vehicle_class: "fixed_wing"
    autopilot_backend: "ardupilot_mavros"
    use_sim_time: true
    envelope:
      stall_airspeed_mps: 11.0
      cruise_airspeed_mps: 18.0
      max_airspeed_mps: 28.0
      min_turn_radius_m: 45.0
      max_bank_angle_deg: 35.0
    mission: { loiter_radius_m: 60.0, approach_glide_slope_deg: 6.0 }`,
    quickstartCmd: `# Request private evaluation archive / deploy key at /contact/?topic=srv-01
# Unpack UAS_Fixed_Wing_Autonomy_Stack into ~/ros2_ws/src/
source /opt/ros/humble/setup.bash
rosdep install --from-paths src --ignore-src -r -y
colcon build --symlink-install --packages-up-to uas_fixed_wing_bringup`,
    dockerCmd: `docker build --build-arg ROS_DISTRO=humble -t sarisa/uas_fixed_wing -f docker/Dockerfile .`,
    blogSlug: 'uas-fixed-wing-dubins-tecs-corridor-autonomy',
    blogTitle: 'How to Configure UAS_Fixed_Wing: Stall Envelopes, Wind & Dubins L1/TECS',
    workbenchHref: '/workbench/?tool=bandwidth',
    workbenchLabel: 'EO/IR Payload Bandwidth Tool'
  },
  {
    id: 'uas-vtol',
    slug: 'uas-vtol-autonomy-stack',
    repoName: 'UAS_Vtol_Autonomy_Stack',
    bringupPackage: 'uas_vtol_bringup',
    githubUrl: '/contact/?topic=srv-01&stack=uas-vtol-autonomy-stack',
    githubDocsUrl: '/guides/uas-vtol-transition-manager-safety-envelope/',
    vehicleClass: 'Hybrid VTOL (quadplane | tiltrotor | tailsitter)',
    categoryLabel: 'VTOL Hybrid',
    middleware: 'ROS 2 + PX4 (Micro XRCE-DDS / MAVSDK) or ArduPilot (MAVROS)',
    rosDistros: ['Humble', 'Jazzy'],
    accessModel: 'Commercial SaaS · Eval Access',
    maintainer: 'SARISA Robotics (Sarisa Sai Dinesh)',
    whatItDoes:
      'Governs vertical takeoff, 15 m/s airspeed-gated forward transition, back-transition abort recovery back to hover if timeouts fire, and wind-aligned VTOL landing corridors.',
    summary:
      'Hybrid VTOL stack managing vertical hover, fixed-wing cruise, abort-safe transition state machines, and dual optical-flow/pitot sensor fusion.',
    frameChain: 'map (ENU) -> odom -> base_link (FLU) -> tilt_rotor_* / pitot_link / downward_rangefinder_link',
    sitlTargets: ['PX4 SITL (gz_standard_vtol)', 'ArduPilot QuadPlane SITL'],
    modules: [
      {
        name: 'transition_manager/',
        role: 'Explicit MC -> TRANSITION_FW -> FW -> TRANSITION_MC -> LAND FSM with timeout abort.'
      },
      {
        name: 'perception/',
        role: 'Landing-zone clearance verification, vertical obstacle detection, and cruise DAA.'
      },
      {
        name: 'localization/',
        role: 'Multi-mode sensor fusion spanning hover optical flow/rangefinder and pitot/GNSS cruise.'
      },
      {
        name: 'planning/',
        role: 'Hybrid planner combining vertical ascent/approach cylinders with Dubins cruise corridors.'
      },
      {
        name: 'control/',
        role: 'Mode-aware setpoint router keeping actuator and airspeed commands within flight phase limits.'
      },
      {
        name: 'mission/',
        role: 'End-to-end VTOL delivery/survey sequencing with wind-aligned approach headings.'
      }
    ],
    paramsHighlights: [
      { key: 'vtol_type', value: 'quadplane | tiltrotor | tailsitter' },
      { key: 'transition_airspeed', value: '15.0 m/s target (@ >= 20.0 m alt)' },
      { key: 'transition_timeout', value: '12.0 s -> abort_to_hover_on_timeout: true' },
      { key: 'flight_envelope', value: 'Hover 5.0 m/s · Cruise 20.0 m/s · Max Alt 150 m' }
    ],
    yamlSnippet: `uas_vtol:
  ros__parameters:
    vehicle_class: "vtol"
    vtol_type: "quadplane"
    autopilot_backend: "px4_xrce_dds"
    transition:
      target_transition_airspeed_mps: 15.0
      min_transition_altitude_m: 20.0
      max_transition_duration_s: 12.0
      abort_to_hover_on_timeout: true`,
    quickstartCmd: `# Request private evaluation archive / deploy key at /contact/?topic=srv-01
# Unpack UAS_Vtol_Autonomy_Stack into ~/ros2_ws/src/
source /opt/ros/humble/setup.bash
rosdep install --from-paths src --ignore-src -r -y
colcon build --symlink-install --packages-up-to uas_vtol_bringup`,
    dockerCmd: `docker build --build-arg ROS_DISTRO=humble -t sarisa/uas_vtol -f docker/Dockerfile .`,
    blogSlug: 'uas-vtol-transition-manager-safety-envelope',
    blogTitle: 'How to Implement UAS_Vtol: Abort-Safe MC-to-FW Transition State Machines',
    workbenchHref: '/workbench/?tool=uav',
    workbenchLabel: 'Size VTOL Hover Motors'
  },
  {
    id: 'uas-custom-frame',
    slug: 'uas-custom-frame-autonomy-stack',
    repoName: 'UAS_Custom_Frame_Autonomy_Stack',
    bringupPackage: 'uas_custom_frame_bringup',
    githubUrl: '/contact/?topic=srv-01&stack=uas-custom-frame-autonomy-stack',
    githubDocsUrl: '/guides/uas-custom-frame-control-allocation-sysid/',
    vehicleClass: 'Experimental Airframes (coaxial | tri-rotor | morphing | tethered)',
    categoryLabel: 'Custom Frame',
    middleware: 'ROS 2 + PX4 (Control Allocation / Micro XRCE-DDS) or ArduPilot (custom scripting / MAVROS)',
    rosDistros: ['Humble', 'Jazzy'],
    accessModel: 'Commercial SaaS · Eval Access',
    maintainer: 'SARISA Robotics (Sarisa Sai Dinesh)',
    whatItDoes:
      'Turns parametric CAD URDF/SDF inertia tensors and ESC thrust curves into calibrated PX4/ArduPilot effectiveness matrices, protected by 10m tethered clamps during chirp/doublet sys-ID flights.',
    summary:
      'Experimental airframe stack featuring parametric URDF/SDF inertia models, custom mixer effectiveness matrices, tethered safety clamps, and sys-ID flight profiles.',
    frameChain: 'map (ENU) -> odom -> base_link (FLU) -> custom actuator & skewed IMU mounts',
    sitlTargets: ['PX4 Control Allocation Gazebo SITL', 'Bench Thrust-Stand & Tethered Rig'],
    modules: [
      {
        name: 'description/',
        role: 'Parametric URDF/Xacro and Gazebo SDF vehicle models, inertia tensors, and rotor geometries.'
      },
      {
        name: 'control_allocation/',
        role: 'Custom mixer geometry templates, effectiveness matrices, thrust-curve calibration, and saturation handling.'
      },
      {
        name: 'localization/',
        role: 'Flexible estimator configs compensating for non-orthogonal IMU/sensor mounting orientations.'
      },
      {
        name: 'planning/',
        role: 'Envelope-constrained trajectory planning parameterized by custom thrust-to-weight limits.'
      },
      {
        name: 'mission/',
        role: 'Experimental sys-ID flight profiles (step response, hover soak, doublet/chirp, tethered bounds).'
      }
    ],
    paramsHighlights: [
      { key: 'airframe_profile', value: 'custom_rev_a (2.5 kg · 6 actuators)' },
      { key: 'tethered_safety_limits', value: 'true (max_alt 10.0 m · max_tilt 20.0 deg)' },
      { key: 'sysid_logging', value: 'true (doublet & frequency-sweep logging)' },
      { key: 'control_allocation', value: 'Custom PX4 effectiveness matrix' }
    ],
    yamlSnippet: `uas_custom_frame:
  ros__parameters:
    vehicle_class: "custom"
    airframe_id: "custom_rev_a"
    mass_kg: 2.5
    actuator_count: 6
    test_mode:
      tethered_safety_limits: true
      max_altitude_m: 10.0
      max_tilt_deg: 20.0
      enable_sysid_logging: true`,
    quickstartCmd: `# Request private evaluation archive / deploy key at /contact/?topic=srv-01
# Unpack UAS_Custom_Frame_Autonomy_Stack into ~/ros2_ws/src/
source /opt/ros/humble/setup.bash
rosdep install --from-paths src --ignore-src -r -y
colcon build --symlink-install --packages-up-to uas_custom_frame_bringup`,
    dockerCmd: `docker build --build-arg ROS_DISTRO=humble -t sarisa/uas_custom_frame -f docker/Dockerfile .`,
    blogSlug: 'uas-custom-frame-control-allocation-sysid',
    blogTitle: 'How to Calibrate UAS_Custom_Frame: Mixers, URDF Inertia & Tethered Sys-ID',
    workbenchHref: '/workbench/?tool=inertia',
    workbenchLabel: 'Validate Custom URDF Inertia'
  }
];

export const UAS_MULTI_ROTOR_ROADMAP: MultiRotorRoadmapTrack[] = [
  {
    id: 'vins-autonomy-track',
    folderName: 'Vins_Autonomy_Stack',
    title: 'VINS GNSS-Denied Autonomy Track',
    focusArea: 'Visual-Inertial Odometry · Indoor & Canopy Flight',
    status: 'Active R&D · Multi-Rotor Module',
    whatItDoes: 'Maintains drift-bounded metric position lock without GPS satellites using synchronized global-shutter stereo vision and high-rate IMU pre-integration.',
    summary:
      'Tightly coupled global-shutter stereo-inertial estimator integration piping hardware-triggered IMU + camera frames through uas_flight_bridge into PX4 EKF2 EV fusion.',
    pipelineNotes: [
      'Hardware time-sync IMU + stereo camera extrinsics calibrated before bench hover tests.',
      'Publishes /fmu/in/vehicle_visual_odometry in FRD/NED with innovation gate fallback to optical flow.'
    ],
    relatedCatalogSlugs: ['uas-multirotor-autonomy-stack', 'uas-common-core', 'px4-ros-com'],
    workbenchHref: '/workbench/?tool=bandwidth'
  },
  {
    id: 'dsmac-autonomy-track',
    folderName: 'Dsmac_Autonomy_Stack',
    title: 'DSMAC Terrain-Relative Navigation Track',
    focusArea: 'Nadir Scene Matching · Denied GNSS Drift Reset',
    status: 'Active R&D · Multi-Rotor Module',
    whatItDoes: 'Correlates downward onboard camera tiles against pre-stored georeferenced ortho-imagery to eliminate long-corridor INS drift during RF/GNSS jamming.',
    summary:
      'Digital Scene Matching Area Correlator pipeline aligning nadir onboard ortho-imagery against georeferenced terrain priors to bound cumulative drift on long BVLOS corridors.',
    pipelineNotes: [
      'Rotates nadir camera crops to match predicted heading and baro/laser-altimeter ground scale.',
      'Injects bounded position covariance updates cleanly via uas_common_core fusion adapters.'
    ],
    relatedCatalogSlugs: ['uas-multirotor-autonomy-stack', 'ardupilot', 'px4-autopilot'],
    workbenchHref: '/workbench/?tool=quaternion&preset=ned-enu'
  },
  {
    id: 'decentralized-swarm-track',
    folderName: 'Decentralized_Swarm_Autonomy_Stack',
    title: 'Decentralized Multi-UAV Swarm Track',
    focusArea: 'Formation Consensus · Reciprocal Obstacle Avoidance',
    status: 'Active R&D · Multi-Rotor Module',
    whatItDoes: 'Coordinates collision-free formation flying and dynamic airspace deconfliction across multiple UAVs without a ground station single point of failure.',
    summary:
      'Zero-SPOF multi-agent planning architecture exchanging compact trajectory polynomials and peer velocity intents over lossy tactical radios or Zenoh bridges.',
    pipelineNotes: [
      'Uses throttled trajectory broadcast and Zenoh session routing to prevent DDS multicast storms on Wi-Fi.',
      'Runs pairwise conflict checks inside planning/ with deterministic altitude-layer fallbacks.'
    ],
    relatedCatalogSlugs: ['uas-multirotor-autonomy-stack', 'ros2', 'px4-ros-com'],
    workbenchHref: '/workbench/?tool=dds'
  },
  {
    id: 'terminal-intercept-track',
    folderName: 'Terminal_Pursuit_Autonomy_Stack',
    title: 'High-Speed Terminal Intercept Guidance Track',
    focusArea: 'Agile Pursuit Control · SE(3) Body-Rate Setpoints',
    status: 'Active R&D · Multi-Rotor Module',
    whatItDoes: 'Computes high-rate proportional-navigation pursuit vectors and body-rate setpoints inside SITL under tight gimbal FOV and thrust saturation bounds.',
    summary:
      'High-rate reactive pursuit stack investigating proportional navigation (PN / ZEM), optical field-of-view constraints, and high-thrust tilt envelope saturation limits.',
    pipelineNotes: [
      'Bypasses slow outer position loops to test damped velocity/body-rate references inside SITL worlds.',
      'Pairs aerodynamic drag compensation with motor thrust-margin checks from Workbench UAV Sizing.'
    ],
    relatedCatalogSlugs: ['uas-multirotor-autonomy-stack', 'px4-autopilot', 'mavsdk'],
    workbenchHref: '/workbench/?tool=uav'
  }
];
