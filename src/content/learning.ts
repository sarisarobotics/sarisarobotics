import type { EngineeringGuide, LearningPath } from '../types/robotics';

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'lp-autonomous-drone',
    slug: 'building-an-autonomous-uav-with-px4',
    title: 'SARISA Multi-Rotor & Common Core Bringup Track',
    description:
      'Step-by-step workflow to deploy UAS_Common_Core, isolate NED ↔ ENU frames over PX4 uXRCE-DDS or ArduPilot MAVROS, verify Gazebo SITL, and build offboard multirotor autonomy.',
    target_audience: 'UAV software engineers deploying SARISA UAS_Common_Core & UAS_Multi_Rotor stacks',
    difficulty_level: 'intermediate',
    estimated_hours: 18,
    outcomes: [
      'Isolate PX4/ArduPilot NED/FRD transforms cleanly inside uas_flight_bridge',
      'Enforce 120m geofences, 25% battery RTL failsafes, and 2.0s link timeouts in uas_safety_manager',
      'Run deterministic Gazebo SITL offboard hover & obstacle-avoidance regressions',
      'Integrate VINS, DSMAC, Decentralized Swarm, and Intercept modules on top of uas_multirotor_bringup'
    ],
    featured: true,
    publication_status: 'published',
    guide_slugs: [
      'uas-common-core-ned-enu-bridge-architecture',
      'px4-offboard-ros2-architecture',
      'px4-ros2-gazebo-sitl-reproducible-workflow',
      'uas-multirotor-gnss-denied-and-swarm-roadmap'
    ],
    recommended_resource_slugs: [
      'uas-common-core',
      'uas-multirotor-autonomy-stack',
      'px4-autopilot',
      'px4-ros-com',
      'mavsdk',
      'gazebo-sim'
    ],
    capstone: {
      title: 'Milestone: Closed-Loop SITL Offboard Hover & Failsafe Verification',
      deliverable: 'Built uas_common_bringup + uas_multirotor_bringup colcon workspace passing XML/YAML lint and Gazebo SITL mission checks.',
      verification_criteria: [
        'Thrust-to-weight >= 2.0:1 and hover margin verified via Workbench UAV Thrust tool',
        'Zero altitude sign inversion on NED <-> ENU conversion checked via Workbench Quaternion Converter'
      ]
    }
  },
  {
    id: 'lp-vtol-fw-custom',
    slug: 'getting-started-with-ros2',
    title: 'Fixed-Wing, Hybrid VTOL & Custom Airframe Track',
    description:
      'Configure airspeed envelopes (Dubins/TECS), engineer abort-safe quadplane transitions in transition_manager, and validate custom multi-actuator URDF inertia and mixer effectiveness matrices.',
    target_audience: 'Senior GNC, VTOL, and custom UAV airframe integration engineers',
    difficulty_level: 'advanced',
    estimated_hours: 22,
    outcomes: [
      'Enforce 11 m/s stall floors and 45 m Dubins turn radii in UAS_Fixed_Wing_Autonomy_Stack',
      'Configure 15 m/s airspeed transition gates and 12 s timeout aborts in UAS_Vtol_Autonomy_Stack',
      'Derive custom mixer matrices and tethered limits (10 m alt / 20 deg tilt) in UAS_Custom_Frame_Autonomy_Stack'
    ],
    featured: true,
    publication_status: 'published',
    guide_slugs: [
      'uas-fixed-wing-dubins-tecs-corridor-autonomy',
      'uas-vtol-transition-manager-safety-envelope',
      'uas-custom-frame-control-allocation-sysid'
    ],
    recommended_resource_slugs: [
      'uas-fixed-wing-autonomy-stack',
      'uas-vtol-autonomy-stack',
      'uas-custom-frame-autonomy-stack',
      'ardupilot',
      'mavros',
      'gazebo-sim'
    ],
    capstone: {
      title: 'Milestone: Crosswind VTOL Transition & Custom Airframe Sys-ID Bench Validation',
      deliverable: 'Validated gz_standard_vtol transition log and checked custom URDF/SDF inertia tensors with zero physics instabilities.',
      verification_criteria: [
        'VTOL transition recovers cleanly to hover on injected airspeed timeout fault',
        'All custom airframe links satisfy URDF triangle-inequality inertia checks in Workbench'
      ]
    }
  }
];

