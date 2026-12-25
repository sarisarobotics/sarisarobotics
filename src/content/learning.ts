import type { EngineeringGuide, LearningPath } from '../types/robotics';

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'lp-ros2-fundamentals',
    slug: 'getting-started-with-ros2',
    title: 'Getting Started with ROS 2',
    description:
      'Master nodes, topics, services, actions, DDS middleware, URDF robot modeling, and tf2 coordinate transforms using modern ROS 2 Jazzy/Humble conventions.',
    target_audience: 'Students, C++/Python software engineers entering robotics',
    difficulty_level: 'beginner',
    estimated_hours: 18,
    outcomes: [
      'Structure modular ROS 2 workspaces using colcon and ament_cmake/ament_python',
      'Design coordinate frames compliant with REP-103 and REP-105',
      'Author URDF/Xacro robot models and inspect transforms with tf2',
      'Interface real sensors and differential-drive actuators cleanly'
    ],
    featured: true,
    publication_status: 'published',
    guide_slugs: ['ros2-architecture-and-tf2-frames', 'urdf-and-ros2-control-basics'],
    recommended_resource_slugs: ['ros2', 'ros2-documentation', 'articulated-robotics', 'turtlebot-4'],
    capstone: {
      title: 'Project: Multi-Node Gazebo TurtleBot Telemetry & TF Inspector',
      deliverable: 'A reproducible colcon workspace launching robot_state_publisher, teleop_twist_keyboard, and verified map -> odom -> base_link frames.',
      verification_criteria: [
        'ros2 run tf2_tools view_frames outputs zero broken parent-child links',
        'All moving links use valid diagonal <inertial> tensors checked in Workbench URDF Inertia'
      ]
    }
  },
  {
    id: 'lp-amr-nav2',
    slug: 'autonomous-mobile-robotics-with-nav2',
    title: 'Learning Autonomous Mobile Robotics',
    description:
      'Build an end-to-end Autonomous Mobile Robot (AMR) pipeline from wheel odometry and 2D LiDAR mapping to costmaps, behavior trees, and recovery behaviors.',
    target_audience: 'ROS 2 developers and ground robotics engineers',
    difficulty_level: 'intermediate',
    estimated_hours: 24,
    outcomes: [
      'Configure ros2_control hardware interfaces for differential/Ackermann bases',
      'Build persistent 2D occupancy maps using SLAM Toolbox',
      'Tune Nav2 planner/controller plugins and BehaviorTree.CPP navigation flows',
      'Validate obstacle avoidance in Gazebo prior to physical rollout'
    ],
    featured: true,
    publication_status: 'published',
    guide_slugs: ['ros2-architecture-and-tf2-frames', 'differential-drive-kinematics-and-ekf', 'nav2-costmaps-and-behavior-trees', 'ros2-nav2-gazebo-reproducible-simulation'],
    recommended_resource_slugs: ['nav2', 'robot-localization', 'slam-toolbox', 'ros2-control', 'behaviortree-cpp', 'sllidar-ros2'],
    capstone: {
      title: 'Project: Closed-Loop Gazebo Nav2 SLAM Warehouse Mission',
      deliverable: 'Autonomous multi-waypoint navigation stack fusing EKF odometry and SLAM Toolbox without corner clipping.',
      verification_criteria: [
        'Wheel saturation remains <= 85% via Workbench Diff-Drive Kinematics YAML',
        'Goal tolerances (< 0.15 m) succeed across 3 consecutive seeded Gazebo obstacle runs'
      ]
    }
  },
  {
    id: 'lp-autonomous-drone',
    slug: 'building-an-autonomous-uav-with-px4',
    title: 'Building an Autonomous Drone (PX4 + Companion ROS 2)',
    description:
      'Understand flight controller architecture, EKF2 state estimation, MAVLink/XRCE-DDS offboard control, SITL Gazebo simulation, and precision safety geofences.',
    target_audience: 'Aerial robotics engineers, UAV students, and researchers',
    difficulty_level: 'intermediate',
    estimated_hours: 28,
    outcomes: [
      'Distinguish inner-loop flight stabilization from companion-computer offboard autonomy',
      'Integrate PX4 uXRCE-DDS / MAVSDK with ROS 2 NED-to-ENU frame conversions',
      'Run Software-in-the-Loop (SITL) missions in Gazebo before field testing',
      'Design GPS-denied visual-inertial navigation pipelines'
    ],
    featured: true,
    publication_status: 'published',
    guide_slugs: ['px4-offboard-ros2-architecture', 'px4-ros2-gazebo-sitl-reproducible-workflow', 'uav-gps-denied-vio-workflow', 'uas-common-core-ned-enu-bridge-architecture'],
    recommended_resource_slugs: ['uas-common-core', 'uas-multirotor-autonomy-stack', 'px4-autopilot', 'px4-ros-com', 'mavsdk', 'mavros', 'ego-planner-v2', 'gazebo-sim'],
    capstone: {
      title: 'Project: PX4 uXRCE-DDS Gazebo Offboard Box Trajectory & Failsafe',
      deliverable: 'Python/C++ ROS 2 offboard node commanding 5m square hover and clean auto-land via MicroXRCEAgent.',
      verification_criteria: [
        'Thrust-to-weight >= 2.0:1 and hover margin verified via Workbench UAV Thrust tool',
        'Zero altitude sign inversion on NED <-> ENU conversion checked in PlotJuggler .ulg logs'
      ]
    }
  },
  {
    id: 'lp-slam-navigation',
    slug: 'learning-slam-and-localization',
    title: 'Learning SLAM & Sensor Fusion',
    description:
      'Dive into visual, visual-inertial, and LiDAR SLAM theory, calibration, loop closure, and quantitative benchmarking against EuRoC and TUM RGB-D datasets.',
    target_audience: 'Perception engineers and autonomous vehicle researchers',
    difficulty_level: 'advanced',
    estimated_hours: 30,
    outcomes: [
      'Calibrate camera intrinsics and camera-IMU extrinsics accurately',
      'Compare filter-based VIO (OpenVINS) against optimization-based SLAM (ORB-SLAM3, VINS-Fusion)',
      'Evaluate Absolute Trajectory Error (ATE) on standard benchmark datasets'
    ],
    featured: true,
    publication_status: 'published',
    guide_slugs: ['vio-and-slam-calibration-checklist'],
    recommended_resource_slugs: ['open-vins', 'orb-slam3', 'vins-fusion', 'kiss-icp', 'fast-lio', 'euroc-mav-dataset', 'tum-rgbd-dataset'],
    capstone: {
      title: 'Project: Quantitative ATE Evaluation on EuRoC MH_01–MH_05',
      deliverable: 'MCAP/bag benchmark harness comparing OpenVINS or KISS-ICP trajectory RMSE against Vicon ground truth.',
      verification_criteria: [
        'Camera-IMU time offset td converged with reprojection error < 0.3 px',
        'Uncompressed sensor MCAP bitrate <= 70% of storage I/O ceiling via Workbench Sensor Sizing'
      ]
    }
  },
  {
    id: 'lp-simulation',
    slug: 'starting-with-robotic-simulation',
    title: 'Starting with Robotic Simulation & Digital Twins',
    description:
      'Select the right simulator for physics fidelity, sensor emulation, or RL throughput across Gazebo, MuJoCo, Webots, and NVIDIA Isaac Sim.',
    target_audience: 'Robotics engineers, simulation leads, and AI researchers',
    difficulty_level: 'beginner',
    estimated_hours: 16,
    outcomes: [
      'Match simulation engines to task requirements (contact physics vs sensor realism)',
      'Bridge Gazebo sensor topics into ROS 2 with ros_gz_bridge',
      'Avoid common sim-to-real discrepancies in inertia, friction, and latency'
    ],
    featured: false,
    publication_status: 'published',
    guide_slugs: ['choosing-a-robotics-simulator', 'ros2-nav2-gazebo-reproducible-simulation', 'isaac-mujoco-sim-to-real-workflow'],
    recommended_resource_slugs: ['gazebo-sim', 'ros-gz', 'mujoco', 'webots', 'nvidia-isaac-sim'],
    capstone: {
      title: 'Project: Deterministic URDF World & Headless CI Regression Runner',
      deliverable: 'Reproducible Gazebo or MuJoCo scenario with zero contact NaNs and automated spawn/step sanity tests.',
      verification_criteria: [
        'All moving links respect diagonal inertia triangle inequality via Workbench URDF tool',
        'Sim step real-time factor (RTF) stays >= 0.85x under full sensor streaming'
      ]
    }
  },
  {
    id: 'lp-ai-vision',
    slug: 'ai-and-computer-vision-for-robotics',
    title: 'AI & Computer Vision for Robotics',
    description:
      'Combine 2D/3D perception (OpenCV, PCL, Open3D, MMDetection3D) with modern manipulation policy learning (LeRobot, Octo, Open X-Embodiment).',
    target_audience: 'ML engineers entering physical AI and perception teams',
    difficulty_level: 'intermediate',
    estimated_hours: 22,
    outcomes: [
      'Process depth clouds and perform ICP registration with Open3D and PCL',
      'Deploy real-time RGB-D and stereo pipelines on Jetson Orin edge compute',
      'Train and evaluate visuomotor policies on open manipulation datasets'
    ],
    featured: true,
    publication_status: 'published',
    guide_slugs: ['3d-point-cloud-perception-pipeline'],
    recommended_resource_slugs: ['opencv', 'open3d', 'point-cloud-library', 'lerobot', 'realsense-ros'],
    capstone: {
      title: 'Project: Real-Time 3D Tabletop Object Segmentation & Pose Pipeline',
      deliverable: 'ROS 2 C++/Python node clustering RGB-D clouds with Open3D and publishing 6-DOF object poses at >= 15 Hz.',
      verification_criteria: [
        'Voxel + RANSAC plane filtering keeps per-frame latency < 45 ms on CPU/Jetson',
        'Verified camera link bandwidth within USB-3 budget via Workbench Sensor Sizing'
      ]
    }
  },
  {
    id: 'lp-embodied-vla',
    slug: 'embodied-ai-and-vla-policies',
    title: 'Embodied AI, Imitation Learning & VLA Fine-Tuning',
    description:
      'Go from bilateral leader-follower teleoperation and LeRobot HDF5/Parquet episodes to fine-tuning Action-Chunking Transformers and Vision-Language-Action policies.',
    target_audience: 'Physical AI researchers, ML engineers, and manipulation builders',
    difficulty_level: 'advanced',
    estimated_hours: 26,
    outcomes: [
      'Assemble and calibrate low-cost bimanual hardware rigs like SO-ARM100 with Dynamixel SDK',
      'Record synchronized RGB + joint-state trajectories in LeRobot / MCAP datasets',
      'Train and deploy ACT, Diffusion Policy, Octo, and OpenVLA checkpoints smoothly at control rates'
    ],
    featured: true,
    publication_status: 'published',
    guide_slugs: ['embodied-ai-vla-training-workflow', 'isaac-mujoco-sim-to-real-workflow', 'choosing-a-robotics-simulator'],
    recommended_resource_slugs: ['lerobot', 'openvla', 'openpi', 'octo-robot-policy', 'so-arm100', 'open-x-embodiment'],
    capstone: {
      title: 'Project: Fine-Tuned Action-Chunking Manipulation Policy in MuJoCo / SO-ARM100',
      deliverable: '50-episode LeRobot dataset plus trained ACT/VLA checkpoint evaluated on randomized pick-and-place poses.',
      verification_criteria: [
        'Camera and joint timestamps synchronized within < 10 ms jitter',
        'Published Hub Card YAML passes Workbench Card Builder checks'
      ]
    }
  },
  {
    id: 'lp-underwater-space',
    slug: 'underwater-and-space-autonomy',
    title: 'Underwater AUV & Spaceflight Robotics Track',
    description:
      'Build marine buoyancy/ArduSub navigation missions with Orca4 in Gazebo Harmonic alongside deterministic NASA F Prime / Space ROS avionics.',
    target_audience: 'Marine ROV/AUV engineers and aerospace robotics builders',
    difficulty_level: 'advanced',
    estimated_hours: 24,
    outcomes: [
      'Configure ArduSub + MAVROS telemetry over BlueOS and verify Gazebo Harmonic buoyancy',
      'Design 3D underwater waypoints using Orca4 Nav2 plugins',
      'Separate deterministic flight components with NASA JPL F Prime and Space ROS Jazzy'
    ],
    featured: true,
    publication_status: 'published',
    guide_slugs: ['ros2-architecture-and-tf2-frames', 'choosing-a-robotics-simulator'],
    recommended_resource_slugs: ['orca4-bluerov2', 'blueos', 'ping-viewer', 'nasa-fprime', 'nasa-astrobee', 'space-ros'],
    capstone: {
      title: 'Project: Simulated BlueROV2 Autonomous Station-Keeping + Telemetry Inspection',
      deliverable: 'Reproducible Orca4 Gazebo Harmonic mission plus F Prime command/telemetry loop validated locally.',
      verification_criteria: [
        'Static and odometry transforms verified cleanly in Workbench TF2 Tree Inspector',
        'Rigid-body thruster/buoyancy inertias checked in Workbench URDF Inertia'
      ]
    }
  }
];

