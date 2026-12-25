import type { CuratedCollection } from '../types/robotics';

export const CURATED_COLLECTIONS: CuratedCollection[] = [
  {
    id: 'col-ros2-autonomy',
    slug: 'essential-ros2-autonomy-stack',
    title: 'Essential ROS 2 Autonomy Stack',
    subtitle: 'Production middleware, navigation, manipulation, SLAM, and real-time control packages.',
    editorial_intro:
      'Building a modern autonomous robot in ROS 2 requires coordinating deterministic hardware interfaces, localization, path planning, and fault-tolerant task execution. This collection brings together the verified foundational repositories that power production ground robots and mobile manipulators.',
    target_audience: 'Robotics software engineers and graduate researchers deploying ROS 2 Humble/Jazzy systems.',
    featured: true,
    publication_status: 'published',
    resource_slugs: [
      'ros2',
      'nav2',
      'moveit-2',
      'ros2-control',
      'robot-localization',
      'slam-toolbox',
      'behaviortree-cpp',
      'rmw-zenoh',
      'plotjuggler',
      'micro-ros',
      'turtlebot-4'
    ],
    curator_notes: {
      ros2: 'Core middleware distribution specification and DDS abstraction layer.',
      nav2: 'Industry-standard BehaviorTree-driven 2D/3D autonomous navigation stack.',
      'moveit-2': 'Motion planning, kinematics, and collision checking for manipulators.',
      'ros2-control': 'Real-time hardware abstraction and controller manager.'
    },
    created_at: '2026-12-20T00:00:00Z',
    updated_at: '2026-12-23T00:00:00Z'
  },
  {
    id: 'col-simulators',
    slug: 'best-open-source-robotics-simulators',
    title: 'Best Robotics Simulators & Digital Twins',
    subtitle: 'Physics engines, sensor-faithful robot worlds, and GPU-accelerated simulation.',
    editorial_intro:
      'Sim-to-real verification prevents costly hardware crashes and accelerates autonomy iteration. We curated the primary open-source and open-core robotics simulators across rigid-body contact dynamics, ROS 2 sensor bridges, and photorealistic GPU environments.',
    target_audience: 'Autonomy teams, RL researchers, and UAV/AMR simulation engineers.',
    featured: true,
    publication_status: 'published',
    resource_slugs: [
      'gazebo-sim',
      'ros-gz',
      'mujoco',
      'mujoco-mpc',
      'brax',
      'bullet3',
      'webots',
      'nvidia-isaac-sim',
      'isaac-lab',
      'genesis-world',
      'cosys-airsim',
      'drake'
    ],
    curator_notes: {
      'gazebo-sim': 'Primary open-source ROS 2 simulator for sensors and multi-robot worlds.',
      mujoco: 'High-precision contact dynamics widely used in legged locomotion and RL.',
      'nvidia-isaac-sim': 'Note: core repo is Apache-2.0 while Omniverse/Kit runtime carries NVIDIA license terms.'
    },
    created_at: '2026-12-20T00:00:00Z',
    updated_at: '2026-12-23T00:00:00Z'
  },
  {
    id: 'col-uav-stack',
    slug: 'open-source-uav-software-stack',
    title: 'Open-Source UAV & Aerial Autonomy Stack',
    subtitle: 'Flight controllers, MAVLink SDKs, ROS bridges, trajectory planners, and aerial datasets.',
    editorial_intro:
      'Aerial autonomy spans real-time attitude stabilization on microcontrollers, offboard companion-computer mission logic, visual-inertial state estimation, and agile obstacle avoidance. These verified tools form the backbone of open-source multirotor, fixed-wing, and VTOL development.',
    target_audience: 'UAV engineers, flight control developers, and aerial autonomy researchers.',
    featured: true,
    publication_status: 'published',
    resource_slugs: [
      'px4-autopilot',
      'ardupilot',
      'px4-ros-com',
      'mrs-uav-system',
      'mavsdk',
      'mavros',
      'ego-planner-v2',
      'vins-fusion',
      'euroc-mav-dataset',
      'px4-documentation'
    ],
    created_at: '2026-12-20T00:00:00Z',
    updated_at: '2026-12-23T00:00:00Z'
  },
  {
    id: 'col-slam-vio',
    slug: 'slam-algorithms-and-vio-implementations',
    title: 'SLAM & Visual-Inertial Odometry Implementations',
    subtitle: 'Verified localization, mapping, and benchmark datasets for GPS-denied navigation.',
    editorial_intro:
      'Reliable state estimation in GPS-denied or feature-sparse environments requires tightly coupled camera, IMU, and LiDAR pipelines. This collection pairs mature open-source VIO/SLAM implementations with the canonical benchmark datasets used to evaluate drift and loop closure.',
    target_audience: 'Perception engineers, SLAM researchers, and mobile/aerial autonomy builders.',
    featured: true,
    publication_status: 'published',
    resource_slugs: [
      'open-vins',
      'orb-slam3',
      'vins-fusion',
      'kiss-icp',
      'fast-lio',
      'isaac-ros-visual-slam',
      'kalibr',
      'slam-toolbox',
      'euroc-mav-dataset',
      'tum-rgbd-dataset',
      'kitti-vision-benchmark'
    ],
    created_at: '2026-12-20T00:00:00Z',
    updated_at: '2026-12-23T00:00:00Z'
  },
  {
    id: 'col-cv-3d',
    slug: 'computer-vision-and-3d-perception',
    title: 'Computer Vision & 3D Point-Cloud Perception',
    subtitle: 'Core image processing, point-cloud registration, 3D detection, and camera drivers.',
    editorial_intro:
      'Transforming raw RGB, stereo, depth, and 3D LiDAR streams into traversable maps and object poses relies on battle-tested C++ and Python libraries alongside maintained ROS 2 sensor drivers.',
    target_audience: 'Perception engineers and embedded vision developers.',
    featured: false,
    publication_status: 'published',
    resource_slugs: [
      'opencv',
      'point-cloud-library',
      'open3d',
      'mmdetection3d',
      'foxglove-sdk',
      'depthai-ros',
      'ouster-ros',
      'realsense-ros',
      'zed-ros2-wrapper',
      'livox-ros-driver2'
    ],
    created_at: '2026-12-20T00:00:00Z',
    updated_at: '2026-12-23T00:00:00Z'
  },
  {
    id: 'col-manipulation-ai',
    slug: 'open-source-manipulation-and-robot-ai',
    title: 'Open-Source Robotic Arms & Embodied AI',
    subtitle: 'Affordable open-hardware manipulators, kinematics, and transformer-based robot policies.',
    editorial_intro:
      'Open-source 3D-printed arms combined with standardized imitation-learning frameworks and large multi-embodiment datasets have dramatically lowered the barrier to manipulation research. Explore hardware plans, control stacks, and foundation policy codebases.',
    target_audience: 'Manipulation researchers, embodied AI developers, and makers.',
    featured: true,
    publication_status: 'published',
    resource_slugs: [
      'so-arm100',
      'lerobot',
      'openvla',
      'openpi',
      'octo-robot-policy',
      'moveit-2',
      'ocs2',
      'open-x-embodiment',
      'lerobot-pusht'
    ],
    created_at: '2026-12-20T00:00:00Z',
    updated_at: '2026-12-23T00:00:00Z'
  },
  {
    id: 'col-beginner-kit',
    slug: 'beginner-robotics-engineering-starter-kit',
    title: 'Beginner Robotics Engineering Starter Kit',
    subtitle: 'Structured manuals, accessible simulators, and well-documented starter platforms.',
    editorial_intro:
      'Starting in robotics can feel overwhelming when tutorials mix outdated ROS 1 code with unverified hardware instructions. Every resource in this starter collection is actively maintained, cleanly documented, and suitable for building a solid engineering foundation.',
    target_audience: 'Students, self-learners, and software engineers transitioning into robotics.',
    featured: true,
    publication_status: 'published',
    resource_slugs: [
      'ros2-documentation',
      'articulated-robotics',
      'modern-robotics-textbook',
      'dynamixel-sdk',
      'imu-tools',
      'turtlebot-4',
      'linorobot2',
      'gazebo-sim',
      'nasa-jpl-open-source-rover'
    ],
    created_at: '2026-12-20T00:00:00Z',
    updated_at: '2026-12-23T00:00:00Z'
  },
  {
    id: 'col-underwater-space',
    slug: 'underwater-and-space-robotics-stacks',
    title: 'Underwater AUV & Space Robotics Stacks',
    subtitle: 'Verified open-source submersibles, underwater acoustic sims, orbital robots, and flight frameworks.',
    editorial_intro:
      'Extreme-environment autonomy demands reliable buoyancy/microgravity physics, acoustic or radiation-aware telemetry, and deterministic flight software. This collection unites audited open underwater ROV/AUV stacks alongside NASA-derived space robotics frameworks.',
    target_audience: 'Marine robotics engineers, AUV developers, and spaceflight software engineers.',
    featured: true,
    publication_status: 'published',
    resource_slugs: [
      'orca4-bluerov2',
      'blueos',
      'ping-viewer',
      'project-dave-sim',
      'ardupilot',
      'nasa-fprime',
      'nasa-astrobee',
      'space-ros',
      'nasa-jpl-open-source-rover'
    ],
    curator_notes: {
      'orca4-bluerov2': 'ROS 2 Humble Nav2 + ArduSub stack with Gazebo Harmonic buoyancy simulation.',
      'nasa-fprime': 'Flight-proven JPL component C++ framework deployed on Mars Ingenuity.'
    },
    created_at: '2026-12-25T11:30:00Z',
    updated_at: '2026-12-25T11:30:00Z'
  },
  {
    id: 'col-uas-engineering-suite',
    slug: 'uas-engineering-autonomy-suite',
    title: 'UAS_Engineering 5-Stack ROS 2 Autonomy Suite',
    subtitle: 'Modular Apache-2.0 pre-release aerial autonomy workspace spanning Common Core, Multi-Rotor, Fixed-Wing, VTOL, and Custom Frame stacks.',
    editorial_intro:
      'Designed around strict downward dependency separation: Robotics_Common_Interfaces feeds UAS_Common_Core (flight bridge, geofence, mission base), which in turn powers dedicated vehicle stacks across quadrotors, fixed-wing corridors, transition VTOLs, and experimental custom airframes.',
    target_audience: 'UAV flight software engineers, ROS 2 GNC researchers, and multirotor/VTOL system builders.',
    featured: true,
    publication_status: 'published',
    resource_slugs: [
      'uas-common-core',
      'uas-multirotor-autonomy-stack',
      'uas-fixed-wing-autonomy-stack',
      'uas-vtol-autonomy-stack',
      'uas-custom-frame-autonomy-stack',
      'px4-autopilot',
      'ardupilot',
      'px4-ros-com',
      'mavsdk',
      'gazebo-sim'
    ],
    curator_notes: {
      'uas-common-core': 'Houses uas_flight_bridge so NED/ENU frame conversions stay strictly outside vehicle planners.',
      'uas-vtol-autonomy-stack': 'Includes transition_manager state machine enforcing timeout aborts back to hover.'
    },
    created_at: '2026-12-26T00:00:00Z',
    updated_at: '2026-12-26T00:00:00Z'
  }
];