export const ENGINEERING_GUIDES: EngineeringGuide[] = [
  {
    id: 'guide-uas-common-core',
    slug: 'uas-common-core-ned-enu-bridge-architecture',
    title: 'How to Build & Run UAS_Common_Core: NED/ENU Frame Isolation & Safety Arbitration',
    summary:
      'Step-by-step project guide showing how UAS_Common_Core separates autopilot NED/FRD frames behind uas_flight_bridge, enforces 120 m geofences, and drives mission state machines.',
    domain: 'aerial_robotics',
    difficulty_level: 'intermediate',
    estimated_minutes: 18,
    learning_path_slug: 'building-an-autonomous-uav-with-px4',
    step_order: 1,
    prerequisites: ['ROS 2 Humble or Jazzy', 'PX4 Micro XRCE-DDS or ArduPilot MAVROS fundamentals'],
    related_resource_slugs: ['uas-common-core', 'px4-autopilot', 'ardupilot', 'px4-ros-com', 'mavsdk', 'mavros'],
    publication_status: 'published',
    last_verified_at: '2026-12-26T00:00:00Z',
    updated_at: '2026-12-26T00:00:00Z',
    content_markdown: `## What UAS_Common_Core Does

Mixing aerospace **NED / FRD** coordinates from PX4 or ArduPilot directly inside ROS 2 autonomy planners (**ENU / FLU** per REP-105) is a top source of inverted-axis takeoff hazards. **\`UAS_Common_Core\`** provides the shared commercial backbone so every vehicle stack stays autopilot-agnostic.

### Core Modules Inside \`src/\`
1. **\`uas_flight_bridge/\`**: The sole boundary module converting PX4 (\`Micro XRCE-DDS\` / \`px4_msgs\` / \`MAVSDK\`) and ArduPilot (\`MAVROS\`) frames cleanly between NED/FRD and \`map -> odom -> base_link\` ENU/FLU.
2. **\`uas_safety_manager/\`**: Enforces configurable geofence bounds (\`max_altitude_m: 120.0\`, \`max_radius_m: 500.0\`), monitors heartbeat deadlines (\`telemetry_timeout_s: 2.0\`), and arbitrates automatic RTL (\`25.0%\`) and Land (\`15.0%\`) battery failsafes.
3. **\`uas_mission_core/\`**: Reusable waypoint/corridor mission state machine and structured status telemetry publisher.

### How to Build & Launch (Evaluation Workspace)
\`\`\`bash
# Request private evaluation deploy key via /contact/?topic=srv-01
# Once provisioned inside ~/ros2_ws/src/UAS_Common_Core:
source /opt/ros/humble/setup.bash
rosdep install --from-paths src --ignore-src -r -y
colcon build --symlink-install --packages-up-to uas_common_bringup
source install/setup.bash
\`\`\`

Verify every quaternion axis rotation first inside **SARISA Workbench NED ↔ ENU Converter** before launching SITL or HIL tests.`
  },
  {
    id: 'guide-uas-multirotor-roadmap',
    slug: 'uas-multirotor-gnss-denied-and-swarm-roadmap',
    title: 'How to Build UAS_Multi_Rotor: Offboard Flight, VINS, DSMAC & Decentralized Swarms',
    summary:
      'Complete implementation walkthrough for uas_multirotor_bringup, default safety kinematics (8 m/s cruise, 1.5 m clearance), and its 4 specialized multi-rotor autonomy tracks.',
    domain: 'aerial_robotics',
    difficulty_level: 'advanced',
    estimated_minutes: 24,
    learning_path_slug: 'building-an-autonomous-uav-with-px4',
    step_order: 4,
    prerequisites: ['UAS_Common_Core built cleanly', 'PX4 SITL gz_x500 setup'],
    related_resource_slugs: ['uas-multirotor-autonomy-stack', 'uas-common-core', 'px4-autopilot', 'mavsdk', 'gazebo-sim'],
    publication_status: 'published',
    last_verified_at: '2026-12-26T00:00:00Z',
    updated_at: '2026-12-26T00:00:00Z',
    content_markdown: `## What UAS_Multi_Rotor_Autonomy_Stack Does

Built directly atop \`UAS_Common_Core\`, **\`UAS_Multi_Rotor_Autonomy_Stack\`** powers \`quad_x\`, \`hex_x\`, and \`octo_x\` multirotors with conservative safety defaults (\`max_horizontal_speed_mps: 8.0\`, \`max_ascent_speed_mps: 3.0\`, \`min_obstacle_distance_m: 1.5\`).

### Core Architecture Slots
- **\`perception/\`**: Stereo/depth/LiDAR obstacle processing and AprilTag precision-landing target detection.
- **\`localization/\`**: EKF, visual-inertial odometry, and LIO fusion nodes outputting smoothed state estimates.
- **\`planning/\` & \`control/\`**: Local 3D corridor replanners feeding ENU setpoints cleanly through \`uas_flight_bridge\`.
- **\`mission/\`**: Automated takeoff (\`3.0 m\`), inspection survey legs, precision pad alignment, and RTL fail-safe recovery.

### 4 Specialized Multi-Rotor Autonomy Modules
1. **\`Vins_Autonomy_Stack\`**: Hardware time-synced stereo-IMU odometry for GPS-denied interiors and forest canopy flights.
2. **\`Dsmac_Autonomy_Stack\`**: Nadir Digital Scene Matching Area Correlator matching camera frames to ortho-imagery priors to cancel drift.
3. **\`Decentralized_Swarm_Autonomy_Stack\`**: Distributed trajectory deconfliction and formation flight without a ground-station SPOF.
4. **\`Terminal_Pursuit_Autonomy_Stack\`**: High-rate reactive pursuit guidance and SE(3) body-rate envelope verification in SITL.`
  },
  {
    id: 'guide-uas-fixed-wing',
    slug: 'uas-fixed-wing-dubins-tecs-corridor-autonomy',
    title: 'How to Run UAS_Fixed_Wing: Stall Envelopes, Wind Estimation & Dubins L1/TECS',
    summary:
      'Architecting fixed-wing UAS corridors with 11 m/s stall protection, pitot+GNSS wind vector fusion, 45 m minimum-turn Dubins planning, and 6-deg glide-slope landings.',
    domain: 'aerial_robotics',
    difficulty_level: 'advanced',
    estimated_minutes: 22,
    learning_path_slug: 'getting-started-with-ros2',
    step_order: 1,
    prerequisites: ['Fixed-wing aerodynamics & TECS basics', 'ArduPilot Plane or PX4 fixed-wing SITL'],
    related_resource_slugs: ['uas-fixed-wing-autonomy-stack', 'uas-common-core', 'ardupilot', 'px4-autopilot', 'mavros'],
    publication_status: 'published',
    last_verified_at: '2026-12-26T00:00:00Z',
    updated_at: '2026-12-26T00:00:00Z',
    content_markdown: `## What UAS_Fixed_Wing_Autonomy_Stack Does

Unlike rotorcraft, fixed-wing aircraft cannot hover or turn on a zero radius. **\`UAS_Fixed_Wing_Autonomy_Stack\`** enforces continuous aerodynamic envelopes across every planner and mission leg.

### Key Configured Bounds (\`platform.params.yaml\`)
- **Airspeed Envelope**: Stall floor \`11.0 m/s\`, nominal cruise \`18.0 m/s\`, max airspeed \`28.0 m/s\`.
- **Dubins Corridor Constraints**: \`min_turn_radius_m: 45.0\`, \`max_bank_angle_deg: 35.0\`, and \`loiter_radius_m: 60.0\`.
- **Launch & Recovery**: Catapult/hand/runway launch gates, wind-corrected orbit holds, and \`6.0 deg\` glide-slope approach sequencing.

### How to Test in SITL (Evaluation Access)
\`\`\`bash
# Request evaluation access at /contact/?topic=srv-01
# Once UAS_Fixed_Wing_Autonomy_Stack is inside ~/ros2_ws/src:
colcon build --symlink-install --packages-up-to uas_fixed_wing_bringup
\`\`\`
Test wind gusts and crosswind crab angles in ArduPilot Plane SITL (\`ardupilot_mavros\`) or PX4 \`gz_advanced_plane\` prior to runway trials.`
  },
  {
    id: 'guide-uas-vtol',
    slug: 'uas-vtol-transition-manager-safety-envelope',
    title: 'How to Engineer UAS_Vtol: Abort-Safe MC-to-Fixed-Wing Transition State Machines',
    summary:
      'Implementing the transition_manager FSM (MC -> TRANSITION_FW -> FW -> TRANSITION_MC -> LAND), 15 m/s pitot gates, 20 m floor checks, and back-transition aborts.',
    domain: 'aerial_robotics',
    difficulty_level: 'advanced',
    estimated_minutes: 20,
    learning_path_slug: 'getting-started-with-ros2',
    step_order: 2,
    prerequisites: ['Fixed-wing L1/TECS + Multirotor hover fundamentals'],
    related_resource_slugs: ['uas-vtol-autonomy-stack', 'uas-common-core', 'px4-autopilot', 'ardupilot', 'gazebo-sim'],
    publication_status: 'published',
    last_verified_at: '2026-12-26T00:00:00Z',
    updated_at: '2026-12-26T00:00:00Z',
    content_markdown: `## What UAS_Vtol_Autonomy_Stack Does

The transition corridor between multicopter hover and forward aerodynamic wing flight is the highest-risk regime for quadplanes and tiltrotors. **\`UAS_Vtol_Autonomy_Stack\`** enforces deterministic interlocks inside \`transition_manager/\`.

### Mandatory Transition Interlocks (\`config/platform.params.yaml\`)
1. **Altitude Gate**: Forward transition cannot trigger below \`min_transition_altitude_m: 20.0\`.
2. **Airspeed Gate**: Lift rotors remain armed until pitot airspeed clears \`target_transition_airspeed_mps: 15.0\`, transitioning smoothly into \`20.0 m/s\` fixed-wing cruise.
3. **Timeout Abort**: If transition stalls past \`max_transition_duration_s: 12.0\`, \`abort_to_hover_on_timeout: true\` immediately executes safe hover recovery.

Verify headwind, tailwind, and crosswind abort scenarios in PX4 \`gz_standard_vtol\` or ArduPilot QuadPlane SITL.`
  },
  {
    id: 'guide-uas-custom-frame',
    slug: 'uas-custom-frame-control-allocation-sysid',
    title: 'How to Calibrate UAS_Custom_Frame: Mixer Matrices, URDF Inertia & Tethered Sys-ID',
    summary:
      'Bringing up coaxial, tri-rotor, morphing, and 6-actuator rigs with parametric URDF/SDF inertia tensors, effectiveness matrices, and 10m/20deg tethered safety clamps.',
    domain: 'aerial_robotics',
    difficulty_level: 'advanced',
    estimated_minutes: 21,
    learning_path_slug: 'getting-started-with-ros2',
    step_order: 3,
    prerequisites: ['URDF/Xacro modeling & PID tuning fundamentals'],
    related_resource_slugs: ['uas-custom-frame-autonomy-stack', 'uas-common-core', 'px4-autopilot', 'gazebo-sim'],
    publication_status: 'published',
    last_verified_at: '2026-12-26T00:00:00Z',
    updated_at: '2026-12-26T00:00:00Z',
    content_markdown: `## What UAS_Custom_Frame_Autonomy_Stack Does

Non-standard multirotors—coaxial rigs, tilted tri-rotors, and morphing experimental airframes—cannot fly reliably with off-the-shelf quad_x mixers. **\`UAS_Custom_Frame_Autonomy_Stack\`** provides full geometric and sys-ID tooling from CAD to first tethered hover.

### Integration Workflow
1. **Parametric URDF & SDF (\`description/\`)**: Validate solid link inertia diagonals in **SARISA Workbench URDF Validator** so Gazebo contact dynamics never blow up.
2. **Control Allocation (\`control_allocation/\`)**: Encode calibrated ESC thrust curves and effectiveness matrices supporting custom actuator counts (\`actuator_count: 6\`).
3. **Tethered Sys-ID (\`test_mode\`)**: Lock conservative experimental guards (\`tethered_safety_limits: true\`, \`max_altitude_m: 10.0\`, \`max_tilt_deg: 20.0\`) while logging doublet and frequency-sweep chirp excitations.`
  },
  {
    id: 'guide-px4-offboard',
    slug: 'px4-offboard-ros2-architecture',
    title: 'PX4 Offboard Control with ROS 2: uXRCE-DDS, MAVSDK & Frame Conversions',
    summary:
      'Learn how companion computers communicate with PX4 over Micro XRCE-DDS vs MAVLink, convert ENU-to-NED frames safely, and handle offboard keep-alive heartbeats.',
    domain: 'aerial_robotics',
    difficulty_level: 'intermediate',
    estimated_minutes: 25,
    learning_path_slug: 'building-an-autonomous-uav-with-px4',
    step_order: 2,
    prerequisites: ['PX4 SITL basics', 'ROS 2 topics & QoS'],
    related_resource_slugs: ['px4-autopilot', 'px4-ros-com', 'mavsdk', 'mavros', 'uas-common-core'],
    publication_status: 'published',
    last_verified_at: '2026-12-26T00:00:00Z',
    updated_at: '2026-12-26T00:00:00Z',
    content_markdown: `## Flight Controller vs Companion Boundaries

Never run heavy perception or trajectory optimization directly on the flight controller MCU. Let **PX4** stabilize inner rate/attitude loops at 1 kHz while your ROS 2 companion publishes outer setpoints via **\`UAS_Common_Core\`**.

### Critical Offboard Rules
- Stream \`OffboardControlMode\` keep-alive messages continuously at >= 5 Hz before engaging Offboard mode.
- Isolate NED <-> ENU frame transformations cleanly inside \`uas_flight_bridge\` rather than negating axes inline in planner nodes.`
  },
  {
    id: 'guide-px4-sitl-repro',
    slug: 'px4-ros2-gazebo-sitl-reproducible-workflow',
    title: 'Reproducible PX4 + Gazebo + ROS 2 uXRCE-DDS SITL Workflow',
    summary:
      'Step-by-step container and host bringup launching PX4 Gazebo X500 SITL, MicroXRCEAgent, and SARISA offboard nodes safely.',
    domain: 'aerial_robotics',
    difficulty_level: 'intermediate',
    estimated_minutes: 22,
    learning_path_slug: 'building-an-autonomous-uav-with-px4',
    step_order: 3,
    prerequisites: ['ROS 2 Humble or Jazzy', 'Ubuntu 22.04/24.04 or Docker'],
    related_resource_slugs: ['px4-autopilot', 'px4-ros-com', 'gazebo-sim', 'uas-common-core'],
    publication_status: 'published',
    last_verified_at: '2026-12-26T00:00:00Z',
    updated_at: '2026-12-26T00:00:00Z',
    content_markdown: `## Deterministic SITL Bringup Sequence

Every controller edit should pass Gazebo Software-in-the-Loop regression before touching brushless motors or battery packs.

\`\`\`bash
# Terminal 1: PX4 Gazebo X500 SITL
cd ~/PX4-Autopilot && make px4_sitl gz_x500

# Terminal 2: Micro XRCE-DDS Agent
MicroXRCEAgent udp4 -p 8888
\`\`\`

Verify \`ros2 topic list | grep /fmu\`, check NED/ENU signs in **SARISA Workbench**, and verify hover throttle margins before hardware bench tests.`
  },
  {
    id: 'guide-uav-gps-denied',
    slug: 'uav-gps-denied-vio-workflow',
    title: 'GPS-Denied UAV Navigation: External Vision Fusion & Safety Checks',
    summary:
      'How to configure EKF2 external vision inputs, time synchronization, vibration isolation, and innovation checks for indoor and denied-GNSS flight.',
    domain: 'aerial_robotics',
    difficulty_level: 'advanced',
    estimated_minutes: 26,
    learning_path_slug: null,
    step_order: 5,
    prerequisites: ['PX4 offboard architecture', 'Camera-IMU hardware synchronization'],
    related_resource_slugs: ['uas-multirotor-autonomy-stack', 'uas-common-core', 'px4-autopilot', 'px4-ros-com'],
    publication_status: 'published',
    last_verified_at: '2026-12-26T00:00:00Z',
    updated_at: '2026-12-26T00:00:00Z',
    content_markdown: `## Reliable Indoor & GNSS-Denied State Estimation

Visual-inertial navigation fails quickly when rolling-shutter cameras, poorly isolated IMUs, or uncalibrated extrinsics corrupt EKF2 innovation gates.

### Engineering Checklist
1. Use global-shutter synchronized stereo/IMU hardware wired over high-bandwidth CSI or Ethernet.
2. Pipe clean FRD/NED odometry messages to \`/fmu/in/vehicle_visual_odometry\` via \`uas_flight_bridge\`.
3. Configure downward rangefinder + optical flow backup inside \`UAS_Multi_Rotor_Autonomy_Stack\` for textureless zones.`
  }
];
