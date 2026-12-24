import type { EngineeringCaseStudy } from '../types/robotics';

export const ENGINEERING_CASE_STUDIES: EngineeringCaseStudy[] = [
  {
    slug: 'nav2-odometry-drift-wheel-slip',
    code: 'CASE-01',
    title: 'Isolating Silent Nav2 Costmap Drift During Tile & Threshold Wheel Slip',
    domain: 'mobile_robotics',
    symptom:
      'Differential-drive AMRs overshoot doorway turns or smear laser walls in RViz2 despite clean wheel encoder ticks when crossing floor transitions or turning with heavy payloads.',
    root_cause:
      'Naive odometry publishers integrate left/right wheel differences for heading yaw, ignoring caster scrub and tire slip, then feed corrupted wheel angular velocity directly into AMCL or SLAM costmaps.',
    resolution_steps: [
      'Decouple yaw estimation by configuring robot_localization EKF to fuse wheel_odom0 linearly (vx = true) while disabling encoder vyaw.',
      'Ingest 100 Hz ENU-aligned MEMS IMU angular velocity and quaternion orientation via imu_tools Madgwick filter into imu0.',
      'Verify true wheel_radius and wheel_separation empirically and lock realistic Twist saturation ceilings via diff_drive_controller YAML.',
      'Capture /odometry/filtered vs raw /odom inside PlotJuggler during a 360-degree spin test to confirm < 1.5° residual yaw error.'
    ],
    metrics_verified: 'Separates linear wheel dead-reckoning from gyro yaw rate across ROS 2 Humble/Jazzy Nav2 stacks.',
    related_resource_slugs: ['nav2', 'robot-localization', 'imu-tools', 'ros2-control', 'plotjuggler'],
    workbench_tool_href: '/workbench/?tool=diffdrive',
    workbench_tool_label: 'Calculate Diff-Drive Limits & YAML',
    last_verified_at: '2026-12-25T00:00:00Z'
  },
  {
    slug: 'px4-offboard-ned-enu-attitude-hazard',
    code: 'CASE-02',
    title: 'Preventing PX4 Offboard Flip-on-Takeoff From NED ↔ ENU Frame Confusion',
    domain: 'aerial_robotics',
    symptom:
      'Companion ROS 2 offboard scripts publish ENU +Z coordinates directly into PX4 NED frames without sign conversion, or confuse position/velocity TrajectorySetpoint fields (position, velocity, acceleration, yaw, yawspeed) with direct attitude quaternion setpoints.',
    root_cause:
      'PX4 firmware internally operates in aviation NED (North-East-Down world) and FRD (Forward-Right-Down body), whereas ROS 2 REP-103 standardizes ENU (East-North-Up) and FLU (Forward-Left-Up). Moreover, /fmu/in/trajectory_setpoint expects NED position[3], velocity[3], acceleration[3], scalar yaw (radians), and yawspeed — whereas quaternion attitude targets belong to /fmu/in/vehicle_attitude_setpoint (q_d[4]).',
    resolution_steps: [
      'Enforce explicit deterministic quaternion conjugation across every uXRCE-DDS px4_ros_com boundary rather than ad-hoc Euler sign negations.',
      'Validate target NED <-> ENU quaternion vectors interactively inside Workbench Quaternion Converter (?preset=ned-enu) before encoding C++ helpers.',
      'Stream OffboardControlMode keep-alive heartbeat at >= 5 Hz prior to switching flight mode in PX4 Gazebo SITL.',
      'Verify Altitude Z sign and heading convergence in Gazebo SITL and PlotJuggler ULog inspector before field flights.'
    ],
    metrics_verified: 'Grounded directly in PX4 Autopilot msg/versioned/TrajectorySetpoint.msg (v1.15–v1.18 docs) and ROS REP-103 frame conventions.',
    related_resource_slugs: ['px4-autopilot', 'px4-ros-com', 'mavsdk', 'gazebo-sim', 'plotjuggler'],
    workbench_tool_href: '/workbench/?tool=quaternion&preset=ned-enu',
    workbench_tool_label: 'Inspect NED ↔ ENU Quaternions',
    last_verified_at: '2026-12-25T00:00:00Z'
  },
  {
    slug: 'edge-lidar-rgbd-rosbag-bottlenecks',
    code: 'CASE-03',
    title: 'Eliminating Dropped Camera & 3D LiDAR Frames on Embedded Rosbag2 Recordings',
    domain: 'ai_perception',
    symptom:
      'VIO and LiDAR-SLAM nodes intermittently drop frames or report large timestamp gaps > 80 ms on Jetson Orin companion computers whenever simultaneous RGB-D and spinning LiDAR streams record to disk.',
    root_cause:
      'Uncompressed 1080p RGB8 cameras (~1,492 Mbps) plus multi-return PointCloud2 topics exceed single-bus USB/PCIe write throughput under default sqlite3 rosbag2 storage.',
    resolution_steps: [
      'Size exact raw Mbps and GB/min storage requirements across RGB, stereo depth, and 3D LiDAR topics using Workbench Sensor & Rosbag Sizing.',
      'Switch rosbag2 storage backend from sqlite3 to Foxglove MCAP with zstd chunk compression and Best Effort sensor QoS.',
      'Downstream image_transport compressed streams or intra-process zero-copy containers (NVIDIA NITROS / DepthAI composable nodes).',
      'Inspect message inter-arrival delta histograms in Foxglove Studio or PlotJuggler after field runs.'
    ],
    metrics_verified: 'Prevents VIO/LIO filter divergence caused by silent buffer drops and storage I/O stalls.',
    related_resource_slugs: ['foxglove-mcap', 'foxglove-sdk', 'ouster-ros', 'depthai-ros', 'isaac-ros-visual-slam'],
    workbench_tool_href: '/workbench/?tool=bandwidth',
    workbench_tool_label: 'Plan Sensor Link & MCAP Storage',
    last_verified_at: '2026-12-25T00:00:00Z'
  },
  {
    slug: 'urdf-contact-explosion-manipulator-sim',
    code: 'CASE-04',
    title: 'Fixing Gazebo & MuJoCo Contact Instability in Custom Multi-DOF Arm URDFs',
    domain: 'simulation',
    symptom:
      'Custom 6-DOF robot arm links vibrate violently, drift endlessly at zero torque, or trigger physics NaN solver resets upon table contact inside Gazebo or MuJoCo.',
    root_cause:
      'Exported CAD URDFs frequently contain near-zero diagonal inertia values (1e-6), asymmetrical principal moments violating triangle inequality, or heavy STL triangle meshes acting as collision geometry.',
    resolution_steps: [
      'Recompute physically consistent solid box/cylinder diagonal tensors (ixx, iyy, izz) cleanly via Workbench URDF Inertia Generator.',
      'Verify triangle inequality (ixx + iyy >= izz) and reasonable mass ratios (< 100:1 adjacent links) across the kinematic chain.',
      'Substitute coarse primitives (capsules/boxes) in <collision> tags while keeping detailed CAD meshes solely inside <visual>.',
      'Tune joint damping and armature constants in ros2_control / MuJoCo XML until zero-velocity step drift drops to zero.'
    ],
    metrics_verified: 'Stabilizes articulated contact simulation for MoveIt 2, LeRobot SO-ARM100, and RL policy rollouts.',
    related_resource_slugs: ['moveit-2', 'ros2-control', 'mujoco', 'gazebo-sim', 'so-arm100'],
    workbench_tool_href: '/workbench/?tool=inertia',
    workbench_tool_label: 'Compute Valid URDF Inertia XML',
    last_verified_at: '2026-12-25T00:00:00Z'
  }
];
