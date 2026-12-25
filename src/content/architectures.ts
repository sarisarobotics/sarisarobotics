import type { ReferenceArchitecture } from '../types/robotics';

export const REFERENCE_ARCHITECTURES: ReferenceArchitecture[] = [
  {
    slug: 'autonomous-mobile-robot-nav2',
    code: 'ARCH-01',
    title: 'Production Autonomous Mobile Robot (ROS 2 Jazzy + Nav2)',
    domain: 'mobile_robotics',
    summary:
      'End-to-end differential-drive AMR blueprint combining ros2_control hardware interfaces, wheel-IMU EKF localization, 2D/3D SLAM, and BehaviorTree-driven Nav2 navigation verified in Gazebo.',
    ros_distro: 'ROS 2 Jazzy / Humble',
    frame_chain: 'map -> odom -> base_link -> laser_link / imu_link',
    compute_profile: 'Intel NUC / Jetson Orin Nano + STM32 / RP2040 motor controller',
    workbench_tool_href: '/workbench/?tool=diffdrive',
    workbench_tool_label: 'Validate Wheel Kinematics & Nav2 YAML',
    compare_slugs: ['nav2', 'slam-toolbox', 'robot-localization', 'ros2-control'],
    layers: [
      {
        layer: '01 · Hardware & Drivers',
        role: 'Wheel encoders, MEMS IMU & planar/3D LiDAR ingestion',
        interfaces: '/joint_states · /imu/data · /scan (Best Effort QoS)',
        resource_slugs: ['ros2-control', 'sllidar-ros2', 'imu-tools']
      },
      {
        layer: '02 · State Estimation & SLAM',
        role: 'Continuous EKF odometry fusion & loop-closed occupancy grid',
        interfaces: 'odom -> base_link (50 Hz) · map -> odom',
        resource_slugs: ['robot-localization', 'slam-toolbox', 'kiss-icp']
      },
      {
        layer: '03 · Planning & Execution',
        role: 'Smac global planner, MPPI/RPP local controller, recovery BT',
        interfaces: '/cmd_vel (Twist) · NavigateToPose Action',
        resource_slugs: ['nav2', 'behaviortree-cpp']
      },
      {
        layer: '04 · Simulation & Telemetry',
        role: 'Headless digital twin regression & bag visualization',
        interfaces: 'ros_gz_bridge (/clock) · Foxglove MCAP / PlotJuggler',
        resource_slugs: ['gazebo-sim', 'ros-gz', 'plotjuggler', 'foxglove-sdk']
      }
    ],
    reproducible_steps: [
      'Generate diff_drive_controller YAML bounds in Workbench Diff-Drive Kinematics.',
      'Launch Gazebo simulation bridge (ros_gz) with matching URDF inertia tensors checked in Workbench URDF Inertia.',
      'Start robot_localization EKF node fusing wheel linear Vx with filtered IMU Vyaw.',
      'Run slam_toolbox online_async + nav2_bringup and validate collision avoidance.'
    ]
  },
  {
    slug: 'gps-denied-px4-uav-autonomy',
    code: 'ARCH-02',
    title: 'GPS-Denied Autonomous Quadrotor (PX4 + uXRCE-DDS + VIO)',
    domain: 'aerial_robotics',
    summary:
      'High-rate multirotor autonomy architecture separating Pixhawk EKF2 attitude stabilization from companion-computer visual-inertial odometry and ESDF-free gradient-based B-spline / MINCO trajectory replanning.',
    ros_distro: 'ROS 2 Humble / Jazzy + PX4 v1.15+ (through current v1.18)',
    frame_chain: 'map (ENU) <-> PX4 local (NED) · base_link_frd <-> camera_optical',
    compute_profile: 'Pixhawk 6X FCU + NVIDIA Jetson Orin NX + Global-Shutter Stereo-IMU',
    workbench_tool_href: '/workbench/?tool=uav',
    workbench_tool_label: 'Size UAV Thrust-to-Weight & Endurance',
    compare_slugs: ['px4-autopilot', 'ardupilot', 'px4-ros-com', 'ego-planner-v2'],
    layers: [
      {
        layer: '01 · Flight Control & Actuation',
        role: 'Inner-loop attitude/rate PID, EKF2 external vision fusion & RC failsafe',
        interfaces: 'uORB <-> MicroXRCE-DDS (/fmu/in/trajectory_setpoint)',
        resource_slugs: ['px4-autopilot', 'px4-ros-com', 'pixhawk-hardware']
      },
      {
        layer: '02 · Visual-Inertial & LIO SLAM',
        role: 'Camera-IMU hardware-synchronized odometry in GPS-denied interiors',
        interfaces: '/fmu/in/vehicle_visual_odometry (FRD/NED aligned)',
        resource_slugs: ['open-vins', 'vins-fusion', 'fast-lio', 'kalibr']
      },
      {
        layer: '03 · Trajectory Planning & Control',
        role: 'ESDF-free gradient-based B-spline / MINCO real-time obstacle avoidance & SE(3) tracking',
        interfaces: 'TrajectorySetpoint (NED position[3], velocity[3], acceleration[3], yaw, yawspeed)',
        resource_slugs: ['ego-planner-v2', 'mrs-uav-system', 'mavsdk']
      },
      {
        layer: '04 · SITL & Flight Log Diagnostics',
        role: 'Gazebo SITL offboard CI validation & ULog step-response tuning',
        interfaces: 'PX4 SITL + PlotJuggler .ulg inspection',
        resource_slugs: ['gazebo-sim', 'plotjuggler', 'euroc-mav-dataset']
      }
    ],
    reproducible_steps: [
      'Verify airframe thrust-to-weight >= 2.0:1 and 80% hover time in Workbench UAV Thrust & Flight.',
      'Validate aerospace NED <-> ROS 2 ENU quaternion signs in Workbench Quaternion Converter (?preset=ned-enu).',
      'Start MicroXRCEAgent + PX4 Gazebo SITL before publishing OffboardControlMode heartbeat at > 2 Hz.',
      'Inspect EKF2 EV innovation residuals and attitude tracking inside PlotJuggler.'
    ]
  },
  {
    slug: 'six-dof-manipulator-embodied-vla',
    code: 'ARCH-03',
    title: '6-DOF Vision-Guided Manipulator & Embodied VLA Stack',
    domain: 'manipulators',
    summary:
      'Dual-mode manipulation stack pairing classical collision-free MoveIt 2 motion planning with modern LeRobot and OpenVLA/ACT visuomotor transformer fine-tuning.',
    ros_distro: 'ROS 2 Humble / Jazzy + PyTorch / Hugging Face',
    frame_chain: 'world -> base_link -> link_1..link_6 -> tool0 -> camera_wrist',
    compute_profile: 'x86_64 RTX GPU workstation + SO-ARM100 / Dynamixel bus + Dual RGB-D',
    workbench_tool_href: '/workbench/?tool=inertia',
    workbench_tool_label: 'Generate Link URDF Inertia Tensors',
    compare_slugs: ['moveit-2', 'lerobot', 'openvla', 'openpi'],
    layers: [
      {
        layer: '01 · Actuation & Sensors',
        role: '1 kHz RS-485 bus polling & calibrated overhead/wrist RGB-D capture',
        interfaces: 'ros2_control JointTrajectory · Dynamixel Protocol 2.0',
        resource_slugs: ['dynamixel-sdk', 'ros2-control', 'realsense-ros', 'depthai-ros']
      },
      {
        layer: '02 · Classical Motion Planning',
        role: 'Collision-aware IK, OMPL/Pilz trajectories, multi-stage pick-place tasks',
        interfaces: 'MoveGroup Action · Task Constructor stages',
        resource_slugs: ['moveit-2', 'moveit-task-constructor', 'pinocchio']
      },
      {
        layer: '03 · Embodied Imitation / VLA Policy',
        role: 'Synchronized teleoperation recording & action-chunked closed-loop inference',
        interfaces: 'LeRobotDataset Parquet/HDF5 · 20-50 Hz joint action targets',
        resource_slugs: ['lerobot', 'openvla', 'openpi', 'octo-robot-policy']
      },
      {
        layer: '04 · Physics Sim & Benchmark Data',
        role: 'MuJoCo / Isaac Lab rollout verification before hardware execution',
        interfaces: 'MJCF / URDF contact stability benchmarks',
        resource_slugs: ['so-arm100', 'mujoco', 'isaac-lab', 'open-x-embodiment']
      }
    ],
    reproducible_steps: [
      'Validate non-degenerate diagonal inertia tensors across all 6 links using Workbench URDF Inertia tool.',
      'Calibrate Dynamixel Protocol 2.0 IDs and torque limits via ros2_control hardware plugin.',
      'Record synchronized episodes or evaluate LeRobot / OpenVLA rollout policies cleanly inside MuJoCo first.'
    ]
  },
  {
    slug: 'lidar-inertial-mapping-rig',
    code: 'ARCH-04',
    title: 'Real-Time 3D LiDAR-Inertial Mapping & MCAP Edge Rig',
    domain: 'ai_perception',
    summary:
      'High-bandwidth 3D perception pipeline capturing multi-beam LiDAR and stereo imagery to compressed MCAP logs with GPU-accelerated or direct ikd-Tree odometry.',
    ros_distro: 'ROS 2 Humble / Jazzy',
    frame_chain: 'map -> odom -> base_link -> os_sensor -> os_lidar / os_imu',
    compute_profile: 'Jetson Orin AGX / NX + NVMe SSD (>= 1 GB/s write) + Gigabit Ethernet',
    workbench_tool_href: '/workbench/?tool=bandwidth',
    workbench_tool_label: 'Size Camera & LiDAR Rosbag Storage',
    compare_slugs: ['kiss-icp', 'fast-lio', 'isaac-ros-visual-slam', 'open3d'],
    layers: [
      {
        layer: '01 · Precision Sensors & Calibration',
        role: 'Ouster/Livox UDP scans & AprilGrid B-spline spatio-temporal calibration',
        interfaces: '/ouster/points · /ouster/imu (PTP hardware synced)',
        resource_slugs: ['ouster-ros', 'livox-ros-driver2', 'kalibr', 'zed-ros2-wrapper']
      },
      {
        layer: '02 · LIO / VSLAM Core Engine',
        role: 'Real-time scan-to-map ICP or tightly-coupled manifold EKF odometry',
        interfaces: '/Odometry · PointCloud2 registered scans',
        resource_slugs: ['fast-lio', 'kiss-icp', 'isaac-ros-visual-slam']
      },
      {
        layer: '03 · Point Cloud Processing & 3D AI',
        role: 'Voxel downsampling, ground removal & 3D bounding-box detection',
        interfaces: 'Open3D / PCL filters · MMDetection3D',
        resource_slugs: ['open3d', 'point-cloud-library', 'mmdetection3d']
      },
      {
        layer: '04 · Streaming & Edge Observability',
        role: 'Low-overhead Zenoh WAN transport & indexed MCAP capture',
        interfaces: 'rmw_zenoh · foxglove-sdk MCAP · rerun-sdk',
        resource_slugs: ['foxglove-sdk', 'foxglove-mcap', 'rerun-robotics', 'rmw-zenoh']
      }
    ],
    reproducible_steps: [
      'Calculate sensor Mbps and GB/min NVMe write throughput in Workbench Sensor Sizing before field tests.',
      'Calibrate camera-IMU extrinsics and time offset with Kalibr over AprilGrid captures.',
      'Replay MCAP bags directly into kiss-icp CLI or FAST-LIO2 and inspect trajectory drift in Foxglove/Rerun.'
    ]
  },
  {
    slug: 'gpu-rl-legged-sim-to-real',
    code: 'ARCH-05',
    title: 'GPU-Parallel Legged Locomotion & Optimal Control Stack',
    domain: 'humanoids',
    summary:
      'High-throughput RL training and whole-body MPC stack bridging Isaac Lab, Brax, and MuJoCo MJX policies cleanly to physical quadrupeds via Unitree ROS 2 DDS.',
    ros_distro: 'ROS 2 Humble / Foxy + JAX / CUDA',
    frame_chain: 'odom -> base -> hip/thigh/calf joints (12-DOF) + foot contact frames',
    compute_profile: 'Multi-GPU / RTX Workstation (Training) -> Jetson Orin NX (Onboard Inference)',
    workbench_tool_href: '/workbench/?tool=inertia',
    workbench_tool_label: 'Verify Quadruped Link Inertias',
    compare_slugs: ['isaac-lab', 'mujoco', 'brax', 'ocs2'],
    layers: [
      {
        layer: '01 · Vectorized GPU Physics',
        role: '4,096+ parallel articulated locomotion rollouts with domain randomization',
        interfaces: 'CUDA / JAX XLA tensor observations & PD torque actions',
        resource_slugs: ['isaac-lab', 'brax', 'mujoco-mpc', 'unitree-rl-gym']
      },
      {
        layer: '02 · Whole-Body Control & Dynamics',
        role: 'Analytical Pinocchio kinematics & real-time nonlinear MPC solvers',
        interfaces: '100-400 Hz SQP/DDP torque references',
        resource_slugs: ['ocs2', 'pinocchio', 'drake']
      },
      {
        layer: '03 · Cross-Simulator Validation',
        role: 'Sim-to-sim policy stress testing across Isaac -> MuJoCo before hardware',
        interfaces: 'MJCF / USD asset equivalence from MuJoCo Menagerie',
        resource_slugs: ['mujoco', 'mujoco-menagerie', 'genesis-world']
      },
      {
        layer: '04 · Physical Hardware Deployment',
        role: 'Low-level CycloneDDS actuator commands on legged platforms',
        interfaces: 'unitree_ros2 /rt/lowcmd & /rt/lowstate @ 500 Hz',
        resource_slugs: ['unitree-ros2', 'ros2', 'jetson-containers']
      }
    ],
    reproducible_steps: [
      'Validate URDF/MJCF mass symmetry and damping ratios using Menagerie reference models.',
      'Train locomotion policy in Isaac Lab / Brax with friction, mass, and latency randomization.',
      'Run sim-to-sim zero-shot evaluation in MuJoCo prior to deploying onto Jetson unitree_ros2.'
    ]
  },
  {
    slug: 'underwater-auv-and-space-robotics-stack',
    code: 'ARCH-06',
    title: 'Underwater AUV & Spaceflight Verified Software Stack',
    domain: 'underwater_robotics',
    summary:
      'Extreme-environment autonomy pairing Orca4 + ArduSub + Gazebo Harmonic marine buoyancy models with deterministic NASA F Prime / Space ROS avionics.',
    ros_distro: 'ROS 2 Humble / Jazzy (Space ROS)',
    frame_chain: 'map (ENU) -> odom -> base_link (BlueROV2) · F´ Port Graph (Space)',
    compute_profile: 'BlueOS Raspberry Pi / Jetson Orin (AUV) or Linux / RTOS Flight SBC (Space)',
    workbench_tool_href: '/workbench/?tool=tftree',
    workbench_tool_label: 'Inspect TF2 Frame Trees & Margins',
    compare_slugs: ['orca4-bluerov2', 'ardupilot', 'nasa-fprime', 'space-ros'],
    layers: [
      {
        layer: '01 · Marine & Subsea Vehicle Stack',
        role: 'ArduSub thruster mixing, BlueOS MAVLink bridge & Ping sonar telemetry',
        interfaces: 'MAVROS /mavros/state · BlueOS UDP / Ping-Protocol',
        resource_slugs: ['orca4-bluerov2', 'blueos', 'ping-viewer', 'ardupilot']
      },
      {
        layer: '02 · Underwater & Orbital Simulation',
        role: 'Gazebo Harmonic hydrodynamic thrust and ISS microgravity worlds',
        interfaces: 'BuoyancyPlugin · Acoustic DVL / Sparse Vision Map',
        resource_slugs: ['project-dave-sim', 'gazebo-sim', 'nasa-astrobee']
      },
      {
        layer: '03 · Deterministic Flight Software',
        role: 'Static memory component frameworks and verified Space ROS tooling',
        interfaces: 'FPP Typed Ports · IKOS / Cobra Static Analysis',
        resource_slugs: ['nasa-fprime', 'space-ros', 'nasa-jpl-open-source-rover']
      },
      {
        layer: '04 · Verification & Mission Logging',
        role: 'MCAP / ULog telemetry replay and hardware-in-the-loop regression',
        interfaces: 'rosbag2 MCAP · F Prime Web GDS',
        resource_slugs: ['foxglove-sdk', 'plotjuggler']
      }
    ],
    reproducible_steps: [
      'Validate buoyancy & rigid-body link inertia tensors in Workbench URDF Inertia before underwater sim runs.',
      'Check NED/ENU vehicle transforms via Workbench Quaternion Converter and TF2 Tree Inspector.',
      'Run Orca4 Gazebo Harmonic AUV tests or bootstrap an F´ deployment locally before hardware deployment.'
    ]
  },
  {
    slug: 'uas-engineering-modular-flight-suite',
    code: 'ARCH-07',
    title: 'UAS_Engineering Modular 5-Stack Flight Autonomy Architecture',
    domain: 'aerial_robotics',
    summary:
      'Layered multi-repo UAS workspace separating shared PX4/ArduPilot NED-ENU frame bridges (UAS_Common_Core) cleanly from Multi-Rotor, Fixed-Wing, VTOL, and Custom Frame vehicle autonomy stacks.',
    ros_distro: 'ROS 2 Humble / Jazzy + PX4 uXRCE-DDS & ArduPilot MAVROS',
    frame_chain: 'PX4/ArduPilot (NED/FRD) <-> uas_flight_bridge <-> map -> odom -> base_link (ENU/FLU)',
    compute_profile: 'Pixhawk FMUv5/6X + Jetson Orin NX / CM4 Companion + Gazebo SITL Docker Dev',
    workbench_tool_href: '/workbench/?tool=uav',
    workbench_tool_label: 'Verify Thrust Margin & NED ↔ ENU Transforms',
    compare_slugs: ['uas-common-core', 'px4-autopilot', 'ardupilot', 'uas-vtol-autonomy-stack'],
    layers: [
      {
        layer: '01 · Common Core & Frame Boundary',
        role: 'NED/FRD ↔ ENU/FLU frame conversions, geofence limits & battery RTL safety manager',
        interfaces: 'uas_flight_bridge · uas_safety_manager · uas_mission_core',
        resource_slugs: ['uas-common-core', 'px4-autopilot', 'ardupilot', 'px4-ros-com']
      },
      {
        layer: '02 · Multi-Rotor & Roadmap Autonomy',
        role: 'Offboard obstacle avoidance, VINS GNSS-denied fusion, DSMAC & swarm consensus tracks',
        interfaces: 'perception/ · localization/ · planning/ · control/ · mission/',
        resource_slugs: ['uas-multirotor-autonomy-stack', 'open-vins', 'ego-planner-v2']
      },
      {
        layer: '03 · Fixed-Wing & Hybrid VTOL Envelopes',
        role: 'Dubins corridors, L1/TECS airspeed loops & abort-safe MC-to-FW transitions',
        interfaces: 'transition_manager/ · pitot+GNSS fusion · glide-slope approach',
        resource_slugs: ['uas-fixed-wing-autonomy-stack', 'uas-vtol-autonomy-stack', 'mavros']
      },
      {
        layer: '04 · Custom Frames, Mixer & SITL Validation',
        role: 'Parametric URDF/SDF inertia models, control allocation matrices & Gazebo/CI verification',
        interfaces: 'description/ · control_allocation/ · docker/Dockerfile',
        resource_slugs: ['uas-custom-frame-autonomy-stack', 'gazebo-sim', 'plotjuggler']
      }
    ],
    reproducible_steps: [
      'Build UAS_Common_Core first inside your vcstool colcon workspace and verify unit & CI YAML/XML checks.',
      'Select vehicle stack (Multi-Rotor, Fixed-Wing, VTOL, or Custom Frame) and validate thrust/inertia parameters in Workbench.',
      'Validate every setpoint against PX4 SITL (gz_x500 / gz_advanced_plane / gz_standard_vtol) or ArduPilot SITL before bench tests.'
    ]
  }
];