export const ENGINEERING_GUIDES: EngineeringGuide[] = [
  {
    id: 'guide-ros2-tf2',
    slug: 'ros2-architecture-and-tf2-frames',
    title: 'ROS 2 Middleware Architecture & REP-105 Coordinate Frames',
    summary:
      'How DDS QoS profiles, lifecycle nodes, and the map -> odom -> base_link tf2 tree prevent silent synchronization bugs on mobile robots.',
    domain: 'middleware',
    difficulty_level: 'beginner',
    estimated_minutes: 18,
    learning_path_slug: 'getting-started-with-ros2',
    step_order: 1,
    prerequisites: ['Basic Linux CLI', 'Python or C++ fundamentals'],
    related_resource_slugs: ['ros2', 'ros2-documentation', 'nav2', 'slam-toolbox'],
    publication_status: 'published',
    last_verified_at: '2026-12-23T00:00:00Z',
    updated_at: '2026-12-23T00:00:00Z',
    content_markdown: `## Why Coordinate Conventions Decide Autonomy Reliability

Most early mobile-robot failures stem not from broken planners, but from mismatched coordinate frames or incompatible DDS Quality-of-Service (QoS) policies.

### ROS 2 Distributions & Support Windows (from ROS Releases)
- **Lyrical Luth (May 22, 2026 – May 2031 LTS):** Current Ubuntu 26.04 LTS baseline; verify per-package availability in \`rosdistro\` before migrating production stacks.
- **Jazzy Jalisco (May 23, 2024 – May 2029 LTS):** Recommended Ubuntu 24.04 production LTS with full Gazebo Harmonic and MoveIt 2 support.
- **Humble Hawksbill (May 23, 2022 – May 2027 LTS):** Widely deployed Ubuntu 22.04 LTS ending May 2027; plan migrations to Jazzy or Lyrical.
- **Kilted Kaiju (May 2025 – Nov 2026) & Foxy Fitzroy (Ended Jun 2023):** Standard/earlier releases that have reached end-of-life.

### Canonical Ground Robot Frame Chain (REP-103 & REP-105)
- **X-forward, Y-left, Z-up (ENU / right-handed)** for ground robots.
- **\`map -> odom\`**: Published by global localization or SLAM (e.g., \`slam_toolbox\` or AMCL). Smoothness is **not** guaranteed here because loop closures correct accumulated drift.
- **\`odom -> base_link\`**: Published by continuous local odometry (wheel encoders + IMU EKF). Locally smooth and drift-accumulating, never jumping abruptly.
- **\`base_link -> sensor_frame\`**: Static rigid transforms from URDF/robot_state_publisher.

### QoS Pitfalls Between Sensors and Nav2
- Sensor drivers (cameras, LiDARs) usually publish with \`Best Effort\` + \`Volatile\` durability to avoid blocking real-time streams.
- Map servers and static transforms often publish with \`Transient Local\` durability so late-joining subscribers immediately receive the map.
- Always verify QoS compatibility with \`ros2 topic info -v <topic>\` when a subscriber connects without receiving messages.`
  },
  {
    id: 'guide-urdf-control',
    slug: 'urdf-and-ros2-control-basics',
    title: 'Robot Modeling with URDF/Xacro and ros2_control Hardware Interfaces',
    summary:
      'Structuring clean kinematic chains, inertial parameters, and real-time hardware controllers that work identically in Gazebo and physical hardware.',
    domain: 'mobile_robotics',
    difficulty_level: 'beginner',
    estimated_minutes: 22,
    learning_path_slug: 'getting-started-with-ros2',
    step_order: 2,
    prerequisites: ['ROS 2 workspace setup', 'REP-103 frame conventions'],
    related_resource_slugs: ['ros2-control', 'gazebo-sim', 'turtlebot-4', 'articulated-robotics'],
    publication_status: 'published',
    last_verified_at: '2026-12-23T00:00:00Z',
    updated_at: '2026-12-23T00:00:00Z',
    content_markdown: `## Separating Kinematics from Hardware Drivers

Using \`ros2_control\` allows the exact same controller YAML (\`diff_drive_controller\`, \`joint_trajectory_controller\`) to drive both a simulated Gazebo robot and physical motor drivers.

### Essential Checklist for Production URDFs
1. **Accurate Inertial Tensors**: Never leave placeholder identity matrices on moving links; physics engines become unstable or topple under acceleration.
2. **Collision vs Visual Meshes**: Keep visual meshes detailed if needed, but use primitive cylinders/boxes or convex hulls for collision geometry to keep simulation real-time.
3. **\`<ros2_control>\` Hardware Tag**: Switch cleanly between \`gz_ros2_control/GazeboSimSystem\` in simulation and your real hardware plugin on the vehicle.`
  },
  {
    id: 'guide-nav2-bt',
    slug: 'nav2-costmaps-and-behavior-trees',
    title: 'Designing Deterministic Navigation Flows with Nav2 & BehaviorTree.CPP',
    summary:
      'Practical tuning of layered costmaps, MPPI/Regulated Pure Pursuit controllers, and custom recovery subtrees in BehaviorTree.CPP.',
    domain: 'mobile_robotics',
    difficulty_level: 'intermediate',
    estimated_minutes: 25,
    learning_path_slug: 'autonomous-mobile-robotics-with-nav2',
    step_order: 2,
    prerequisites: ['tf2 tree verified', '2D LiDAR or depth scan topic active'],
    related_resource_slugs: ['nav2', 'behaviortree-cpp', 'slam-toolbox', 'nav2-documentation'],
    publication_status: 'published',
    last_verified_at: '2026-12-23T00:00:00Z',
    updated_at: '2026-12-23T00:00:00Z',
    content_markdown: `## Inside the Nav2 Execution Loop

Nav2 orchestrates navigation through an XML-defined **BehaviorTree.CPP** graph rather than a rigid finite-state machine.

### Layered Costmaps
- **Static Layer**: Loads occupancy grid from map server.
- **Obstacle / Voxel Layer**: Marks dynamic sensor detections and raytraces free space.
- **Inflation Layer**: Propagates lethal obstacle distance by robot inscribed radius + safety padding.

### Practical Tuning Tips
- Set \`robot_radius\` or exact \`footprint\` polygon truthfully; an understated footprint causes corner clipping in doorways.
- Pair **SmacPlanner** (for Ackermann or non-circular footprints) with **Regulated Pure Pursuit** or **MPPI Controller** depending on compute budget.`
  },
  {
    id: 'guide-px4-ros2',
    slug: 'px4-offboard-ros2-architecture',
    title: 'PX4 Offboard Control with ROS 2: uXRCE-DDS, MAVSDK & Frame Conversions',
    summary:
      'Bridge PX4 internal uORB topics to ROS 2 over uXRCE-DDS, convert NED/FRD to ENU/FLU safely, and enforce hardware RC override failsafes.',
    domain: 'aerial_robotics',
    difficulty_level: 'intermediate',
    estimated_minutes: 26,
    learning_path_slug: 'building-an-autonomous-uav-with-px4',
    step_order: 1,
    prerequisites: ['PX4 SITL setup', 'ROS 2 topics & QoS'],
    related_resource_slugs: ['px4-autopilot', 'mavsdk', 'mavros', 'px4-documentation'],
    publication_status: 'published',
    last_verified_at: '2026-12-23T00:00:00Z',
    updated_at: '2026-12-23T00:00:00Z',
    content_markdown: `## The Golden Rule of UAV Offboard Autonomy

The flight controller (PX4 / ArduPilot) owns low-level attitude, rate loops, motor mixing, and EKF failsafes. The companion computer (Jetson Orin / Raspberry Pi) only sends high-level trajectory setpoints or mission commands.

### Coordinate Convention Mismatch (NED vs ENU)
- **PX4 / Aviation**: World frame is **NED** (North-East-Down); body frame is **FRD** (Forward-Right-Down).
- **ROS 2 (REP-103)**: World frame is **ENU** (East-North-Up); body frame is **FLU** (Forward-Left-Up).
- Mixing up sign conventions on Z or Yaw produces immediate climb/flip hazards on takeoff. Always wrap conversions in a tested, unit-verified transform helper and verify in SITL first.

### uXRCE-DDS Topic & Setpoint Contracts
- **\`/fmu/in/trajectory_setpoint\` (\`TrajectorySetpoint.msg\`)**: Expects NED \`position[3]\`, \`velocity[3]\`, \`acceleration[3]\`, scalar \`yaw\` (radians), and \`yawspeed\` — never attitude quaternions. Direct quaternion orientation control uses \`VehicleAttitudeSetpoint\` (\`/fmu/in/vehicle_attitude_setpoint\`).

### Choosing uXRCE-DDS vs MAVSDK vs MAVROS
- **uXRCE-DDS** (\`px4_msgs\`): Lowest latency native ROS 2 bridge for modern PX4 companion autonomy.
- **MAVSDK**: Clean C++/Python/async API when you don't need full ROS 2 middleware.
- **MAVROS**: Mature MAVLink-to-ROS bridge supporting both PX4 and ArduPilot.`
  },
  {
    id: 'guide-uav-gps-denied',
    slug: 'uav-gps-denied-vio-workflow',
    title: 'GPS-Denied UAV Navigation: VIO, Local Trajectory Planning & Safety Checks',
    summary:
      'Integrating visual-inertial odometry (OpenVINS / VINS-Fusion) with PX4 EKF2 external vision fusion and B-spline planners like EGO-Planner-v2.',
    domain: 'aerial_robotics',
    difficulty_level: 'advanced',
    estimated_minutes: 30,
    learning_path_slug: 'building-an-autonomous-uav-with-px4',
    step_order: 2,
    prerequisites: ['PX4 offboard architecture', 'Camera-IMU hardware synchronization'],
    related_resource_slugs: ['open-vins', 'vins-fusion', 'ego-planner-v2', 'px4-autopilot'],
    publication_status: 'published',
    last_verified_at: '2026-12-23T00:00:00Z',
    updated_at: '2026-12-23T00:00:00Z',
    content_markdown: `## Engineering Reliable Indoor / GPS-Denied Flight

Flying without GNSS requires deterministic sensor timestamps and tight state-covariance monitoring.

### Critical Pipeline Stages
1. **Hardware Timestamp Sync**: Use hardware trigger/strobe between global-shutter stereo cameras and the IMU wherever possible; rolling-shutter USB webcams fail under aggressive drone angular rates.
2. **External Vision Fusion (\`EKF2_EV_CTRL\`)**: Feed VIO pose/velocity into PX4 EKF2 while checking innovation gates before switching into Position/Offboard mode.
3. **Local Trajectory Replanning**: Use ESDF-free gradient-based B-spline / MINCO planners like **EGO-Planner** and **EGO-Planner-v2** fed by depth cameras to generate dynamically feasible smooth trajectories.`
  },
  {
    id: 'guide-vio-calibration',
    slug: 'vio-and-slam-calibration-checklist',
    title: 'Camera-IMU Calibration & Quantitative SLAM Benchmarking Guide',
    summary:
      'Step-by-step field checklist for intrinsics, IMU Allan variance noise parameters, extrinsics, and trajectory error evaluation on EuRoC and TUM.',
    domain: 'ai_perception',
    difficulty_level: 'advanced',
    estimated_minutes: 24,
    learning_path_slug: 'learning-slam-and-localization',
    step_order: 1,
    prerequisites: ['OpenCV or Kalibr basics', 'ROS bag recording'],
    related_resource_slugs: ['open-vins', 'orb-slam3', 'euroc-mav-dataset', 'tum-rgbd-dataset'],
    publication_status: 'published',
    last_verified_at: '2026-12-23T00:00:00Z',
    updated_at: '2026-12-23T00:00:00Z',
    content_markdown: `## Garbage In, Divergent Estimator Out

Visual-inertial estimators such as **OpenVINS** and **ORB-SLAM3** are sensitive to unmodeled time offsets and inaccurate IMU noise densities.

### Verification Sequence
- **Camera Intrinsics & Distortion**: Capture AprilGrid/chessboard targets spanning every corner and depth plane; check reprojection error < 0.3 px.
- **IMU Noise Characterization**: Record a 2–4 hour static IMU log to extract random walk and bias instability via Allan variance plots.
- **Time-Offset Estimation**: Enable online temporal offset estimation (\`td\`) if hardware sync is absent.
- **Benchmarking**: Validate estimator builds on public sequences (**EuRoC MAV** MH_01–MH_05) before trusting your own robot calibration.`
  },
  {
    id: 'guide-sim-selection',
    slug: 'choosing-a-robotics-simulator',
    title: 'Selecting a Robotics Simulator: Gazebo vs MuJoCo vs Webots vs Isaac Sim',
    summary:
      'An objective engineering comparison across rigid-body contact accuracy, GPU RL throughput, ROS 2 integration, licensing, and hardware needs.',
    domain: 'simulation',
    difficulty_level: 'beginner',
    estimated_minutes: 15,
    learning_path_slug: 'starting-with-robotic-simulation',
    step_order: 1,
    prerequisites: ['Basic understanding of URDF/SDF'],
    related_resource_slugs: ['gazebo-sim', 'mujoco', 'webots', 'nvidia-isaac-sim'],
    publication_status: 'published',
    last_verified_at: '2026-12-23T00:00:00Z',
    updated_at: '2026-12-23T00:00:00Z',
    content_markdown: `## Match Simulator Strengths to Your Engineering Bottleneck

No single simulator wins every workload. Choosing the wrong one wastes months on plugin maintenance or unstable contact forces.

### Decision Matrix
- **Gazebo (\`gz-sim\`)**: Best default for ROS 2 mobile robots, multi-sensor emulation (LiDAR, RGB-D, IMU), and PX4/ArduPilot SITL. Apache-2.0.
- **MuJoCo**: Gold standard for fast, numerically stable articulated contact physics, dexterous manipulation, and legged RL. Apache-2.0.
- **Webots**: Polished batteries-included desktop robotics simulator with strong built-in robot models and cross-platform support. Apache-2.0.
- **NVIDIA Isaac Sim**: High-throughput RTX photorealistic perception & GPU-parallel RL via Isaac Lab; requires NVIDIA RTX GPU and careful review of Omniverse runtime license terms.`
  },
  {
    id: 'guide-3d-perception',
    slug: '3d-point-cloud-perception-pipeline',
    title: '3D Point-Cloud Perception: Registration, Ground Segmentation & Edge Deployment',
    summary:
      'Building real-time 3D LiDAR and RGB-D filtering, voxel downsampling, ICP registration, and object detection using Open3D, PCL, and ROS 2.',
    domain: 'ai_perception',
    difficulty_level: 'intermediate',
    estimated_minutes: 20,
    learning_path_slug: 'ai-and-computer-vision-for-robotics',
    step_order: 1,
    prerequisites: ['Python or C++', 'Linear algebra / SE(3) transforms'],
    related_resource_slugs: ['open3d', 'point-cloud-library', 'mmdetection3d', 'realsense-ros', 'livox-ros-driver2'],
    publication_status: 'published',
    last_verified_at: '2026-12-23T00:00:00Z',
    updated_at: '2026-12-23T00:00:00Z',
    content_markdown: `## Structuring Low-Latency 3D Perception

Raw RGB-D sensors and 3D LiDARs emit hundreds of thousands of points per second. Running naive nearest-neighbor queries on un-filtered clouds breaks real-time control budgets.

### Standard Processing Stages
1. **PassThrough / Frustum Crop**: Discard points outside the robot workspace or sensor blind-zone immediately.
2. **Voxel Grid Downsampling**: Normalize spatial density before normal estimation or registration.
3. **Ground Plane Removal**: Segment traversable floor vs obstacles using RANSAC or sloped terrain grids.
4. **Registration & Tracking**: Use Open3D or PCL point-to-plane ICP / NDT for scan matching and pose refinement.`
  },
  {
    id: 'guide-diffdrive-ekf',
    slug: 'differential-drive-kinematics-and-ekf',
    title: 'Differential-Drive Kinematics, Odometry & EKF State Fusion',
    summary:
      'Calibrate wheel radius and baseline track width, avoid angular covariance drift, and fuse IMU yaw rates cleanly using robot_localization.',
    domain: 'mobile_robotics',
    difficulty_level: 'intermediate',
    estimated_minutes: 20,
    learning_path_slug: 'autonomous-mobile-robotics-with-nav2',
    step_order: 3,
    prerequisites: ['ros2_control diff_drive basics', 'Linear & angular velocity Twist concepts'],
    related_resource_slugs: ['robot-localization', 'imu-tools', 'ros2-control', 'nav2', 'plotjuggler'],
    publication_status: 'published',
    last_verified_at: '2026-12-24T00:00:00Z',
    updated_at: '2026-12-24T00:00:00Z',
    content_markdown: `## Eliminating Wheel Slip From Local Odometry

Pure wheel-encoder dead reckoning quickly diverges whenever an AMR crosses door thresholds or turns in place. Pairing encoder linear velocity with filtered MEMS IMU yaw rate solves short-horizon drift.

### EKF Configuration Matrix (\`robot_localization\`)
- Fuse \`odom0\` linear velocity \`vx\` and leave angular \`vyaw\` disabled if tires slip heavily on polished floors.
- Fuse \`imu0\` angular velocity \`vyaw\` (\`Sensor\` frame ENU) and check sign orientation against REP-103.
- Validate wheelbase limits and generate controller YAML inside the **SARISA Workbench Diff-Drive Kinematics** instrument.`
  },
  {
    id: 'guide-embodied-vla',
    slug: 'embodied-ai-vla-training-workflow',
    title: 'Embodied AI & VLA Workflow: Teleop, Episode Curation & Real-Time Rollout',
    summary:
      'Structure leader-follower teleoperation data collection, normalization statistics, GPU fine-tuning, and closed-loop 20-50 Hz inference latency budgets.',
    domain: 'ai_perception',
    difficulty_level: 'advanced',
    estimated_minutes: 28,
    learning_path_slug: 'embodied-ai-and-vla-policies',
    step_order: 1,
    prerequisites: ['PyTorch fundamentals', 'Robot joint state control or LeRobot basics'],
    related_resource_slugs: ['lerobot', 'openvla', 'openpi', 'so-arm100', 'dynamixel-sdk'],
    publication_status: 'published',
    last_verified_at: '2026-12-24T00:00:00Z',
    updated_at: '2026-12-24T00:00:00Z',
    content_markdown: `## From Raw Teleoperation Episodes to Reliable Manipulation

Modern visuomotor policies (ACT, Diffusion Policy, Octo, OpenVLA) fail most often due to mismatched camera white balance, missing idle-step trimming, or inference latency exceeding the control period.

### Production Data & Inference Checklist
1. **Camera + Proprioception Synchronization**: Align RGB timestamps with joint position reads within < 10 ms jitter.
2. **Action Chunking**: Predict horizons of 8-50 actions per forward pass with temporal ensembling to smooth jittery VLM token decoding.
3. **Simulation Verification**: Stress-test out-of-distribution object poses inside MuJoCo or Isaac Lab before physical hardware runs.`
  },
  {
    id: 'guide-px4-sitl-repro',
    slug: 'px4-ros2-gazebo-sitl-reproducible-workflow',
    title: 'PX4 + Gazebo + ROS 2 uXRCE-DDS Reproducible SITL Workflow',
    summary:
      'Step-by-step reproducible container/host workflow launching current PX4 Gazebo SITL (v1.15+ through v1.18), MicroXRCEAgent, and offboard ROS 2 trajectory nodes with telemetry verification.',
    domain: 'aerial_robotics',
    difficulty_level: 'intermediate',
    estimated_minutes: 25,
    learning_path_slug: 'building-an-autonomous-uav-with-px4',
    step_order: 2,
    prerequisites: ['ROS 2 Humble or Jazzy', 'Docker / Ubuntu 22.04+'],
    related_resource_slugs: ['px4-autopilot', 'px4-ros-com', 'gazebo-sim', 'plotjuggler'],
    publication_status: 'published',
    last_verified_at: '2026-12-25T00:00:00Z',
    updated_at: '2026-12-25T00:00:00Z',
    content_markdown: `## Deterministic PX4 Offboard Bringup

Reproducible flight autonomy starts with locking exact simulator physics, DDS agent ports, and frame transforms before touching real brushless motors.

### 1. Start PX4 SITL + MicroXRCEAgent
\`\`\`bash
# Terminal 1: Launch PX4 Gazebo X500 Quadrotor SITL
cd ~/PX4-Autopilot && make px4_sitl gz_x500

# Terminal 2: Start uXRCE-DDS Agent bridging uORB <-> ROS 2 DDS
MicroXRCEAgent udp4 -p 8888
\`\`\`

### 2. Verify Topics & Send ENU/NED Offboard Heartbeat
- Check active PX4 topics: \`ros2 topic list | grep /fmu\`
- Confirm thrust margin and endurance budget in **SARISA Workbench UAV Thrust & Flight** and verify NED↔ENU frame signs with \`?preset=ned-enu\` in **Quaternion Converter**.
- Record every test flight \`.ulg\` and inspect attitude tracking in **PlotJuggler**.`
  },
  {
    id: 'guide-nav2-sim-repro',
    slug: 'ros2-nav2-gazebo-reproducible-simulation',
    title: 'Reproducible Nav2 + Gazebo (ros_gz) + SLAM Simulation Pipeline',
    summary:
      'Set up repeatable simulation-in-the-loop (SITL) mobile robotics testing with Gazebo Harmonic/Jazzy, ros_gz bridges, slam_toolbox, and Nav2 action verification.',
    domain: 'mobile_robotics',
    difficulty_level: 'intermediate',
    estimated_minutes: 22,
    learning_path_slug: 'autonomous-mobile-robotics-with-nav2',
    step_order: 4,
    prerequisites: ['ROS 2 Jazzy or Humble', 'Nav2 costmap basics'],
    related_resource_slugs: ['nav2', 'ros-gz', 'gazebo-sim', 'slam-toolbox', 'robot-localization'],
    publication_status: 'published',
    last_verified_at: '2026-12-25T00:00:00Z',
    updated_at: '2026-12-25T00:00:00Z',
    content_markdown: `## Repeatable Navigation Regression Testing

Every change to a local planner or costmap parameter should be tested against fixed simulated worlds before warehouse deployment.

### Reproducible Bringup Sequence
\`\`\`bash
# Bridge /clock, /scan, /odom, and /cmd_vel via ros_gz
ros2 launch nav2_bringup tb4_simulation_launch.py headless:=False
\`\`\`

### Engineering Verification Checklist
1. Confirm \`use_sim_time: true\` across every ROS 2 node (\`ros2 param get /bt_navigator use_sim_time\`).
2. Match URDF \`wheel_radius\` and \`wheel_separation\` exactly with generated **Diff-Drive Kinematics** YAML.
3. Verify \`odom -> base_link\` smoothness during fast in-place turns before grading full waypoint navigation.`
  },
  {
    id: 'guide-sim-to-real-mujoco',
    slug: 'isaac-mujoco-sim-to-real-workflow',
    title: 'Reproducible MuJoCo & Isaac Lab Manipulation Policy Sim-to-Real Workflow',
    summary:
      'Bridge URDF/MJCF assets, contact friction randomization, control-frequency alignment, and policy evaluation checkpoints cleanly from GPU simulation to hardware.',
    domain: 'simulation',
    difficulty_level: 'advanced',
    estimated_minutes: 26,
    learning_path_slug: 'embodied-ai-and-vla-policies',
    step_order: 2,
    prerequisites: ['Python 3.10+', 'MuJoCo or Isaac Lab environment'],
    related_resource_slugs: ['mujoco', 'isaac-lab', 'brax', 'lerobot', 'so-arm100'],
    publication_status: 'published',
    last_verified_at: '2026-12-25T00:00:00Z',
    updated_at: '2026-12-25T00:00:00Z',
    content_markdown: `## Closing the Manipulation Sim-to-Real Gap

Policies trained purely inside an uncalibrated simulator fail on physical hardware when joint damping, camera latency, or link inertias diverge.

### Mandatory Reproducibility Checks
1. **Inertial Sanity**: Compute solid primitive tensors cleanly in **Workbench URDF Inertia** rather than accepting CAD default \`1e-6\` diagonals.
2. **Control Period Locking**: Match simulated rollout step intervals (\`dt = 0.02s\` / 50 Hz) to real actuator servo bus polling rates (\`DynamixelSDK\` SyncRead/Write).
3. **Cross-Engine Verification**: Export MJCF assets from **MuJoCo Menagerie** to compare Isaac Lab training runs against MuJoCo CPU ground-truth physics before bench deployment.`
  },
  {
    id: 'guide-uas-common-core',
    slug: 'uas-common-core-ned-enu-bridge-architecture',
    title: 'UAS_Common_Core: Isolating PX4/ArduPilot NED Frames Behind uas_flight_bridge',
    summary:
      'How the shared UAS_Engineering core repository enforces strict NED/FRD to ENU/FLU conversions, 120m geofences, 25% battery RTL triggers, and 2.0s link-loss timeouts.',
    domain: 'aerial_robotics',
    difficulty_level: 'intermediate',
    estimated_minutes: 18,
    learning_path_slug: 'building-an-autonomous-uav-with-px4',
    step_order: 4,
    prerequisites: ['ROS 2 Humble or Jazzy', 'PX4 Micro XRCE-DDS or ArduPilot MAVROS fundamentals'],
    related_resource_slugs: ['uas-common-core', 'px4-autopilot', 'ardupilot', 'px4-ros-com', 'mavsdk', 'mavros'],
    publication_status: 'published',
    last_verified_at: '2026-12-26T00:00:00Z',
    updated_at: '2026-12-26T00:00:00Z',
    content_markdown: `## Why Every Vehicle Stack Starts From UAS_Common_Core

Mixing aerospace **NED / FRD** coordinates from PX4 or ArduPilot directly into ROS 2 planners (**ENU / FLU** per REP-105) is one of the fastest ways to cause inverted-axis takeoffs on field hardware. **\`UAS_Common_Core\`** fixes this at the architecture boundary.

### Strictly Separated Core Modules
1. **\`uas_flight_bridge/\`**: The single authorized adapter translating PX4 (\`Micro XRCE-DDS\` / \`px4_msgs\` / \`MAVSDK\`) and ArduPilot (\`MAVROS\` / native DDS) topics cleanly into \`map -> odom -> base_link\` ENU/FLU frames with REP-103 SI units.
2. **\`uas_safety_manager/\`**: Enforces geofence ceilings (\`max_altitude_m: 120.0\`, \`max_radius_m: 500.0\`), monitors companion heartbeat deadlines (\`telemetry_timeout_s: 2.0\`), and arbitrates automatic RTL (\`25.0%\`) and Land (\`15.0%\`) battery triggers.
3. **\`uas_mission_core/\`**: Reusable waypoint and corridor state machine shared downwards across multi-rotor, fixed-wing, VTOL, and custom airframes.

### Reproducible Colcon Build & Validation
\`\`\`bash
source /opt/ros/humble/setup.bash
rosdep install --from-paths src --ignore-src -r -y
colcon build --symlink-install --packages-up-to uas_common_bringup
source install/setup.bash
\`\`\`

Verify every yaw/pitch/roll transformation matrix first inside **SARISA Workbench NED ↔ ENU Converter** before testing against PX4 SITL or ArduPilot \`sim_vehicle.py\`.`
  },
  {
    id: 'guide-uas-multirotor-roadmap',
    slug: 'uas-multirotor-gnss-denied-and-swarm-roadmap',
    title: 'UAS_Multi_Rotor Autonomy: From Offboard Hover to VINS, DSMAC & Swarms',
    summary:
      'Deep breakdown of uas_multirotor_bringup, obstacle-clearance defaults, and the 4 planned multi-rotor autonomy tracks (VINS, DSMAC, Decentralized Swarm, and High-Speed Intercept).',
    domain: 'aerial_robotics',
    difficulty_level: 'advanced',
    estimated_minutes: 24,
    learning_path_slug: 'building-an-autonomous-uav-with-px4',
    step_order: 5,
    prerequisites: ['UAS_Common_Core fundamentals', 'PX4 SITL or EKF2 external vision basics'],
    related_resource_slugs: ['uas-multirotor-autonomy-stack', 'uas-common-core', 'open-vins', 'vins-fusion', 'ego-planner-v2', 'mrs-uav-system'],
    publication_status: 'published',
    last_verified_at: '2026-12-26T00:00:00Z',
    updated_at: '2026-12-26T00:00:00Z',
    content_markdown: `## Core Multi-Rotor Stack (\`uas_multirotor_bringup\`)

Built on top of \`UAS_Common_Core\`, **\`UAS_Multi_Rotor_Autonomy_Stack\`** targets \`quad_x\`, \`hex_x\`, and \`octo_x\` rotorcraft running conservative operational envelope limits (\`8.0 m/s\` cruise, \`3.0 m/s\` ascent, \`1.5 m\` minimum obstacle clearance).

### Core Package Slots
- **\`perception/\`**: Depth, stereo, and 3D LiDAR obstacle fields plus AprilTag landing-pad detection.
- **\`localization/\`**: EKF, visual-inertial odometry, and LIO fusion nodes feeding \`/fmu/in/vehicle_visual_odometry\`.
- **\`planning/\`**: Real-time 3D B-spline / ESDF / RRT* corridor replanners.
- **\`control/\` & \`mission/\`**: Offboard trajectory setpoints, precision landing, and failsafe RTL logic.

### 4 Planned Multi-Rotor Autonomy Sub-Tracks
1. **\`Vins_Autonomy_Stack\`**: Hardware-triggered stereo-IMU visual-inertial odometry tuned against Kalibr extrinsics for indoor and under-canopy GNSS denial.
2. **\`Dsmac_Autonomy_Stack\`**: Digital Scene Matching Area Correlator aligning nadir optical frames with satellite/DEM priors to arrest long-range dead-reckoning drift.
3. **\`Decentralized_Swarm_Autonomy_Stack\`**: Leaderless swarm deconfliction exchanging compact trajectory polynomials over \`rmw_zenoh_cpp\` without DDS multicast floods.
4. **\`Kamikazi_Autonomy_Stack\`**: High-rate agile intercept guidance and SE(3) body-rate envelope stress tests inside SITL simulation.`
  },
  {
    id: 'guide-uas-fixed-wing',
    slug: 'uas-fixed-wing-dubins-tecs-corridor-autonomy',
    title: 'UAS_Fixed_Wing Autonomy: Stall Envelopes, Wind Estimation & Dubins L1/TECS Control',
    summary:
      'Architecting ROS 2 fixed-wing autonomy with 11 m/s stall floors, pitot airspeed + wind vector fusion, 45m minimum-turn Dubins paths, and L1/TECS tracking.',
    domain: 'aerial_robotics',
    difficulty_level: 'advanced',
    estimated_minutes: 22,
    learning_path_slug: null,
    step_order: 1,
    prerequisites: ['Fixed-wing aerodynamics & TECS basics', 'ArduPilot Plane or PX4 fixed-wing SITL'],
    related_resource_slugs: ['uas-fixed-wing-autonomy-stack', 'uas-common-core', 'ardupilot', 'px4-autopilot', 'mavros'],
    publication_status: 'published',
    last_verified_at: '2026-12-26T00:00:00Z',
    updated_at: '2026-12-26T00:00:00Z',
    content_markdown: `## Respecting Fixed-Wing Non-Holonomic Flight Envelopes

Unlike multirotors, fixed-wing aircraft cannot hover or brake in zero distance. Every companion planner inside **\`UAS_Fixed_Wing_Autonomy_Stack\`** binds waypoint generation directly to stall airspeed, turn radius, and wind drift.

### Default Envelope & Mission Parameters
- **Airspeed bounds**: Stall floor \`11.0 m/s\`, nominal cruise \`18.0 m/s\`, structural max \`28.0 m/s\`.
- **Dubins constraints**: \`min_turn_radius_m: 45.0\`, \`max_bank_angle_deg: 35.0\`, nominal \`loiter_radius_m: 60.0\`.
- **Approach sequencing**: \`6.0 deg\` glide slope aligned against online wind-vector estimates from GNSS + pitot static fusion.

### Simulation Verification
Validate crosswind and gust step responses first in **ArduPilot Plane SITL** (\`ardupilot_mavros\`) or **PX4 \`gz_advanced_plane\`** before catapult/runway bench launches.`
  },
  {
    id: 'guide-uas-vtol',
    slug: 'uas-vtol-transition-manager-safety-envelope',
    title: 'UAS_Vtol Autonomy: Abort-Safe MC-to-Fixed-Wing Transition State Machines',
    summary:
      'Implementing the transition_manager FSM (MC -> TRANSITION_FW -> FW -> TRANSITION_MC -> LAND), 15 m/s airspeed gates, 20m floor checks, and back-transition aborts.',
    domain: 'aerial_robotics',
    difficulty_level: 'advanced',
    estimated_minutes: 20,
    learning_path_slug: null,
    step_order: 2,
    prerequisites: ['Fixed-wing L1/TECS + Multirotor hover control basics'],
    related_resource_slugs: ['uas-vtol-autonomy-stack', 'uas-common-core', 'px4-autopilot', 'ardupilot', 'gazebo-sim'],
    publication_status: 'published',
    last_verified_at: '2026-12-26T00:00:00Z',
    updated_at: '2026-12-26T00:00:00Z',
    content_markdown: `## Engineering Safe Quadplane / Tiltrotor Transitions

The highest-risk phase of any hybrid VTOL flight is switching lift authority between hover rotors and aerodynamic wing surfaces. **\`UAS_Vtol_Autonomy_Stack\`** isolates that state logic inside \`transition_manager/\`.

### Safe Transition Interlocks (\`config/platform.params.yaml\`)
1. **Minimum altitude gate**: Block forward transition until climb clears \`min_transition_altitude_m: 20.0\`.
2. **Airspeed authority handover**: Target \`15.0 m/s\` pitot-confirmed airspeed before unloading lift motors into fixed-wing cruise (\`20.0 m/s\`).
3. **Timeout abort recovery**: If transition stalls past \`max_transition_duration_s: 12.0\`, \`abort_to_hover_on_timeout: true\` immediately commands safe recovery back to multirotor hover.

Test front and back transitions across headwind, tailwind, and crosswind shear profiles in PX4 SITL (\`gz_standard_vtol\`) or ArduPilot QuadPlane SITL.`
  },
  {
    id: 'guide-uas-custom-frame',
    slug: 'uas-custom-frame-control-allocation-sysid',
    title: 'UAS_Custom_Frame Autonomy: Effectiveness Matrices, URDF Inertia & Tethered Sys-ID',
    summary:
      'Deploying coaxial, tri-rotor, morphing, or custom 6-actuator UAV airframes using parametric URDF/SDF inertia tensors, PX4 control allocation, and tethered flight safety clamps.',
    domain: 'aerial_robotics',
    difficulty_level: 'advanced',
    estimated_minutes: 21,
    learning_path_slug: null,
    step_order: 3,
    prerequisites: ['URDF/Xacro modeling & PID tuning fundamentals'],
    related_resource_slugs: ['uas-custom-frame-autonomy-stack', 'uas-common-core', 'px4-autopilot', 'gazebo-sim'],
    publication_status: 'published',
    last_verified_at: '2026-12-26T00:00:00Z',
    updated_at: '2026-12-26T00:00:00Z',
    content_markdown: `## Bringing Unconventional UAS Airframes to First Hover

Experimental coaxial, tri-rotor, morphing, and skewed-rotor frames fail early when CAD mass properties or motor thrust curves do not match flight-controller effectiveness matrices.

### Three-Step Bringing-Up Sequence
1. **Parametric Description (\`description/\`)**: Check CAD-exported inertia diagonals in **SARISA Workbench URDF Inertia** and confirm symmetry before running Gazebo SDF tests.
2. **Control Allocation (\`control_allocation/\`)**: Derive thrust-stand calibrated effectiveness matrices for custom mixers and test actuator saturation margins.
3. **Tethered Sys-ID (\`test_mode\`)**: Lock conservative experimental guards (\`max_altitude_m: 10.0\`, \`max_tilt_deg: 20.0\`, \`tethered_safety_limits: true\`) while running step-response, doublet, and frequency-sweep chirp logging.`
  }
];
