import type { ReferenceArchitecture } from '../types/robotics';

export const REFERENCE_ARCHITECTURES: ReferenceArchitecture[] = [
  {
    slug: 'uas-engineering-modular-flight-suite',
    code: 'ARCH-01',
    title: 'SARISA UAS Modular 5-Stack Flight Autonomy Architecture',
    domain: 'aerial_robotics',
    summary:
      'Commercial layered autonomy suite isolating flight-controller NED/FRD bridges and safety arbitration inside UAS_Common_Core, powering dedicated Multi-Rotor, Fixed-Wing, VTOL, and Custom Frame stacks.',
    ros_distro: 'ROS 2 Humble / Jazzy + PX4 uXRCE-DDS & ArduPilot MAVROS',
    frame_chain: 'PX4/ArduPilot (NED/FRD) <-> uas_flight_bridge <-> map -> odom -> base_link (ENU/FLU)',
    compute_profile: 'Pixhawk FMUv5/6X + NVIDIA Jetson Orin NX / CM4 Companion + Gazebo SITL Docker',
    workbench_tool_href: '/workbench/?tool=uav',
    workbench_tool_label: 'Verify Thrust Margin & NED ↔ ENU Transforms',
    compare_slugs: ['uas-common-core', 'uas-multirotor-autonomy-stack', 'uas-vtol-autonomy-stack', 'px4-autopilot'],
    layers: [
      {
        layer: '01 · Common Core & Frame Boundary',
        role: 'NED/FRD ↔ ENU/FLU frame conversions, geofence clamps & battery RTL safety manager',
        interfaces: 'uas_flight_bridge · uas_safety_manager · uas_mission_core',
        resource_slugs: ['uas-common-core', 'px4-autopilot', 'ardupilot', 'px4-ros-com']
      },
      {
        layer: '02 · Multi-Rotor & Specialized R&D Tracks',
        role: 'Offboard obstacle avoidance plus VINS GNSS-denied, DSMAC, Swarm & Terminal Intercept modules',
        interfaces: 'perception/ · localization/ · planning/ · control/ · mission/',
        resource_slugs: ['uas-multirotor-autonomy-stack', 'mavsdk', 'ros2']
      },
      {
        layer: '03 · Fixed-Wing & Hybrid VTOL Envelopes',
        role: 'Dubins corridors, L1/TECS airspeed loops & abort-safe MC-to-FW transition FSMs',
        interfaces: 'transition_manager/ · pitot+GNSS fusion · glide-slope approach',
        resource_slugs: ['uas-fixed-wing-autonomy-stack', 'uas-vtol-autonomy-stack', 'mavros']
      },
      {
        layer: '04 · Custom Frames, Mixer & SITL Validation',
        role: 'Parametric URDF/SDF inertia models, effectiveness mixers & Gazebo regression targets',
        interfaces: 'description/ · control_allocation/ · docker/Dockerfile',
        resource_slugs: ['uas-custom-frame-autonomy-stack', 'gazebo-sim']
      }
    ],
    reproducible_steps: [
      'Build UAS_Common_Core first inside your colcon workspace and verify static XML/YAML CI checks.',
      'Select your target vehicle stack (Multi-Rotor, Fixed-Wing, VTOL, or Custom Frame) and validate thrust/inertia margins in Workbench.',
      'Validate offboard missions in Gazebo SITL (gz_x500, gz_advanced_plane, gz_standard_vtol) before props-off HIL testing.'
    ]
  },
  {
    slug: 'gps-denied-px4-uav-autonomy',
    code: 'ARCH-02',
    title: 'GPS-Denied Multi-Rotor Offboard Pipeline (PX4 + uXRCE-DDS + VIO)',
    domain: 'aerial_robotics',
    summary:
      'High-rate multirotor autonomy blueprint pairing Pixhawk EKF2 attitude stabilization with companion-computer VINS/VIO external vision fusion and real-time 3D obstacle avoidance.',
    ros_distro: 'ROS 2 Humble / Jazzy + PX4 v1.15+ uXRCE-DDS',
    frame_chain: 'map (ENU) <-> PX4 local (NED) · base_link_frd <-> camera_optical',
    compute_profile: 'Pixhawk 6X FCU + NVIDIA Jetson Orin NX + Global-Shutter Stereo-IMU',
    workbench_tool_href: '/workbench/?tool=uav',
    workbench_tool_label: 'Size UAV Thrust-to-Weight & Endurance',
    compare_slugs: ['uas-common-core', 'uas-multirotor-autonomy-stack', 'px4-autopilot', 'ardupilot'],
    layers: [
      {
        layer: '01 · Flight Control & Actuation',
        role: 'Inner-loop attitude/rate PID, EKF2 external vision fusion & RC failsafe',
        interfaces: 'uORB <-> MicroXRCE-DDS (/fmu/in/trajectory_setpoint)',
        resource_slugs: ['px4-autopilot', 'px4-ros-com', 'uas-common-core']
      },
      {
        layer: '02 · Visual-Inertial Localization',
        role: 'Camera-IMU hardware-synchronized odometry for GNSS-denied environments',
        interfaces: '/fmu/in/vehicle_visual_odometry (FRD/NED aligned)',
        resource_slugs: ['uas-multirotor-autonomy-stack', 'ros2']
      },
      {
        layer: '03 · Offboard Control & Mission Logic',
        role: 'Geofenced waypoint tracking, precision AprilTag landing & RTL arbitration',
        interfaces: 'TrajectorySetpoint (NED pos, vel, accel, yaw, yawspeed)',
        resource_slugs: ['mavsdk', 'mavros']
      },
      {
        layer: '04 · Gazebo SITL Verification',
        role: 'Deterministic physics simulation & telemetry regression before field tests',
        interfaces: 'PX4 SITL gz_x500 + offboard heartbeat monitor',
        resource_slugs: ['gazebo-sim']
      }
    ],
    reproducible_steps: [
      'Confirm thrust-to-weight >= 2.0:1 and battery reserve in Workbench UAV Thrust & Hover.',
      'Check NED <-> ROS 2 ENU quaternion signs in Workbench Quaternion Converter (?preset=ned-enu).',
      'Launch Gazebo SITL + MicroXRCEAgent and confirm > 5 Hz OffboardControlMode keep-alive before arming.'
    ]
  }
];
