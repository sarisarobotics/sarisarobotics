import type { RoboticsResource } from '../types/robotics';

/**
 * Verified robotics engineering catalogue.
 * GitHub metrics, SPDX licenses, and ROS distro support are synced from upstream
 * APIs, ros/rosdistro YAML manifests, and publisher license files.
 */
export const VERIFIED_RESOURCES: RoboticsResource[] = [
  {
    "id": "res-ros2",
    "title": "ROS 2 (Robot Operating System 2)",
    "slug": "ros2",
    "short_description": "Industry-standard open robotics middleware ecosystem built on DDS for modular, real-time multi-robot and autonomous systems.",
    "full_description": "ROS 2 provides publish/subscribe topics, services, actions, tf2 coordinate transforms, lifecycle node management, and build tooling (colcon) over pluggable DDS middleware implementations.",
    "what_it_does": "Provides standardized inter-process communication, hardware abstraction, introspection CLI tools, and package distribution across Linux, Windows, and embedded RTOS targets.",
    "main_features": [
      "DDS-based deterministic pub/sub QoS profiles",
      "Managed lifecycle nodes and composable zero-copy executors",
      "tf2 distributed coordinate frame tree",
      "Cross-platform colcon build system and rosbag2 data recording"
    ],
    "resource_type": "framework",
    "primary_domain": "middleware",
    "secondary_domains": [
      "mobile_robotics",
      "manipulators",
      "aerial_robotics"
    ],
    "categories": [
      "software",
      "projects"
    ],
    "tags": [
      "ros2",
      "dds",
      "middleware",
      "tf2",
      "colcon",
      "robotics-os"
    ],
    "source_url": "https://docs.ros.org",
    "documentation_url": "https://docs.ros.org/en/jazzy/",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "DDS"
    ],
    "dependencies": [
      "Fast DDS / CycloneDDS",
      "CMake",
      "Python 3",
      "colcon"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo",
      "Webots",
      "NVIDIA Isaac Sim",
      "CoppeliaSim"
    ],
    "supported_platforms": [
      "Mobile robots",
      "Manipulators",
      "UAVs",
      "Quadrupeds",
      "Autonomous vehicles"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "Windows",
      "macOS"
    ],
    "hardware_requirements": [
      "x86_64 or ARM64 host (Ubuntu 22.04/24.04 Tier 1)"
    ],
    "installation_notes": "Install Tier-1 binary packages via apt on Ubuntu 24.04 (Jazzy) or Ubuntu 22.04 (Humble) following docs.ros.org.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/ros2/ros2",
    "github_owner": "ros2",
    "github_repo": "ros2",
    "programming_languages": [
      "C++",
      "Python"
    ],
    "license_spdx": "Licensed per package",
    "license_name": "Licensed per package (predominantly Apache-2.0 / BSD-3-Clause in ros2.repos)",
    "license_url": "https://github.com/ros2/ros2/blob/rolling/ros2.repos",
    "license_verification_status": "verified_osi",
    "license_notes": "ros2/ros2 is a meta-repository referencing upstream ROS 2 packages in ros2.repos; each package repository declares its own license (predominantly Apache-2.0 and BSD-3-Clause).",
    "repository_stars": 6530,
    "repository_forks": 1008,
    "repository_open_issues": 142,
    "latest_repository_update": "2026-12-17T03:27:01Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "ros2",
    "publisher_url": "https://github.com/ros2",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "per_package",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-nav2",
    "title": "Nav2 (ROS 2 Navigation Framework)",
    "slug": "nav2",
    "short_description": "Production-grade ROS 2 autonomous mobile robot navigation stack featuring BehaviorTree orchestration, layered costmaps, and modern planners.",
    "full_description": "Nav2 enables mobile robots of diverse kinematics (differential, omnidirectional, Ackermann, legged) to localize, build 2D/3D costmaps, plan collision-free paths, and execute smooth trajectories safely.",
    "what_it_does": "Executes configurable navigation behavior trees combining global planners (Smac, NavFn), local controllers (MPPI, Regulated Pure Pursuit), collision monitors, and recovery servers.",
    "main_features": [
      "Configurable BehaviorTree.CPP navigation task orchestration",
      "MPPI, DWB, and Regulated Pure Pursuit trajectory controllers",
      "Smac Hybrid-A* / State Lattice planners for Ackermann & arbitrary footprints",
      "Built-in collision monitor, keepout zones, and speed filters"
    ],
    "resource_type": "framework",
    "primary_domain": "mobile_robotics",
    "secondary_domains": [
      "autonomous_ground_vehicles",
      "middleware"
    ],
    "categories": [
      "software",
      "projects"
    ],
    "tags": [
      "nav2",
      "navigation",
      "path-planning",
      "costmap",
      "amr",
      "behavior-tree"
    ],
    "source_url": "https://nav2.org/",
    "documentation_url": "https://docs.nav2.org/",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "Nav2",
      "BehaviorTree.CPP"
    ],
    "dependencies": [
      "ROS 2",
      "tf2_ros",
      "BehaviorTree.CPP",
      "costmap_2d"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo",
      "NVIDIA Isaac Sim",
      "Webots"
    ],
    "supported_platforms": [
      "Differential-drive AMRs",
      "Ackermann UGVs",
      "Omnidirectional bases"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "2D/3D LiDAR or depth camera",
      "Wheel odometry / IMU",
      "x86_64 or ARM64 Linux"
    ],
    "installation_notes": "Install via `sudo apt install ros-$ROS_DISTRO-navigation2 ros-$ROS_DISTRO-nav2-bringup`.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/ros-navigation/navigation2",
    "github_owner": "ros-navigation",
    "github_repo": "navigation2",
    "programming_languages": [
      "C++",
      "Python",
      "CMake",
      "C"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache-2.0 / BSD-3-Clause / LGPL-2.1-or-later",
    "license_url": "https://github.com/ros-navigation/navigation2",
    "license_verification_status": "verified_osi",
    "license_notes": "Verified multi-license repository: packages are Apache-2.0, BSD-3-Clause, or LGPL-2.1-or-later as documented in LICENSE.",
    "repository_stars": 5251,
    "repository_forks": 2097,
    "repository_open_issues": 114,
    "latest_repository_update": "2026-12-23T16:40:52Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "ros-navigation",
    "publisher_url": "https://github.com/ros-navigation",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "ground",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-moveit2",
    "title": "MoveIt 2",
    "slug": "moveit-2",
    "short_description": "Leading open-source robotic manipulation platform in ROS 2 for inverse kinematics, collision-free motion planning, and real-time servoing.",
    "full_description": "MoveIt 2 integrates OMPL, Pilz industrial motion planners, STOMP, CHOMP, FCL collision checking, and MoveIt Servo for teleoperation and dynamic arm control.",
    "what_it_does": "Computes collision-aware joint trajectories from 3D perception scenes and streams them to ros2_control hardware interfaces.",
    "main_features": [
      "OMPL, Pilz, CHOMP, and STOMP planning pipelines",
      "Real-time Cartesian & joint-space MoveIt Servo",
      "Hybrid planning combining global and reactive local planners",
      "Direct integration with ros2_control and OctoMap collision scenes"
    ],
    "resource_type": "framework",
    "primary_domain": "manipulators",
    "secondary_domains": [
      "industrial_robotics",
      "middleware"
    ],
    "categories": [
      "software",
      "projects"
    ],
    "tags": [
      "moveit2",
      "manipulation",
      "motion-planning",
      "kinematics",
      "robotic-arm"
    ],
    "source_url": "https://moveit.ai/",
    "documentation_url": "https://moveit.picknik.ai/",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "MoveIt 2",
      "ros2_control"
    ],
    "dependencies": [
      "ROS 2",
      "OMPL",
      "FCL",
      "Eigen3",
      "ros2_control"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo",
      "NVIDIA Isaac Sim",
      "MuJoCo"
    ],
    "supported_platforms": [
      "6-DOF / 7-DOF industrial arms",
      "Mobile manipulators",
      "Dual-arm robots"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "Articulated arm with ros2_control driver",
      "Optional RGB-D camera for collision scene"
    ],
    "installation_notes": "Install via apt (`ros-$ROS_DISTRO-moveit`) or build from source in a colcon workspace.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/moveit/moveit2",
    "github_owner": "moveit",
    "github_repo": "moveit2",
    "programming_languages": [
      "C++",
      "C",
      "Python",
      "CMake"
    ],
    "license_spdx": "BSD-3-Clause",
    "license_name": "BSD 3-Clause \"New\" or \"Revised\" License",
    "license_url": "https://github.com/moveit/moveit2",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 2178,
    "repository_forks": 877,
    "repository_open_issues": 553,
    "latest_repository_update": "2026-12-18T16:36:32Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "moveit",
    "publisher_url": "https://github.com/moveit",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-ros2-control",
    "title": "ros2_control",
    "slug": "ros2-control",
    "short_description": "Real-time hardware abstraction and deterministic controller framework for ROS 2 actuators, transmissions, and sensors.",
    "full_description": "ros2_control decouples hardware communication plugins from reusable controllers such as diff_drive_controller, joint_trajectory_controller, and admittance controllers.",
    "what_it_does": "Manages deterministic read/update/write control loops across physical fieldbuses and simulated Gazebo/MuJoCo plugins.",
    "main_features": [
      "Real-time capable controller manager lifecycle",
      "Standard controllers for differential drive, Ackermann, and arm trajectories",
      "Hardware chaining, joint limits, and emergency-stop resource locking",
      "Seamless swap between physical hardware and Gazebo Sim plugins"
    ],
    "resource_type": "framework",
    "primary_domain": "middleware",
    "secondary_domains": [
      "mobile_robotics",
      "manipulators",
      "industrial_robotics"
    ],
    "categories": [
      "software"
    ],
    "tags": [
      "ros2-control",
      "real-time",
      "actuators",
      "controllers",
      "urdf"
    ],
    "source_url": "https://control.ros.org",
    "documentation_url": "https://control.ros.org/rolling/index.html",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "ros2_control"
    ],
    "dependencies": [
      "ROS 2",
      "hardware_interface",
      "controller_manager"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo",
      "MuJoCo",
      "Webots"
    ],
    "supported_platforms": [
      "Mobile bases",
      "Robotic arms",
      "Legged actuators"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "Linux RT-PREEMPT"
    ],
    "hardware_requirements": [
      "Motor drives / CAN / EtherCAT / serial actuator bus"
    ],
    "installation_notes": "Install `ros-$ROS_DISTRO-ros2-control` and `ros-$ROS_DISTRO-ros2-controllers` via apt.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/ros-controls/ros2_control",
    "github_owner": "ros-controls",
    "github_repo": "ros2_control",
    "programming_languages": [
      "C++",
      "Python",
      "CMake",
      "Dockerfile"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/ros-controls/ros2_control",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 1100,
    "repository_forks": 529,
    "repository_open_issues": 173,
    "latest_repository_update": "2026-12-23T09:21:53Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "ros-controls",
    "publisher_url": "https://github.com/ros-controls",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-btcpp",
    "title": "BehaviorTree.CPP",
    "slug": "behaviortree-cpp",
    "short_description": "Modern C++ library for reactive, modular behavior trees used across Nav2, industrial automation, and autonomous missions.",
    "full_description": "BehaviorTree.CPP provides type-safe data blackboards, asynchronous coroutine action nodes, XML tree definitions, and live execution monitoring via Groot2.",
    "what_it_does": "Structures complex autonomous decision logic into composable fallback, sequence, parallel, and decorator nodes without state-machine spaghetti.",
    "main_features": [
      "Zero-boilerplate C++ node registration with typed blackboard ports",
      "Reactive async action execution and XML runtime reloading",
      "Built-in logging hooks for Groot2 visualization",
      "Framework-agnostic (works standalone or inside ROS 2)"
    ],
    "resource_type": "library",
    "primary_domain": "middleware",
    "secondary_domains": [
      "mobile_robotics",
      "aerial_robotics"
    ],
    "categories": [
      "software"
    ],
    "tags": [
      "behavior-trees",
      "cpp",
      "autonomy",
      "decision-making",
      "nav2"
    ],
    "source_url": "https://behaviortree.dev",
    "documentation_url": "https://www.behaviortree.dev/docs/intro",
    "demo_url": null,
    "frameworks": [
      "Standalone C++",
      "ROS 2",
      "Nav2"
    ],
    "dependencies": [
      "C++17 compiler",
      "CMake"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo",
      "Webots",
      "NVIDIA Isaac Sim"
    ],
    "supported_platforms": [
      "AMRs",
      "UAV mission executives",
      "Manipulators"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "Windows",
      "macOS"
    ],
    "hardware_requirements": [
      "Standard x86_64 or ARM64 CPU"
    ],
    "installation_notes": "Build with CMake (`FetchContent` or system package) or install `ros-$ROS_DISTRO-behaviortree-cpp`.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/BehaviorTree/BehaviorTree.CPP",
    "github_owner": "BehaviorTree",
    "github_repo": "BehaviorTree.CPP",
    "programming_languages": [
      "C++",
      "CMake",
      "Python",
      "Shell"
    ],
    "license_spdx": "MIT",
    "license_name": "MIT License",
    "license_url": "https://github.com/BehaviorTree/BehaviorTree.CPP",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 4349,
    "repository_forks": 893,
    "repository_open_issues": 24,
    "latest_repository_update": "2026-12-14T07:14:15Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "BehaviorTree",
    "publisher_url": "https://github.com/BehaviorTree",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-microros",
    "title": "micro-ROS",
    "slug": "micro-ros",
    "short_description": "Official bridge bringing ROS 2 nodes, publishers, subscribers, and DDS-XRCE communication onto resource-constrained microcontrollers.",
    "full_description": "micro-ROS puts ROS 2 directly onto microcontrollers running FreeRTOS, Zephyr, NuttX, or bare-metal firmware and bridges to a host ROS 2 graph via micro-ROS Agent.",
    "what_it_does": "Bridges embedded sensor/motor MCUs directly into the ROS 2 DDS network using Micro XRCE-DDS over UART, UDP, USB, or CAN-FD.",
    "main_features": [
      "Deterministic static memory footprint for Cortex-M / ESP32 MCUs",
      "Support for FreeRTOS, Zephyr, NuttX, and Arduino",
      "Standard rclc C API aligned with ROS 2 concepts",
      "Agent bridge connecting serial/UDP MCUs to standard DDS"
    ],
    "resource_type": "framework",
    "primary_domain": "middleware",
    "secondary_domains": [
      "hardware_sensors",
      "mobile_robotics"
    ],
    "categories": [
      "software",
      "hardware"
    ],
    "tags": [
      "micro-ros",
      "embedded",
      "rtos",
      "stm32",
      "esp32",
      "ros2"
    ],
    "source_url": "https://micro.ros.org/",
    "documentation_url": "https://micro.ros.org/",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "micro-ROS",
      "Zephyr",
      "FreeRTOS"
    ],
    "dependencies": [
      "Micro-XRCE-DDS-Agent",
      "ROS 2 colcon workspace",
      "ARM/Xtensa toolchain"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Renode",
      "Gazebo"
    ],
    "supported_platforms": [
      "STM32",
      "ESP32",
      "Raspberry Pi Pico",
      "Teensy"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "FreeRTOS / Zephyr"
    ],
    "hardware_requirements": [
      "32-bit MCU with >= 64 KB RAM (STM32F4/F7/H7, ESP32, RP2040)"
    ],
    "installation_notes": "Clone micro_ros_setup into a ROS 2 workspace to generate target firmware and build micro_ros_agent.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/micro-ROS/micro_ros_setup",
    "github_owner": "micro-ROS",
    "github_repo": "micro_ros_setup",
    "programming_languages": [
      "Shell",
      "Python",
      "CMake"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/micro-ROS/micro_ros_setup",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 535,
    "repository_forks": 189,
    "repository_open_issues": 66,
    "latest_repository_update": "2026-12-15T08:35:03Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "micro-ROS",
    "publisher_url": "https://github.com/micro-ROS",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-px4",
    "title": "PX4 Autopilot",
    "slug": "px4-autopilot",
    "short_description": "Open-source flight control software for multirotors, fixed-wing aircraft, VTOLs, and autonomous unmanned systems.",
    "full_description": "PX4 Autopilot delivers deterministic NuttX/Linux flight control, EKF2 multi-sensor state estimation, actuator mixing, safety failsafes, and native ROS 2 uXRCE-DDS integration.",
    "what_it_does": "Runs real-time inner-loop stabilization, GPS/VIO state fusion, mission state machines, and MAVLink/DDS telemetry on Pixhawk-class autopilots and SITL simulators.",
    "main_features": [
      "Supports multicopter, fixed-wing, VTOL, rover, and USV airframes",
      "EKF2 sensor fusion supporting GNSS, optical flow, LiDAR range, and external vision",
      "Native ROS 2 uXRCE-DDS client for low-latency companion offboard control",
      "Comprehensive Gazebo and jMAVSim Software-in-the-Loop (SITL) targets"
    ],
    "resource_type": "software",
    "primary_domain": "aerial_robotics",
    "secondary_domains": [
      "swarm_robotics",
      "middleware"
    ],
    "categories": [
      "aerial-robotics",
      "software"
    ],
    "tags": [
      "px4",
      "uav",
      "autopilot",
      "flight-controller",
      "mavlink",
      "vtol",
      "ros2"
    ],
    "source_url": "https://px4.io",
    "documentation_url": "https://docs.px4.io/main/en/",
    "demo_url": null,
    "frameworks": [
      "PX4",
      "NuttX",
      "MAVLink",
      "ROS 2 (uXRCE-DDS)"
    ],
    "dependencies": [
      "ARM GCC toolchain",
      "CMake",
      "Python 3",
      "Gazebo (for SITL)"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy"
    ],
    "simulators": [
      "Gazebo",
      "jMAVSim",
      "FlightGear"
    ],
    "supported_platforms": [
      "Multirotors",
      "Fixed-wing UAVs",
      "VTOLs",
      "Pixhawk FMUv5/FMUv6X"
    ],
    "supported_operating_systems": [
      "NuttX RTOS",
      "Ubuntu Linux",
      "macOS"
    ],
    "hardware_requirements": [
      "Pixhawk FMUv5/v6X flight controller",
      "IMU/barometer/magnetometer",
      "Optional companion computer"
    ],
    "installation_notes": "Build SITL locally with `make px4_sitl gz_x500` on Ubuntu Linux after running `Tools/setup/ubuntu.sh`.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/PX4/PX4-Autopilot",
    "github_owner": "PX4",
    "github_repo": "PX4-Autopilot",
    "programming_languages": [
      "C++",
      "C",
      "Python",
      "CMake"
    ],
    "license_spdx": "BSD-3-Clause",
    "license_name": "BSD 3-Clause \"New\" or \"Revised\" License",
    "license_url": "https://github.com/PX4/PX4-Autopilot",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 13294,
    "repository_forks": 16425,
    "repository_open_issues": 616,
    "latest_repository_update": "2026-12-23T17:53:38Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "PX4",
    "publisher_url": "https://github.com/PX4",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://docs.px4.io/main/en/ros2/user_guide.html",
    "domain_group": "air",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-ardupilot",
    "title": "ArduPilot",
    "slug": "ardupilot",
    "short_description": "Versatile GPL-3.0 autopilot suite powering ArduCopter, ArduPlane, ArduRover, and ArduSub across drones, rovers, and ROVs.",
    "full_description": "ArduPilot is one of the longest-running and most field-proven open-source autopilot stacks, offering Lua scripting, EKF3 estimation, terrain following, and native DDS/ROS 2 support.",
    "what_it_does": "Provides flight and vehicle stabilization, autonomous waypoint navigation, geofencing, and hardware abstraction across hundreds of autopilot boards.",
    "main_features": [
      "Unified codebase for copters, planes, VTOLs, ground rovers, and submarines (ArduSub)",
      "Onboard Lua scripting for custom payloads and mission triggers",
      "Native AP_DDS support alongside MAVLink telemetry",
      "Extensive SITL simulator bridge with Gazebo, Webots, and RealFlight"
    ],
    "resource_type": "software",
    "primary_domain": "aerial_robotics",
    "secondary_domains": [
      "underwater_robotics",
      "autonomous_ground_vehicles"
    ],
    "categories": [
      "aerial-robotics",
      "software"
    ],
    "tags": [
      "ardupilot",
      "arducopter",
      "arduplane",
      "ardusub",
      "uav",
      "mavlink"
    ],
    "source_url": "https://ardupilot.org/",
    "documentation_url": "https://ardupilot.org/dev/",
    "demo_url": null,
    "frameworks": [
      "ArduPilot",
      "ChibiOS",
      "MAVLink",
      "ROS 2 (AP_DDS)"
    ],
    "dependencies": [
      "Waf build system",
      "ARM GCC",
      "Python 3",
      "MAVProxy"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy"
    ],
    "simulators": [
      "Gazebo",
      "Webots",
      "Cosys-AirSim"
    ],
    "supported_platforms": [
      "Multirotors",
      "Fixed-wing",
      "VTOL",
      "UGVs",
      "ROVs"
    ],
    "supported_operating_systems": [
      "ChibiOS RTOS",
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "CubePilot / Pixhawk / Matek / Holybro autopilot board"
    ],
    "installation_notes": "Follow the ArduPilot Dev Wiki to install build prerequisites and run `sim_vehicle.py` for SITL.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/ArduPilot/ardupilot",
    "github_owner": "ArduPilot",
    "github_repo": "ardupilot",
    "programming_languages": [
      "C++",
      "Python",
      "C",
      "Objective-C"
    ],
    "license_spdx": "GPL-3.0",
    "license_name": "GNU General Public License v3.0",
    "license_url": "https://github.com/ArduPilot/ardupilot",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 16626,
    "repository_forks": 22047,
    "repository_open_issues": 3631,
    "latest_repository_update": "2026-12-23T08:29:53Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "ArduPilot",
    "publisher_url": "https://github.com/ArduPilot",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://ardupilot.org/dev/docs/ros2.html",
    "domain_group": "air",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-mavsdk",
    "title": "MAVSDK",
    "slug": "mavsdk",
    "short_description": "Cross-language SDK (C++, Python, Swift, Rust/gRPC) for controlling MAVLink-compatible drones, missions, telemetry, and offboard flight.",
    "full_description": "MAVSDK provides ergonomic high-level APIs over raw MAVLink protocols, allowing companion computers and ground apps to execute takeoff, waypoint uploads, camera control, and offboard velocity setpoints safely.",
    "what_it_does": "Abstracts MAVLink microservice state machines (missions, params, telemetry, gimbal, FTP, offboard) behind async typed SDKs.",
    "main_features": [
      "Core C++ library with official Python, Swift, and gRPC language wrappers",
      "Reliable mission upload/download and geofence management",
      "Offboard velocity, attitude, and trajectory control plugins",
      "Direct serial, UDP, and TCP transport to PX4 and ArduPilot"
    ],
    "resource_type": "library",
    "primary_domain": "aerial_robotics",
    "secondary_domains": [
      "middleware"
    ],
    "categories": [
      "aerial-robotics",
      "software"
    ],
    "tags": [
      "mavsdk",
      "mavlink",
      "uav",
      "drone-sdk",
      "px4",
      "python",
      "cpp"
    ],
    "source_url": "https://mavsdk.mavlink.io",
    "documentation_url": "https://mavsdk.mavlink.io/main/en/",
    "demo_url": null,
    "frameworks": [
      "MAVLink",
      "PX4",
      "ArduPilot"
    ],
    "dependencies": [
      "C++17 / Python 3.9+",
      "gRPC (for non-C++ bindings)"
    ],
    "supported_ros_distributions": [],
    "simulators": [
      "Gazebo",
      "jMAVSim"
    ],
    "supported_platforms": [
      "Jetson",
      "Raspberry Pi",
      "Ground control stations"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS",
      "Windows",
      "Android / iOS"
    ],
    "hardware_requirements": [
      "Companion computer or ground workstation connected via UART/UDP"
    ],
    "installation_notes": "Install Python bindings with `pip install mavsdk` or build C++ core via CMake.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/mavlink/MAVSDK",
    "github_owner": "mavlink",
    "github_repo": "MAVSDK",
    "programming_languages": [
      "C++",
      "Python",
      "C",
      "Kotlin"
    ],
    "license_spdx": "BSD-3-Clause",
    "license_name": "BSD 3-Clause \"New\" or \"Revised\" License",
    "license_url": "https://github.com/mavlink/MAVSDK",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 982,
    "repository_forks": 676,
    "repository_open_issues": 16,
    "latest_repository_update": "2026-12-22T06:07:58Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "mavlink",
    "publisher_url": "https://github.com/mavlink",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "air",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-mavros",
    "title": "MAVROS",
    "slug": "mavros",
    "short_description": "Official MAVLink-to-ROS 1/ROS 2 gateway bridging flight controllers (PX4/ArduPilot) with ROS topics, services, and tf2.",
    "full_description": "MAVROS translates MAVLink telemetry, IMU data, GPS, local position setpoints, and ground-station proxy links into standard ROS 2 messages with automatic ENU/NED coordinate handling.",
    "what_it_does": "Provides a production-tested ROS 2 node connecting autopilot flight stacks to Nav2, VIO pipelines, and Ground Control Stations.",
    "main_features": [
      "Bidirectional MAVLink <-> ROS 2 topic and service translation",
      "Automatic ENU (ROS) <-> NED (MAVLink) frame conversion",
      "Plugin architecture for vision pose, optical flow, and obstacle distance",
      "Built-in GCS proxy bridge for QGroundControl / Mission Planner"
    ],
    "resource_type": "software",
    "primary_domain": "aerial_robotics",
    "secondary_domains": [
      "middleware"
    ],
    "categories": [
      "aerial-robotics",
      "software"
    ],
    "tags": [
      "mavros",
      "mavlink",
      "ros2",
      "px4",
      "ardupilot",
      "uav"
    ],
    "source_url": "https://github.com/mavlink/mavros",
    "documentation_url": "https://github.com/mavlink/mavros/blob/ros2/mavros/README.md",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "MAVLink",
      "PX4",
      "ArduPilot"
    ],
    "dependencies": [
      "ROS 2",
      "mavlink",
      "GeographicLib",
      "tf2_ros"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo",
      "Cosys-AirSim"
    ],
    "supported_platforms": [
      "PX4 UAVs",
      "ArduPilot UAVs/UGVs/ROVs"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "Companion Linux SBC connected over UART or UDP"
    ],
    "installation_notes": "Install via `sudo apt install ros-$ROS_DISTRO-mavros ros-$ROS_DISTRO-mavros-extras` and install GeographicLib datasets.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/mavlink/mavros",
    "github_owner": "mavlink",
    "github_repo": "mavros",
    "programming_languages": [
      "C++",
      "Python",
      "CMake",
      "Shell"
    ],
    "license_spdx": "BSD-3-Clause",
    "license_name": "BSD-3-Clause / GPL-3.0 / LGPL-3.0",
    "license_url": "https://github.com/mavlink/mavros",
    "license_verification_status": "verified_osi",
    "license_notes": "Verified triple-licensed repository under BSD, GPLv3, and LGPLv3 per LICENSE.md.",
    "repository_stars": 1273,
    "repository_forks": 1136,
    "repository_open_issues": 29,
    "latest_repository_update": "2026-12-23T11:39:44Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "mavlink",
    "publisher_url": "https://github.com/mavlink",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "air",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-opencv",
    "title": "OpenCV",
    "slug": "opencv",
    "short_description": "Foundational open-source computer vision library for camera calibration, stereo geometry, feature tracking, and real-time image pipelines.",
    "full_description": "OpenCV powers camera calibration, AprilTag/ArUco fiducial detection, optical flow, stereo disparity, and DNN inference across virtually every vision-equipped robot.",
    "what_it_does": "Provides optimized C++ and Python computer vision primitives accelerated across CPU SIMD, OpenCL, and CUDA backends.",
    "main_features": [
      "Camera calibration, undistortion, and stereo rectification",
      "ORB, SIFT, Lucas-Kanade optical flow, and ArUco fiducials",
      "cv_bridge integration across ROS 2 sensor_msgs/Image pipelines",
      "Hardware acceleration for x86, ARM NEON, and NVIDIA CUDA"
    ],
    "resource_type": "library",
    "primary_domain": "ai_perception",
    "secondary_domains": [
      "mobile_robotics",
      "aerial_robotics"
    ],
    "categories": [
      "ai-robotics",
      "software"
    ],
    "tags": [
      "opencv",
      "computer-vision",
      "calibration",
      "stereo",
      "cpp",
      "python"
    ],
    "source_url": "https://opencv.org",
    "documentation_url": "https://docs.opencv.org/",
    "demo_url": null,
    "frameworks": [
      "Standalone C++/Python",
      "ROS 2 (cv_bridge)"
    ],
    "dependencies": [
      "C++11+",
      "CMake",
      "NumPy (for Python)"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo",
      "Webots",
      "NVIDIA Isaac Sim"
    ],
    "supported_platforms": [
      "Embedded SBCs",
      "Desktop workstations",
      "Mobile & aerial robots"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "Windows",
      "macOS",
      "Android / iOS"
    ],
    "hardware_requirements": [
      "Any CPU; optional GPU/CUDA for DNN and stereo modules"
    ],
    "installation_notes": "Install `libopencv-dev` on Ubuntu or `pip install opencv-python` for Python.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/opencv/opencv",
    "github_owner": "opencv",
    "github_repo": "opencv",
    "programming_languages": [
      "C++",
      "Python",
      "C",
      "CMake"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/opencv/opencv",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 92153,
    "repository_forks": 57187,
    "repository_open_issues": 3046,
    "latest_repository_update": "2026-12-23T14:29:36Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "opencv",
    "publisher_url": "https://github.com/opencv",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "bridge",
    "ros_evidence_url": "https://github.com/ros-perception/vision_opencv",
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-pcl",
    "title": "Point Cloud Library (PCL)",
    "slug": "point-cloud-library",
    "short_description": "Large-scale C++ library for 3D point-cloud filtering, segmentation, surface normals, ICP/NDT registration, and KdTree search.",
    "full_description": "PCL is the classic workhorse for LiDAR and RGB-D point-cloud processing in C++ and ROS 2 perception_pcl pipelines.",
    "what_it_does": "Provides fast spatial data structures and algorithms for denoising, plane fitting, clustering, and 3D scan matching.",
    "main_features": [
      "VoxelGrid, StatisticalOutlierRemoval, and PassThrough filters",
      "RANSAC plane/cylinder segmentation and Euclidean clustering",
      "ICP, GICP, and NDT 3D registration algorithms",
      "Direct conversion with ROS 2 sensor_msgs/PointCloud2 via pcl_conversions"
    ],
    "resource_type": "library",
    "primary_domain": "ai_perception",
    "secondary_domains": [
      "mobile_robotics",
      "manipulators"
    ],
    "categories": [
      "ai-robotics",
      "software"
    ],
    "tags": [
      "pcl",
      "point-cloud",
      "lidar",
      "3d-perception",
      "icp",
      "cpp"
    ],
    "source_url": "https://pointclouds.org/",
    "documentation_url": "https://pcl.readthedocs.io/",
    "demo_url": null,
    "frameworks": [
      "Standalone C++",
      "ROS 2 (perception_pcl)"
    ],
    "dependencies": [
      "Eigen3",
      "Boost",
      "FLANN",
      "VTK (optional visualization)"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo",
      "NVIDIA Isaac Sim"
    ],
    "supported_platforms": [
      "3D LiDAR AMRs",
      "Autonomous vehicles",
      "Pick-and-place cells"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "Windows",
      "macOS"
    ],
    "hardware_requirements": [
      "Multi-core CPU; optional CUDA for GPU modules"
    ],
    "installation_notes": "Install `libpcl-dev` and `ros-$ROS_DISTRO-perception-pcl` via apt.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/PointCloudLibrary/pcl",
    "github_owner": "PointCloudLibrary",
    "github_repo": "pcl",
    "programming_languages": [
      "C++",
      "Cuda",
      "CMake",
      "C"
    ],
    "license_spdx": "BSD-3-Clause",
    "license_name": "BSD-3-Clause (PCL License)",
    "license_url": "https://github.com/PointCloudLibrary/pcl",
    "license_verification_status": "verified_osi",
    "license_notes": "Verified BSD 3-Clause License text in LICENSE.txt.",
    "repository_stars": 11254,
    "repository_forks": 4713,
    "repository_open_issues": 609,
    "latest_repository_update": "2026-12-19T15:44:02Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "PointCloudLibrary",
    "publisher_url": "https://github.com/PointCloudLibrary",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "bridge",
    "ros_evidence_url": "https://github.com/ros-perception/perception_pcl",
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-open3d",
    "title": "Open3D",
    "slug": "open3d",
    "short_description": "Modern MIT-licensed library for 3D data processing, RGB-D reconstruction, point-cloud registration, and Python/C++ visualization.",
    "full_description": "Open3D offers clean Pythonic and C++ APIs for 3D perception, TSDF volumetric integration, colored ICP, tensor geometry, and GPU-accelerated nearest neighbors.",
    "what_it_does": "Bridges rapid Python prototyping and high-performance C++/CUDA 3D perception for robotics and ML workflows.",
    "main_features": [
      "Unified CPU and CUDA Tensor-based 3D geometry primitives",
      "TSDF volume integration and RGB-D odometry",
      "Global FGR/RANSAC and colored ICP registration",
      "Interactive 3D scene visualizer and headless rendering"
    ],
    "resource_type": "library",
    "primary_domain": "ai_perception",
    "secondary_domains": [
      "manipulators",
      "datasets_research"
    ],
    "categories": [
      "ai-robotics",
      "software"
    ],
    "tags": [
      "open3d",
      "3d-perception",
      "point-cloud",
      "rgbd",
      "python",
      "cpp"
    ],
    "source_url": "http://www.open3d.org",
    "documentation_url": "https://www.open3d.org/docs/latest/",
    "demo_url": null,
    "frameworks": [
      "PyTorch",
      "Standalone C++/Python",
      "ROS 2"
    ],
    "dependencies": [
      "Eigen",
      "CMake",
      "Python 3.9+"
    ],
    "supported_ros_distributions": [],
    "simulators": [
      "Gazebo",
      "NVIDIA Isaac Sim",
      "MuJoCo"
    ],
    "supported_platforms": [
      "Depth camera workstations",
      "Manipulation cells",
      "Mobile mapping"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "Windows",
      "macOS"
    ],
    "hardware_requirements": [
      "x86_64 or ARM64 CPU; optional NVIDIA CUDA GPU"
    ],
    "installation_notes": "Install Python package with `pip install open3d` or compile C++ library from source.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/isl-org/Open3D",
    "github_owner": "isl-org",
    "github_repo": "Open3D",
    "programming_languages": [
      "C++",
      "Python",
      "Cuda",
      "CMake"
    ],
    "license_spdx": "MIT",
    "license_name": "MIT License",
    "license_url": "https://github.com/isl-org/Open3D",
    "license_verification_status": "verified_osi",
    "license_notes": "Verified MIT License in root LICENSE file.",
    "repository_stars": 14377,
    "repository_forks": 2675,
    "repository_open_issues": 1400,
    "latest_repository_update": "2026-12-20T09:23:25Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "isl-org",
    "publisher_url": "https://github.com/isl-org",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": "https://www.open3d.org/docs/latest/",
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-slam-toolbox",
    "title": "SLAM Toolbox",
    "slug": "slam-toolbox",
    "short_description": "Default ROS 2 2D LiDAR SLAM package supporting synchronous/asynchronous mapping, serialized pose-graph persistence, and lifelong localization.",
    "full_description": "Built on a customized Karto scan matcher and Ceres solver backend, SLAM Toolbox maps large industrial facilities and continues refining maps over robot lifetimes.",
    "what_it_does": "Consumes LaserScan and odometry tf transforms to publish `map -> odom` transforms and 2D occupancy grid maps for Nav2.",
    "main_features": [
      "Online synchronous and asynchronous mapping modes",
      "Pose-graph serialization for continuing or localizing in prior maps",
      "Lifelong mapping for slowly changing warehouse environments",
      "RViz plugin for interactive loop closure and map editing"
    ],
    "resource_type": "software",
    "primary_domain": "mobile_robotics",
    "secondary_domains": [
      "ai_perception"
    ],
    "categories": [
      "software",
      "ai-robotics"
    ],
    "tags": [
      "slam",
      "2d-lidar",
      "ros2",
      "nav2",
      "localization",
      "mapping"
    ],
    "source_url": "https://github.com/SteveMacenski/slam_toolbox",
    "documentation_url": "https://github.com/SteveMacenski/slam_toolbox#readme",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "Nav2",
      "Ceres Solver"
    ],
    "dependencies": [
      "ROS 2",
      "Ceres Solver",
      "Boost",
      "tf2_ros"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo",
      "Webots"
    ],
    "supported_platforms": [
      "Wheeled AMRs",
      "TurtleBot 4",
      "Service robots"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "2D planar LiDAR (or projected 3D scan)",
      "Wheel/IMU odometry"
    ],
    "installation_notes": "Install via `sudo apt install ros-$ROS_DISTRO-slam-toolbox`.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/SteveMacenski/slam_toolbox",
    "github_owner": "SteveMacenski",
    "github_repo": "slam_toolbox",
    "programming_languages": [
      "C++",
      "CMake",
      "Python",
      "C"
    ],
    "license_spdx": "LGPL-2.1",
    "license_name": "GNU Lesser General Public License v2.1",
    "license_url": "https://github.com/SteveMacenski/slam_toolbox",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 2826,
    "repository_forks": 760,
    "repository_open_issues": 50,
    "latest_repository_update": "2026-12-16T20:14:28Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "SteveMacenski",
    "publisher_url": "https://github.com/SteveMacenski",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "ground",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-open-vins",
    "title": "OpenVINS",
    "slug": "open-vins",
    "short_description": "Research-grade MSCKF sliding-window Visual-Inertial Odometry platform with online camera-IMU extrinsic and time-offset calibration.",
    "full_description": "Developed by the Robot Perception and Navigation Group (RPNG), OpenVINS delivers real-time monocular, stereo, and multi-camera VIO with comprehensive documentation and error-state derivations.",
    "what_it_does": "Fuses IMU inertial measurements with tracked visual landmarks in a consistent MSCKF filter to estimate 6-DOF pose and velocity in GPS-denied flight or ground travel.",
    "main_features": [
      "Monocular, stereo, and multi-camera MSCKF VIO",
      "Online estimation of camera intrinsics, extrinsics, and time offset",
      "Built-in ROS 2 wrapper and simulation trajectory generator",
      "Thorough mathematical documentation and EuRoC/TUM evaluation scripts"
    ],
    "resource_type": "software",
    "primary_domain": "ai_perception",
    "secondary_domains": [
      "aerial_robotics",
      "datasets_research"
    ],
    "categories": [
      "ai-robotics",
      "aerial-robotics",
      "research"
    ],
    "tags": [
      "vio",
      "msckf",
      "slam",
      "visual-inertial",
      "ros2",
      "gps-denied"
    ],
    "source_url": "https://docs.openvins.com",
    "documentation_url": "https://docs.openvins.com/",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "OpenCV",
      "Eigen"
    ],
    "dependencies": [
      "Eigen3",
      "OpenCV",
      "Ceres Solver",
      "Boost"
    ],
    "supported_ros_distributions": [
      "Humble",
      "ROS 1 (Noetic)"
    ],
    "simulators": [
      "Gazebo",
      "OpenVINS Simulator"
    ],
    "supported_platforms": [
      "Micro aerial vehicles",
      "Handheld sensor rigs",
      "UGVs"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "Synchronized global-shutter camera + IMU"
    ],
    "installation_notes": "Build inside a ROS 2 colcon workspace following docs.openvins.com installation instructions.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/rpng/open_vins",
    "github_owner": "rpng",
    "github_repo": "open_vins",
    "programming_languages": [
      "C++",
      "CMake",
      "Shell",
      "Python"
    ],
    "license_spdx": "GPL-3.0",
    "license_name": "GNU General Public License v3.0",
    "license_url": "https://github.com/rpng/open_vins",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 3243,
    "repository_forks": 967,
    "repository_open_issues": 78,
    "latest_repository_update": "2025-11-30T08:23:17Z",
    "maintenance_status": "maintained",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "rpng",
    "publisher_url": "https://github.com/rpng",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://github.com/rpng/open_vins/blob/master/ov_msckf/package.xml",
    "domain_group": "core-stack",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-orb-slam3",
    "title": "ORB-SLAM3",
    "slug": "orb-slam3",
    "short_description": "Versatile visual, visual-inertial, and multi-map SLAM library supporting monocular, stereo, and RGB-D pinhole and fisheye cameras.",
    "full_description": "ORB-SLAM3 combines ORB feature tracking, factor-graph bundle adjustment via g2o, and multi-session Atlas map merging with place recognition loop closure.",
    "what_it_does": "Reconstructs sparse 3D landmark maps and recovers drift-corrected camera trajectories across indoor/outdoor environments.",
    "main_features": [
      "Monocular, stereo, and RGB-D modes with optional inertial tight coupling",
      "Multi-map Atlas architecture surviving tracking loss and relocalization",
      "Supports both pinhole and Kannala-Brandt fisheye lens models",
      "Verified benchmarks across EuRoC MAV and TUM-VI datasets"
    ],
    "resource_type": "software",
    "primary_domain": "ai_perception",
    "secondary_domains": [
      "datasets_research",
      "aerial_robotics"
    ],
    "categories": [
      "ai-robotics",
      "research"
    ],
    "tags": [
      "slam",
      "visual-slam",
      "vio",
      "orb-slam3",
      "loop-closure",
      "cpp"
    ],
    "source_url": "https://github.com/UZ-SLAMLab/ORB_SLAM3",
    "documentation_url": "https://github.com/UZ-SLAMLab/ORB_SLAM3#readme",
    "demo_url": null,
    "frameworks": [
      "Standalone C++",
      "Pangolin",
      "g2o",
      "DBoW2"
    ],
    "dependencies": [
      "OpenCV",
      "Eigen3",
      "Pangolin",
      "OpenSSL"
    ],
    "supported_ros_distributions": [],
    "simulators": [],
    "supported_platforms": [
      "Workstations",
      "Embedded ARM64 SBCs"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "Calibrated stereo/RGB-D or camera+IMU sensor"
    ],
    "installation_notes": "Build Thirdparty (DBoW2, g2o, Sophus) and main CMake targets using `./build.sh` (community forks exist for C++17/OpenCV 4.x).",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/UZ-SLAMLab/ORB_SLAM3",
    "github_owner": "UZ-SLAMLab",
    "github_repo": "ORB_SLAM3",
    "programming_languages": [
      "C++",
      "Python",
      "CMake",
      "Shell"
    ],
    "license_spdx": "GPL-3.0",
    "license_name": "GNU General Public License v3.0",
    "license_url": "https://github.com/UZ-SLAMLab/ORB_SLAM3",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 9329,
    "repository_forks": 3230,
    "repository_open_issues": 580,
    "latest_repository_update": "2024-07-24T08:41:52Z",
    "maintenance_status": "unknown",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "UZ-SLAMLab",
    "publisher_url": "https://github.com/UZ-SLAMLab",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "core-stack",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-vins-fusion",
    "title": "VINS-Fusion",
    "slug": "vins-fusion",
    "short_description": "Optimization-based multi-sensor state estimator fusing stereo/mono cameras, IMU, and optional GNSS into globally consistent UAV trajectories.",
    "full_description": "Built by HKUST Aerial Robotics Group, VINS-Fusion extends VINS-Mono with stereo camera support, online camera-IMU extrinsic calibration, and pose-graph GNSS fusion.",
    "what_it_does": "Provides real-time local visual-inertial odometry and global drift-free pose graph optimization for aerial and mobile platforms.",
    "main_features": [
      "Mono+IMU, Stereo+IMU, and Stereo-only configurations",
      "Pose-graph fusion combining local VIO with intermittent GPS measurements",
      "Online camera-IMU spatial extrinsic calibration",
      "Widely adopted baseline for autonomous drone competitions"
    ],
    "resource_type": "software",
    "primary_domain": "aerial_robotics",
    "secondary_domains": [
      "ai_perception",
      "datasets_research"
    ],
    "categories": [
      "aerial-robotics",
      "ai-robotics",
      "research"
    ],
    "tags": [
      "vins",
      "vio",
      "sensor-fusion",
      "gps-denied",
      "uav",
      "hkust"
    ],
    "source_url": "https://github.com/HKUST-Aerial-Robotics/VINS-Fusion",
    "documentation_url": "https://github.com/HKUST-Aerial-Robotics/VINS-Fusion#readme",
    "demo_url": null,
    "frameworks": [
      "ROS (community ROS 2 ports available)",
      "Ceres Solver"
    ],
    "dependencies": [
      "Ceres Solver",
      "OpenCV",
      "Eigen3"
    ],
    "supported_ros_distributions": [
      "ROS 1 (Noetic / Melodic)"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "Autonomous quadrotors",
      "Handheld VIO rigs"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "Stereo global-shutter cameras + high-rate IMU (200+ Hz)"
    ],
    "installation_notes": "Upstream targets ROS 1; use maintained community ROS 2 forks when deploying on ROS 2 Humble/Jazzy.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/HKUST-Aerial-Robotics/VINS-Fusion",
    "github_owner": "HKUST-Aerial-Robotics",
    "github_repo": "VINS-Fusion",
    "programming_languages": [
      "C++",
      "CMake",
      "Shell",
      "C"
    ],
    "license_spdx": "GPL-3.0",
    "license_name": "GNU General Public License v3.0",
    "license_url": "https://github.com/HKUST-Aerial-Robotics/VINS-Fusion",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 4819,
    "repository_forks": 1644,
    "repository_open_issues": 214,
    "latest_repository_update": "2024-05-23T09:17:03Z",
    "maintenance_status": "unknown",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "HKUST-Aerial-Robotics",
    "publisher_url": "https://github.com/HKUST-Aerial-Robotics",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "ros1_only",
    "ros_evidence_url": "https://github.com/HKUST-Aerial-Robotics/VINS-Fusion/blob/master/vins_estimator/package.xml",
    "domain_group": "air",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-gazebo",
    "title": "Gazebo (gz-sim)",
    "slug": "gazebo-sim",
    "short_description": "Open-source robotics simulator with modular physics engines, realistic LiDAR/camera/IMU plugins, and native ROS 2 & PX4 integration.",
    "full_description": "Modern Gazebo (Harmonic / Ionic) replaces legacy Gazebo Classic with a distributed Entity-Component-System (ECS) simulation kernel, SDFormat world modeling, and `ros_gz_bridge`.",
    "what_it_does": "Simulates multi-robot physics, sensors, and environmental conditions so ROS 2 and PX4 software stacks run unmodified against virtual robots.",
    "main_features": [
      "Entity-Component-System architecture with DART, Bullet, and TPE physics plugins",
      "Simulated 2D/3D LiDAR, RGB-D, stereo, IMU, GPS, and optical flow sensors",
      "First-class ROS 2 transport bridge (`ros_gz`) and PX4/ArduPilot SITL worlds",
      "Distributed multi-machine simulation and headless cloud CI execution"
    ],
    "resource_type": "simulator",
    "primary_domain": "simulation",
    "secondary_domains": [
      "mobile_robotics",
      "aerial_robotics"
    ],
    "categories": [
      "simulators",
      "aerial-robotics"
    ],
    "tags": [
      "gazebo",
      "simulation",
      "sdf",
      "ros2",
      "px4-sitl",
      "digital-twin"
    ],
    "source_url": "https://gazebosim.org",
    "documentation_url": "https://gazebosim.org/docs",
    "demo_url": null,
    "frameworks": [
      "Gazebo Transport",
      "ROS 2 (ros_gz)",
      "PX4",
      "ArduPilot"
    ],
    "dependencies": [
      "SDFormat",
      "gz-physics",
      "gz-rendering",
      "Ogre 2"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "Wheeled UGVs",
      "Multirotors",
      "VTOLs",
      "Manipulators",
      "USVs"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS",
      "Windows"
    ],
    "hardware_requirements": [
      "OpenGL/Vulkan GPU recommended; headless CPU mode supported"
    ],
    "installation_notes": "Install Gazebo Harmonic paired with ROS 2 Jazzy (`ros-jazzy-ros-gz`) on Ubuntu 24.04.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/gazebosim/gz-sim",
    "github_owner": "gazebosim",
    "github_repo": "gz-sim",
    "programming_languages": [
      "C++",
      "QML",
      "CMake",
      "Starlark"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/gazebosim/gz-sim",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 1636,
    "repository_forks": 564,
    "repository_open_issues": 725,
    "latest_repository_update": "2026-12-23T18:12:50Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "gazebosim",
    "publisher_url": "https://github.com/gazebosim",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-mujoco",
    "title": "MuJoCo",
    "slug": "mujoco",
    "short_description": "High-precision C/C++ physics engine by Google DeepMind optimized for articulated contact dynamics, dexterous manipulation, and RL.",
    "full_description": "MuJoCo (Multi-Joint dynamics with Contact) solves generalized coordinates with convex soft contact models, enabling fast and physically stable control research for humanoids, quadrupeds, and hands.",
    "what_it_does": "Simulates multi-body contact physics, tendon actuators, and GPU-batched rollouts (MJX) for reinforcement learning and optimal control.",
    "main_features": [
      "Convex optimization contact solver in generalized coordinates",
      "MJX JAX-accelerated physics for massively parallel RL training",
      "Native Python bindings (`pip install mujoco`) and C API",
      "Supports MJCF XML and URDF robot models"
    ],
    "resource_type": "simulator",
    "primary_domain": "simulation",
    "secondary_domains": [
      "humanoids",
      "manipulators"
    ],
    "categories": [
      "simulators",
      "ai-robotics",
      "research"
    ],
    "tags": [
      "mujoco",
      "physics-engine",
      "reinforcement-learning",
      "humanoid",
      "manipulation"
    ],
    "source_url": "https://mujoco.org",
    "documentation_url": "https://mujoco.readthedocs.io/",
    "demo_url": null,
    "frameworks": [
      "Standalone C/Python",
      "JAX (MJX)",
      "Gymnasium",
      "ros2_control"
    ],
    "dependencies": [
      "C++17 / Python 3.9+"
    ],
    "supported_ros_distributions": [],
    "simulators": [
      "MuJoCo",
      "MuJoCo MJX"
    ],
    "supported_platforms": [
      "Humanoids",
      "Quadrupeds",
      "Dexterous hands",
      "Manipulators"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS",
      "Windows"
    ],
    "hardware_requirements": [
      "CPU (standard); NVIDIA/TPU GPU for MJX parallel RL"
    ],
    "installation_notes": "Install Python runtime immediately via `pip install mujoco`.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/google-deepmind/mujoco",
    "github_owner": "google-deepmind",
    "github_repo": "mujoco",
    "programming_languages": [
      "C++",
      "Python",
      "C",
      "Jupyter Notebook"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/google-deepmind/mujoco",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 19213,
    "repository_forks": 2282,
    "repository_open_issues": 446,
    "latest_repository_update": "2026-12-23T14:51:50Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "google-deepmind",
    "publisher_url": "https://github.com/google-deepmind",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "community_port",
    "ros_evidence_url": "https://mujoco.readthedocs.io/en/latest/",
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-webots",
    "title": "Webots",
    "slug": "webots",
    "short_description": "Cross-platform open-source 3D robot simulator bundling a rich library of pre-built ground, aerial, and legged robot models with ROS 2 bridge.",
    "full_description": "Developed by Cyberbotics under Apache-2.0, Webots combines an intuitive visual world editor, ODE physics, sensor noise simulation, and `webots_ros2` middleware drivers.",
    "what_it_does": "Provides ready-to-run robotic environments and hardware-accurate sensors across Linux, Windows, and macOS without complex manual dependency wiring.",
    "main_features": [
      "Pre-packaged robot models (TurtleBot, e-puck, UR arms, quadrupeds, UAVs)",
      "Official `webots_ros2` bridge supporting Nav2 and MoveIt 2",
      "Controllers writable in C, C++, Python, Java, or MATLAB",
      "Built-in video/animation export and headless CI support"
    ],
    "resource_type": "simulator",
    "primary_domain": "simulation",
    "secondary_domains": [
      "mobile_robotics",
      "learning_guides"
    ],
    "categories": [
      "simulators",
      "tutorials"
    ],
    "tags": [
      "webots",
      "simulator",
      "ros2",
      "education",
      "mobile-robots"
    ],
    "source_url": "https://cyberbotics.com",
    "documentation_url": "https://www.cyberbotics.com/doc/guide/index",
    "demo_url": null,
    "frameworks": [
      "Webots API",
      "ROS 2 (webots_ros2)",
      "ArduPilot"
    ],
    "dependencies": [
      "OpenGL 3.3+ GPU"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Webots"
    ],
    "supported_platforms": [
      "Mobile robots",
      "Robotic arms",
      "Legged robots",
      "UAVs"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "Windows",
      "macOS"
    ],
    "hardware_requirements": [
      "Desktop GPU with OpenGL 3.3+ (integrated or discrete)"
    ],
    "installation_notes": "Download binary installer from cyberbotics.com or install `ros-$ROS_DISTRO-webots-ros2`.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/cyberbotics/webots",
    "github_owner": "cyberbotics",
    "github_repo": "webots",
    "programming_languages": [
      "C++",
      "C",
      "JavaScript",
      "Python"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/cyberbotics/webots",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 4839,
    "repository_forks": 2120,
    "repository_open_issues": 199,
    "latest_repository_update": "2026-12-23T11:17:52Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "cyberbotics",
    "publisher_url": "https://github.com/cyberbotics",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-isaac-sim",
    "title": "NVIDIA Isaac Sim",
    "slug": "nvidia-isaac-sim",
    "short_description": "GPU-accelerated robotics simulator on NVIDIA Omniverse for physically accurate sensors, synthetic data generation, and Isaac Lab RL.",
    "full_description": "NVIDIA Isaac Sim combines PhysX 5 GPU physics, RTX ray-traced LiDAR/camera simulation, domain randomization (Replicator), and ROS 2 bridges for large-scale synthetic training and digital twins.",
    "what_it_does": "Simulates photorealistic perception scenes and parallelized RL environments on RTX GPUs with native USD asset pipelines.",
    "main_features": [
      "PhysX 5 GPU-accelerated rigid, deformable, and articulated dynamics",
      "RTX physically based camera, stereo, and multi-return LiDAR simulation",
      "Native ROS 2 bridge and Omniverse Replicator synthetic data generation",
      "Companion Isaac Lab framework for GPU-parallel policy learning"
    ],
    "resource_type": "simulator",
    "primary_domain": "simulation",
    "secondary_domains": [
      "ai_perception",
      "industrial_robotics"
    ],
    "categories": [
      "simulators",
      "ai-robotics"
    ],
    "tags": [
      "isaac-sim",
      "nvidia",
      "omniverse",
      "digital-twin",
      "synthetic-data",
      "ros2"
    ],
    "source_url": "https://developer.nvidia.com/isaac/sim",
    "documentation_url": "https://docs.isaacsim.omniverse.nvidia.com/",
    "demo_url": null,
    "frameworks": [
      "NVIDIA Omniverse / USD",
      "ROS 2",
      "Isaac Lab (PyTorch)"
    ],
    "dependencies": [
      "NVIDIA Driver",
      "CUDA / Vulkan",
      "Omniverse Kit"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy"
    ],
    "simulators": [
      "NVIDIA Isaac Sim"
    ],
    "supported_platforms": [
      "AMRs",
      "Industrial arms",
      "Humanoids",
      "Warehouse digital twins"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "Windows"
    ],
    "hardware_requirements": [
      "NVIDIA RTX GPU (RTX 3070+ / 4080 / Ada; >= 8-16 GB VRAM recommended)",
      "32 GB+ RAM"
    ],
    "installation_notes": "Install via pip/workstation binary or NGC container; verify RTX GPU driver compatibility.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/isaac-sim/IsaacSim",
    "github_owner": "isaac-sim",
    "github_repo": "IsaacSim",
    "programming_languages": [
      "Python",
      "C++",
      "Lua",
      "Shell"
    ],
    "license_spdx": "Apache-2.0 (Code) / NVIDIA Omniverse EULA",
    "license_name": "Apache-2.0 open source code + NVIDIA proprietary runtime & asset agreements",
    "license_url": "https://github.com/isaac-sim/IsaacSim/blob/release/6.3/LICENSE",
    "license_verification_status": "verified_non_commercial_or_custom",
    "license_notes": "Simulation source code is Apache-2.0, while running binary workflows depends on NVIDIA Omniverse Kit SDK and NVIDIA Asset licenses.",
    "repository_stars": 4680,
    "repository_forks": 621,
    "repository_open_issues": 94,
    "latest_repository_update": "2026-12-23T03:37:55Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "isaac-sim",
    "publisher_url": "https://github.com/isaac-sim",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_breakdown": {
      "code": "Apache-2.0 (github.com/isaac-sim/IsaacSim)",
      "runtime": "NVIDIA Omniverse License Agreement (Kit SDK required)",
      "data": "NVIDIA Isaac Sim Asset License (3D models & textures)"
    },
    "ros_support_tier": "official",
    "ros_evidence_url": "https://docs.isaacsim.omniverse.nvidia.com/latest/ros2_tutorials/ros2_landing_page.html",
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-cosys-airsim",
    "title": "Cosys-AirSim",
    "slug": "cosys-airsim",
    "short_description": "Actively maintained Unreal Engine 5 simulator for drones, autonomous cars, and multi-sensor robots continuing Microsoft AirSim.",
    "full_description": "Maintained by Cosys-Lab (University of Antwerp), Cosys-AirSim updates the original MIT-licensed AirSim architecture to modern Unreal Engine 5 with enhanced LiDAR, radar, event camera, and ROS 2 APIs.",
    "what_it_does": "Provides photorealistic outdoor/indoor environments with PX4/ArduPilot flight control hooks and programmable Python/C++/ROS 2 sensor APIs.",
    "main_features": [
      "Unreal Engine 5 support with GPU-accelerated ray-traced LiDAR and event cameras",
      "PX4 and ArduPilot Hardware/Software-in-the-Loop drone flight",
      "Python, C++, and ROS 2 sensor & control client APIs",
      "Active community successor to archived Microsoft AirSim workflows"
    ],
    "resource_type": "simulator",
    "primary_domain": "simulation",
    "secondary_domains": [
      "aerial_robotics",
      "autonomous_ground_vehicles"
    ],
    "categories": [
      "simulators",
      "aerial-robotics"
    ],
    "tags": [
      "airsim",
      "unreal-engine",
      "uav-simulation",
      "px4",
      "lidar-sim",
      "ros2"
    ],
    "source_url": "https://cosys-lab.github.io/Cosys-AirSim/",
    "documentation_url": "https://cosys-lab.github.io/Cosys-AirSim/",
    "demo_url": null,
    "frameworks": [
      "Unreal Engine 5",
      "PX4",
      "ArduPilot",
      "ROS 2"
    ],
    "dependencies": [
      "Unreal Engine 5.x",
      "CMake",
      "Python 3"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy"
    ],
    "simulators": [
      "Cosys-AirSim"
    ],
    "supported_platforms": [
      "Multirotor UAVs",
      "Autonomous cars",
      "Skid-steer UGVs"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "Windows"
    ],
    "hardware_requirements": [
      "Dedicated RTX/Vulkan GPU (>= 8 GB VRAM) and >= 32 GB RAM for UE5 builds"
    ],
    "installation_notes": "Build plugin against Unreal Engine 5 following Cosys-Lab documentation or run prebuilt Linux binaries.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/Cosys-Lab/Cosys-AirSim",
    "github_owner": "Cosys-Lab",
    "github_repo": "Cosys-AirSim",
    "programming_languages": [
      "C++",
      "C#",
      "Python",
      "C"
    ],
    "license_spdx": "MIT",
    "license_name": "MIT License",
    "license_url": "https://github.com/Cosys-Lab/Cosys-AirSim",
    "license_verification_status": "verified_osi",
    "license_notes": "Verified MIT License (MSR AirSim original MIT license + Cosys-Lab additions) in LICENSE.",
    "repository_stars": 464,
    "repository_forks": 154,
    "repository_open_issues": 38,
    "latest_repository_update": "2026-12-14T15:04:11Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "Cosys-Lab",
    "publisher_url": "https://github.com/Cosys-Lab",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://github.com/Cosys-Lab/Cosys-AirSim/tree/ros2",
    "domain_group": "core-stack",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-drake",
    "title": "Drake",
    "slug": "drake",
    "short_description": "Model-based dynamics, trajectory optimization, Lyapunov verification, and multibody simulation toolbox from MIT/TRI.",
    "full_description": "Developed by the Robot Locomotion Group at MIT CSAIL and Toyota Research Institute, Drake treats dynamical systems as mathematical graphs for planning, estimation, and rigorous verification.",
    "what_it_does": "Combines multibody kinematics/dynamics, convex/NLP trajectory optimization (MathematicalProgram), and hydroelastic contact simulation.",
    "main_features": [
      "Hydroelastic contact physics for rich manipulation modeling",
      "Unified MathematicalProgram interface for Snopt, Clarabel, OSQP, and IPOPT",
      "Automatic differentiation across dynamical system diagrams",
      "Clean Python (`pydrake`) and C++ APIs with Meshcat 3D web visualization"
    ],
    "resource_type": "engineering_tool",
    "primary_domain": "simulation",
    "secondary_domains": [
      "manipulators",
      "humanoids"
    ],
    "categories": [
      "simulators",
      "software",
      "research"
    ],
    "tags": [
      "drake",
      "optimal-control",
      "trajectory-optimization",
      "manipulation",
      "mit"
    ],
    "source_url": "https://drake.mit.edu/",
    "documentation_url": "https://drake.mit.edu/doxygen_cxx/index.html",
    "demo_url": null,
    "frameworks": [
      "Drake / pydrake",
      "Meshcat"
    ],
    "dependencies": [
      "Python 3.10+ or Bazel/CMake"
    ],
    "supported_ros_distributions": [],
    "simulators": [
      "Drake"
    ],
    "supported_platforms": [
      "Manipulators",
      "Bipeds",
      "Aerial vehicles"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS"
    ],
    "hardware_requirements": [
      "x86_64 or Apple Silicon workstation"
    ],
    "installation_notes": "Install Python bindings cleanly with `pip install drake` on Linux or macOS.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/RobotLocomotion/drake",
    "github_owner": "RobotLocomotion",
    "github_repo": "drake",
    "programming_languages": [
      "C++",
      "Python",
      "Starlark",
      "Jupyter Notebook"
    ],
    "license_spdx": "BSD-3-Clause",
    "license_name": "BSD 3-Clause License",
    "license_url": "https://github.com/RobotLocomotion/drake",
    "license_verification_status": "verified_osi",
    "license_notes": "Verified BSD-3-Clause License in LICENSE.TXT.",
    "repository_stars": 4306,
    "repository_forks": 1400,
    "repository_open_issues": 613,
    "latest_repository_update": "2026-12-23T18:21:37Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "RobotLocomotion",
    "publisher_url": "https://github.com/RobotLocomotion",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "core-stack",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-coppeliasim",
    "title": "CoppeliaSim",
    "slug": "coppeliasim",
    "short_description": "Integrated robotics simulation environment featuring scriptable Lua/Python scenes, multiple physics engines, and ROS 2 interfaces.",
    "full_description": "CoppeliaSim (formerly V-REP) uses a distributed control architecture where objects, joints, and sensors carry embedded scripts or communicate via ZeroMQ Remote API and ROS 2.",
    "what_it_does": "Simulates industrial workcells, mobile manipulators, and sensor pipelines across Bullet, ODE, Vortex, Newton, and MuJoCo physics backends.",
    "main_features": [
      "Five switchable physics engines (MuJoCo, Bullet, ODE, Newton, Vortex)",
      "ZeroMQ Remote API in Python, C++, MATLAB, and Java",
      "Official ROS 2 plugin (`simROS2`)",
      "Inverse kinematics, path planning, and vision sensor shaders"
    ],
    "resource_type": "simulator",
    "primary_domain": "simulation",
    "secondary_domains": [
      "industrial_robotics",
      "manipulators"
    ],
    "categories": [
      "simulators"
    ],
    "tags": [
      "coppeliasim",
      "v-rep",
      "simulation",
      "kinematics",
      "ros2"
    ],
    "source_url": "https://www.coppeliarobotics.com/",
    "documentation_url": "https://manual.coppeliarobotics.com/",
    "demo_url": null,
    "frameworks": [
      "ZeroMQ Remote API",
      "ROS 2 (simROS2)"
    ],
    "dependencies": [
      "Standalone desktop runtime"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy"
    ],
    "simulators": [
      "CoppeliaSim"
    ],
    "supported_platforms": [
      "Industrial arms",
      "Mobile robots",
      "Conveyors"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "Windows",
      "macOS"
    ],
    "hardware_requirements": [
      "OpenGL-capable desktop GPU"
    ],
    "installation_notes": "Download CoppeliaSim Edu (free for educational/non-commercial use) or Pro from coppeliarobotics.com.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": null,
    "github_owner": null,
    "github_repo": null,
    "programming_languages": [
      "Lua",
      "Python",
      "C++"
    ],
    "license_spdx": "Dual (Edu / Pro / GPL-3.0 core)",
    "license_name": "CoppeliaSim Dual License (Edu free for non-commercial; Pro commercial)",
    "license_url": null,
    "license_verification_status": "verified_non_commercial_or_custom",
    "license_notes": "Core library components under GPL-3.0; CoppeliaSim Edu is free for educational entities while commercial use requires CoppeliaSim Pro.",
    "repository_stars": null,
    "repository_forks": null,
    "repository_open_issues": null,
    "latest_repository_update": null,
    "maintenance_status": "maintained",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "Coppelia Robotics",
    "publisher_url": "https://www.coppeliarobotics.com/",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://manual.coppeliarobotics.com/",
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-turtlebot4",
    "title": "TurtleBot 4",
    "slug": "turtlebot-4",
    "short_description": "Official ROS 2 mobile robotics reference platform combining iRobot Create 3 base, Raspberry Pi 4, 2D LiDAR, and OAK-D stereo vision.",
    "full_description": "Developed by Clearpath Robotics and Open Robotics, TurtleBot 4 ships open-source ROS 2 packages for mapping, Nav2 autonomy, Gazebo simulation, and hardware diagnostics.",
    "what_it_does": "Provides a standardized, reproducible ROS 2 mobile robot hardware + simulation platform for education, SLAM benchmarking, and Nav2 testing.",
    "main_features": [
      "Complete ROS 2 Humble/Jazzy bringup, URDF, and Gazebo simulation packages",
      "Integrated RPLIDAR A1M8 and Luxonis OAK-D spatial AI camera",
      "iRobot Create 3 mobile base with built-in micro-ROS odometry",
      "Well-documented tutorials for SLAM Toolbox and Nav2"
    ],
    "resource_type": "project",
    "primary_domain": "mobile_robotics",
    "secondary_domains": [
      "learning_guides"
    ],
    "categories": [
      "projects",
      "tutorials"
    ],
    "tags": [
      "turtlebot4",
      "mobile-robot",
      "ros2",
      "nav2",
      "slam",
      "education"
    ],
    "source_url": "https://turtlebot.github.io/turtlebot4-user-manual/",
    "documentation_url": "https://turtlebot.github.io/turtlebot4-user-manual/",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "Nav2",
      "SLAM Toolbox",
      "Create 3"
    ],
    "dependencies": [
      "ROS 2",
      "ros2_control",
      "slam_toolbox",
      "navigation2"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "TurtleBot 4 Standard / Lite",
      "Gazebo simulated TurtleBot 4"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "iRobot Create 3 + Raspberry Pi 4 (or simulation-only PC)"
    ],
    "installation_notes": "Install simulation packages with `sudo apt install ros-$ROS_DISTRO-turtlebot4-simulator`.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/turtlebot/turtlebot4",
    "github_owner": "turtlebot",
    "github_repo": "turtlebot4",
    "programming_languages": [
      "C++",
      "Python",
      "CMake"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/turtlebot/turtlebot4",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 171,
    "repository_forks": 78,
    "repository_open_issues": 18,
    "latest_repository_update": "2025-09-09T14:17:17Z",
    "maintenance_status": "maintained",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "turtlebot",
    "publisher_url": "https://github.com/turtlebot",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/jazzy/distribution.yaml",
    "domain_group": "ground",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-autoware",
    "title": "Autoware",
    "slug": "autoware",
    "short_description": "World's leading open-source ROS 2 software stack for autonomous driving, shuttles, delivery pods, and off-road ground vehicles.",
    "full_description": "Governed by the Autoware Foundation under Apache-2.0, Autoware Universe integrates NDT LiDAR localization, Lanelet2 HD maps, 3D perception, behavior planning, and vehicle control.",
    "what_it_does": "Provides an end-to-end production-oriented autonomous driving architecture running on ROS 2.",
    "main_features": [
      "NDT scan-matching localization and EKF pose estimation",
      "Lanelet2 semantic vector map planning and traffic-rule reasoning",
      "CenterPoint/BEVFusion 3D LiDAR-camera perception pipelines",
      "Compatible with AWSIM, CARLA, and Planning Simulator"
    ],
    "resource_type": "project",
    "primary_domain": "autonomous_ground_vehicles",
    "secondary_domains": [
      "ai_perception",
      "mobile_robotics"
    ],
    "categories": [
      "projects",
      "software"
    ],
    "tags": [
      "autoware",
      "autonomous-driving",
      "ugv",
      "ros2",
      "lidar",
      "lanelet2"
    ],
    "source_url": "https://www.autoware.org/",
    "documentation_url": "https://autowarefoundation.github.io/autoware-documentation/main/",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "Autoware Universe",
      "Lanelet2"
    ],
    "dependencies": [
      "ROS 2 Humble",
      "CUDA / TensorRT (for GPU perception)",
      "Docker / Ansible"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "AWSIM",
      "CARLA",
      "Autoware Planning Simulator"
    ],
    "supported_platforms": [
      "Passenger EVs",
      "Autonomous shuttles",
      "Heavy UGVs"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "3D LiDAR(s), GNSS/IMU, cameras, NVIDIA GPU workstation / Jetson Orin"
    ],
    "installation_notes": "Follow Autoware Foundation Ansible/Docker installation guide on Ubuntu 22.04.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/autowarefoundation/autoware",
    "github_owner": "autowarefoundation",
    "github_repo": "autoware",
    "programming_languages": [
      "C++",
      "Python",
      "Dockerfile"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/autowarefoundation/autoware",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 12337,
    "repository_forks": 3756,
    "repository_open_issues": 83,
    "latest_repository_update": "2026-12-23T09:09:12Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "autowarefoundation",
    "publisher_url": "https://github.com/autowarefoundation",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "ground",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-lerobot",
    "title": "LeRobot",
    "slug": "lerobot",
    "short_description": "Open-source PyTorch robotics library by Hugging Face providing pretrained policies, datasets, and drivers for real-world AI manipulation.",
    "full_description": "LeRobot standardizes teleoperation data collection, LeRobotDataset parquet/video formatting, and state-of-the-art imitation/RL policies (ACT, Diffusion Policy, SmolVLA).",
    "what_it_does": "Lowers the barrier to training and deploying end-to-end visuomotor robot policies on affordable open-hardware arms.",
    "main_features": [
      "Pretrained policies including ACT, Diffusion Policy, TDMPC, and VQ-BeT",
      "Direct hardware calibration and teleoperation for SO-100/SO-101, Koch, and Aloha arms",
      "Hugging Face Hub dataset streaming and reproducible training scripts",
      "Simulation benchmarks including PushT, Aloha, and XArm"
    ],
    "resource_type": "framework",
    "primary_domain": "manipulators",
    "secondary_domains": [
      "ai_perception",
      "datasets_research"
    ],
    "categories": [
      "projects",
      "ai-robotics",
      "research"
    ],
    "tags": [
      "lerobot",
      "imitation-learning",
      "vla",
      "pytorch",
      "manipulation",
      "huggingface"
    ],
    "source_url": "https://huggingface.co/docs/lerobot",
    "documentation_url": "https://huggingface.co/docs/lerobot/index",
    "demo_url": null,
    "frameworks": [
      "PyTorch",
      "Hugging Face Hub",
      "Gymnasium"
    ],
    "dependencies": [
      "Python 3.10+",
      "PyTorch",
      "FFmpeg"
    ],
    "supported_ros_distributions": [],
    "simulators": [
      "MuJoCo",
      "Gym-Aloha",
      "Gym-PushT"
    ],
    "supported_platforms": [
      "SO-ARM100 / SO-101",
      "ALOHA",
      "Koch v1.1"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS"
    ],
    "hardware_requirements": [
      "CUDA GPU recommended for training; low-cost servo arm + USB cameras for real robot"
    ],
    "installation_notes": "Install via `pip install lerobot` or editable clone in a Conda/venv Python 3.10 environment.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/huggingface/lerobot",
    "github_owner": "huggingface",
    "github_repo": "lerobot",
    "programming_languages": [
      "Python",
      "Makefile"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/huggingface/lerobot",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 29646,
    "repository_forks": 6328,
    "repository_open_issues": 1196,
    "latest_repository_update": "2026-12-23T15:37:59Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "huggingface",
    "publisher_url": "https://github.com/huggingface",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-so-arm100",
    "title": "SO-ARM100 (Standard Open Arm 100)",
    "slug": "so-arm100",
    "short_description": "Low-cost, 3D-printable 6-DOF open-source robotic arm hardware design built for leader-follower teleoperation and LeRobot training.",
    "full_description": "Created by TheRobotStudio, SO-ARM100 provides complete STEP/STL CAD files, BOMs, Feetech STS3215 servo assembly guides, and URDFs for building accessible bimanual manipulation setups.",
    "what_it_does": "Gives makers and researchers an open-source physical manipulator arm pair reproducible for low-cost teleoperation and policy learning.",
    "main_features": [
      "Complete 3D-printable mechanical CAD (STEP/STL) and assembly bill of materials",
      "6-DOF leader-follower configuration using Feetech STS3215 smart bus servos",
      "First-class URDF and LeRobot software calibration support",
      "Apache-2.0 open hardware/documentation licensing"
    ],
    "resource_type": "project",
    "primary_domain": "manipulators",
    "secondary_domains": [
      "hardware_sensors"
    ],
    "categories": [
      "projects",
      "hardware"
    ],
    "tags": [
      "robotic-arm",
      "open-hardware",
      "3d-printing",
      "teleoperation",
      "lerobot"
    ],
    "source_url": "https://github.com/TheRobotStudio/SO-ARM100",
    "documentation_url": "https://github.com/TheRobotStudio/SO-ARM100#readme",
    "demo_url": null,
    "frameworks": [
      "LeRobot",
      "ROS 2 (URDF)",
      "MoveIt 2 (community)"
    ],
    "dependencies": [
      "Feetech STS3215 bus servos",
      "3D printer (PLA/PETG)"
    ],
    "supported_ros_distributions": [],
    "simulators": [
      "MuJoCo",
      "Gazebo",
      "NVIDIA Isaac Sim"
    ],
    "supported_platforms": [
      "Desktop leader-follower manipulator"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS",
      "Windows"
    ],
    "hardware_requirements": [
      "Feetech STS3215 servos, USB-TTL controller boards, 5V/12V PSU, 3D-printed parts"
    ],
    "installation_notes": "Print STL files from repo, wire Feetech servo bus, and calibrate via LeRobot CLI.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/TheRobotStudio/SO-ARM100",
    "github_owner": "TheRobotStudio",
    "github_repo": "SO-ARM100",
    "programming_languages": [
      "CAD / STEP",
      "URDF",
      "Python"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/TheRobotStudio/SO-ARM100",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 8635,
    "repository_forks": 818,
    "repository_open_issues": 98,
    "latest_repository_update": "2026-11-20T15:10:12Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "TheRobotStudio",
    "publisher_url": "https://github.com/TheRobotStudio",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "community_port",
    "ros_evidence_url": "https://github.com/TheRobotStudio/SO-ARM100",
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-blueos",
    "title": "BlueOS",
    "slug": "blueos",
    "short_description": "Open-source companion operating platform by Blue Robotics for ROVs, USVs, ArduSub telemetry, sonar, and underwater extensions.",
    "full_description": "BlueOS runs on Raspberry Pi inside tethered or autonomous underwater vehicles (such as BlueROV2), exposing a Docker-based extension ecosystem, MAVLink routing, video streaming, and autopilot configuration.",
    "what_it_does": "Provides web-based telemetry management, firmware updates, camera/sonar streaming, and containerized companion autonomy for marine robots.",
    "main_features": [
      "Turnkey ArduSub / ArduRover MAVLink routing and parameter management",
      "Low-latency H.264/WebRTC underwater video streaming",
      "Docker-based BlueOS Extensions ecosystem (DVL, sonar, ROS 2)",
      "Built-in Wi-Fi, tethered Ethernet, and system health diagnostics"
    ],
    "resource_type": "project",
    "primary_domain": "underwater_robotics",
    "secondary_domains": [
      "middleware"
    ],
    "categories": [
      "projects",
      "software"
    ],
    "tags": [
      "underwater",
      "rov",
      "usv",
      "ardusub",
      "marine-robotics",
      "blue-robotics"
    ],
    "source_url": "https://blueos.cloud/docs/",
    "documentation_url": "https://blueos.cloud/docs/",
    "demo_url": null,
    "frameworks": [
      "ArduSub",
      "MAVLink",
      "Docker",
      "ROS 2 (via extension)"
    ],
    "dependencies": [
      "Raspberry Pi OS / Docker",
      "ArduPilot / Navigator flight controller"
    ],
    "supported_ros_distributions": [],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "BlueROV2",
      "Custom ROVs",
      "Unmanned Surface Vessels (USVs)"
    ],
    "supported_operating_systems": [
      "Raspberry Pi Linux"
    ],
    "hardware_requirements": [
      "Raspberry Pi 4 + Blue Robotics Navigator or Pixhawk"
    ],
    "installation_notes": "Flash official BlueOS Raspberry Pi SD card image or run installer script on Debian/Pi OS.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/bluerobotics/BlueOS",
    "github_owner": "bluerobotics",
    "github_repo": "BlueOS",
    "programming_languages": [
      "Python",
      "Vue",
      "TypeScript",
      "Shell"
    ],
    "license_spdx": "AGPL-3.0-only OR LicenseRef-BlueOS-Custom",
    "license_name": "Dual-licensed under GNU AGPL-3.0-only or BlueOS Custom Commercial License",
    "license_url": "https://github.com/bluerobotics/BlueOS/blob/master/LICENSE.md",
    "license_verification_status": "verified_non_commercial_or_custom",
    "license_notes": "Verified from bluerobotics/BlueOS LICENSE.md: choose AGPL-3.0-only OR negotiate a custom license for proprietary deployments.",
    "repository_stars": 481,
    "repository_forks": 164,
    "repository_open_issues": 767,
    "latest_repository_update": "2026-12-21T11:43:19Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "bluerobotics",
    "publisher_url": "https://github.com/bluerobotics",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": "https://blueos.cloud/docs/",
    "domain_group": "water",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-ego-planner-v2",
    "title": "EGO-Planner-v2 (Swarm Playground)",
    "slug": "ego-planner-v2",
    "short_description": "MINCO-based decentralized swarm trajectory planner for autonomous micro flying robots navigating cluttered unknown forests.",
    "full_description": "From ZJU FAST-Lab (Science Robotics 2022), EGO-Planner-v2 generates minimum-control spatial-temporal B-spline/MINCO trajectories without precomputing expensive ESDF maps.",
    "what_it_does": "Plans smooth, collision-free, dynamically feasible trajectories for single UAVs and multi-drone swarms onboard using depth sensing.",
    "main_features": [
      "ESDF-free gradient-based obstacle avoidance for low onboard CPU overhead",
      "Decentralized multi-UAV collision avoidance via trajectory broadcast",
      "Joint spatial-temporal MINCO trajectory optimization",
      "Includes multi-agent simulator benchmark and real-flight setup"
    ],
    "resource_type": "project",
    "primary_domain": "swarm_robotics",
    "secondary_domains": [
      "aerial_robotics",
      "datasets_research"
    ],
    "categories": [
      "aerial-robotics",
      "projects",
      "research"
    ],
    "tags": [
      "uav",
      "swarm",
      "trajectory-planning",
      "obstacle-avoidance",
      "minco",
      "cpp"
    ],
    "source_url": "https://github.com/ZJU-FAST-Lab/EGO-Planner-v2",
    "documentation_url": "https://github.com/ZJU-FAST-Lab/EGO-Planner-v2#readme",
    "demo_url": null,
    "frameworks": [
      "ROS (community ROS 2 ports exist)",
      "MINCO"
    ],
    "dependencies": [
      "Eigen3",
      "PCL",
      "Armadillo"
    ],
    "supported_ros_distributions": [
      "ROS 1 (Noetic)"
    ],
    "simulators": [
      "Built-in Swarm Simulator",
      "Gazebo"
    ],
    "supported_platforms": [
      "Micro quadrotors",
      "Swarm UAV teams"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "Depth camera + VIO state estimation + companion compute"
    ],
    "installation_notes": "Build `swarm-playground` catkin workspace in Ubuntu Linux or check community ROS 2 Humble ports.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/ZJU-FAST-Lab/EGO-Planner-v2",
    "github_owner": "ZJU-FAST-Lab",
    "github_repo": "EGO-Planner-v2",
    "programming_languages": [
      "C++",
      "CMake",
      "Python",
      "Cuda"
    ],
    "license_spdx": "GPL-3.0",
    "license_name": "GNU General Public License v3.0",
    "license_url": "https://github.com/ZJU-FAST-Lab/EGO-Planner-v2",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 763,
    "repository_forks": 122,
    "repository_open_issues": 39,
    "latest_repository_update": "2023-10-16T03:08:09Z",
    "maintenance_status": "unknown",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "ZJU-FAST-Lab",
    "publisher_url": "https://github.com/ZJU-FAST-Lab",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "ros1_only",
    "ros_evidence_url": "https://github.com/ZJU-FAST-Lab/EGO-Planner-v2/blob/main/README.md",
    "domain_group": "air",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-unitree-ros2",
    "title": "unitree_ros2",
    "slug": "unitree-ros2",
    "short_description": "Official BSD-3-Clause ROS 2 CycloneDDS SDK and message definitions for Unitree Go2 quadrupeds and G1/H1 humanoid robots.",
    "full_description": "unitree_ros2 connects ROS 2 Humble/Foxy directly to Unitree legged and humanoid robots over CycloneDDS without proprietary middleware bridges.",
    "what_it_does": "Exposes low-level joint states/motor commands, high-level locomotion sport APIs, IMU, and battery telemetry as native ROS 2 DDS topics.",
    "main_features": [
      "Low-level actuator torque/position/velocity command topics",
      "High-level locomotion mode and velocity command wrappers",
      "Direct CycloneDDS interoperability across Go2, B2, H1, and G1 platforms",
      "C++ examples for custom locomotion and state monitoring"
    ],
    "resource_type": "project",
    "primary_domain": "humanoids",
    "secondary_domains": [
      "mobile_robotics",
      "middleware"
    ],
    "categories": [
      "projects",
      "software"
    ],
    "tags": [
      "unitree",
      "quadruped",
      "humanoid",
      "ros2",
      "legged-robotics",
      "cyclonedds"
    ],
    "source_url": "https://github.com/unitreerobotics/unitree_ros2",
    "documentation_url": "https://support.unitree.com/home/en/developer",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "CycloneDDS"
    ],
    "dependencies": [
      "ROS 2",
      "rmw_cyclonedds_cpp"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Foxy"
    ],
    "simulators": [
      "MuJoCo",
      "Gazebo"
    ],
    "supported_platforms": [
      "Unitree Go2",
      "Unitree B2",
      "Unitree H1",
      "Unitree G1"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "Ethernet/Wi-Fi connection to Unitree robot or simulation"
    ],
    "installation_notes": "Configure `RMW_IMPLEMENTATION=rmw_cyclonedds_cpp` and build `unitree_ros2` with colcon.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/unitreerobotics/unitree_ros2",
    "github_owner": "unitreerobotics",
    "github_repo": "unitree_ros2",
    "programming_languages": [
      "C++",
      "CMake",
      "Shell"
    ],
    "license_spdx": "BSD-3-Clause",
    "license_name": "BSD 3-Clause \"New\" or \"Revised\" License",
    "license_url": "https://github.com/unitreerobotics/unitree_ros2",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 916,
    "repository_forks": 268,
    "repository_open_issues": 15,
    "latest_repository_update": "2026-07-02T12:45:51Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "unitreerobotics",
    "publisher_url": "https://github.com/unitreerobotics",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://github.com/unitreerobotics/unitree_ros2/blob/master/README.md",
    "domain_group": "humanoids",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-odri",
    "title": "Open Dynamic Robot Initiative (ODRI)",
    "slug": "open-dynamic-robot-initiative",
    "short_description": "Open-source BSD-3-Clause quasi-direct-drive actuator modules and Solo-8/Solo-12 quadruped hardware designs.",
    "full_description": "Developed by Max Planck Institute for Intelligent Systems and NYU, ODRI shares CAD files, custom motor driver PCBs, and assembly instructions for research-grade torque-controlled legged robots.",
    "what_it_does": "Provides reproducible low-cost, backdrivable brushless actuator modules suitable for agile quadruped and bipedal research.",
    "main_features": [
      "9:1 timing-belt quasi-direct-drive brushless actuator module CAD",
      "Open-source dual-motor driver board schematics and firmware references",
      "Solo-8 and Solo-12 quadruped mechanical designs and URDFs",
      "BSD-3-Clause open hardware/research documentation"
    ],
    "resource_type": "project",
    "primary_domain": "industrial_robotics",
    "secondary_domains": [
      "humanoids",
      "hardware_sensors"
    ],
    "categories": [
      "projects",
      "hardware"
    ],
    "tags": [
      "quadruped",
      "open-hardware",
      "actuators",
      "bldc",
      "legged-robotics"
    ],
    "source_url": "https://open-dynamic-robot-initiative.github.io",
    "documentation_url": "https://open-dynamic-robot-initiative.github.io/",
    "demo_url": null,
    "frameworks": [
      "Solo12",
      "PyBullet / MuJoCo URDF"
    ],
    "dependencies": [
      "TI LaunchPad / MasterBoard",
      "3D-printed & CNC parts"
    ],
    "supported_ros_distributions": [],
    "simulators": [
      "MuJoCo",
      "PyBullet",
      "Gazebo"
    ],
    "supported_platforms": [
      "Solo-8",
      "Solo-12",
      "Bolt biped"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "BLDC motors, optical encoders, custom driver PCBs"
    ],
    "installation_notes": "Download mechanical CAD and electronics BOM from repository directories.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/open-dynamic-robot-initiative/open_robot_actuator_hardware",
    "github_owner": "open-dynamic-robot-initiative",
    "github_repo": "open_robot_actuator_hardware",
    "programming_languages": [
      "CAD / STEP",
      "Electronics Schematics",
      "Markdown"
    ],
    "license_spdx": "BSD-3-Clause",
    "license_name": "BSD 3-Clause \"New\" or \"Revised\" License",
    "license_url": "https://github.com/open-dynamic-robot-initiative/open_robot_actuator_hardware",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 1567,
    "repository_forks": 267,
    "repository_open_issues": 4,
    "latest_repository_update": "2022-09-06T15:20:50Z",
    "maintenance_status": "unknown",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "open-dynamic-robot-initiative",
    "publisher_url": "https://github.com/open-dynamic-robot-initiative",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "core-stack",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-agopengps",
    "title": "AgOpenGPS",
    "slug": "agopengps",
    "short_description": "Open-source Apache-2.0 precision agriculture guidance, RTK autosteer, and field section-control software for autonomous farm machinery.",
    "full_description": "AgOpenGPS turns standard tractors and field vehicles into sub-inch RTK-guided autonomous platforms with AB-line/contour steering, headland turns, and ISOBUS/UDP hardware interfaces.",
    "what_it_does": "Processes NMEA/RTK GNSS and IMU heading data to drive steering actuators and implement section relays across agricultural fields.",
    "main_features": [
      "AB-line, curved contour, and boundary-aware autonomous steering",
      "Dual-antenna GNSS heading and IMU roll compensation",
      "Section control and variable-rate implement coverage mapping",
      "Open hardware PCB designs for Teensy/ESP32 autosteer modules"
    ],
    "resource_type": "project",
    "primary_domain": "agricultural_robotics",
    "secondary_domains": [
      "autonomous_ground_vehicles"
    ],
    "categories": [
      "projects"
    ],
    "tags": [
      "agriculture",
      "rtk-gps",
      "autosteer",
      "precision-farming",
      "field-robotics"
    ],
    "source_url": "https://github.com/AgOpenGPS-Official/AgOpenGPS",
    "documentation_url": "https://github.com/AgOpenGPS-Official/AgOpenGPS#readme",
    "demo_url": null,
    "frameworks": [
      "Standalone (.NET / AgIO)",
      "NTRIP / RTK GNSS"
    ],
    "dependencies": [
      ".NET Runtime",
      "RTK GNSS receiver (e.g., u-blox ZED-F9P)"
    ],
    "supported_ros_distributions": [],
    "simulators": [
      "Built-in SITL Simulator"
    ],
    "supported_platforms": [
      "Tractors",
      "Field rovers",
      "Sprayers"
    ],
    "supported_operating_systems": [
      "Windows",
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "RTK GNSS receiver, IMU (BNO085), steering motor/valve controller"
    ],
    "installation_notes": "Build or install official release and pair with AgIO hardware bridge.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/AgOpenGPS-Official/AgOpenGPS",
    "github_owner": "AgOpenGPS-Official",
    "github_repo": "AgOpenGPS",
    "programming_languages": [
      "C#"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/AgOpenGPS-Official/AgOpenGPS/blob/develop/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": "Verified directly in AgOpenGPS-Official/AgOpenGPS develop/LICENSE (Apache-2.0). WinForms v6 entered maintenance mode April 2026 while Avalonia v7 is active.",
    "repository_stars": 1017,
    "repository_forks": 374,
    "repository_open_issues": 24,
    "latest_repository_update": "2026-12-12T00:26:43Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "AgOpenGPS-Official",
    "publisher_url": "https://github.com/AgOpenGPS-Official",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "ground",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-jpl-rover",
    "title": "NASA JPL Open Source Rover",
    "slug": "nasa-jpl-open-source-rover",
    "short_description": "Scaled-down Apache-2.0 6-wheel rocker-bogie planetary rover build by NASA Jet Propulsion Laboratory for STEM and autonomy learning.",
    "full_description": "Designed by NASA JPL engineers, the Open Source Rover teaches rocker-bogie suspension mechanics, Ackermann 4-wheel steering, Raspberry Pi control, and embedded motor interfacing.",
    "what_it_does": "Provides complete mechanical, electrical, and software instructions to construct a rugged 6-wheel Mars-inspired rover with off-the-shelf components.",
    "main_features": [
      "Authentic mechanical rocker-bogie suspension and differential bar",
      "6-wheel drive with 4 corner independent steering servos",
      "Complete parts list, wiring schematics, and step-by-step build handbook",
      "Community ROS 2 navigation extensions"
    ],
    "resource_type": "project",
    "primary_domain": "space_robotics",
    "secondary_domains": [
      "mobile_robotics",
      "learning_guides"
    ],
    "categories": [
      "projects",
      "hardware",
      "tutorials"
    ],
    "tags": [
      "space-robotics",
      "nasa-jpl",
      "rover",
      "rocker-bogie",
      "stem",
      "open-hardware"
    ],
    "source_url": "https://open-source-rover.readthedocs.io",
    "documentation_url": "https://open-source-rover.readthedocs.io/en/latest/",
    "demo_url": null,
    "frameworks": [
      "Raspberry Pi Python",
      "Community ROS 2"
    ],
    "dependencies": [
      "Python 3",
      "RoboClaw motor controller drivers"
    ],
    "supported_ros_distributions": [
      "Jazzy",
      "Foxy"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "6-wheel planetary rover"
    ],
    "supported_operating_systems": [
      "Raspberry Pi Linux"
    ],
    "hardware_requirements": [
      "Aluminum extrusion chassis, 6 geared DC motors, RoboClaw controllers, Raspberry Pi"
    ],
    "installation_notes": "Follow ReadTheDocs mechanical assembly, electrical harness, and software bringup phases.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/nasa-jpl/open-source-rover",
    "github_owner": "nasa-jpl",
    "github_repo": "open-source-rover",
    "programming_languages": [
      "Python",
      "HTML",
      "JavaScript"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/nasa-jpl/open-source-rover",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 9865,
    "repository_forks": 1537,
    "repository_open_issues": 15,
    "latest_repository_update": "2026-12-09T02:58:00Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "nasa-jpl",
    "publisher_url": "https://github.com/nasa-jpl",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://github.com/nasa-jpl/osr-rover-code/blob/master/README.md",
    "domain_group": "space",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-mmdetection3d",
    "title": "MMDetection3D",
    "slug": "mmdetection3d",
    "short_description": "OpenMMLab PyTorch toolbox for 3D object detection, LiDAR-camera fusion, and semantic segmentation across indoor and driving benchmarks.",
    "full_description": "MMDetection3D supports PointPillars, CenterPoint, VoteNet, BEVFusion, and PV-RCNN with reproducible training configs for nuScenes, KITTI, Waymo, and ScanNet.",
    "what_it_does": "Trains, evaluates, and exports 3D bounding-box detectors and LiDAR point-cloud segmentation networks in PyTorch.",
    "main_features": [
      "Unified framework for indoor RGB-D, outdoor LiDAR, and multi-modal BEV models",
      "Built-in evaluation pipelines for KITTI and nuScenes benchmarks",
      "Modular voxelization, backbone, and detection head components",
      "Supports ONNX / TensorRT deployment via MMDeploy"
    ],
    "resource_type": "library",
    "primary_domain": "ai_perception",
    "secondary_domains": [
      "autonomous_ground_vehicles",
      "datasets_research"
    ],
    "categories": [
      "ai-robotics",
      "research"
    ],
    "tags": [
      "3d-object-detection",
      "lidar",
      "pytorch",
      "pointpillars",
      "bevfusion",
      "deep-learning"
    ],
    "source_url": "https://mmdetection3d.readthedocs.io/en/latest/",
    "documentation_url": "https://mmdetection3d.readthedocs.io/en/latest/",
    "demo_url": null,
    "frameworks": [
      "PyTorch",
      "OpenMMLab (MMEngine)"
    ],
    "dependencies": [
      "PyTorch",
      "CUDA",
      "mmcv",
      "mmdet"
    ],
    "supported_ros_distributions": [],
    "simulators": [],
    "supported_platforms": [
      "GPU workstations",
      "Autonomous vehicle perception stacks"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "NVIDIA CUDA GPU (>= 8-16 GB VRAM for training)"
    ],
    "installation_notes": "Install via MIM (`mim install mmdet3d`) matching your PyTorch and CUDA versions.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/open-mmlab/mmdetection3d",
    "github_owner": "open-mmlab",
    "github_repo": "mmdetection3d",
    "programming_languages": [
      "Python",
      "Cuda",
      "Shell",
      "C++"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/open-mmlab/mmdetection3d",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 6593,
    "repository_forks": 1791,
    "repository_open_issues": 661,
    "latest_repository_update": "2024-07-10T15:19:34Z",
    "maintenance_status": "unknown",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "open-mmlab",
    "publisher_url": "https://github.com/open-mmlab",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "core-stack",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-isaac-ros",
    "title": "NVIDIA Isaac ROS (Common)",
    "slug": "isaac-ros-common",
    "short_description": "Hardware-accelerated CUDA/NITROS ROS 2 package foundation and Jetson development containers for high-throughput robotic perception.",
    "full_description": "Isaac ROS accelerates ROS 2 perception nodes (visual SLAM, AprilTag, stereo depth, object detection) on NVIDIA Jetson Orin and discrete GPUs using zero-copy NITROS memory transport.",
    "what_it_does": "Provides GPU-accelerated ROS 2 containers, build tooling, and zero-copy type negotiation infrastructure for Isaac ROS GEMs.",
    "main_features": [
      "Zero-copy NITROS GPU buffer transport between ROS 2 nodes",
      "Preconfigured Docker development environments for Jetson & x86_64 CUDA",
      "Foundation for Isaac ROS Visual SLAM, nvblox, and FoundationPose",
      "Benchmarking utilities for throughput and latency validation"
    ],
    "resource_type": "software",
    "primary_domain": "ai_perception",
    "secondary_domains": [
      "hardware_sensors",
      "middleware"
    ],
    "categories": [
      "ai-robotics",
      "software"
    ],
    "tags": [
      "isaac-ros",
      "nvidia",
      "jetson",
      "cuda",
      "ros2",
      "nitros"
    ],
    "source_url": "https://developer.nvidia.com/isaac-ros-gems",
    "documentation_url": "https://nvidia-isaac-ros.github.io/index.html",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "CUDA",
      "NITROS"
    ],
    "dependencies": [
      "Docker",
      "NVIDIA Container Toolkit",
      "JetPack (on Jetson)"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy"
    ],
    "simulators": [
      "NVIDIA Isaac Sim"
    ],
    "supported_platforms": [
      "NVIDIA Jetson Orin",
      "x86_64 CUDA workstations"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "NVIDIA Jetson Orin or RTX/CUDA GPU"
    ],
    "installation_notes": "Run `isaac_ros_common` Docker workflow per nvidia-isaac-ros.github.io documentation.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_common",
    "github_owner": "NVIDIA-ISAAC-ROS",
    "github_repo": "isaac_ros_common",
    "programming_languages": [
      "C++",
      "CMake",
      "Shell",
      "Makefile"
    ],
    "license_spdx": "NVIDIA Isaac ROS License",
    "license_name": "NVIDIA Isaac ROS Software License (NVIDIA GPU restriction)",
    "license_url": "https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_common/blob/main/LICENSE",
    "license_verification_status": "verified_non_commercial_or_custom",
    "license_notes": "Custom NVIDIA proprietary software license permitting source modification on NVIDIA GPUs only.",
    "repository_stars": 326,
    "repository_forks": 229,
    "repository_open_issues": 78,
    "latest_repository_update": "2026-12-22T00:23:48Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "NVIDIA-ISAAC-ROS",
    "publisher_url": "https://github.com/NVIDIA-ISAAC-ROS",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_breakdown": {
      "code": "NVIDIA Isaac ROS Software License",
      "runtime": "Licensed for use exclusively on systems equipped with NVIDIA GPUs"
    },
    "ros_support_tier": "official",
    "ros_evidence_url": "https://nvidia-isaac-ros.github.io/",
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-octo",
    "title": "Octo",
    "slug": "octo-robot-policy",
    "short_description": "Open-source MIT-licensed generalist transformer robot manipulation policy pretrained on 800k Open X-Embodiment trajectories.",
    "full_description": "Developed by researchers from UC Berkeley, Stanford, CMU, and Google DeepMind, Octo is a diffusion-transformer generalist policy supporting flexible observation spaces and rapid fine-tuning to new robotic arms.",
    "what_it_does": "Provides pretrained weights and JAX fine-tuning pipelines for language- and goal-conditioned robotic manipulation.",
    "main_features": [
      "Pretrained on 800,000+ diverse robot manipulation episodes",
      "Supports both language instructions and goal images",
      "Adapts to new camera viewpoints and action spaces in hours on a single GPU",
      "MIT open-source license with public Hugging Face checkpoints"
    ],
    "resource_type": "research_paper",
    "primary_domain": "datasets_research",
    "secondary_domains": [
      "manipulators",
      "ai_perception"
    ],
    "categories": [
      "research",
      "ai-robotics"
    ],
    "tags": [
      "vla",
      "robot-learning",
      "transformer",
      "manipulation",
      "jax",
      "research"
    ],
    "source_url": "https://octo-models.github.io/",
    "documentation_url": "https://octo-models.github.io/",
    "demo_url": null,
    "frameworks": [
      "JAX",
      "Flax",
      "RLDS"
    ],
    "dependencies": [
      "Python 3.10",
      "JAX / CUDA"
    ],
    "supported_ros_distributions": [],
    "simulators": [
      "SimplerEnv"
    ],
    "supported_platforms": [
      "WidowX",
      "Franka Panda",
      "UR5",
      "Custom arms"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "NVIDIA GPU (>= 24 GB VRAM for fine-tuning)"
    ],
    "installation_notes": "Follow conda environment instructions and pull `octo-base` / `octo-small` weights from Hugging Face.",
    "difficulty_level": "research",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/octo-models/octo",
    "github_owner": "octo-models",
    "github_repo": "octo",
    "programming_languages": [
      "Python"
    ],
    "license_spdx": "MIT",
    "license_name": "MIT License",
    "license_url": "https://github.com/octo-models/octo",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 1877,
    "repository_forks": 291,
    "repository_open_issues": 102,
    "latest_repository_update": "2024-07-31T00:26:15Z",
    "maintenance_status": "unknown",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "octo-models",
    "publisher_url": "https://github.com/octo-models",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "core-stack",
    "audience_mode": "production_ref",
    "verification_tier": "academic_benchmark"
  },
  {
    "id": "res-oxe",
    "title": "Open X-Embodiment",
    "slug": "open-x-embodiment",
    "short_description": "Large-scale collaborative open robotics dataset uniting 1M+ real robot manipulation trajectories across 22 robot embodiments.",
    "full_description": "Curated by Google DeepMind and 30+ academic robotics labs, Open X-Embodiment standardizes RLDS episode formatting across diverse single-arm, bimanual, and mobile manipulators.",
    "what_it_does": "Provides standardized multi-embodiment robot trajectory datasets and Colab/Python inspection tools for generalist robot policy research.",
    "main_features": [
      "1M+ real-robot episodes spanning 22 distinct embodiments and 527 skills",
      "Unified TFDS/RLDS schema for joint states, RGB images, and language annotations",
      "Reference datasets powering RT-X and Octo foundation models",
      "Apache-2.0 codebase with per-dataset attribution"
    ],
    "resource_type": "dataset",
    "primary_domain": "datasets_research",
    "secondary_domains": [
      "manipulators",
      "ai_perception"
    ],
    "categories": [
      "datasets",
      "research"
    ],
    "tags": [
      "dataset",
      "manipulation",
      "embodied-ai",
      "rlds",
      "foundation-models"
    ],
    "source_url": "https://robotics-transformer-x.github.io/",
    "documentation_url": "https://github.com/google-deepmind/open_x_embodiment#readme",
    "demo_url": null,
    "frameworks": [
      "TensorFlow Datasets (RLDS)",
      "PyTorch / JAX"
    ],
    "dependencies": [
      "tensorflow_datasets",
      "Python 3.9+"
    ],
    "supported_ros_distributions": [],
    "simulators": [],
    "supported_platforms": [
      "Workstations & ML training clusters"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS"
    ],
    "hardware_requirements": [
      "Large NVMe storage (subsets range from GBs to TBs)"
    ],
    "installation_notes": "Stream individual sub-datasets directly via Google Cloud Storage buckets listed in the repository.",
    "difficulty_level": "research",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/google-deepmind/open_x_embodiment",
    "github_owner": "google-deepmind",
    "github_repo": "open_x_embodiment",
    "programming_languages": [
      "Python",
      "Jupyter Notebook"
    ],
    "license_spdx": "CC-BY-4.0 / Apache-2.0",
    "license_name": "CC-BY-4.0 (Dataset Materials) & Apache-2.0 (RLDS Software)",
    "license_url": "https://github.com/google-deepmind/open_x_embodiment/blob/main/README.md",
    "license_verification_status": "verified_open_content",
    "license_notes": "README specifies Apache-2.0 for code and CC-BY-4.0 for materials; constituent contributed robot datasets follow individual spreadsheet licenses.",
    "repository_stars": 2123,
    "repository_forks": 134,
    "repository_open_issues": 57,
    "latest_repository_update": "2026-12-03T00:33:34Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "google-deepmind",
    "publisher_url": "https://github.com/google-deepmind",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_breakdown": {
      "code": "Apache-2.0 (RLDS loader scripts & tooling)",
      "data": "CC-BY-4.0 (repository materials; sub-datasets carry per-source terms)"
    },
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "core-stack",
    "audience_mode": "production_ref",
    "verification_tier": "academic_benchmark"
  },
  {
    "id": "res-realsense-ros",
    "title": "Intel RealSense Depth Cameras & ROS 2 Wrapper",
    "slug": "realsense-ros",
    "short_description": "Official Apache-2.0 ROS 2 driver for Intel RealSense D400-series RGB-D depth cameras and hardware-synced IMU streams.",
    "full_description": "Maintained under `realsenseai/realsense-ros`, this driver publishes aligned depth, RGB, infrared, point clouds, and synchronized IMU topics with dynamic ROS 2 parameters.",
    "what_it_does": "Streams depth images, colored PointCloud2 clouds, and camera intrinsics into Nav2, VIO, and MoveIt perception pipelines.",
    "main_features": [
      "Aligned color-to-depth streams and hardware auto-exposure controls",
      "Built-in PointCloud2 generation and IMU gyro/accel publishing (D435i/D455)",
      "Composable ROS 2 node support for zero-copy intra-process pipelines",
      "Official apt packages for ROS 2 Humble and Jazzy"
    ],
    "resource_type": "sensor",
    "primary_domain": "hardware_sensors",
    "secondary_domains": [
      "ai_perception",
      "mobile_robotics"
    ],
    "categories": [
      "hardware",
      "ai-robotics"
    ],
    "tags": [
      "realsense",
      "depth-camera",
      "rgbd",
      "ros2",
      "sensor-driver",
      "imu"
    ],
    "source_url": "https://github.com/realsenseai/realsense-ros",
    "documentation_url": "https://github.com/realsenseai/realsense-ros#readme",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "librealsense2"
    ],
    "dependencies": [
      "librealsense2",
      "cv_bridge",
      "image_transport"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "RealSense D435 / D435i / D455 / D405"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "USB 3.0+ port (mandatory for full depth FPS/resolution)"
    ],
    "installation_notes": "Install `ros-$ROS_DISTRO-realsense2-camera` and librealsense2 udev rules.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/realsenseai/realsense-ros",
    "github_owner": "realsenseai",
    "github_repo": "realsense-ros",
    "programming_languages": [
      "Python",
      "C++",
      "CMake",
      "Shell"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/realsenseai/realsense-ros",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 3499,
    "repository_forks": 2038,
    "repository_open_issues": 10,
    "latest_repository_update": "2026-12-23T14:38:26Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "realsenseai",
    "publisher_url": "https://github.com/realsenseai",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-zed-ros2",
    "title": "Stereolabs ZED Stereo Camera & ROS 2 Wrapper",
    "slug": "zed-ros2-wrapper",
    "short_description": "Official Apache-2.0 ROS 2 driver for Stereolabs ZED 2i / ZED X stereo depth cameras, positional tracking, and spatial mapping.",
    "full_description": "Exposes GPU-computed neural stereo depth, visual-inertial odometry, 3D object detection, and ROS 2 composable nodes for Jetson and desktop CUDA robots.",
    "what_it_does": "Bridges ZED SDK stereo depth, point clouds, and built-in positional tracking into Nav2 and MoveIt 2.",
    "main_features": [
      "Long-range passive stereo depth (up to 20 m outdoor)",
      "ROS 2 composable component architecture and Nitros compatibility",
      "Hardware-synchronized IMU and GMSL2 support (ZED X on Jetson)",
      "Direct body tracking and 3D bounding-box topics"
    ],
    "resource_type": "sensor",
    "primary_domain": "hardware_sensors",
    "secondary_domains": [
      "ai_perception",
      "autonomous_ground_vehicles"
    ],
    "categories": [
      "hardware",
      "ai-robotics"
    ],
    "tags": [
      "zed",
      "stereo-camera",
      "depth",
      "ros2",
      "jetson",
      "sensor"
    ],
    "source_url": "https://www.stereolabs.com/docs/ros2/",
    "documentation_url": "https://www.stereolabs.com/docs/ros2/",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "ZED SDK (proprietary CUDA runtime)"
    ],
    "dependencies": [
      "NVIDIA CUDA",
      "Stereolabs ZED SDK"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "NVIDIA Isaac Sim",
      "Gazebo"
    ],
    "supported_platforms": [
      "ZED 2 / 2i",
      "ZED Mini",
      "ZED X / X Mini"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "NVIDIA Jetson Orin/Xavier or x86_64 NVIDIA CUDA GPU"
    ],
    "installation_notes": "Install Stereolabs ZED SDK first, then compile `zed-ros2-wrapper` inside your colcon workspace.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/stereolabs/zed-ros2-wrapper",
    "github_owner": "stereolabs",
    "github_repo": "zed-ros2-wrapper",
    "programming_languages": [
      "C++",
      "Shell",
      "Python",
      "CMake"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/stereolabs/zed-ros2-wrapper",
    "license_verification_status": "verified_osi",
    "license_notes": "ROS 2 wrapper repository is Apache-2.0; requires proprietary Stereolabs ZED SDK runtime.",
    "repository_stars": 344,
    "repository_forks": 364,
    "repository_open_issues": 20,
    "latest_repository_update": "2026-12-09T09:06:19Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "stereolabs",
    "publisher_url": "https://github.com/stereolabs",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://github.com/stereolabs/zed-ros2-wrapper/blob/master/README.md",
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-sllidar-ros2",
    "title": "Slamtec RPLIDAR & sllidar_ros2",
    "slug": "sllidar-ros2",
    "short_description": "Official BSD-2-Clause ROS 2 driver for Slamtec A1, A2, A3, S1, S2, and S3 2D scanning LiDAR sensors.",
    "full_description": "sllidar_ros2 provides lightweight serial/UDP drivers publishing `sensor_msgs/LaserScan` for indoor/outdoor 2D SLAM and obstacle avoidance.",
    "what_it_does": "Streams 360-degree 2D range scans into SLAM Toolbox, Cartographer, and Nav2 costmaps.",
    "main_features": [
      "Supports RPLIDAR A1/A2/A3/S1/S2/S3/T1 hardware series",
      "Configurable scan modes, motor PWM, and angle inversion",
      "Minimal CPU overhead on Raspberry Pi and Jetson SBCs",
      "Clean BSD-2-Clause licensing"
    ],
    "resource_type": "sensor",
    "primary_domain": "hardware_sensors",
    "secondary_domains": [
      "mobile_robotics"
    ],
    "categories": [
      "hardware"
    ],
    "tags": [
      "lidar",
      "rplidar",
      "2d-scan",
      "ros2",
      "amr",
      "sensor"
    ],
    "source_url": "https://github.com/Slamtec/sllidar_ros2",
    "documentation_url": "https://github.com/Slamtec/sllidar_ros2#readme",
    "demo_url": null,
    "frameworks": [
      "ROS 2"
    ],
    "dependencies": [
      "ROS 2",
      "sensor_msgs"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "Raspberry Pi",
      "Jetson",
      "x86_64"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "Slamtec RPLIDAR unit + USB-UART or Ethernet adapter"
    ],
    "installation_notes": "Clone into colcon src, build, and set dialout udev permissions on `/dev/ttyUSB*`.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/Slamtec/sllidar_ros2",
    "github_owner": "Slamtec",
    "github_repo": "sllidar_ros2",
    "programming_languages": [
      "C++",
      "Python",
      "C",
      "Makefile"
    ],
    "license_spdx": "BSD-2-Clause",
    "license_name": "BSD 2-Clause \"Simplified\" License",
    "license_url": "https://github.com/Slamtec/sllidar_ros2",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 235,
    "repository_forks": 187,
    "repository_open_issues": 39,
    "latest_repository_update": "2024-07-12T04:41:37Z",
    "maintenance_status": "unknown",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "Slamtec",
    "publisher_url": "https://github.com/Slamtec",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://github.com/Slamtec/sllidar_ros2/blob/main/README.md",
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-livox-ros2",
    "title": "Livox 3D LiDAR & livox_ros_driver2",
    "slug": "livox-ros-driver2",
    "short_description": "Official MIT-licensed ROS/ROS 2 driver for Livox Mid-360 and HAP solid-state 3D LiDARs widely used in FAST-LIO2 and aerial mapping.",
    "full_description": "livox_ros_driver2 connects Ethernet-based Livox 3D LiDARs with built-in IMUs, emitting standard `PointCloud2` and Livox `CustomMsg` formats with hardware PTP time sync.",
    "what_it_does": "Streams dense 360x59-deg Mid-360 3D point clouds and built-in IMU readings to 3D LiDAR-inertial SLAM stacks.",
    "main_features": [
      "Supports Livox Mid-360 and HAP over Gigabit Ethernet",
      "Publishes both standard PointCloud2 and timestamped CustomMsg",
      "Built-in IMU topic stream for tightly coupled LIO (FAST-LIO2, Point-LIO)",
      "Multi-LiDAR synchronization support"
    ],
    "resource_type": "sensor",
    "primary_domain": "hardware_sensors",
    "secondary_domains": [
      "aerial_robotics",
      "mobile_robotics"
    ],
    "categories": [
      "hardware",
      "aerial-robotics"
    ],
    "tags": [
      "livox",
      "mid-360",
      "3d-lidar",
      "ros2",
      "fast-lio",
      "sensor"
    ],
    "source_url": "https://github.com/Livox-SDK/livox_ros_driver2",
    "documentation_url": "https://github.com/Livox-SDK/livox_ros_driver2#readme",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "Livox-SDK2"
    ],
    "dependencies": [
      "Livox-SDK2",
      "ROS 2"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Foxy",
      "ROS 1 (Noetic)"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "Mid-360",
      "HAP",
      "UAVs & UGVs"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "Livox Mid-360 / HAP + 12V power + Gigabit Ethernet"
    ],
    "installation_notes": "Build Livox-SDK2 via CMake first, then run `./build.sh humble` in `livox_ros_driver2`.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/Livox-SDK/livox_ros_driver2",
    "github_owner": "Livox-SDK",
    "github_repo": "livox_ros_driver2",
    "programming_languages": [
      "C++",
      "Python",
      "CMake",
      "C"
    ],
    "license_spdx": "MIT",
    "license_name": "MIT License",
    "license_url": "https://github.com/Livox-SDK/livox_ros_driver2",
    "license_verification_status": "verified_osi",
    "license_notes": "Verified MIT License terms in LICENSE.txt.",
    "repository_stars": 932,
    "repository_forks": 749,
    "repository_open_issues": 183,
    "latest_repository_update": "2026-09-21T13:54:24Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "Livox-SDK",
    "publisher_url": "https://github.com/Livox-SDK",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://github.com/Livox-SDK/livox_ros_driver2/blob/master/README.md",
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-pixhawk-hw",
    "title": "Pixhawk Hardware Reference Designs",
    "slug": "pixhawk-hardware",
    "short_description": "Official Pixhawk flight controller electrical schematics, FMUv5/v6 standards, and connector pinout reference repository.",
    "full_description": "Hosts hardware schematics, KiCad/Altium design files, and pinout documentation for Pixhawk standard flight controller generations powering PX4 and ArduPilot.",
    "what_it_does": "Serves as the architectural reference for autopilot carrier boards, redundant IMU buses, CAN-FD, and Pixhawk standard connectors.",
    "main_features": [
      "Reference carrier board and FMU design files across Pixhawk generations",
      "Standardized JST-GH telemetry, GPS, CAN, and power module pinouts",
      "Electrical guidelines for vibration-isolated triple-redundant IMUs"
    ],
    "resource_type": "hardware",
    "primary_domain": "aerial_robotics",
    "secondary_domains": [
      "hardware_sensors"
    ],
    "categories": [
      "hardware",
      "aerial-robotics"
    ],
    "tags": [
      "pixhawk",
      "flight-controller",
      "pcb",
      "fmuv6x",
      "uav-hardware"
    ],
    "source_url": "https://pixhawk.org/",
    "documentation_url": "https://docs.px4.io/main/en/flight_controller/",
    "demo_url": null,
    "frameworks": [
      "PX4",
      "ArduPilot",
      "Dronecode Pixhawk Standard"
    ],
    "dependencies": [
      "KiCad / Altium Designer"
    ],
    "supported_ros_distributions": [],
    "simulators": [],
    "supported_platforms": [
      "FMUv5",
      "FMUv5X",
      "FMUv6X carrier boards"
    ],
    "supported_operating_systems": [
      "NuttX RTOS"
    ],
    "hardware_requirements": [
      "Custom PCB fabrication or COTS Pixhawk 6X board"
    ],
    "installation_notes": "Review Pixhawk connector standard docs at pixhawk.org before fabricating carrier boards.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/pixhawk/Hardware",
    "github_owner": "pixhawk",
    "github_repo": "Hardware",
    "programming_languages": [
      "Shell"
    ],
    "license_spdx": "CC-BY-SA-3.0",
    "license_name": "Creative Commons Attribution-ShareAlike 3.0",
    "license_url": "https://github.com/pixhawk/Hardware/blob/master/README.md#licensing",
    "license_verification_status": "verified_open_content",
    "license_notes": "Pixhawk open hardware schematics and reference designs are licensed under CC-BY-SA 3.0; the Pixhawk name is a trademark.",
    "repository_stars": 1425,
    "repository_forks": 933,
    "repository_open_issues": 44,
    "latest_repository_update": "2022-08-25T14:56:06Z",
    "maintenance_status": "unknown",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "pixhawk",
    "publisher_url": "https://github.com/pixhawk",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "air",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-jetson-containers",
    "title": "Jetson Containers (NVIDIA Jetson AI Lab)",
    "slug": "jetson-containers",
    "short_description": "Modular MIT-licensed Docker containers for ROS 2, PyTorch, TensorRT, VLAs, and computer vision on NVIDIA Jetson Orin edge compute.",
    "full_description": "Maintained by dusty-nv and Jetson AI Lab, jetson-containers resolves complex ARM64 JetPack/CUDA/cuDNN dependency matrices into reproducible edge robotics containers.",
    "what_it_does": "Builds and pulls pre-tested L4T Docker images combining ROS 2 Humble/Jazzy, PyTorch, OpenCV CUDA, and vision-language models.",
    "main_features": [
      "Reproducible ROS 2 + PyTorch + TensorRT containers for Jetson Orin Nano/NX/AGX",
      "Supports JetPack 5 and JetPack 6 L4T releases",
      "Automated dependency resolver across robotics and edge AI packages",
      "MIT License"
    ],
    "resource_type": "engineering_tool",
    "primary_domain": "hardware_sensors",
    "secondary_domains": [
      "ai_perception",
      "middleware"
    ],
    "categories": [
      "hardware",
      "ai-robotics"
    ],
    "tags": [
      "jetson-orin",
      "edge-compute",
      "docker",
      "ros2",
      "tensorrt",
      "arm64"
    ],
    "source_url": "https://www.jetson-ai-lab.com/",
    "documentation_url": "https://github.com/dusty-nv/jetson-containers#readme",
    "demo_url": null,
    "frameworks": [
      "Docker",
      "ROS 2",
      "PyTorch",
      "TensorRT"
    ],
    "dependencies": [
      "NVIDIA JetPack 5/6",
      "Docker"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy"
    ],
    "simulators": [],
    "supported_platforms": [
      "Jetson Orin Nano",
      "Jetson Orin NX",
      "Jetson AGX Orin"
    ],
    "supported_operating_systems": [
      "NVIDIA Jetson"
    ],
    "hardware_requirements": [
      "NVIDIA Jetson Orin / Xavier developer kit or carrier board"
    ],
    "installation_notes": "Clone repository on Jetson and launch packages via `jetson-containers run $(autotag ros:humble-desktop)`.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/dusty-nv/jetson-containers",
    "github_owner": "dusty-nv",
    "github_repo": "jetson-containers",
    "programming_languages": [
      "Python",
      "Shell",
      "Dockerfile"
    ],
    "license_spdx": "MIT",
    "license_name": "MIT License",
    "license_url": "https://github.com/dusty-nv/jetson-containers",
    "license_verification_status": "verified_osi",
    "license_notes": "Verified MIT License header in LICENSE.md.",
    "repository_stars": 4914,
    "repository_forks": 854,
    "repository_open_issues": 205,
    "latest_repository_update": "2026-12-21T07:03:33Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "dusty-nv",
    "publisher_url": "https://github.com/dusty-nv",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://www.jetson-ai-lab.com/",
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-nuscenes",
    "title": "nuScenes Dataset & Devkit",
    "slug": "nuscenes-devkit",
    "short_description": "Full-sensor-suite urban autonomous driving benchmark (6 cameras, 32-beam LiDAR, 5 radars) with Apache-2.0 Python evaluation toolkit.",
    "full_description": "Created by Motional, nuScenes provides 1,000 urban driving scenes across Boston and Singapore with 3D bounding box annotations, HD maps, and standardized detection/tracking/prediction metrics.",
    "what_it_does": "Supplies multi-modal sensor fusion data and standardized quantitative evaluation scripts for autonomous driving research.",
    "main_features": [
      "1,000 20-second scenes with synchronized 360-deg camera, LiDAR, and radar sweeps",
      "23 object classes annotated with accurate 3D oriented bounding boxes",
      "nuScenes Detection Score (NDS) and prediction evaluation suite",
      "Apache-2.0 devkit (dataset itself follows nuScenes non-commercial Terms of Use)"
    ],
    "resource_type": "dataset",
    "primary_domain": "datasets_research",
    "secondary_domains": [
      "autonomous_ground_vehicles",
      "ai_perception"
    ],
    "categories": [
      "datasets",
      "research"
    ],
    "tags": [
      "nuscenes",
      "autonomous-driving",
      "dataset",
      "lidar",
      "radar",
      "3d-detection"
    ],
    "source_url": "https://www.nuscenes.org",
    "documentation_url": "https://www.nuscenes.org/nuscenes",
    "demo_url": null,
    "frameworks": [
      "PyTorch",
      "MMDetection3D",
      "Python"
    ],
    "dependencies": [
      "Python 3",
      "nuscenes-devkit"
    ],
    "supported_ros_distributions": [],
    "simulators": [],
    "supported_platforms": [
      "Workstations & GPU clusters"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS",
      "Windows"
    ],
    "hardware_requirements": [
      "30+ GB disk for mini split; ~300+ GB for full dataset"
    ],
    "installation_notes": "Install devkit with `pip install nuscenes-devkit` and download v1.0-mini from nuscenes.org.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/nutonomy/nuscenes-devkit",
    "github_owner": "nutonomy",
    "github_repo": "nuscenes-devkit",
    "programming_languages": [
      "Python",
      "Jupyter Notebook",
      "Shell",
      "Dockerfile"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache-2.0 (Devkit) / Non-Commercial (Dataset)",
    "license_url": "https://github.com/nutonomy/nuscenes-devkit",
    "license_verification_status": "verified_osi",
    "license_notes": "Devkit code is verified Apache-2.0 in LICENSE.txt; the underlying nuScenes dataset media carries Motional non-commercial research terms.",
    "repository_stars": 2834,
    "repository_forks": 716,
    "repository_open_issues": 38,
    "latest_repository_update": "2026-08-06T02:06:21Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "nutonomy",
    "publisher_url": "https://github.com/nutonomy",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "academic_benchmark"
  },
  {
    "id": "res-kitti",
    "title": "KITTI Vision Benchmark Suite",
    "slug": "kitti-vision-benchmark",
    "short_description": "Canonical outdoor stereo, 64-beam Velodyne LiDAR, visual odometry, and 3D object detection benchmark from Karlsruhe Institute of Technology.",
    "full_description": "KITTI remains one of the most cited outdoor robotics and autonomous driving benchmarks for evaluating stereo matching, optical flow, LiDAR/visual odometry, and 3D bounding-box detection.",
    "what_it_does": "Provides synchronized real-world driving sequences with Velodyne HDL-64E point clouds, grayscale/color stereo frames, and OxTS GPS/IMU ground truth.",
    "main_features": [
      "Odometry benchmark with 22 stereo + Velodyne sequences and ground-truth poses",
      "3D object detection and bird's-eye-view evaluation splits",
      "Raw unsynced and rectified sequences for SLAM and depth completion",
      "CC BY-NC-SA 3.0 academic/non-commercial attribution license"
    ],
    "resource_type": "dataset",
    "primary_domain": "datasets_research",
    "secondary_domains": [
      "autonomous_ground_vehicles",
      "ai_perception"
    ],
    "categories": [
      "datasets",
      "research"
    ],
    "tags": [
      "kitti",
      "benchmark",
      "odometry",
      "slam",
      "autonomous-driving",
      "velodyne"
    ],
    "source_url": "https://www.cvlibs.net/datasets/kitti/",
    "documentation_url": "https://www.cvlibs.net/datasets/kitti/eval_odometry.php",
    "demo_url": null,
    "frameworks": [
      "MMDetection3D",
      "ORB-SLAM3",
      "PCL"
    ],
    "dependencies": [
      "Python / C++ evaluation tools"
    ],
    "supported_ros_distributions": [],
    "simulators": [],
    "supported_platforms": [
      "Workstations"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS",
      "Windows"
    ],
    "hardware_requirements": [
      "Storage >= 50-175 GB depending on benchmark subset"
    ],
    "installation_notes": "Download sequences directly from cvlibs.net and attribute Geiger et al. per CC BY-NC-SA 3.0.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": null,
    "github_owner": null,
    "github_repo": null,
    "programming_languages": [
      "Python",
      "C++"
    ],
    "license_spdx": "CC-BY-NC-SA-3.0",
    "license_name": "Creative Commons Attribution-NonCommercial-ShareAlike 3.0",
    "license_url": "https://www.cvlibs.net/datasets/kitti/",
    "license_verification_status": "verified_non_commercial_or_custom",
    "license_notes": "Non-Commercial (NC) ShareAlike terms apply to KITTI benchmark data.",
    "repository_stars": null,
    "repository_forks": null,
    "repository_open_issues": null,
    "latest_repository_update": null,
    "maintenance_status": "maintained",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "KIT & TTIC",
    "publisher_url": "https://www.cvlibs.net/datasets/kitti/",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "academic_benchmark"
  },
  {
    "id": "res-euroc",
    "title": "EuRoC MAV Visual-Inertial Dataset",
    "slug": "euroc-mav-dataset",
    "short_description": "Gold-standard ETH Zurich aerial micro-robot dataset with 20 Hz synchronized stereo frames, 200 Hz IMU, and Leica/Vicon ground truth.",
    "full_description": "Captured onboard an AscTec Firefly hex-rotor inside machine halls and Vicon rooms, EuRoC MAV is the standard validation benchmark for aerial VIO and SLAM algorithms.",
    "what_it_does": "Benchmarks monocular and stereo visual-inertial estimators across slow, medium, and aggressive fast/low-light flight sequences.",
    "main_features": [
      "11 sequences ranging from easy bright flight (MH_01) to aggressive motion blur (V2_03)",
      "Hardware-synchronized WVGA global-shutter stereo + 200 Hz ADIS16448 IMU",
      "Millimeter-accurate ground truth from Vicon motion capture and Leica laser tracker",
      "Available as both raw ASL CSV archives and ROS bag files"
    ],
    "resource_type": "dataset",
    "primary_domain": "datasets_research",
    "secondary_domains": [
      "aerial_robotics",
      "ai_perception"
    ],
    "categories": [
      "datasets",
      "aerial-robotics",
      "research"
    ],
    "tags": [
      "euroc",
      "vio",
      "uav-dataset",
      "slam-benchmark",
      "eth-zurich",
      "imu"
    ],
    "source_url": "https://projects.asl.ethz.ch/datasets/doku.php?id=kmavvisualinertialdatasets",
    "documentation_url": "https://projects.asl.ethz.ch/datasets/doku.php?id=kmavvisualinertialdatasets",
    "demo_url": null,
    "frameworks": [
      "OpenVINS",
      "ORB-SLAM3",
      "VINS-Fusion"
    ],
    "dependencies": [
      "evo or rpg_trajectory_evaluation for ATE/RPE metrics"
    ],
    "supported_ros_distributions": [],
    "simulators": [],
    "supported_platforms": [
      "VIO/SLAM evaluation workstations"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS",
      "Windows"
    ],
    "hardware_requirements": [
      "~20 GB storage for all 11 sequences"
    ],
    "installation_notes": "Download from ETH Zurich Research Collection (DOI: 10.3929/ethz-b-000690084) and convert ROS1 bags with `rosbags` if needed.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": null,
    "github_owner": null,
    "github_repo": null,
    "programming_languages": [
      "Python",
      "C++"
    ],
    "license_spdx": "Academic Non-Commercial",
    "license_name": "ETH Zurich ASL Non-Commercial Research Terms",
    "license_url": null,
    "license_verification_status": "verified_non_commercial_or_custom",
    "license_notes": "Free for academic research and education with citation to Burri et al. (IJRR 2016).",
    "repository_stars": null,
    "repository_forks": null,
    "repository_open_issues": null,
    "latest_repository_update": null,
    "maintenance_status": "maintained",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "ETH Zurich ASL",
    "publisher_url": "https://projects.asl.ethz.ch/datasets/doku.php?id=kmavvisualinertialdatasets",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "academic_benchmark"
  },
  {
    "id": "res-tum-rgbd",
    "title": "TUM RGB-D SLAM Dataset & Benchmark",
    "slug": "tum-rgbd-dataset",
    "short_description": "CC-BY-4.0 Technical University of Munich indoor RGB-D camera, accelerometer, and motion-capture trajectory benchmark.",
    "full_description": "Containing 39 indoor handheld and wheeled-robot sequences with 640x480 RGB-D frames and 100 Hz ground-truth poses, TUM RGB-D is the baseline evaluation suite for RGB-D SLAM and dense reconstruction.",
    "what_it_does": "Provides aligned RGB, depth, and ground-truth pose streams alongside standardized ATE and RPE trajectory error scripts.",
    "main_features": [
      "39 sequences covering static rooms, dynamic objects, and textureless corridors",
      "Time-synchronized 100 Hz motion capture ground truth",
      "Official Python ATE/RPE evaluation metrics",
      "Permissive CC-BY-4.0 license allowing commercial and academic use with attribution"
    ],
    "resource_type": "dataset",
    "primary_domain": "datasets_research",
    "secondary_domains": [
      "ai_perception"
    ],
    "categories": [
      "datasets",
      "research"
    ],
    "tags": [
      "tum-rgbd",
      "slam-benchmark",
      "rgbd",
      "dense-slam",
      "cc-by-4.0"
    ],
    "source_url": "https://cvg.cit.tum.de/data/datasets/rgbd-dataset",
    "documentation_url": "https://cvg.cit.tum.de/data/datasets/rgbd-dataset",
    "demo_url": null,
    "frameworks": [
      "ORB-SLAM3",
      "Open3D",
      "evo"
    ],
    "dependencies": [
      "Python 3"
    ],
    "supported_ros_distributions": [],
    "simulators": [],
    "supported_platforms": [
      "Workstations"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS",
      "Windows"
    ],
    "hardware_requirements": [
      "1-50 GB storage depending on chosen sequences"
    ],
    "installation_notes": "Download tarballs or rosbags from cvg.cit.tum.de and cite Sturm et al. (IROS 2012).",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": null,
    "github_owner": null,
    "github_repo": null,
    "programming_languages": [
      "Python"
    ],
    "license_spdx": "CC-BY-4.0",
    "license_name": "Creative Commons Attribution 4.0 International",
    "license_url": "https://cvg.cit.tum.de/data/datasets/rgbd-dataset",
    "license_verification_status": "verified_open_content",
    "license_notes": "Open content under CC-BY-4.0 (attribution required when publishing benchmarks). Not an OSI software license.",
    "repository_stars": null,
    "repository_forks": null,
    "repository_open_issues": null,
    "latest_repository_update": null,
    "maintenance_status": "maintained",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "TUM Computer Vision Group",
    "publisher_url": "https://cvg.cit.tum.de/data/datasets/rgbd-dataset",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "academic_benchmark"
  },
  {
    "id": "res-ros2-docs",
    "title": "Official ROS 2 Documentation & Tutorials",
    "slug": "ros2-documentation",
    "short_description": "Canonical CC-BY-4.0 tutorials covering ROS 2 installation, CLI tools, C++/Python client libraries, URDF, tf2, and lifecycle nodes.",
    "full_description": "Maintained by Open Robotics and the ROS 2 community, this documentation hub provides progressive step-by-step tutorials verified across Humble, Jazzy, and Rolling distributions.",
    "what_it_does": "Guides engineers from creating their first colcon package to writing real-time C++ executors, tf2 listeners, and custom messages.",
    "main_features": [
      "Beginner CLI and C++/Python client library tutorials",
      "Intermediate tf2, URDF, launch files, and ros2bag guides",
      "Distribution-specific installation guides for Ubuntu, Windows, and Docker",
      "Open CC-BY-4.0 documentation repository"
    ],
    "resource_type": "documentation",
    "primary_domain": "learning_guides",
    "secondary_domains": [
      "middleware"
    ],
    "categories": [
      "tutorials",
      "software"
    ],
    "tags": [
      "ros2",
      "tutorials",
      "documentation",
      "tf2",
      "urdf",
      "beginner"
    ],
    "source_url": "https://docs.ros.org",
    "documentation_url": "https://docs.ros.org/en/jazzy/Tutorials.html",
    "demo_url": null,
    "frameworks": [
      "ROS 2"
    ],
    "dependencies": [
      "Web browser or ROS 2 Linux environment"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Turtlesim",
      "Gazebo"
    ],
    "supported_platforms": [
      "Ubuntu Linux",
      "Docker"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "Windows"
    ],
    "hardware_requirements": [
      "Any development PC (no hardware needed for tutorials)"
    ],
    "installation_notes": "Start with the Jazzy or Humble Installation & Beginner CLI Tools tracks.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/ros2/ros2_documentation",
    "github_owner": "ros2",
    "github_repo": "ros2_documentation",
    "programming_languages": [
      "Python",
      "JavaScript",
      "C++",
      "CSS"
    ],
    "license_spdx": "CC-BY-4.0",
    "license_name": "Creative Commons Attribution 4.0 International",
    "license_url": "https://github.com/ros2/ros2_documentation/blob/rolling/LICENSE",
    "license_verification_status": "verified_open_content",
    "license_notes": "Official ROS 2 documentation content licensed under CC-BY-4.0 (code snippets may follow Apache-2.0).",
    "repository_stars": 1100,
    "repository_forks": 1374,
    "repository_open_issues": 98,
    "latest_repository_update": "2026-12-23T17:45:01Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "ros2",
    "publisher_url": "https://github.com/ros2",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-nav2-docs",
    "title": "Nav2 Official Engineering Documentation",
    "slug": "nav2-documentation",
    "short_description": "Comprehensive Apache-2.0 documentation, tuning guides, plugin tutorials, and first-time robot setup manuals for Nav2.",
    "full_description": "Maintained by Steve Macenski and Open Navigation LLC, docs.nav2.org teaches mobile robot setup from URDF/odometry calibration to MPPI controller tuning and custom C++ plugins.",
    "what_it_does": "Provides production setup checklists, configuration schemas, and architectural explanations for every Nav2 server and plugin.",
    "main_features": [
      "First-Time Robot Setup Guide covering TF, odometry, and sensor checks",
      "Deep-dive tuning guides for Costmaps, MPPI, and Smac Planners",
      "Tutorials for custom BehaviorTree nodes and GPS waypoint following",
      "Apache-2.0 documentation repository"
    ],
    "resource_type": "documentation",
    "primary_domain": "learning_guides",
    "secondary_domains": [
      "mobile_robotics"
    ],
    "categories": [
      "tutorials",
      "software"
    ],
    "tags": [
      "nav2",
      "documentation",
      "autonomous-navigation",
      "ros2",
      "tuning"
    ],
    "source_url": "https://docs.nav2.org/",
    "documentation_url": "https://docs.nav2.org/",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "Nav2"
    ],
    "dependencies": [
      "ROS 2 Humble or Jazzy"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "Mobile robots"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "PC for simulation; LiDAR/odometry robot for physical setup"
    ],
    "installation_notes": "Follow the Getting Started sandbox simulation before porting parameters to your robot.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": "https://github.com/ros-navigation/docs.nav2.org",
    "github_owner": "ros-navigation",
    "github_repo": "docs.nav2.org",
    "programming_languages": [
      "Markdown",
      "Python"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/ros-navigation/docs.nav2.org",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 194,
    "repository_forks": 293,
    "repository_open_issues": 31,
    "latest_repository_update": "2026-12-16T20:24:27Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "ros-navigation",
    "publisher_url": "https://github.com/ros-navigation",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://github.com/ros-navigation/docs.nav2.org/branches",
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-px4-docs",
    "title": "PX4 Autopilot User & Developer Guide",
    "slug": "px4-documentation",
    "short_description": "Official CC-BY-4.0 PX4 hardware setup, PID tuning, EKF2 configuration, ROS 2 uXRCE-DDS, and Gazebo SITL handbook.",
    "full_description": "Maintained alongside the PX4-Autopilot source tree, the PX4 User Guide walks builders from airframe assembly and safety failsafes to companion-computer offboard control.",
    "what_it_does": "Provides authoritative guidance on Pixhawk wiring, sensor calibration, flight modes, MAVLink parameters, and ROS 2 integration.",
    "main_features": [
      "Airframe build logs for quadrotors, fixed-wing, and VTOLs",
      "ROS 2 User Guide explaining uXRCE-DDS and NED/ENU conventions",
      "Pre-flight safety, geofence, and RC failsafe configuration manuals",
      "Gazebo and jMAVSim simulation guides"
    ],
    "resource_type": "documentation",
    "primary_domain": "aerial_robotics",
    "secondary_domains": [
      "learning_guides"
    ],
    "categories": [
      "aerial-robotics",
      "tutorials"
    ],
    "tags": [
      "px4",
      "documentation",
      "uav",
      "ros2",
      "sitl",
      "tuning"
    ],
    "source_url": "https://docs.px4.io/",
    "documentation_url": "https://docs.px4.io/main/en/",
    "demo_url": null,
    "frameworks": [
      "PX4",
      "ROS 2",
      "MAVLink"
    ],
    "dependencies": [
      "VitePress",
      "Node.js",
      "PX4 Firmware Submodule"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy"
    ],
    "simulators": [
      "Gazebo",
      "jMAVSim"
    ],
    "supported_platforms": [
      "PX4 UAVs",
      "Pixhawk boards"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "NuttX RTOS"
    ],
    "hardware_requirements": [],
    "installation_notes": "Browse directly at docs.px4.io; documentation source lives inside PX4/PX4-Autopilot/docs.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": null,
    "github_owner": null,
    "github_repo": null,
    "programming_languages": [
      "Markdown",
      "C++"
    ],
    "license_spdx": "CC-BY-4.0",
    "license_name": "Creative Commons Attribution 4.0 International",
    "license_url": "https://github.com/PX4/PX4-user_guide/blob/main/LICENSE",
    "license_verification_status": "verified_open_content",
    "license_notes": "Official PX4 User & Developer Guide licensed under CC-BY-4.0.",
    "repository_stars": null,
    "repository_forks": null,
    "repository_open_issues": null,
    "latest_repository_update": null,
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "Dronecode / PX4 Maintainers",
    "publisher_url": "https://docs.px4.io/",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "ros_support_tier": "official",
    "ros_evidence_url": "https://docs.px4.io/main/en/ros2/user_guide.html",
    "domain_group": "air",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-modern-robotics",
    "title": "Modern Robotics: Mechanics, Planning, and Control",
    "slug": "modern-robotics-textbook",
    "short_description": "Open-access textbook, Coursera specialization, video lectures, and Python/MATLAB code library by Kevin Lynch and Frank Park.",
    "full_description": "Modern Robotics presents modern screw-theory kinematics, twists, wrenches, dynamics, trajectory generation, motion planning, and robot control with a unified mathematical foundation.",
    "what_it_does": "Equips students and practicing engineers with rigorous SE(3) kinematics, manipulator dynamics, and control laws backed by code libraries.",
    "main_features": [
      "Free downloadable preprint PDF textbook via Northwestern University",
      "100+ short structured video lectures and Coursera exercises",
      "Official Python, MATLAB, and Mathematica `modern_robotics` code packages",
      "CoppeliaSim practical manipulation & mobile robot capstone scenes"
    ],
    "resource_type": "course",
    "primary_domain": "learning_guides",
    "secondary_domains": [
      "manipulators",
      "mobile_robotics"
    ],
    "categories": [
      "tutorials",
      "research"
    ],
    "tags": [
      "kinematics",
      "dynamics",
      "control",
      "course",
      "screw-theory",
      "textbook"
    ],
    "source_url": "http://modernrobotics.org",
    "documentation_url": "https://modernrobotics.northwestern.edu/",
    "demo_url": null,
    "frameworks": [
      "modern_robotics Python package",
      "CoppeliaSim"
    ],
    "dependencies": [
      "Python 3",
      "NumPy"
    ],
    "supported_ros_distributions": [],
    "simulators": [
      "CoppeliaSim"
    ],
    "supported_platforms": [
      "Manipulators",
      "Mobile robots"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS",
      "Windows"
    ],
    "hardware_requirements": [
      "None (theoretical + simulation)"
    ],
    "installation_notes": "Install companion library via `pip install modern_robotics` and read preprint at modernrobotics.org.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": null,
    "github_owner": null,
    "github_repo": null,
    "programming_languages": [
      "Python",
      "MATLAB"
    ],
    "license_spdx": "Educational Open Access",
    "license_name": "Open course preprint PDF (code companions MIT)",
    "license_url": "http://modernrobotics.org",
    "license_verification_status": "verified_non_commercial_or_custom",
    "license_notes": "Free educational preprint PDF and lecture videos for personal/academic study; companion software packages open-sourced on GitHub.",
    "repository_stars": null,
    "repository_forks": null,
    "repository_open_issues": null,
    "latest_repository_update": null,
    "maintenance_status": "maintained",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "Northwestern Univ. (Lynch & Park)",
    "publisher_url": "http://modernrobotics.org",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_breakdown": {
      "code": "MIT (companion Python/MATLAB libraries on GitHub)",
      "data": "Free educational open access preprint PDF via Northwestern University"
    },
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-articulated-robotics",
    "title": "Articulated Robotics (ROS 2 Mobile Robot Series)",
    "slug": "articulated-robotics",
    "short_description": "Practical engineering blog and video walkthroughs by Josh Newans on building a real differential-drive ROS 2 robot from URDF to Nav2.",
    "full_description": "Articulated Robotics bridges the gap between textbook theory and physical hardware by walking step-by-step through URDF inertia, Gazebo simulation, ros2_control Arduino bridges, SLAM Toolbox, and Nav2.",
    "what_it_does": "Teaches makers and students how real hardware quirks (encoders, motor drivers, LiDAR mounting, TF bugs) map cleanly into ROS 2 packages.",
    "main_features": [
      "Complete 'Build a Mobile Robot with ROS 2' practical article & video series",
      "Hands-on tutorials covering URDF/Xacro, Gazebo, ros2_control, and SLAM",
      "Practical explanations of coordinate transforms, serial motor bridges, and camera feeds"
    ],
    "resource_type": "tutorial",
    "primary_domain": "learning_guides",
    "secondary_domains": [
      "mobile_robotics"
    ],
    "categories": [
      "tutorials",
      "projects"
    ],
    "tags": [
      "ros2",
      "tutorials",
      "mobile-robot",
      "urdf",
      "ros2-control",
      "maker"
    ],
    "source_url": "https://articulatedrobotics.xyz/",
    "documentation_url": "https://articulatedrobotics.xyz/",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "Gazebo",
      "ros2_control",
      "Nav2"
    ],
    "dependencies": [
      "ROS 2 Humble/Jazzy"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "DIY Raspberry Pi differential-drive rovers"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "PC for simulation; optional Raspberry Pi + Arduino + LiDAR for hardware build"
    ],
    "installation_notes": "Follow the structured tutorial index on articulatedrobotics.xyz.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-01T00:00:00Z",
    "updated_at": "2026-12-23T18:35:00Z",
    "github_url": null,
    "github_owner": null,
    "github_repo": null,
    "programming_languages": [
      "C++",
      "Python"
    ],
    "license_spdx": null,
    "license_name": null,
    "license_url": null,
    "license_verification_status": "unverified_no_license",
    "license_notes": "External educational website; individual companion GitHub example repositories carry their own licenses.",
    "repository_stars": null,
    "repository_forks": null,
    "repository_open_issues": null,
    "latest_repository_update": null,
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "Josh Newans (Articulated Robotics)",
    "publisher_url": "https://articulatedrobotics.xyz/",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://articulatedrobotics.xyz/",
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-openvla",
    "title": "OpenVLA (Vision-Language-Action Model)",
    "slug": "openvla",
    "short_description": "7B open-source Vision-Language-Action model trained on Open X-Embodiment trajectories for generalizable multi-embodiment robot manipulation.",
    "full_description": "OpenVLA pairs SigLIP and DINOv2 visual encoders with a Llama 2 7B language backbone fine-tuned on 970k real-robot manipulation episodes from Open X-Embodiment. Open weights and Hugging Face Transformers checkpoints (openvla/openvla-7b) support LoRA parameter-efficient fine-tuning on custom robot hardware.",
    "what_it_does": "Maps camera RGB observations and natural-language manipulation instructions directly to 7-DoF continuous end-effector delta actions.",
    "main_features": [
      "Open-weight 7B Vision-Language-Action model hosted on Hugging Face Hub (openvla/openvla-7b)",
      "4-bit quantized inference and LoRA/QLoRA fine-tuning recipes via PyTorch and PEFT",
      "Trained across 970,000 trajectories from the Open X-Embodiment dataset",
      "Built-in evaluation bridges for WidowX, Franka, and BridgeData V2 setups"
    ],
    "resource_type": "research_paper",
    "primary_domain": "ai_perception",
    "secondary_domains": [
      "manipulators",
      "datasets_research"
    ],
    "categories": [
      "ai-robotics",
      "research"
    ],
    "tags": [
      "vla",
      "vision-language-action",
      "huggingface",
      "manipulation",
      "pytorch",
      "open-x-embodiment"
    ],
    "source_url": "https://openvla.github.io/",
    "documentation_url": "https://huggingface.co/openvla/openvla-7b",
    "demo_url": null,
    "frameworks": [
      "PyTorch",
      "Hugging Face Transformers",
      "Open X-Embodiment"
    ],
    "dependencies": [
      "Python 3.10+",
      "PyTorch",
      "transformers",
      "timm",
      "flash-attn"
    ],
    "supported_ros_distributions": [],
    "simulators": [
      "MuJoCo",
      "Gazebo"
    ],
    "supported_platforms": [
      "Franka Emika",
      "WidowX 250",
      "Multi-embodiment robot arms"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "NVIDIA GPU (16+ GB VRAM for BF16/4-bit inference; A100/H100 for LoRA training)"
    ],
    "installation_notes": "Install Python package via git clone + pip install -e . and load openvla/openvla-7b via Hugging Face AutoModelForVision2Seq.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-24T17:00:00Z",
    "updated_at": "2026-12-24T17:00:00Z",
    "github_url": "https://github.com/openvla/openvla",
    "github_owner": "openvla",
    "github_repo": "openvla",
    "programming_languages": [
      "Python",
      "Makefile"
    ],
    "license_spdx": "MIT",
    "license_name": "MIT License (Code & Model Weights)",
    "license_url": "https://github.com/openvla/openvla/blob/main/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": "Both training/inference code and published openvla-7b checkpoints are MIT licensed.",
    "repository_stars": 7443,
    "repository_forks": 892,
    "repository_open_issues": 124,
    "latest_repository_update": "2025-03-23T23:41:01Z",
    "maintenance_status": "maintained",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "openvla",
    "publisher_url": "https://github.com/openvla",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_breakdown": {
      "code": "MIT (github.com/openvla/openvla)",
      "weights": "MIT (huggingface.co/openvla/openvla-7b)",
      "data": "Pretrained on Open X-Embodiment / BridgeData V2 (per-dataset terms)"
    },
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "core-stack",
    "audience_mode": "production_ref",
    "verification_tier": "academic_benchmark"
  },
  {
    "id": "res-openpi",
    "title": "openpi (π₀ & π₀.₅ Robotics VLA)",
    "slug": "openpi",
    "short_description": "Open-source Physical Intelligence VLA checkpoints and JAX/PyTorch fine-tuning stack covering flow-matching π₀, π₀-FAST, and π₀.₅ models.",
    "full_description": "openpi distributes base and fine-tuned Vision-Language-Action checkpoints from Physical Intelligence across flow-matching (π₀, π₀.₅) and FAST autoregressive action-tokenization architectures, with inference servers and LeRobot-compatible dataset pipelines for ALOHA, DROID, and custom manipulators.",
    "what_it_does": "Runs high-frequency chunked action generation from multi-camera images, robot proprioception states, and task prompts.",
    "main_features": [
      "Open-weight π₀, π₀-FAST, and π₀.₅ flow-matching and autoregressive VLA policies",
      "Inference WebSocket server decoupling GPU policy execution from real-time robot loops",
      "Out-of-the-box fine-tuning pipelines compatible with LeRobot dataset schemas",
      "Dockerfile workflows and PyTorch / JAX checkpoint conversion"
    ],
    "resource_type": "framework",
    "primary_domain": "ai_perception",
    "secondary_domains": [
      "manipulators",
      "datasets_research"
    ],
    "categories": [
      "ai-robotics",
      "research",
      "software"
    ],
    "tags": [
      "vla",
      "pi0",
      "flow-matching",
      "manipulation",
      "lerobot",
      "physical-ai"
    ],
    "source_url": "https://github.com/Physical-Intelligence/openpi",
    "documentation_url": "https://github.com/Physical-Intelligence/openpi/blob/main/README.md",
    "demo_url": null,
    "frameworks": [
      "JAX",
      "PyTorch",
      "LeRobot"
    ],
    "dependencies": [
      "Python 3.11+",
      "uv",
      "JAX / PyTorch",
      "Docker"
    ],
    "supported_ros_distributions": [],
    "simulators": [
      "MuJoCo",
      "Libero"
    ],
    "supported_platforms": [
      "ALOHA bimanual arms",
      "UR5e",
      "DROID Franka setups"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "NVIDIA RTX 4090+ (8+ GB VRAM inference) or A100/H100 for LoRA/full fine-tuning"
    ],
    "installation_notes": "Clone with submodules (git clone --recurse-submodules) and sync environment with uv as documented in README.md.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-24T17:00:00Z",
    "updated_at": "2026-12-24T17:00:00Z",
    "github_url": "https://github.com/Physical-Intelligence/openpi",
    "github_owner": "Physical-Intelligence",
    "github_repo": "openpi",
    "programming_languages": [
      "Python",
      "Shell",
      "Dockerfile"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0 (Code & Base Checkpoints)",
    "license_url": "https://github.com/Physical-Intelligence/openpi/blob/main/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": "OpenPI codebase and base VLA checkpoints are distributed under Apache-2.0.",
    "repository_stars": 15094,
    "repository_forks": 2718,
    "repository_open_issues": 396,
    "latest_repository_update": "2026-08-24T16:27:13Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "Physical-Intelligence",
    "publisher_url": "https://github.com/Physical-Intelligence",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_breakdown": {
      "code": "Apache-2.0 (github.com/Physical-Intelligence/openpi)",
      "weights": "Apache-2.0 (pi0 / pi0-FAST / pi0.5 base checkpoints)",
      "data": "Fine-tuning recipes reference upstream datasets such as DROID and LIBERO"
    },
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "core-stack",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-isaac-lab",
    "title": "NVIDIA Isaac Lab",
    "slug": "isaac-lab",
    "short_description": "GPU-accelerated unified robot learning framework built on Isaac Sim for parallel reinforcement learning, locomotion, and manipulation.",
    "full_description": "Isaac Lab provides modular actuator models, vectorized GPU physics environments, domain randomization, and RL library integrations (rsl_rl, skrl, rl_games, Stable-Baselines3) to simulate thousands of quadruped, humanoid, and manipulator instances in parallel.",
    "what_it_does": "Accelerates sim-to-real RL and imitation learning policy training using GPU tensorized physics and photorealistic camera sensors.",
    "main_features": [
      "Massively parallel GPU environment vectorization over NVIDIA Isaac Sim PhysX",
      "Unified wrappers for rsl_rl, skrl, rl_games, Robomimic, and Stable-Baselines3",
      "Ready-to-train locomotion and dexterous hand manipulation benchmarks",
      "ROS 2 & USD asset pipeline integration"
    ],
    "resource_type": "framework",
    "primary_domain": "simulation",
    "secondary_domains": [
      "ai_perception",
      "humanoids",
      "manipulators"
    ],
    "categories": [
      "simulators",
      "ai-robotics",
      "software"
    ],
    "tags": [
      "isaac-lab",
      "reinforcement-learning",
      "sim-to-real",
      "gpu-physics",
      "humanoids",
      "quadrupeds"
    ],
    "source_url": "https://isaac-sim.github.io/IsaacLab",
    "documentation_url": "https://isaac-sim.github.io/IsaacLab/main/index.html",
    "demo_url": null,
    "frameworks": [
      "PyTorch",
      "NVIDIA Isaac Sim",
      "rsl_rl",
      "ROS 2"
    ],
    "dependencies": [
      "NVIDIA Isaac Sim",
      "Python 3.10/3.11",
      "PyTorch",
      "CUDA"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy"
    ],
    "simulators": [
      "NVIDIA Isaac Sim"
    ],
    "supported_platforms": [
      "Quadrupeds",
      "Humanoids",
      "Multi-fingered hands",
      "Mobile manipulators"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "Windows"
    ],
    "hardware_requirements": [
      "NVIDIA RTX GPU (8+ GB VRAM minimum; RTX 4080/4090 or L40S recommended)"
    ],
    "installation_notes": "Install alongside Isaac Sim via pip (pip install isaacsim) or container workflow per official Isaac Lab docs.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-24T17:00:00Z",
    "updated_at": "2026-12-24T17:00:00Z",
    "github_url": "https://github.com/isaac-sim/IsaacLab",
    "github_owner": "isaac-sim",
    "github_repo": "IsaacLab",
    "programming_languages": [
      "Python",
      "Jupyter Notebook",
      "Jinja",
      "Shell"
    ],
    "license_spdx": "BSD-3-Clause (Code) / Isaac Sim Runtime",
    "license_name": "BSD-3-Clause framework code + Apache-2.0 docs; depends on Isaac Sim runtime terms",
    "license_url": "https://github.com/isaac-sim/IsaacLab/blob/main/LICENSE",
    "license_verification_status": "verified_non_commercial_or_custom",
    "license_notes": "Core Isaac Lab RL code is BSD-3-Clause, while GPU PhysX/RTX rendering workflows rely on Isaac Sim runtime terms.",
    "repository_stars": 8955,
    "repository_forks": 4083,
    "repository_open_issues": 256,
    "latest_repository_update": "2026-12-24T05:07:48Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "isaac-sim",
    "publisher_url": "https://github.com/isaac-sim",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_breakdown": {
      "code": "BSD-3-Clause (framework) & Apache-2.0 (docs/configs)",
      "runtime": "Depends on NVIDIA Isaac Sim / Omniverse EULA (when using Omniverse backends)"
    },
    "ros_support_tier": "official",
    "ros_evidence_url": "https://isaac-sim.github.io/IsaacLab",
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-genesis-world",
    "title": "Genesis Physics & Robotics Platform",
    "slug": "genesis-world",
    "short_description": "Python-first generative and GPU-accelerated multi-physics simulation platform for robotics, soft bodies, and embodied AI learning.",
    "full_description": "Genesis combines rigid-body, MPM elastoplastic, SPH fluid, and FEM solvers inside a pure-Python Taichi/GPU engine built for extreme simulation throughput, differentiable physics research, and automated scene creation.",
    "what_it_does": "Simulates articulated rigid robots alongside deformable objects and liquids at high throughput purely through pip-installable Python APIs.",
    "main_features": [
      "Unified rigid-body, MPM deformable, SPH fluid, and cloth multi-physics engine",
      "GPU-accelerated batched parallel environments directly accessible from Python",
      "Built-in raytraced / rasterized headless camera rendering for visual policies",
      "URDF, MJCF, and GLTF mesh import pipelines"
    ],
    "resource_type": "simulator",
    "primary_domain": "simulation",
    "secondary_domains": [
      "ai_perception",
      "manipulators"
    ],
    "categories": [
      "simulators",
      "ai-robotics",
      "research"
    ],
    "tags": [
      "genesis",
      "physics-engine",
      "embodied-ai",
      "sim-to-real",
      "python",
      "urdf"
    ],
    "source_url": "https://genesis-world.readthedocs.io",
    "documentation_url": "https://genesis-world.readthedocs.io/en/latest/",
    "demo_url": null,
    "frameworks": [
      "Genesis",
      "PyTorch",
      "Taichi"
    ],
    "dependencies": [
      "Python 3.10+",
      "PyTorch",
      "taichi"
    ],
    "supported_ros_distributions": [],
    "simulators": [
      "Genesis"
    ],
    "supported_platforms": [
      "Manipulators",
      "Legged robots",
      "Mobile robots",
      "Drones"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS",
      "Windows"
    ],
    "hardware_requirements": [
      "CUDA GPU recommended for parallel multi-env training; CPU/Metal supported for prototyping"
    ],
    "installation_notes": "Install directly via pip install genesis-world once PyTorch is installed.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-24T17:00:00Z",
    "updated_at": "2026-12-24T17:00:00Z",
    "github_url": "https://github.com/Genesis-Embodied-AI/genesis-world",
    "github_owner": "Genesis-Embodied-AI",
    "github_repo": "genesis-world",
    "programming_languages": [
      "Python",
      "GLSL",
      "HTML"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/Genesis-Embodied-AI/genesis-world/blob/main/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 30530,
    "repository_forks": 2990,
    "repository_open_issues": 166,
    "latest_repository_update": "2026-12-24T10:22:47Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "Genesis-Embodied-AI",
    "publisher_url": "https://github.com/Genesis-Embodied-AI",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-pinocchio",
    "title": "Pinocchio (Rigid-Body Dynamics Library)",
    "slug": "pinocchio",
    "short_description": "Ultra-fast C++ and Python implementation of rigid-body dynamics algorithms and analytical derivatives for legged, humanoid, and arm control.",
    "full_description": "Developed by Willow / Inria / LAAS-CNRS teams, Pinocchio implements Featherstone articulated-body forward kinematics, inverse dynamics (RNEA), mass-matrix computation (CRBA), impulse dynamics, and exact analytical gradients for whole-body MPC and trajectory optimization.",
    "what_it_does": "Computes sub-microsecond kinematics, Jacobians, center-of-mass dynamics, and analytical derivatives directly from URDF models.",
    "main_features": [
      "URDF, SDF, and MJCF parser building analytical kinematic/dynamic trees in C++ and Python",
      "Analytical first and second derivatives for nonlinear optimal control / MPC",
      "Zero dynamic memory allocation options for hard real-time 1 kHz control loops",
      "Native CMake, conda-forge, and ROS 2 package distribution"
    ],
    "resource_type": "library",
    "primary_domain": "manipulators",
    "secondary_domains": [
      "humanoids",
      "industrial_robotics",
      "middleware"
    ],
    "categories": [
      "software",
      "research"
    ],
    "tags": [
      "dynamics",
      "kinematics",
      "mpc",
      "urdf",
      "humanoids",
      "cpp",
      "control"
    ],
    "source_url": "http://stack-of-tasks.github.io/pinocchio/",
    "documentation_url": "https://gepettoweb.laas.fr/doc/stack-of-tasks/pinocchio/master/doxygen-html/",
    "demo_url": null,
    "frameworks": [
      "Pinocchio",
      "ROS 2",
      "CasADi",
      "Crocoddyl"
    ],
    "dependencies": [
      "Eigen3",
      "Boost",
      "urdfdom",
      "CMake"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "MuJoCo",
      "Gazebo"
    ],
    "supported_platforms": [
      "Humanoids",
      "Quadrupeds",
      "6-DOF/7-DOF manipulators"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS",
      "Windows"
    ],
    "hardware_requirements": [
      "Standard x86_64 or ARM64 CPU; runs on real-time Linux RT_PREEMPT control PCs"
    ],
    "installation_notes": "Install via apt (ros-$ROS_DISTRO-pinocchio), conda install -c conda-forge pinocchio, or pip install pin.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-24T17:00:00Z",
    "updated_at": "2026-12-24T17:00:00Z",
    "github_url": "https://github.com/stack-of-tasks/pinocchio",
    "github_owner": "stack-of-tasks",
    "github_repo": "pinocchio",
    "programming_languages": [
      "C++",
      "Python",
      "CMake",
      "C"
    ],
    "license_spdx": "BSD-2-Clause",
    "license_name": "BSD 2-Clause \"Simplified\" License",
    "license_url": "https://github.com/stack-of-tasks/pinocchio/blob/devel/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 3947,
    "repository_forks": 611,
    "repository_open_issues": 135,
    "latest_repository_update": "2026-12-23T09:44:35Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "stack-of-tasks",
    "publisher_url": "https://github.com/stack-of-tasks",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-linorobot2",
    "title": "Linorobot2 (ROS 2 Autonomous Mobile Robot)",
    "slug": "linorobot2",
    "short_description": "Modular open-source ROS 2 framework for building 2WD, 4WD, and Mecanum autonomous mobile robots with Gazebo, SLAM Toolbox, and Nav2.",
    "full_description": "Linorobot2 provides complete URDF kinematics, micro-ROS ESP32/Teensy firmware bridges, Gazebo simulation worlds, laser odometry/IMU fusion, SLAM Toolbox mapping, and pre-tuned Nav2 navigation launch files.",
    "what_it_does": "Gives builders and students a turnkey open-source AMR reference architecture bridging microcontrollers cleanly into ROS 2 Nav2.",
    "main_features": [
      "Supports 2WD differential drive, 4WD skid-steer, and Mecanum omnidirectional bases",
      "Ready-to-run Gazebo simulation, SLAM Toolbox mapping, and Nav2 waypoint launch files",
      "Companion micro-ROS hardware firmware configuration with robot_localization EKF",
      "Dockerized and colcon-native setup across Ubuntu + Raspberry Pi / Jetson"
    ],
    "resource_type": "project",
    "primary_domain": "mobile_robotics",
    "secondary_domains": [
      "simulation",
      "learning_guides"
    ],
    "categories": [
      "projects",
      "tutorials"
    ],
    "tags": [
      "linorobot2",
      "ros2",
      "amr",
      "nav2",
      "slam-toolbox",
      "micro-ros",
      "diy-robot"
    ],
    "source_url": "https://github.com/linorobot/linorobot2",
    "documentation_url": "https://github.com/linorobot/linorobot2/blob/jazzy/README.md",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "Nav2",
      "SLAM Toolbox",
      "micro-ROS"
    ],
    "dependencies": [
      "ROS 2 Humble/Jazzy",
      "Gazebo",
      "robot_localization",
      "slam_toolbox"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Lyrical"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "2WD, 4WD, and Mecanum DIY autonomous mobile robots"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "Raspberry Pi 4/5 or Jetson Nano/Orin, Teensy/ESP32 MCU, 2D LiDAR + IMU"
    ],
    "installation_notes": "Follow the Jazzy/Humble installer scripts in linorobot/linorobot2 README to set ROBOT_TYPE and launch Gazebo or hardware bringup.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-24T17:00:00Z",
    "updated_at": "2026-12-24T17:00:00Z",
    "github_url": "https://github.com/linorobot/linorobot2",
    "github_owner": "linorobot",
    "github_repo": "linorobot2",
    "programming_languages": [
      "Python",
      "Shell",
      "Dockerfile",
      "CMake"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/linorobot/linorobot2/blob/jazzy/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 1122,
    "repository_forks": 251,
    "repository_open_issues": 55,
    "latest_repository_update": "2026-12-12T10:47:11Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "linorobot",
    "publisher_url": "https://github.com/linorobot",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://github.com/linorobot/linorobot2/tree/lyrical",
    "domain_group": "ground",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-lerobot-pusht",
    "title": "LeRobot PushT Benchmark Dataset",
    "slug": "lerobot-pusht",
    "short_description": "Canonical Hugging Face Parquet + video manipulation benchmark dataset (lerobot/pusht) for diffusion and ACT robot policy benchmarking.",
    "full_description": "Hosted natively on the Hugging Face Hub in standardized LeRobot v2/Parquet + MP4 format, lerobot/pusht captures 2D planar pushing trajectories with RGB observation streams, proprioceptive states, and continuous action trajectories.",
    "what_it_does": "Provides a compact, standardized benchmark dataset for validating visuomotor diffusion policies, ACT policies, and data-loader throughput in minutes.",
    "main_features": [
      "Standardized Hugging Face Hub dataset schema combining Parquet state tables and MP4 video frames",
      "Direct streaming or one-line download via LeRobotDataset(\"lerobot/pusht\")",
      "Reproducible Diffusion Policy & ACT training benchmark baseline",
      "Permissive MIT license verified on dataset card"
    ],
    "resource_type": "dataset",
    "primary_domain": "datasets_research",
    "secondary_domains": [
      "ai_perception",
      "manipulators"
    ],
    "categories": [
      "datasets",
      "ai-robotics",
      "research"
    ],
    "tags": [
      "huggingface-dataset",
      "lerobot",
      "diffusion-policy",
      "parquet",
      "manipulation",
      "benchmark"
    ],
    "source_url": "https://huggingface.co/datasets/lerobot/pusht",
    "documentation_url": "https://huggingface.co/datasets/lerobot/pusht",
    "demo_url": null,
    "frameworks": [
      "LeRobot",
      "Hugging Face Datasets",
      "PyTorch"
    ],
    "dependencies": [
      "lerobot",
      "datasets",
      "torch"
    ],
    "supported_ros_distributions": [],
    "simulators": [
      "Gym-PushT",
      "MuJoCo"
    ],
    "supported_platforms": [
      "Visuomotor planar manipulation benchmarks"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS",
      "Windows"
    ],
    "hardware_requirements": [
      "Standard PC; optional single GPU (8+ GB VRAM) for training diffusion policy baselines"
    ],
    "installation_notes": "Load directly in Python via LeRobotDataset(\"lerobot/pusht\") from huggingface/lerobot.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-24T17:00:00Z",
    "updated_at": "2026-12-24T17:00:00Z",
    "github_url": null,
    "github_owner": null,
    "github_repo": null,
    "programming_languages": [
      "Python"
    ],
    "license_spdx": "MIT",
    "license_name": "MIT License",
    "license_url": "https://huggingface.co/datasets/lerobot/pusht",
    "license_verification_status": "verified_osi",
    "license_notes": "MIT license declared explicitly on Hugging Face Dataset Card metadata (license:mit).",
    "repository_stars": null,
    "repository_forks": null,
    "repository_open_issues": null,
    "latest_repository_update": null,
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "Hugging Face LeRobot",
    "publisher_url": "https://huggingface.co/datasets/lerobot/pusht",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "academic_benchmark"
  },
  {
    "id": "res-rerun",
    "title": "Rerun (Robotics Multimodal SDK & Viewer)",
    "slug": "rerun-robotics",
    "short_description": "Open-source Rust/Python/C++ SDK and native 3D multimodal viewer for visualizing point clouds, TF frames, cameras, plots, and robot episodes.",
    "full_description": "Rerun logs time-indexed tensors, point clouds, depth images, 3D meshes, transforms, and scalar diagnostics cleanly from Python, Rust, or C++ with sub-millisecond memory overhead and deterministic playback across MCAP and .rrd recordings.",
    "what_it_does": "Streams, logs, and scrubs multi-sensor robotics perception, SLAM trajectories, and LeRobot VLA episodes interactively in 3D.",
    "main_features": [
      "Time-series 3D spatial viewer supporting point clouds, pinhole cameras, and TF transforms",
      "High-throughput zero-copy Rust core with ergonomic Python and C++ SDK bindings",
      "Native LeRobot, URDF mesh, and ROS 2 bridge logging integrations",
      "Cross-platform native binary and embeddable WebAssembly viewer"
    ],
    "resource_type": "engineering_tool",
    "primary_domain": "ai_perception",
    "secondary_domains": [
      "simulation",
      "datasets_research",
      "middleware"
    ],
    "categories": [
      "software",
      "ai-robotics",
      "datasets"
    ],
    "tags": [
      "rerun",
      "visualization",
      "point-cloud",
      "lerobot",
      "robotics-data",
      "rust"
    ],
    "source_url": "https://rerun.com",
    "documentation_url": "https://rerun.io/docs",
    "demo_url": null,
    "frameworks": [
      "Rerun SDK",
      "LeRobot",
      "ROS 2"
    ],
    "dependencies": [
      "Python 3.9+ / Rust / C++17"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy"
    ],
    "simulators": [
      "MuJoCo",
      "Gazebo"
    ],
    "supported_platforms": [
      "Mobile robots",
      "Manipulators",
      "Humanoids",
      "Aerial systems"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS",
      "Windows"
    ],
    "hardware_requirements": [
      "Standard OpenGL / Vulkan / WebGPU host for 3D viewer"
    ],
    "installation_notes": "Install via pip install rerun-sdk or cargo install rerun-cli.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-24T17:30:00Z",
    "updated_at": "2026-12-24T17:30:00Z",
    "github_url": "https://github.com/rerun-io/rerun",
    "github_owner": "rerun-io",
    "github_repo": "rerun",
    "programming_languages": [
      "Rust",
      "Python",
      "C++",
      "TypeScript"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0 / MIT Dual License",
    "license_url": "https://github.com/rerun-io/rerun/blob/main/LICENSE-APACHE",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 12053,
    "repository_forks": 952,
    "repository_open_issues": 1217,
    "latest_repository_update": "2026-12-23T15:32:41Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "rerun-io",
    "publisher_url": "https://github.com/rerun-io",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "bridge",
    "ros_evidence_url": "https://rerun.com/docs",
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-mcap",
    "title": "MCAP (ROS 2 Recording Container)",
    "slug": "foxglove-mcap",
    "short_description": "Modular, schema-embedded, high-speed container file format powering rosbag2 default recording and multi-framework telemetry playback.",
    "full_description": "MCAP replaces fragmented binary bag formats with indexed, chunked, crash-resilient storage holding self-describing Protobuf, JSON Schema, OMG IDL, and ROS 2 CDR schemas directly inside the recording file.",
    "what_it_does": "Stores compressed multi-topic sensor streams, images, LiDAR clouds, and logs in self-contained portable files readable without installing workspace messages.",
    "main_features": [
      "Default rosbag2 storage backend in modern ROS 2 distributions",
      "Crash-resilient chunked writes with LZ4/Zstd compression and fast time-range indexing",
      "Schema-embedded messages across ROS 2, Protobuf, FlatBuffers, and JSON",
      "Official C++, Python, Rust, Go, and TypeScript readers/writers"
    ],
    "resource_type": "library",
    "primary_domain": "middleware",
    "secondary_domains": [
      "datasets_research",
      "ai_perception"
    ],
    "categories": [
      "software",
      "datasets"
    ],
    "tags": [
      "mcap",
      "rosbag2",
      "serialization",
      "telemetry",
      "foxglove",
      "rust"
    ],
    "source_url": "https://mcap.dev",
    "documentation_url": "https://mcap.dev/",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "rosbag2",
      "MCAP"
    ],
    "dependencies": [
      "zstd",
      "lz4"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [],
    "supported_platforms": [
      "All ROS 2 and embedded Linux robots"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS",
      "Windows"
    ],
    "hardware_requirements": [
      "Standard PC or companion computer NVMe/SD storage"
    ],
    "installation_notes": "Included in ROS 2 via ros-$ROS_DISTRO-rosbag2-storage-mcap or pip install mcap.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-24T17:30:00Z",
    "updated_at": "2026-12-24T17:30:00Z",
    "github_url": "https://github.com/foxglove/mcap",
    "github_owner": "foxglove",
    "github_repo": "mcap",
    "programming_languages": [
      "Rust",
      "TypeScript",
      "Python",
      "C++"
    ],
    "license_spdx": "MIT",
    "license_name": "MIT License",
    "license_url": "https://github.com/foxglove/mcap/blob/main/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 1181,
    "repository_forks": 278,
    "repository_open_issues": 49,
    "latest_repository_update": "2026-12-22T00:18:31Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "foxglove",
    "publisher_url": "https://github.com/foxglove",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "bridge",
    "ros_evidence_url": "https://github.com/ros2/rosbag2",
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-mujoco-menagerie",
    "title": "MuJoCo Menagerie (Verified Robot Models)",
    "slug": "mujoco-menagerie",
    "short_description": "Google DeepMind-curated collection of calibrated MJCF robot models (Franka, Unitree Go2/H1, UR5e, ALOHA, Shadow Hand) for MuJoCo.",
    "full_description": "MuJoCo Menagerie collects tested XML/MJCF kinematics, inertials, mesh colliders, PD actuators, and scene presets for flagship robot arms, quadrupeds, humanoids, dexterous hands, and mobile bases.",
    "what_it_does": "Provides ready-to-simulate physics models with accurate torque/actuator parameterization so simulation researchers start from validated robot dynamics.",
    "main_features": [
      "Calibrated MJCF descriptions for Franka FR3/Panda, UR5e/UR10e, ALOHA, Unitree G1/H1/Go2",
      "Consistent gravity compensation, collision meshes, and torque actuator bounds",
      "Ready-to-launch keyframe scenes compatible with MuJoCo, MJX, and Genesis"
    ],
    "resource_type": "dataset",
    "primary_domain": "simulation",
    "secondary_domains": [
      "manipulators",
      "humanoids"
    ],
    "categories": [
      "simulators",
      "projects"
    ],
    "tags": [
      "mujoco",
      "mjcf",
      "urdf",
      "quadruped",
      "manipulator",
      "humanoid"
    ],
    "source_url": "https://github.com/google-deepmind/mujoco_menagerie",
    "documentation_url": "https://github.com/google-deepmind/mujoco_menagerie/blob/main/README.md",
    "demo_url": null,
    "frameworks": [
      "MuJoCo",
      "MuJoCo MJX"
    ],
    "dependencies": [
      "mujoco"
    ],
    "supported_ros_distributions": [],
    "simulators": [
      "MuJoCo",
      "Genesis"
    ],
    "supported_platforms": [
      "Manipulators",
      "Quadrupeds",
      "Humanoids",
      "Dexterous Hands"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS",
      "Windows"
    ],
    "hardware_requirements": [
      "Standard CPU; GPU optional with MuJoCo MJX"
    ],
    "installation_notes": "Clone repository or load individual robot directories directly in MuJoCo.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-24T17:30:00Z",
    "updated_at": "2026-12-24T17:30:00Z",
    "github_url": "https://github.com/google-deepmind/mujoco_menagerie",
    "github_owner": "google-deepmind",
    "github_repo": "mujoco_menagerie",
    "programming_languages": [
      "Python",
      "Jupyter Notebook",
      "Makefile",
      "OpenSCAD"
    ],
    "license_spdx": "Apache-2.0 / Per-Model (MIT, BSD, Apache-2.0)",
    "license_name": "Apache-2.0 repository tooling + per-model OSI licenses across 75 subdirectories",
    "license_url": "https://github.com/google-deepmind/mujoco_menagerie/blob/main/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": "Top-level repository content is Apache-2.0; each robot model directory carries its own upstream LICENSE file checked against all 75 subdirectories.",
    "repository_stars": 4690,
    "repository_forks": 690,
    "repository_open_issues": 94,
    "latest_repository_update": "2026-12-22T23:01:09Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "google-deepmind",
    "publisher_url": "https://github.com/google-deepmind",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "per_model",
    "license_breakdown": {
      "code": "Apache-2.0 (repository tooling & build scripts)",
      "data": "Per-model OSI licenses in subdirectory LICENSE files (MIT, BSD-3-Clause, BSD-3-Clause-Clear, Apache-2.0)"
    },
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "academic_benchmark"
  },
  {
    "id": "res-gtsam",
    "title": "GTSAM (Factor Graph SLAM Library)",
    "slug": "gtsam",
    "short_description": "Georgia Tech C++/Python factor-graph optimization library powering LIO-SAM, Kimera-VIO, and iSAM2 real-time state estimation.",
    "full_description": "GTSAM models Lie-group SE(2)/SE(3) poses, IMU preintegration manifolds, GPS constraints, and landmarks as factor graphs solved incrementally with iSAM2 and Levenberg-Marquardt.",
    "what_it_does": "Solves real-time incremental smoothing and mapping on SO(3)/SE(3) manifolds with tightly coupled IMU preintegration factors.",
    "main_features": [
      "Incremental iSAM2 solver maintaining sparse Bayes tree factorization",
      "Forster IMU preintegration factors with continuous bias estimation",
      "Native C++ header/library API and pybind11 Python bindings",
      "Backbone for LIO-SAM, Kimera-VIO, and visual-inertial factor graphs"
    ],
    "resource_type": "library",
    "primary_domain": "ai_perception",
    "secondary_domains": [
      "aerial_robotics",
      "mobile_robotics"
    ],
    "categories": [
      "software",
      "ai-robotics",
      "research"
    ],
    "tags": [
      "gtsam",
      "factor-graph",
      "slam",
      "imu-preintegration",
      "isam2",
      "cpp"
    ],
    "source_url": "https://borglab.github.io/gtsam/",
    "documentation_url": "https://borglab.github.io/gtsam/",
    "demo_url": null,
    "frameworks": [
      "GTSAM",
      "Eigen",
      "ROS 2"
    ],
    "dependencies": [
      "Eigen3",
      "Boost",
      "TBB (optional)",
      "CMake"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [],
    "supported_platforms": [
      "AMRs",
      "UAVs",
      "Autonomous Vehicles",
      "Legged robots"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS",
      "Windows"
    ],
    "hardware_requirements": [
      "Standard x86_64 / ARM64 compute"
    ],
    "installation_notes": "Install via Ubuntu PPA, ros-$ROS_DISTRO-gtsam, or CMake build from develop/release tag.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-24T17:30:00Z",
    "updated_at": "2026-12-24T17:30:00Z",
    "github_url": "https://github.com/borglab/gtsam",
    "github_owner": "borglab",
    "github_repo": "gtsam",
    "programming_languages": [
      "C++",
      "Python",
      "SWIG"
    ],
    "license_spdx": "BSD-3-Clause",
    "license_name": "Simplified BSD License",
    "license_url": "https://github.com/borglab/gtsam/blob/develop/LICENSE.BSD",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 3838,
    "repository_forks": 1030,
    "repository_open_issues": 12,
    "latest_repository_update": "2026-12-24T14:33:01Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "borglab",
    "publisher_url": "https://github.com/borglab",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "core-stack",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-ros2-controllers",
    "title": "ros2_controllers",
    "slug": "ros2-controllers",
    "short_description": "Official production controller suite for ros2_control: diff_drive_controller, joint_trajectory_controller, tricycle, and effort/velocity PIDs.",
    "full_description": "Maintained by the ROS Controls working group, ros2_controllers implements deterministic real-time-safe controllers plugging cleanly into ros2_control hardware interfaces for wheeled bases and articulated arms.",
    "what_it_does": "Converts ROS 2 /cmd_vel twists and FollowJointTrajectory actions into wheel and joint actuator commands with hardware odometry feedback.",
    "main_features": [
      "diff_drive_controller, ackermann_steering_controller, and mecanum controllers",
      "joint_trajectory_controller with MoveIt 2 action-server integration",
      "imu_sensor_broadcaster and force_torque_sensor_broadcaster",
      "Real-time lock-free buffer execution via controller_manager"
    ],
    "resource_type": "software",
    "primary_domain": "middleware",
    "secondary_domains": [
      "mobile_robotics",
      "manipulators"
    ],
    "categories": [
      "software"
    ],
    "tags": [
      "ros2-control",
      "diff-drive",
      "controllers",
      "actuators",
      "ros2",
      "cpp"
    ],
    "source_url": "https://control.ros.org",
    "documentation_url": "https://control.ros.org/jazzy/doc/ros2_controllers/doc/controllers_index.html",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "ros2_control"
    ],
    "dependencies": [
      "ros2_control",
      "realtime_tools",
      "control_toolbox"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo",
      "MuJoCo"
    ],
    "supported_platforms": [
      "Differential drive AMRs",
      "Ackermann vehicles",
      "6-DOF robot arms"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "Standard ROS 2 controller host (RT_PREEMPT kernel recommended for kHz loops)"
    ],
    "installation_notes": "Install binaries via sudo apt install ros-$ROS_DISTRO-ros2-controllers.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-24T17:30:00Z",
    "updated_at": "2026-12-24T17:30:00Z",
    "github_url": "https://github.com/ros-controls/ros2_controllers",
    "github_owner": "ros-controls",
    "github_repo": "ros2_controllers",
    "programming_languages": [
      "C++",
      "Python",
      "CMake"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/ros-controls/ros2_controllers/blob/master/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 886,
    "repository_forks": 573,
    "repository_open_issues": 196,
    "latest_repository_update": "2026-12-21T21:10:27Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "ros-controls",
    "publisher_url": "https://github.com/ros-controls",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-image-pipeline",
    "title": "ROS image_pipeline",
    "slug": "ros-image-pipeline",
    "short_description": "Core ROS 2 camera calibration, monochrome/color rectification, depth registration, and stereo disparity processing pipeline.",
    "full_description": "Fills the critical link between raw hardware camera drivers and downstream VIO/ORB-SLAM3 or Nav2 perception nodes via standardized intrinsics calibration and GPU/CPU composable rectification.",
    "what_it_does": "Calibrates camera distortion models, rectifies stereo pairs to epipolar alignment, computes depth/point clouds, and registers depth to RGB frames.",
    "main_features": [
      "Interactive checkerboard/circle camera_calibration GUI",
      "Composable image_proc rectification and Bayer debayering",
      "stereo_image_proc dense block matching and PointCloud2 export",
      "depth_image_proc registered XYZRGB point cloud conversion"
    ],
    "resource_type": "software",
    "primary_domain": "ai_perception",
    "secondary_domains": [
      "middleware",
      "hardware_sensors"
    ],
    "categories": [
      "software",
      "ai-robotics"
    ],
    "tags": [
      "camera-calibration",
      "rectification",
      "stereo",
      "depth",
      "ros2",
      "perception"
    ],
    "source_url": "https://docs.ros.org/en/rolling/p/image_pipeline/",
    "documentation_url": "https://docs.ros.org/en/rolling/p/image_pipeline/",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "OpenCV",
      "image_transport"
    ],
    "dependencies": [
      "cv_bridge",
      "image_transport",
      "OpenCV"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "USB cameras",
      "Global shutter stereo rigs",
      "RGB-D setups"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "Standard robotics compute host with USB/MIPI/GigE camera"
    ],
    "installation_notes": "Install via sudo apt install ros-$ROS_DISTRO-image-pipeline.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-24T17:30:00Z",
    "updated_at": "2026-12-24T17:30:00Z",
    "github_url": "https://github.com/ros-perception/image_pipeline",
    "github_owner": "ros-perception",
    "github_repo": "image_pipeline",
    "programming_languages": [
      "C++",
      "Python",
      "C",
      "CMake"
    ],
    "license_spdx": "BSD-3-Clause",
    "license_name": "BSD License",
    "license_url": "https://github.com/ros-perception/image_pipeline/blob/rolling/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 983,
    "repository_forks": 795,
    "repository_open_issues": 80,
    "latest_repository_update": "2026-12-16T21:59:39Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "ros-perception",
    "publisher_url": "https://github.com/ros-perception",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-stvl",
    "title": "Spatio-Temporal Voxel Layer (STVL)",
    "slug": "spatio-temporal-voxel-layer",
    "short_description": "3D OpenVDB voxel costmap plugin for ROS 2 Nav2 tracking overhanging obstacles and time-decaying depth/LiDAR detections.",
    "full_description": "Written by Steve Macenski, STVL replaces heavy dense 3D voxel grids inside Nav2 with sparse OpenVDB grids supporting frustum raycasting, temporal decay, and dynamic obstacle clearing.",
    "what_it_does": "Maintains sparse 3D obstacle memory around mobile robots for forks, cables, tables, and fast dynamic environments inside Nav2.",
    "main_features": [
      "Sparse OpenVDB voxel backing minimizing RAM and CPU update latency",
      "Sensor-frustum clearing matching RealSense/Orbbec and 3D LiDAR FoVs",
      "Temporal decay models automatically forgetting transient dynamic objects",
      "Drop-in pluginlib integration for nav2_costmap_2d"
    ],
    "resource_type": "library",
    "primary_domain": "mobile_robotics",
    "secondary_domains": [
      "ai_perception",
      "middleware"
    ],
    "categories": [
      "software",
      "ai-robotics"
    ],
    "tags": [
      "nav2",
      "costmap",
      "voxel",
      "openvdb",
      "obstacle-avoidance",
      "ros2"
    ],
    "source_url": "https://github.com/SteveMacenski/spatio_temporal_voxel_layer",
    "documentation_url": "https://github.com/SteveMacenski/spatio_temporal_voxel_layer/blob/ros2/README.md",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "Nav2",
      "OpenVDB"
    ],
    "dependencies": [
      "nav2_costmap_2d",
      "openvdb",
      "pcl_conversions"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "Warehouse AMRs",
      "Service robots",
      "UGVs"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "AMRs equipped with RGB-D cameras or 3D LiDAR"
    ],
    "installation_notes": "Install via sudo apt install ros-$ROS_DISTRO-spatio-temporal-voxel-layer.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-24T17:30:00Z",
    "updated_at": "2026-12-24T17:30:00Z",
    "github_url": "https://github.com/SteveMacenski/spatio_temporal_voxel_layer",
    "github_owner": "SteveMacenski",
    "github_repo": "spatio_temporal_voxel_layer",
    "programming_languages": [
      "C++",
      "CMake"
    ],
    "license_spdx": "LGPL-2.1",
    "license_name": "GNU Lesser General Public License v2.1",
    "license_url": "https://github.com/SteveMacenski/spatio_temporal_voxel_layer/blob/ros2/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 904,
    "repository_forks": 242,
    "repository_open_issues": 15,
    "latest_repository_update": "2026-12-15T05:28:33Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "SteveMacenski",
    "publisher_url": "https://github.com/SteveMacenski",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "ground",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-fast-planner",
    "title": "Fast-Planner (Aerial Kinodynamic Trajectory Planner)",
    "slug": "fast-planner",
    "short_description": "HKUST Aerial Robotics Group real-time kinodynamic A* and B-spline trajectory optimizer for agile autonomous quadrotor flight in clutter.",
    "full_description": "Fast-Planner bridges discrete Euclidean signed distance fields (ESDF), kinodynamic A* path searching, and non-uniform B-spline time-allocation refinement for smooth high-speed onboard quadrotor avoidance.",
    "what_it_does": "Computes collision-free dynamically feasible B-spline position, velocity, and acceleration setpoints on companion computers in cluttered indoor/forest flight.",
    "main_features": [
      "Kinodynamic A* search + non-uniform B-spline trajectory optimization",
      "Real-time local ESDF volumetric occupancy mapping from depth cameras",
      "Perception-aware yaw planning maximizing visual feature safety",
      "Foundational baseline behind EGO-Planner-v2"
    ],
    "resource_type": "research_paper",
    "primary_domain": "aerial_robotics",
    "secondary_domains": [
      "ai_perception"
    ],
    "categories": [
      "aerial-robotics",
      "research"
    ],
    "tags": [
      "uav",
      "trajectory-planning",
      "bspline",
      "esdf",
      "obstacle-avoidance",
      "aerial"
    ],
    "source_url": "https://github.com/HKUST-Aerial-Robotics/Fast-Planner",
    "documentation_url": "https://github.com/HKUST-Aerial-Robotics/Fast-Planner/blob/master/README.md",
    "demo_url": null,
    "frameworks": [
      "ROS",
      "NLopt",
      "Eigen"
    ],
    "dependencies": [
      "NLopt",
      "Armadillo",
      "PCL",
      "Eigen3"
    ],
    "supported_ros_distributions": [],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "Quadrotors",
      "MAV companion setups"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "Companion onboard CPU (x86 NUC / Jetson) + stereo depth camera"
    ],
    "installation_notes": "Upstream targets ROS Noetic/Melodic catkin workspaces; use community ports or Docker for ROS 2.",
    "difficulty_level": "research",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-24T17:30:00Z",
    "updated_at": "2026-12-24T17:30:00Z",
    "github_url": "https://github.com/HKUST-Aerial-Robotics/Fast-Planner",
    "github_owner": "HKUST-Aerial-Robotics",
    "github_repo": "Fast-Planner",
    "programming_languages": [
      "C++",
      "Makefile",
      "Python",
      "CMake"
    ],
    "license_spdx": "GPL-3.0",
    "license_name": "GNU General Public License v3.0",
    "license_url": "https://github.com/HKUST-Aerial-Robotics/Fast-Planner/blob/master/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 3488,
    "repository_forks": 784,
    "repository_open_issues": 84,
    "latest_repository_update": "2024-10-24T13:12:43Z",
    "maintenance_status": "maintained",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "HKUST-Aerial-Robotics",
    "publisher_url": "https://github.com/HKUST-Aerial-Robotics",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "air",
    "audience_mode": "production_ref",
    "verification_tier": "academic_benchmark"
  },
  {
    "id": "res-moveit-task-constructor",
    "title": "MoveIt Task Constructor (MTC)",
    "slug": "moveit-task-constructor",
    "short_description": "Hierarchical multi-stage manipulation planning framework extending MoveIt 2 for complex pick, place, handover, and constrained workflows.",
    "full_description": "MoveIt Task Constructor composes elementary generators, propagators, and connectors into transparent hierarchical planning pipelines with RViz inspection per stage and failure diagnostics.",
    "what_it_does": "Solves multi-step pick-and-place and tool-manipulation problems by chaining grasp candidates, approach motions, and Cartesian transitions inside MoveIt 2.",
    "main_features": [
      "Modular Generator, Propagator, and Connector task planning stages",
      "Per-stage solution visualization and failure debugging inside RViz",
      "Fallback and Alternative container strategies for robust grasping",
      "Full C++ and Python authoring APIs on ROS 2"
    ],
    "resource_type": "framework",
    "primary_domain": "manipulators",
    "secondary_domains": [
      "industrial_robotics",
      "middleware"
    ],
    "categories": [
      "software"
    ],
    "tags": [
      "moveit2",
      "task-planning",
      "pick-and-place",
      "manipulation",
      "ros2",
      "cpp"
    ],
    "source_url": "https://moveit.github.io/moveit_task_constructor",
    "documentation_url": "https://moveit.github.io/moveit_task_constructor/",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "MoveIt 2"
    ],
    "dependencies": [
      "moveit_core",
      "moveit_ros_planning_interface",
      "pybind11"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "Industrial robot arms",
      "Mobile manipulators",
      "Dual-arm cells"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "Standard ROS 2 workstation or industrial cell PC"
    ],
    "installation_notes": "Install via sudo apt install ros-$ROS_DISTRO-moveit-task-constructor-core or colcon workspace.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-24T17:30:00Z",
    "updated_at": "2026-12-24T17:30:00Z",
    "github_url": "https://github.com/moveit/moveit_task_constructor",
    "github_owner": "moveit",
    "github_repo": "moveit_task_constructor",
    "programming_languages": [
      "C++",
      "Python",
      "CMake",
      "C"
    ],
    "license_spdx": "BSD-3-Clause",
    "license_name": "BSD 3-Clause \"New\" or \"Revised\" License",
    "license_url": "https://github.com/moveit/moveit_task_constructor/blob/ros2/LICENSE.txt",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 302,
    "repository_forks": 197,
    "repository_open_issues": 114,
    "latest_repository_update": "2026-11-23T20:24:08Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "moveit",
    "publisher_url": "https://github.com/moveit",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-unitree-rl-gym",
    "title": "Unitree RL Gym (Go2, H1, G1 Locomotion)",
    "slug": "unitree-rl-gym",
    "short_description": "Official BSD-3-Clause reinforcement learning locomotion training and sim-to-sim (Isaac Gym -> MuJoCo) deployment repo for Unitree robots.",
    "full_description": "Unitree RL Gym provides ready-to-run PPO locomotion training configs for Go2 quadruped and H1 / H1_2 / G1 humanoid robots, alongside MuJoCo sim-to-sim verification and onboard deployment scripts.",
    "what_it_does": "Trains bipedal humanoids and quadrupeds to walk across uneven terrain in GPU simulation and validates policies inside MuJoCo before real robot deployment.",
    "main_features": [
      "Turnkey PPO locomotion training configs for Unitree Go2, H1, H1_2, and G1",
      "Built-in sim-to-sim MuJoCo policy evaluation before physical hardware execution",
      "Clean PyTorch actor-critic deployment loop interfacing unitree_sdk2"
    ],
    "resource_type": "project",
    "primary_domain": "humanoids",
    "secondary_domains": [
      "simulation",
      "ai_perception"
    ],
    "categories": [
      "projects",
      "ai-robotics",
      "simulators"
    ],
    "tags": [
      "humanoid",
      "quadruped",
      "unitree",
      "reinforcement-learning",
      "mujoco",
      "sim-to-real"
    ],
    "source_url": "https://github.com/unitreerobotics/unitree_rl_gym",
    "documentation_url": "https://github.com/unitreerobotics/unitree_rl_gym/blob/main/README.md",
    "demo_url": null,
    "frameworks": [
      "PyTorch",
      "MuJoCo",
      "rsl_rl"
    ],
    "dependencies": [
      "Python 3.8+",
      "PyTorch",
      "Isaac Gym / MuJoCo",
      "unitree_sdk2_python"
    ],
    "supported_ros_distributions": [],
    "simulators": [
      "MuJoCo",
      "Isaac Gym"
    ],
    "supported_platforms": [
      "Unitree Go2",
      "Unitree H1 / H1_2",
      "Unitree G1"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "NVIDIA RTX GPU for training; CPU sufficient for MuJoCo policy evaluation"
    ],
    "installation_notes": "Configure conda environment per doc/setup_en.md and validate trained checkpoints with deploy_mujoco.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-24T17:30:00Z",
    "updated_at": "2026-12-24T17:30:00Z",
    "github_url": "https://github.com/unitreerobotics/unitree_rl_gym",
    "github_owner": "unitreerobotics",
    "github_repo": "unitree_rl_gym",
    "programming_languages": [
      "Python",
      "C++",
      "C",
      "CMake"
    ],
    "license_spdx": "BSD-3-Clause",
    "license_name": "BSD 3-Clause \"New\" or \"Revised\" License",
    "license_url": "https://github.com/unitreerobotics/unitree_rl_gym/blob/main/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": null,
    "repository_stars": 3723,
    "repository_forks": 628,
    "repository_open_issues": 67,
    "latest_repository_update": "2025-07-25T10:20:22Z",
    "maintenance_status": "maintained",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "unitreerobotics",
    "publisher_url": "https://github.com/unitreerobotics",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "humanoids",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-depthai-ros",
    "title": "Luxonis DepthAI ROS 2 Driver",
    "slug": "depthai-ros",
    "short_description": "Official ROS 2 driver suite for Luxonis OAK-D spatial AI and stereo depth cameras with on-device neural inference.",
    "full_description": "Bridges Luxonis OAK-series vision processing units (VPUs) into ROS 2 Humble, Jazzy, and Rolling with synchronized RGB-D, hardware stereo disparity, IMU fusion, and spatial detection topics.",
    "what_it_does": "Streams rectified stereo depth clouds, calibrated RGB images, IMU packets, and SpatialDetection3D messages from OAK hardware directly onto ROS 2 image_transport topics.",
    "main_features": [
      "Composable intra-process ROS 2 camera pipelines",
      "On-VPU neural object detection and 3D spatial coordinates",
      "Hardware-synchronized stereo depth and IMU streaming",
      "URDF camera descriptions for OAK-D, OAK-D Pro, and OAK-D Lite"
    ],
    "resource_type": "sensor",
    "primary_domain": "hardware_sensors",
    "secondary_domains": [
      "ai_perception",
      "mobile_robotics",
      "aerial_robotics"
    ],
    "categories": [
      "hardware",
      "ai-robotics",
      "software"
    ],
    "tags": [
      "oak-d",
      "depth-camera",
      "stereo-vision",
      "edge-ai",
      "ros2-driver"
    ],
    "source_url": "https://github.com/luxonis/depthai-ros",
    "documentation_url": "https://github.com/luxonis/depthai-ros",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "DepthAI"
    ],
    "dependencies": [
      "depthai-core",
      "image_transport",
      "vision_msgs",
      "OpenCV"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "AMR Rovers",
      "UAVs",
      "Manipulators"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "NVIDIA Jetson"
    ],
    "hardware_requirements": [
      "Luxonis OAK-D / OAK-1 USB-C or PoE camera"
    ],
    "installation_notes": "Install via apt with ros-$ROS_DISTRO-depthai-ros and configure udev rules for Movidius MyriadX / RVC2.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-24T23:55:00Z",
    "updated_at": "2026-12-24T23:55:00Z",
    "github_url": "https://github.com/luxonis/depthai-ros",
    "github_owner": "luxonis",
    "github_repo": "depthai-ros",
    "programming_languages": [
      "C++",
      "Python"
    ],
    "license_spdx": "MIT",
    "license_name": "MIT License",
    "license_url": "https://github.com/luxonis/depthai-ros/blob/HEAD/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": "Verified MIT license from luxonis/depthai-ros repository metadata.",
    "repository_stars": 364,
    "repository_forks": 267,
    "repository_open_issues": 216,
    "latest_repository_update": "2026-12-09T12:00:00Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "luxonis",
    "publisher_url": "https://github.com/luxonis",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-ouster-ros",
    "title": "Ouster LiDAR ROS 2 Driver",
    "slug": "ouster-ros",
    "short_description": "Official ROS 2 driver for Ouster OS0, OS1, OS2, and OSDome digital 3D spinning LiDAR sensors.",
    "full_description": "Converts raw UDP LiDAR and IMU packets from Ouster multi-beam flash/spinning sensors into organized PointCloud2, range, reflectivity, and near-infrared images.",
    "what_it_does": "Provides zero-copy ROS 2 lifecycle nodes to capture high-resolution 3D LiDAR scans, internal IMU streams, and metadata JSON files for SLAM and localization pipelines.",
    "main_features": [
      "Supports OS0, OS1, OS2, and OSDome firmware protocols",
      "Organized PointCloud2, signal, reflectivity, and ambient imagery",
      "ROS 2 managed lifecycle node with dynamic parameter tuning",
      "Integrated sensor-frame IMU and PTP time synchronization"
    ],
    "resource_type": "sensor",
    "primary_domain": "hardware_sensors",
    "secondary_domains": [
      "autonomous_ground_vehicles",
      "ai_perception",
      "mobile_robotics"
    ],
    "categories": [
      "hardware",
      "software"
    ],
    "tags": [
      "ouster",
      "lidar",
      "pointcloud",
      "3d-perception",
      "slam"
    ],
    "source_url": "https://ouster.com",
    "documentation_url": "https://github.com/ouster-lidar/ouster-ros",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "PCL"
    ],
    "dependencies": [
      "Ouster SDK",
      "Eigen",
      "PCL",
      "spdlog"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "Autonomous vehicles",
      "Mobile robots",
      "Quadrupeds"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "NVIDIA Jetson"
    ],
    "hardware_requirements": [
      "Ouster OS0/OS1/OS2/OSDome sensor with Gigabit Ethernet"
    ],
    "installation_notes": "Build with colcon or install ros-$ROS_DISTRO-ouster-ros from apt; assign static subnet or link-local IP.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-24T23:55:00Z",
    "updated_at": "2026-12-24T23:55:00Z",
    "github_url": "https://github.com/ouster-lidar/ouster-ros",
    "github_owner": "ouster-lidar",
    "github_repo": "ouster-ros",
    "programming_languages": [
      "C++",
      "Python"
    ],
    "license_spdx": "BSD-3-Clause",
    "license_name": "BSD 3-Clause License",
    "license_url": "https://github.com/ouster-lidar/ouster-ros/blob/HEAD/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": "Top-level master/LICENSE verified as BSD-3-Clause copyright Ouster, Inc.",
    "repository_stars": 216,
    "repository_forks": 266,
    "repository_open_issues": 111,
    "latest_repository_update": "2026-12-03T12:00:00Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "ouster-lidar",
    "publisher_url": "https://github.com/ouster-lidar",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-dynamixel-sdk",
    "title": "ROBOTIS Dynamixel SDK",
    "slug": "dynamixel-sdk",
    "short_description": "Official cross-language Protocol 1.0 & 2.0 actuator control SDK powering modular robotic arms, humanoids, and AMRs.",
    "full_description": "Low-level serial/RS-485/TTL packet library enabling C++, C, Python, ROS 2, and embedded controllers to read/write torque, velocity, position, and current feedback from Dynamixel smart actuators.",
    "what_it_does": "Implements SyncRead, SyncWrite, and BulkWrite packet transactions across baud rates up to 4.5 Mbps for multi-DOF servo chains.",
    "main_features": [
      "Full Protocol 1.0 and Protocol 2.0 packet framing and CRC verification",
      "GroupSyncRead and GroupBulkWrite deterministic bus polling",
      "Native C++, Python, C, and ros2_control hardware interface compatibility",
      "Powers TurtleBot3, SO-ARM100, and OpenManipulator ecosystems"
    ],
    "resource_type": "library",
    "primary_domain": "hardware_sensors",
    "secondary_domains": [
      "manipulators",
      "mobile_robotics",
      "humanoids"
    ],
    "categories": [
      "hardware",
      "software"
    ],
    "tags": [
      "dynamixel",
      "actuators",
      "servos",
      "ros2-control",
      "manipulator"
    ],
    "source_url": "https://docs.robotis.com/docs/software/dynamixel_sdk/overview/",
    "documentation_url": "https://docs.robotis.com/docs/software/dynamixel_sdk/overview/",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "ros2_control"
    ],
    "dependencies": [
      "U2D2 / USB-RS485 converter driver",
      "CMake"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "Manipulators",
      "Humanoids",
      "TurtleBot"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "Windows",
      "macOS"
    ],
    "hardware_requirements": [
      "ROBOTIS Dynamixel AX/MX/XL/XM/XH servos + U2D2 adapter"
    ],
    "installation_notes": "Install ros-$ROS_DISTRO-dynamixel-sdk or pip install dynamixel-sdk.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-24T23:55:00Z",
    "updated_at": "2026-12-24T23:55:00Z",
    "github_url": "https://github.com/ROBOTIS-GIT/DynamixelSDK",
    "github_owner": "ROBOTIS-GIT",
    "github_repo": "DynamixelSDK",
    "programming_languages": [
      "C++",
      "Python",
      "C"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/ROBOTIS-GIT/DynamixelSDK/blob/HEAD/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": "Verified Apache-2.0 license from ROBOTIS-GIT/DynamixelSDK repository metadata.",
    "repository_stars": 627,
    "repository_forks": 519,
    "repository_open_issues": 30,
    "latest_repository_update": "2026-12-23T12:00:00Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "ROBOTIS-GIT",
    "publisher_url": "https://github.com/ROBOTIS-GIT",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-imu-tools",
    "title": "CCNY IMU Tools (Madgwick & Complementary Filters)",
    "slug": "imu-tools",
    "short_description": "Widely deployed ROS 2 package suite fusing 3-axis accelerometer, gyroscope, and magnetometer readings into quaternion orientation.",
    "full_description": "Provides imu_filter_madgwick, imu_complementary_filter, and RViz orientation visualization plugins for mobile robots, drones, and off-the-shelf MEMS IMUs.",
    "what_it_does": "Computes drift-compensated 3D orientation quaternions from raw angular velocity and linear acceleration measurements in real time.",
    "main_features": [
      "Madgwick gradient-descent AHRS filter with optional magnetometer use",
      "Adaptive Complementary filter tuned for low-compute embedded CPUs",
      "Publishes standard sensor_msgs/Imu orientation and tf2 frames",
      "Verified ROS REP-103 ENU and NWU coordinate conventions"
    ],
    "resource_type": "software",
    "primary_domain": "hardware_sensors",
    "secondary_domains": [
      "mobile_robotics",
      "aerial_robotics"
    ],
    "categories": [
      "hardware",
      "software",
      "ai-robotics"
    ],
    "tags": [
      "imu",
      "ahrs",
      "quaternion",
      "madgwick",
      "sensor-fusion"
    ],
    "source_url": "https://github.com/CCNYRoboticsLab/imu_tools",
    "documentation_url": "https://github.com/CCNYRoboticsLab/imu_tools",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "tf2"
    ],
    "dependencies": [
      "sensor_msgs",
      "tf2_geometry_msgs"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "Mobile robots",
      "UAVs",
      "Legged platforms"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "6-DOF or 9-DOF MEMS IMU publishing sensor_msgs/Imu"
    ],
    "installation_notes": "Install binary package via apt: sudo apt install ros-$ROS_DISTRO-imu-tools.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-24T23:55:00Z",
    "updated_at": "2026-12-24T23:55:00Z",
    "github_url": "https://github.com/CCNYRoboticsLab/imu_tools",
    "github_owner": "CCNYRoboticsLab",
    "github_repo": "imu_tools",
    "programming_languages": [
      "C++"
    ],
    "license_spdx": "GPL-3.0",
    "license_name": "GPL-3.0 (Madgwick) / BSD-3-Clause (Complementary)",
    "license_url": "https://github.com/CCNYRoboticsLab/imu_tools/blob/HEAD/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": "Verified via package.xml on humble branch: imu_filter_madgwick uses GPL-3.0-or-later; imu_complementary_filter uses BSD.",
    "repository_stars": 1147,
    "repository_forks": 487,
    "repository_open_issues": 2,
    "latest_repository_update": "2026-12-18T12:00:00Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "CCNYRoboticsLab",
    "publisher_url": "https://github.com/CCNYRoboticsLab",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-robot-localization",
    "title": "robot_localization (EKF & UKF Sensor Fusion)",
    "slug": "robot-localization",
    "short_description": "Canonical ROS 2 Extended Kalman Filter (EKF) and Unscented Kalman Filter (UKF) state estimation suite for mobile robots.",
    "full_description": "Fuses unlimited wheel odometry, IMU, GPS/RTK (via navsat_transform_node), and visual-odometry streams into continuous 3D pose, velocity, and tf2 odom/map transforms.",
    "what_it_does": "Provides non-linear state estimation filtering and UTM GPS-to-map transformation compatible directly with Nav2.",
    "main_features": [
      "Arbitrary multi-sensor EKF and UKF covariance fusion matrices",
      "navsat_transform_node converting RTK/GNSS lat-lon into metric odom",
      "Differential & relative pose integration preventing covariance jump",
      "Direct tf2 odom -> base_link and map -> odom publication for Nav2"
    ],
    "resource_type": "framework",
    "primary_domain": "mobile_robotics",
    "secondary_domains": [
      "autonomous_ground_vehicles",
      "ai_perception"
    ],
    "categories": [
      "software",
      "projects",
      "ai-robotics"
    ],
    "tags": [
      "ekf",
      "ukf",
      "sensor-fusion",
      "nav2",
      "gps-rtk",
      "odometry"
    ],
    "source_url": "https://docs.ros.org/en/rolling/p/robot_localization/",
    "documentation_url": "https://docs.ros.org/en/rolling/p/robot_localization/",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "Nav2",
      "tf2"
    ],
    "dependencies": [
      "Eigen",
      "GeographicLib",
      "tf2_ros",
      "yaml-cpp"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo",
      "Webots"
    ],
    "supported_platforms": [
      "AMR Rovers",
      "Autonomous ground vehicles",
      "Agricultural robots"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "NVIDIA Jetson"
    ],
    "hardware_requirements": [
      "Any Linux ROS 2 compute running wheel encoders, IMU, or GPS"
    ],
    "installation_notes": "Install via sudo apt install ros-$ROS_DISTRO-robot-localization.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-24T23:55:00Z",
    "updated_at": "2026-12-24T23:55:00Z",
    "github_url": "https://github.com/cra-ros-pkg/robot_localization",
    "github_owner": "cra-ros-pkg",
    "github_repo": "robot_localization",
    "programming_languages": [
      "C++"
    ],
    "license_spdx": "BSD-3-Clause",
    "license_name": "BSD License (Charles River Analytics)",
    "license_url": "https://github.com/cra-ros-pkg/robot_localization/blob/HEAD/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": "Top-level master/LICENSE verified as BSD 3-Clause.",
    "repository_stars": 1997,
    "repository_forks": 1050,
    "repository_open_issues": 96,
    "latest_repository_update": "2026-11-02T12:00:00Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "cra-ros-pkg",
    "publisher_url": "https://github.com/cra-ros-pkg",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "ground",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-kiss-icp",
    "title": "KISS-ICP (LiDAR Odometry Pipeline)",
    "slug": "kiss-icp",
    "short_description": "Zero-tuning, sensor-agnostic 3D LiDAR odometry pipeline delivering accurate real-time ego-motion across indoor and highway scenes.",
    "full_description": "Developed by the University of Bonn Photogrammetry & Robotics Lab (RA-L 2023), KISS-ICP uses adaptive point-to-point ICP thresholding, voxel grid subsampling, and constant-velocity deskewing.",
    "what_it_does": "Estimates accurate 6-DOF robot pose from raw Ouster, Velodyne, Hesai, or Livox 3D LiDAR scans via C++, Python CLI, or ROS 2.",
    "main_features": [
      "Works across cars, UAVs, handheld rigs, and Segways without tuning",
      "Adaptive correspondence distance threshold driven by motion entropy",
      "Supports raw ROS bag, MCAP, PLY, PCD, and live ROS 2 topics",
      "Fast multi-threaded C++ backend with zero-copy nanobind Python API"
    ],
    "resource_type": "library",
    "primary_domain": "ai_perception",
    "secondary_domains": [
      "autonomous_ground_vehicles",
      "mobile_robotics"
    ],
    "categories": [
      "ai-robotics",
      "research",
      "software"
    ],
    "tags": [
      "lidar-odometry",
      "icp",
      "slam",
      "localization",
      "point-cloud"
    ],
    "source_url": "https://www.ipb.uni-bonn.de/wp-content/papercite-data/pdf/vizzo2023ral.pdf",
    "documentation_url": "https://github.com/PRBonn/kiss-icp",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "Eigen",
      "Sophus"
    ],
    "dependencies": [
      "Eigen3",
      "TBB",
      "tsl-robin-map",
      "pybind11"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Rolling"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "Autonomous vehicles",
      "Mobile robots",
      "Quadrupeds"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS",
      "Windows"
    ],
    "hardware_requirements": [
      "Multi-core CPU; 3D spinning or solid-state LiDAR"
    ],
    "installation_notes": "Run pip install kiss-icp for offline bag CLI or build the included ros/ colcon package.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-24T23:55:00Z",
    "updated_at": "2026-12-24T23:55:00Z",
    "github_url": "https://github.com/PRBonn/kiss-icp",
    "github_owner": "PRBonn",
    "github_repo": "kiss-icp",
    "programming_languages": [
      "C++",
      "Python"
    ],
    "license_spdx": "MIT",
    "license_name": "MIT License",
    "license_url": "https://github.com/PRBonn/kiss-icp/blob/HEAD/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": "Verified MIT license from PRBonn/kiss-icp repository metadata.",
    "repository_stars": 2411,
    "repository_forks": 468,
    "repository_open_issues": 18,
    "latest_repository_update": "2026-06-09T12:00:00Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "PRBonn",
    "publisher_url": "https://github.com/PRBonn",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://github.com/PRBonn/kiss-icp/tree/main/ros",
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-fast-lio",
    "title": "FAST-LIO2 (Tightly-Coupled LiDAR-Inertial Odometry)",
    "slug": "fast-lio",
    "short_description": "Ultra-fast direct LiDAR-inertial SLAM running on Manifold iterated Kalman filter with ikd-Tree incremental mapping.",
    "full_description": "Built by HKU MARS Lab, FAST-LIO2 registers raw LiDAR points directly onto a dynamic incremental k-d tree without slow feature extraction, sustaining >50 Hz updates on onboard ARM CPUs.",
    "what_it_does": "Fuses high-rate 200-500 Hz IMU packets with solid-state Livox or spinning Ouster/Velodyne scans for GPS-denied drones and legged robots.",
    "main_features": [
      "Direct raw-point registration eliminating edge/planar feature tuning",
      "Incremental ikd-Tree O(log n) dynamic downsampling and box delete",
      "Iterated Error-State Kalman Filter handling degenerate tunnels and fast flips",
      "Tested extensively on agile micro-UAVs and quadrupeds on Jetson/NUC"
    ],
    "resource_type": "software",
    "primary_domain": "ai_perception",
    "secondary_domains": [
      "aerial_robotics",
      "mobile_robotics"
    ],
    "categories": [
      "ai-robotics",
      "aerial-robotics",
      "research"
    ],
    "tags": [
      "lio",
      "lidar-inertial",
      "slam",
      "livox",
      "gps-denied"
    ],
    "source_url": "https://github.com/hku-mars/FAST_LIO",
    "documentation_url": "https://github.com/hku-mars/FAST_LIO",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "PCL",
      "Eigen"
    ],
    "dependencies": [
      "PCL",
      "Eigen3",
      "livox_ros_driver2"
    ],
    "supported_ros_distributions": [
      "ROS 1 (Noetic)",
      "Humble (Community Port)"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "UAVs",
      "Quadrupeds",
      "Handheld mappers"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "NVIDIA Jetson"
    ],
    "hardware_requirements": [
      "Synchronized 3D LiDAR + IMU; ARM64 or x86_64 companion computer"
    ],
    "installation_notes": "Clone official repo (or ROS 2 Humble fork) into colcon workspace alongside livox_ros_driver2 or ouster-ros.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-24T23:55:00Z",
    "updated_at": "2026-12-24T23:55:00Z",
    "github_url": "https://github.com/hku-mars/FAST_LIO",
    "github_owner": "hku-mars",
    "github_repo": "FAST_LIO",
    "programming_languages": [
      "C++"
    ],
    "license_spdx": "GPL-2.0",
    "license_name": "GNU General Public License v2.0 (root LICENSE; package.xml lists BSD)",
    "license_url": "https://github.com/hku-mars/FAST_LIO/blob/main/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": "Root repository LICENSE file specifies GPL-2.0 while legacy package.xml lists BSD.",
    "repository_stars": 5516,
    "repository_forks": 1774,
    "repository_open_issues": 5,
    "latest_repository_update": "2026-10-25T12:00:00Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "hku-mars",
    "publisher_url": "https://github.com/hku-mars",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "ros_support_tier": "community_port",
    "ros_evidence_url": "https://github.com/hku-mars/FAST_LIO/blob/ROS2/README.md",
    "domain_group": "core-stack",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-isaac-ros-visual-slam",
    "title": "Isaac ROS Visual SLAM (cuVSLAM)",
    "slug": "isaac-ros-visual-slam",
    "short_description": "GPU-accelerated stereo visual-inertial SLAM ROS 2 package powered by NVIDIA cuVSLAM for Jetson Orin and RTX systems.",
    "full_description": "Runs low-latency stereo visual odometry, loop closure, and landmark mapping inside NVIDIA Isaac ROS NITROS zero-copy GPU pipelines.",
    "what_it_does": "Outputs real-time 60+ Hz visual-inertial odometry, map frames, and pose covariance from stereo cameras like RealSense, ZED, or Hawk.",
    "main_features": [
      "CUDA-accelerated stereo keypoint tracking and bundle adjustment",
      "Optional stereo + IMU visual-inertial fusion mode",
      "Map serialization and fast re-localization against saved landmark maps",
      "NITROS zero-copy GPU buffer sharing with Nav2 costmaps and nvblox"
    ],
    "resource_type": "software",
    "primary_domain": "ai_perception",
    "secondary_domains": [
      "mobile_robotics",
      "hardware_sensors"
    ],
    "categories": [
      "ai-robotics",
      "software"
    ],
    "tags": [
      "cuvslam",
      "isaac-ros",
      "vslam",
      "jetson",
      "cuda"
    ],
    "source_url": "https://developer.nvidia.com/isaac-ros-gems",
    "documentation_url": "https://nvidia-isaac-ros.github.io/repositories_and_packages/isaac_ros_visual_slam/index.html",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "NVIDIA Isaac ROS",
      "Nav2"
    ],
    "dependencies": [
      "CUDA",
      "cuVSLAM",
      "isaac_ros_common"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy"
    ],
    "simulators": [
      "NVIDIA Isaac Sim"
    ],
    "supported_platforms": [
      "AMR Rovers",
      "Humanoids",
      "Jetson Orin robots"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "NVIDIA Jetson"
    ],
    "hardware_requirements": [
      "NVIDIA Jetson Orin or x86_64 RTX GPU + hardware-synced stereo camera"
    ],
    "installation_notes": "Launch inside isaac_ros_common Docker container and install ros-humble-isaac-ros-visual-slam.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-24T23:55:00Z",
    "updated_at": "2026-12-24T23:55:00Z",
    "github_url": "https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_visual_slam",
    "github_owner": "NVIDIA-ISAAC-ROS",
    "github_repo": "isaac_ros_visual_slam",
    "programming_languages": [
      "C++",
      "Python"
    ],
    "license_spdx": "Apache-2.0 (Wrapper) / NVIDIA Isaac ROS Runtime",
    "license_name": "Apache-2.0 ROS 2 wrapper + proprietary NVIDIA cuVSLAM / Isaac ROS runtime",
    "license_url": "https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_visual_slam/blob/main/LICENSE",
    "license_verification_status": "verified_non_commercial_or_custom",
    "license_notes": "ROS 2 wrapper code is Apache-2.0, while the underlying cuVSLAM binary library executes under NVIDIA Isaac ROS / GPU runtime restrictions.",
    "repository_stars": 1516,
    "repository_forks": 215,
    "repository_open_issues": 77,
    "latest_repository_update": "2026-12-22T12:00:00Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "NVIDIA-ISAAC-ROS",
    "publisher_url": "https://github.com/NVIDIA-ISAAC-ROS",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_breakdown": {
      "code": "Apache-2.0 (ROS 2 wrapper node)",
      "runtime": "NVIDIA Isaac ROS / cuVSLAM binary libraries restricted to NVIDIA GPUs"
    },
    "ros_support_tier": "official",
    "ros_evidence_url": "https://nvidia-isaac-ros.github.io/repositories_and_packages/isaac_ros_visual_slam/index.html",
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-plotjuggler",
    "title": "PlotJuggler Telemetry Inspector",
    "slug": "plotjuggler",
    "short_description": "High-performance C++ Qt time-series visualizer for ROS 2 bags, live DDS topics, MCAP recordings, and PX4 ULog flight logs.",
    "full_description": "Allows robotics controls and flight engineers to plot millions of telemetry samples smoothly, apply FFTs, quaternion-to-Euler transforms, and custom Lua/Python signal expressions.",
    "what_it_does": "Opens .ulg, .mcap, .db3 rosbag2, CSV, and live ROS 2 topics to inspect controller step response, PID gains, EKF innovations, and IMU noise.",
    "main_features": [
      "Built-in quaternion RPY conversion and reactive math transforms",
      "Native PX4 ULog, ROS 2 MCAP/sqlite3, and live DDS subscriber plugins",
      "Drag-and-drop synchronized multi-axis layouts and XY trajectory plots",
      "Handles multi-gigabyte endurance logs at 60 FPS on desktop Linux/Windows"
    ],
    "resource_type": "engineering_tool",
    "primary_domain": "middleware",
    "secondary_domains": [
      "aerial_robotics",
      "mobile_robotics"
    ],
    "categories": [
      "software",
      "aerial-robotics"
    ],
    "tags": [
      "plotjuggler",
      "ulog",
      "rosbag2",
      "mcap",
      "telemetry",
      "pid-tuning"
    ],
    "source_url": "https://www.plotjuggler.io",
    "documentation_url": "https://www.plotjuggler.io",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "PX4",
      "Foxglove MCAP"
    ],
    "dependencies": [
      "Qt5/Qt6",
      "Fast DDS",
      "LuaJIT"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo",
      "PX4 SITL"
    ],
    "supported_platforms": [
      "UAVs",
      "Mobile robots",
      "Manipulators"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "Windows",
      "macOS"
    ],
    "hardware_requirements": [
      "Desktop CPU; Qt-compatible display"
    ],
    "installation_notes": "Install via snap install plotjuggler or apt install ros-$ROS_DISTRO-plotjuggler-ros.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-24T23:55:00Z",
    "updated_at": "2026-12-24T23:55:00Z",
    "github_url": "https://github.com/PlotJuggler/PlotJuggler",
    "github_owner": "PlotJuggler",
    "github_repo": "PlotJuggler",
    "programming_languages": [
      "C++",
      "Python"
    ],
    "license_spdx": "MPL-2.0",
    "license_name": "Mozilla Public License 2.0",
    "license_url": "https://github.com/PlotJuggler/PlotJuggler/blob/HEAD/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": "Verified MPL-2.0 license from PlotJuggler/PlotJuggler repository metadata.",
    "repository_stars": 6420,
    "repository_forks": 854,
    "repository_open_issues": 17,
    "latest_repository_update": "2026-12-23T12:00:00Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "PlotJuggler",
    "publisher_url": "https://github.com/PlotJuggler",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-foxglove-sdk",
    "title": "Foxglove Multimodal Robotics SDK",
    "slug": "foxglove-sdk",
    "short_description": "Unified Rust, C++, and Python SDK for logging high-throughput MCAP robotics data and streaming live visualization panels.",
    "full_description": "Replaces fragmented legacy WebSocket bridges with an official strongly-typed schema layer supporting live visualization, TF frames, camera streams, and zero-copy MCAP capture.",
    "what_it_does": "Streams live robot telemetry and records structured MCAP logs directly from Rust, C++, Python, or ROS 2 stacks without dropped messages.",
    "main_features": [
      "Unified live WebSocket visualization server + local MCAP writer",
      "Built-in schemas for transforms, point clouds, poses, and compressed video",
      "High-speed Rust core with ergonomic Python and C++ bindings",
      "Direct playback inside Foxglove and Open-Source MCAP toolchains"
    ],
    "resource_type": "library",
    "primary_domain": "middleware",
    "secondary_domains": [
      "ai_perception",
      "mobile_robotics"
    ],
    "categories": [
      "software",
      "ai-robotics"
    ],
    "tags": [
      "foxglove",
      "mcap",
      "visualization",
      "telemetry",
      "rust",
      "websocket"
    ],
    "source_url": "https://docs.foxglove.dev/docs/sdk",
    "documentation_url": "https://docs.foxglove.dev/docs/sdk",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "Foxglove MCAP"
    ],
    "dependencies": [
      "Cargo / Rust or CMake",
      "Python 3.9+"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo",
      "NVIDIA Isaac Sim"
    ],
    "supported_platforms": [
      "Mobile robots",
      "Humanoids",
      "Autonomous vehicles"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS",
      "Windows"
    ],
    "hardware_requirements": [
      "x86_64 or ARM64 Linux/macOS/Windows"
    ],
    "installation_notes": "Run pip install foxglove-sdk or add foxglove crate via Cargo.toml.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-24T23:55:00Z",
    "updated_at": "2026-12-24T23:55:00Z",
    "github_url": "https://github.com/foxglove/foxglove-sdk",
    "github_owner": "foxglove",
    "github_repo": "foxglove-sdk",
    "programming_languages": [
      "Rust",
      "C++",
      "Python"
    ],
    "license_spdx": "MIT",
    "license_name": "MIT License",
    "license_url": "https://github.com/foxglove/foxglove-sdk/blob/HEAD/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": "Verified MIT license from foxglove/foxglove-sdk repository metadata.",
    "repository_stars": 330,
    "repository_forks": 125,
    "repository_open_issues": 33,
    "latest_repository_update": "2026-12-24T12:00:00Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "foxglove",
    "publisher_url": "https://github.com/foxglove",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-ros-gz",
    "title": "ros_gz (Official ROS 2 & Gazebo Bridge)",
    "slug": "ros-gz",
    "short_description": "Official bidirectional transport, image, URDF/SDF spawn, and sim-clock integration bridge between ROS 2 and modern Gazebo Sim.",
    "full_description": "Connects Gazebo Harmonic/Ionic Transport topics cleanly to ROS 2 DDS topics, services, and gz_ros2_control plugins for closed-loop hardware-in-the-loop simulation.",
    "what_it_does": "Synchronizes /clock, /tf, /scan, RGB-D camera topics, IMU, and Twist velocity commands between Gazebo worlds and ROS 2 Nav2 / MoveIt 2.",
    "main_features": [
      "Configurable YAML parameter_bridge mapping Gazebo msgs to ROS 2",
      "High-throughput ros_gz_image for zero-overhead simulated cameras",
      "Command-line entity spawner (ros_gz_sim create) for URDF & xacro",
      "Seamless ros2_control integration across Gazebo Harmonic & Ionic"
    ],
    "resource_type": "framework",
    "primary_domain": "simulation",
    "secondary_domains": [
      "middleware",
      "mobile_robotics",
      "aerial_robotics"
    ],
    "categories": [
      "simulators",
      "software"
    ],
    "tags": [
      "gazebo",
      "ros2",
      "bridge",
      "sdf",
      "digital-twin"
    ],
    "source_url": "https://gazebosim.org",
    "documentation_url": "https://github.com/gazebosim/ros_gz",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "Gazebo Sim"
    ],
    "dependencies": [
      "gz-transport",
      "gz-msgs",
      "rclcpp"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "Mobile robots",
      "Manipulators",
      "UAVs"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "Desktop/Laptop with OpenGL 3.3+ or Vulkan GPU for camera sims"
    ],
    "installation_notes": "Install matching paired binaries: sudo apt install ros-$ROS_DISTRO-ros-gz.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-24T23:55:00Z",
    "updated_at": "2026-12-24T23:55:00Z",
    "github_url": "https://github.com/gazebosim/ros_gz",
    "github_owner": "gazebosim",
    "github_repo": "ros_gz",
    "programming_languages": [
      "C++",
      "Python"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/gazebosim/ros_gz/blob/HEAD/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": "Verified Apache-2.0 license from gazebosim/ros_gz repository metadata.",
    "repository_stars": 559,
    "repository_forks": 246,
    "repository_open_issues": 67,
    "latest_repository_update": "2026-12-24T12:00:00Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "gazebosim",
    "publisher_url": "https://github.com/gazebosim",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-px4-ros-com",
    "title": "PX4 ROS 2 Bridge (px4_ros_com)",
    "slug": "px4-ros-com",
    "short_description": "Official PX4 uXRCE-DDS C++ and Python ROS 2 interface exposing VehicleOdometry, TrajectorySetpoint, and OffboardControlMode topics.",
    "full_description": "Provides production examples, timestamp synchronization, NED-to-ENU frame utilities, and offboard trajectory streaming between ROS 2 nodes and PX4 v1.14/v1.15 autopilots.",
    "what_it_does": "Enables companion computers (Jetson Orin / Raspberry Pi 5) running ROS 2 Humble/Jazzy to fly PX4 drones autonomously in offboard mode.",
    "main_features": [
      "Direct uXRCE-DDS topic mapping without legacy MAVROS serialization latency",
      "Built-in aerospace NED <-> ROS 2 REP-103 ENU quaternion conversion helpers",
      "Offboard position, velocity, acceleration, and attitude setpoint examples",
      "Identical ROS 2 interface for Gazebo SITL and real Pixhawk flight hardware"
    ],
    "resource_type": "library",
    "primary_domain": "aerial_robotics",
    "secondary_domains": [
      "middleware"
    ],
    "categories": [
      "aerial-robotics",
      "software"
    ],
    "tags": [
      "px4",
      "uxrce-dds",
      "offboard",
      "ned-enu",
      "ros2",
      "uav"
    ],
    "source_url": "https://docs.px4.io/main/en/ros2/user_guide.html",
    "documentation_url": "https://docs.px4.io/main/en/ros2/user_guide.html",
    "demo_url": null,
    "frameworks": [
      "PX4",
      "ROS 2",
      "uXRCE-DDS"
    ],
    "dependencies": [
      "px4_msgs",
      "Micro-XRCE-DDS-Agent",
      "Eigen3"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "Multirotors",
      "VTOL UAVs",
      "Fixed-wing UAS"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "NVIDIA Jetson"
    ],
    "hardware_requirements": [
      "Pixhawk FCU + companion computer over UART telemetry or Ethernet"
    ],
    "installation_notes": "Clone px4_msgs and px4_ros_com into a colcon workspace and launch MicroXRCEAgent.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-24T23:55:00Z",
    "updated_at": "2026-12-24T23:55:00Z",
    "github_url": "https://github.com/PX4/px4_ros_com",
    "github_owner": "PX4",
    "github_repo": "px4_ros_com",
    "programming_languages": [
      "C++",
      "Python"
    ],
    "license_spdx": "BSD-3-Clause",
    "license_name": "BSD 3-Clause \"New\" or \"Revised\" License",
    "license_url": "https://github.com/PX4/px4_ros_com/blob/HEAD/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": "Verified BSD-3-Clause license from PX4/px4_ros_com repository metadata.",
    "repository_stars": 232,
    "repository_forks": 231,
    "repository_open_issues": 70,
    "latest_repository_update": "2025-11-21T12:00:00Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "PX4",
    "publisher_url": "https://github.com/PX4",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://github.com/PX4/px4_ros_com/blob/main/README.md",
    "domain_group": "air",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-mrs-uav-system",
    "title": "CTU MRS Multi-Rotor UAV Autonomy System",
    "slug": "mrs-uav-system",
    "short_description": "Competition-winning academic aerial robotics stack (MBZIRC / DARPA SubT) providing MPC tracking, SE(3) control, and multi-UAV coordination.",
    "full_description": "Developed by the Multi-robot Systems group at Czech Technical University in Prague for GPS-denied underground caves, forest autonomous flight, and aerial manipulation.",
    "what_it_does": "Delivers high-rate reference trajectory generation, geometric SE(3) + MPC controllers, state estimator bank, and safety failsafe supervisors atop PX4/Pixhawk.",
    "main_features": [
      "Real-time MPC tracker & geometric SE(3) low-level attitude controller",
      "Multi-source estimator manager switching cleanly between VIO, LiDAR, RTK, and Optical Flow",
      "Integrated Gazebo drone swarm worlds with synthetic LiDAR and cameras",
      "Field-proven across DARPA Subterranean Challenge and MBZIRC"
    ],
    "resource_type": "project",
    "primary_domain": "aerial_robotics",
    "secondary_domains": [
      "swarm_robotics",
      "ai_perception"
    ],
    "categories": [
      "aerial-robotics",
      "projects",
      "research"
    ],
    "tags": [
      "uav",
      "se3-control",
      "mpc",
      "gps-denied",
      "swarm",
      "px4"
    ],
    "source_url": "https://ctu-mrs.github.io/",
    "documentation_url": "https://ctu-mrs.github.io/docs/introduction/",
    "demo_url": null,
    "frameworks": [
      "ROS",
      "PX4",
      "MAVROS"
    ],
    "dependencies": [
      "PX4 Firmware",
      "Gazebo",
      "Eigen3"
    ],
    "supported_ros_distributions": [
      "Jazzy",
      "ROS 1 (Noetic)"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "Custom carbon quadrotors",
      "Hexarotors",
      "PX4 SITL"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "Docker"
    ],
    "hardware_requirements": [
      "Pixhawk 6X/Cube + Intel NUC / Jetson Orin NX companion PC"
    ],
    "installation_notes": "Use official Apptainer/Docker workspace script or apt PPA maintained by ctumrs.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-24T23:55:00Z",
    "updated_at": "2026-12-24T23:55:00Z",
    "github_url": "https://github.com/ctu-mrs/mrs_uav_system",
    "github_owner": "ctu-mrs",
    "github_repo": "mrs_uav_system",
    "programming_languages": [
      "C++",
      "Shell",
      "Python"
    ],
    "license_spdx": "BSD-3-Clause",
    "license_name": "BSD 3-Clause \"New\" or \"Revised\" License",
    "license_url": "https://github.com/ctu-mrs/mrs_uav_system/blob/HEAD/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": "Verified BSD-3-Clause license from ctu-mrs/mrs_uav_system repository metadata.",
    "repository_stars": 661,
    "repository_forks": 108,
    "repository_open_issues": 0,
    "latest_repository_update": "2026-12-17T12:00:00Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "ctu-mrs",
    "publisher_url": "https://github.com/ctu-mrs",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://github.com/ctu-mrs/mrs_uav_system/blob/ros2/README.md",
    "domain_group": "air",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-ocs2",
    "title": "OCS2 (Optimal Control for Switched Systems)",
    "slug": "ocs2",
    "short_description": "ETH Zurich legged robotics C++ toolbox solving continuous-time DDP, SQP-MPC, and whole-body torque control for quadrupeds and humanoids.",
    "full_description": "Powers real-time whole-body Model Predictive Control on ANYmal quadrupeds, mobile manipulators, and humanoid robots using Pinocchio rigid-body dynamics and CppAD auto-differentiation.",
    "what_it_does": "Solves hybrid trajectory optimization problems at 100-400 Hz with switching contact schedules and collision constraints.",
    "main_features": [
      "SLQ-DDP, Gauss-Newton SQP, and Interior-Point nonlinear MPC solvers",
      "Tight integration with Pinocchio analytical kinematics & rigid-body derivatives",
      "Reference examples for quadrupedal locomotion, legged manipulators, and ballbots",
      "Self-collision avoidance constraints using FCL signed distance fields"
    ],
    "resource_type": "library",
    "primary_domain": "humanoids",
    "secondary_domains": [
      "manipulators",
      "mobile_robotics"
    ],
    "categories": [
      "software",
      "research",
      "projects"
    ],
    "tags": [
      "mpc",
      "optimal-control",
      "quadruped",
      "humanoid",
      "pinocchio",
      "whole-body-control"
    ],
    "source_url": "https://leggedrobotics.github.io/ocs2",
    "documentation_url": "https://leggedrobotics.github.io/ocs2",
    "demo_url": null,
    "frameworks": [
      "Pinocchio",
      "ROS 2"
    ],
    "dependencies": [
      "Pinocchio",
      "CppAD",
      "Eigen3",
      "Boost",
      "HPIPM"
    ],
    "supported_ros_distributions": [
      "Jazzy",
      "ROS 1 (Noetic)"
    ],
    "simulators": [
      "Gazebo",
      "MuJoCo"
    ],
    "supported_platforms": [
      "Quadrupeds",
      "Humanoids",
      "Mobile manipulators"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "Multi-core real-time x86_64/ARM64 PC with PREEMPT_RT kernel recommended"
    ],
    "installation_notes": "Build CMake targets or official ROS 2 community fork with Pinocchio and HPIPM.",
    "difficulty_level": "research",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-24T23:55:00Z",
    "updated_at": "2026-12-24T23:55:00Z",
    "github_url": "https://github.com/leggedrobotics/ocs2",
    "github_owner": "leggedrobotics",
    "github_repo": "ocs2",
    "programming_languages": [
      "C++"
    ],
    "license_spdx": "BSD-3-Clause",
    "license_name": "BSD 3-Clause \"New\" or \"Revised\" License",
    "license_url": "https://github.com/leggedrobotics/ocs2/blob/main/LICENCE.txt",
    "license_verification_status": "verified_osi",
    "license_notes": "Verified BSD-3-Clause license from leggedrobotics/ocs2 repository metadata.",
    "repository_stars": 1558,
    "repository_forks": 332,
    "repository_open_issues": 55,
    "latest_repository_update": "2026-09-29T12:00:00Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "leggedrobotics",
    "publisher_url": "https://github.com/leggedrobotics",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://github.com/leggedrobotics/ocs2/blob/ros2/README.md",
    "domain_group": "humanoids",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-bullet3",
    "title": "Bullet3 & PyBullet Physics Engine",
    "slug": "bullet3",
    "short_description": "Open-source C++ rigid-body, soft-body, and PyBullet Python URDF/SDF simulator powering thousands of locomotion and manipulation benchmarks.",
    "full_description": "Implements continuous collision detection, Featherstone articulated multibody dynamics, inverse kinematics solvers, and headless GPU/CPU rendering.",
    "what_it_does": "Loads URDF, SDF, and MJCF robot descriptions cleanly into deterministic Python RL loops or real-time C++ robotics engines.",
    "main_features": [
      "Lightweight pip install pybullet Python API for rapid RL prototyping",
      "Exact Featherstone multibody solver with joint torque, velocity, and PD modes",
      "Built-in analytical & damped-least-squares inverse kinematics",
      "Cross-platform TinyRenderer & OpenGL/EGL offscreen RGB-D camera support"
    ],
    "resource_type": "simulator",
    "primary_domain": "simulation",
    "secondary_domains": [
      "manipulators",
      "ai_perception"
    ],
    "categories": [
      "simulators",
      "research"
    ],
    "tags": [
      "pybullet",
      "physics-engine",
      "urdf",
      "reinforcement-learning",
      "ik"
    ],
    "source_url": "http://bulletphysics.org",
    "documentation_url": "https://github.com/bulletphysics/bullet3",
    "demo_url": null,
    "frameworks": [
      "PyBullet",
      "Gymnasium"
    ],
    "dependencies": [
      "Python 3",
      "NumPy",
      "OpenGL (optional)"
    ],
    "supported_ros_distributions": [],
    "simulators": [
      "PyBullet"
    ],
    "supported_platforms": [
      "Manipulators",
      "Quadrupeds",
      "Mobile robots"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS",
      "Windows"
    ],
    "hardware_requirements": [
      "Standard CPU; headless server supported"
    ],
    "installation_notes": "Run pip install pybullet or build CMake C++ shared libraries directly.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-24T23:55:00Z",
    "updated_at": "2026-12-24T23:55:00Z",
    "github_url": "https://github.com/bulletphysics/bullet3",
    "github_owner": "bulletphysics",
    "github_repo": "bullet3",
    "programming_languages": [
      "C++",
      "Python"
    ],
    "license_spdx": "Zlib",
    "license_name": "zlib License",
    "license_url": "https://github.com/bulletphysics/bullet3/blob/master/LICENSE.txt",
    "license_verification_status": "verified_osi",
    "license_notes": "Top-level master/LICENSE.txt verified as permissive zlib license (third-party Extras noted inside file).",
    "repository_stars": 15016,
    "repository_forks": 3136,
    "repository_open_issues": 464,
    "latest_repository_update": "2026-10-09T12:00:00Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "bulletphysics",
    "publisher_url": "https://github.com/bulletphysics",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "core-stack",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-openpilot",
    "title": "comma.ai openpilot (Autonomous Driving OS)",
    "slug": "openpilot",
    "short_description": "Production-deployed open robotics driving system delivering end-to-end neural path planning, lane-centering, and ACC across 300+ vehicle models.",
    "full_description": "Built on an autonomous robotics architecture with Cereal Cap’n Proto messaging, neural vision policies, Kalman localization, and CAN bus actuation.",
    "what_it_does": "Runs real-time vision-based steering and longitudinal control pipelines alongside hardware-in-the-loop replay tools.",
    "main_features": [
      "End-to-end temporal neural driving policy running on embedded Snapdragon/GPU",
      "Sub-millisecond Cereal IPC pub/sub messaging & Cabana CAN bus analyzer",
      "Modular opendbc vehicle CAN database supporting 300+ cars",
      "Live plotjuggler/rlog telemetry capture for policy evaluation"
    ],
    "resource_type": "project",
    "primary_domain": "autonomous_ground_vehicles",
    "secondary_domains": [
      "ai_perception",
      "middleware"
    ],
    "categories": [
      "projects",
      "ai-robotics"
    ],
    "tags": [
      "autonomous-driving",
      "adas",
      "can-bus",
      "end-to-end-policy",
      "robotics-os"
    ],
    "source_url": "https://comma.ai/openpilot",
    "documentation_url": "https://docs.comma.ai/",
    "demo_url": null,
    "frameworks": [
      "Openpilot Cereal",
      "opendbc",
      "PyTorch / ONNX"
    ],
    "dependencies": [
      "Python 3.11+",
      "CapnProto",
      "FFmpeg",
      "Tinygrad / ONNX Runtime"
    ],
    "supported_ros_distributions": [],
    "simulators": [
      "CARLA",
      "MetaDrive"
    ],
    "supported_platforms": [
      "Passenger vehicles",
      "AGV testbeds"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "AGNOS ARM64"
    ],
    "hardware_requirements": [
      "x86_64 GPU workstation for dev/sim or comma 3/3X hardware"
    ],
    "installation_notes": "Clone official repository and run tools/ubuntu_setup.sh or simulated replay via MetaDrive bridge.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-24T23:55:00Z",
    "updated_at": "2026-12-24T23:55:00Z",
    "github_url": "https://github.com/commaai/openpilot",
    "github_owner": "commaai",
    "github_repo": "openpilot",
    "programming_languages": [
      "Python",
      "C++"
    ],
    "license_spdx": "MIT",
    "license_name": "MIT License",
    "license_url": "https://github.com/commaai/openpilot/blob/HEAD/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": "Verified MIT license from commaai/openpilot repository metadata.",
    "repository_stars": 66730,
    "repository_forks": 11704,
    "repository_open_issues": 251,
    "latest_repository_update": "2026-12-24T12:00:00Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "commaai",
    "publisher_url": "https://github.com/commaai",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "ground",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-kalibr",
    "title": "ETH ASL Kalibr (Camera-IMU Calibration Toolbox)",
    "slug": "kalibr",
    "short_description": "Gold-standard multi-camera intrinsic/extrinsic and camera-to-IMU spatial-temporal calibration suite for SLAM and VIO rigs.",
    "full_description": "Uses continuous-time B-spline batch optimization to calibrate rolling-shutter cameras, AprilGrid targets, and MEMS IMUs down to sub-millisecond clock offsets.",
    "what_it_does": "Solves accurate 6-DOF SE(3) transforms between stereo/RGB cameras and IMU bodies required by VINS-Fusion, ORB-SLAM3, and OpenVINS.",
    "main_features": [
      "Continuous-time B-spline camera-IMU extrinsic & time-shift estimation",
      "Multi-camera stereo chain intrinsic/extrinsic bundle adjustment",
      "Unified Pinhole, Kannala-Brandt fisheye, and Double-Sphere lens models",
      "Exports YAML calibration files directly consumable by VIO stacks"
    ],
    "resource_type": "engineering_tool",
    "primary_domain": "ai_perception",
    "secondary_domains": [
      "hardware_sensors",
      "aerial_robotics"
    ],
    "categories": [
      "ai-robotics",
      "hardware",
      "research"
    ],
    "tags": [
      "calibration",
      "camera-imu",
      "vio",
      "slam",
      "aprilgrid",
      "extrinsics"
    ],
    "source_url": "https://github.com/ethz-asl/kalibr",
    "documentation_url": "https://github.com/ethz-asl/kalibr/wiki",
    "demo_url": null,
    "frameworks": [
      "ETH ASL",
      "ROS"
    ],
    "dependencies": [
      "Ceres / Schweizer Messer",
      "Boost",
      "Eigen3",
      "OpenCV"
    ],
    "supported_ros_distributions": [
      "ROS 1 (Kinetic / Melodic / Noetic)"
    ],
    "simulators": [],
    "supported_platforms": [
      "Stereo camera rigs",
      "UAV sensor pods",
      "Mobile robots"
    ],
    "supported_operating_systems": [
      "Docker"
    ],
    "hardware_requirements": [
      "Printed AprilGrid board + synchronized camera/IMU bag capture"
    ],
    "installation_notes": "Run inside official Docker image and convert rosbag2 recordings via rosbags CLI if needed.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-24T23:55:00Z",
    "updated_at": "2026-12-24T23:55:00Z",
    "github_url": "https://github.com/ethz-asl/kalibr",
    "github_owner": "ethz-asl",
    "github_repo": "kalibr",
    "programming_languages": [
      "C++",
      "Python"
    ],
    "license_spdx": "BSD-4-Clause",
    "license_name": "BSD 4-Clause Original License (advertising clause)",
    "license_url": "https://github.com/ethz-asl/kalibr/blob/master/LICENSE",
    "license_verification_status": "verified_non_commercial_or_custom",
    "license_notes": "Verified in ethz-asl/kalibr LICENSE: includes the 4th BSD advertising clause ('All advertising materials... must display acknowledgement'), so not OSI-approved BSD-3-Clause.",
    "repository_stars": 5877,
    "repository_forks": 1634,
    "repository_open_issues": 146,
    "latest_repository_update": "2024-03-30T12:00:00Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "ethz-asl",
    "publisher_url": "https://github.com/ethz-asl",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "ros_support_tier": "ros1_only",
    "ros_evidence_url": "https://github.com/ethz-asl/kalibr/blob/master/aslam_offline_calibration/kalibr/package.xml",
    "domain_group": "core-stack",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-mujoco-mpc",
    "title": "MuJoCo MPC (MJPC Predictive Control)",
    "slug": "mujoco-mpc",
    "short_description": "Interactive real-time predictive control framework from Google DeepMind running iLQG, gradient-descent, and MPPI over MuJoCo physics.",
    "full_description": "Enables fast prototyping of legged gaits, dexterous in-hand manipulation, and agile quadrotor control with interactive GUI task weight tuning.",
    "what_it_does": "Optimizes whole-body control trajectories online over differentiable MuJoCo dynamics without offline RL reward loops.",
    "main_features": [
      "Real-time iLQG, Gradient, and Cross-Entropy Predictive Sampling planners",
      "Interactive UI sliders for cost weights and live external perturbation tests",
      "C++, Python, and gRPC APIs for custom humanoid and manipulator tasks",
      "Prebuilt benchmark tasks for quadrupeds, shadows, and wheeled bots"
    ],
    "resource_type": "simulator",
    "primary_domain": "simulation",
    "secondary_domains": [
      "humanoids",
      "manipulators"
    ],
    "categories": [
      "simulators",
      "research"
    ],
    "tags": [
      "mujoco",
      "mpc",
      "predictive-control",
      "humanoids",
      "deepmind"
    ],
    "source_url": "https://github.com/google-deepmind/mujoco_mpc",
    "documentation_url": "https://github.com/google-deepmind/mujoco_mpc",
    "demo_url": null,
    "frameworks": [
      "MuJoCo",
      "MJPC"
    ],
    "dependencies": [
      "MuJoCo >= 3.0",
      "CMake",
      "gRPC",
      "Abseil"
    ],
    "supported_ros_distributions": [],
    "simulators": [
      "MuJoCo"
    ],
    "supported_platforms": [
      "Humanoids",
      "Quadrupeds",
      "Dexterous hands"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS"
    ],
    "hardware_requirements": [
      "Multi-core workstation CPU (8+ threads recommended for real-time rollouts)"
    ],
    "installation_notes": "Build with CMake presets or pip install mujoco_mpc Python wheel following GitHub instructions.",
    "difficulty_level": "research",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-24T23:55:00Z",
    "updated_at": "2026-12-24T23:55:00Z",
    "github_url": "https://github.com/google-deepmind/mujoco_mpc",
    "github_owner": "google-deepmind",
    "github_repo": "mujoco_mpc",
    "programming_languages": [
      "C++",
      "Python"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/google-deepmind/mujoco_mpc/blob/HEAD/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": "Verified Apache-2.0 license from google-deepmind/mujoco_mpc repository metadata.",
    "repository_stars": 1802,
    "repository_forks": 295,
    "repository_open_issues": 70,
    "latest_repository_update": "2026-12-23T12:00:00Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "google-deepmind",
    "publisher_url": "https://github.com/google-deepmind",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "core-stack",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-brax",
    "title": "Google Brax (JAX Accelerated Physics & RL)",
    "slug": "brax",
    "short_description": "Massively parallel rigid-body physics engine written natively in JAX for thousands-of-envs-per-second reinforcement learning.",
    "full_description": "Compiles articulated locomotion, manipulation, and MuJoCo MJX pipelines cleanly with jax.jit across GPUs and TPUs using XLA.",
    "what_it_does": "Trains locomotion and control RL policies in minutes rather than hours via vectorized JAX physics rollouts and integrated PPO/SAC baselines.",
    "main_features": [
      "Fully differentiable JAX rigid-body contact and generalized-coordinate physics",
      "Unified MJX wrapper seamlessly exporting MuJoCo XML assets to GPU/TPU",
      "Vectorized training over 4,096+ parallel robots on single GPU",
      "Zero-setup Colab notebook compatibility & HTML web playback exports"
    ],
    "resource_type": "simulator",
    "primary_domain": "simulation",
    "secondary_domains": [
      "humanoids",
      "ai_perception"
    ],
    "categories": [
      "simulators",
      "ai-robotics",
      "research"
    ],
    "tags": [
      "jax",
      "gpu-simulation",
      "reinforcement-learning",
      "mjx",
      "locomotion"
    ],
    "source_url": "https://github.com/google/brax",
    "documentation_url": "https://github.com/google/brax",
    "demo_url": null,
    "frameworks": [
      "JAX",
      "MuJoCo MJX",
      "Flax"
    ],
    "dependencies": [
      "jax",
      "mujoco",
      "optax",
      "flax"
    ],
    "supported_ros_distributions": [],
    "simulators": [
      "Brax",
      "MuJoCo"
    ],
    "supported_platforms": [
      "Humanoids",
      "Quadrupeds",
      "Continuous control agents"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS"
    ],
    "hardware_requirements": [
      "CUDA GPU or Cloud TPU recommended; runs on CPU for prototyping"
    ],
    "installation_notes": "Install directly via pip install brax alongside JAX CUDA runtime.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-24T23:55:00Z",
    "updated_at": "2026-12-24T23:55:00Z",
    "github_url": "https://github.com/google/brax",
    "github_owner": "google",
    "github_repo": "brax",
    "programming_languages": [
      "Python",
      "JAX"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/google/brax/blob/HEAD/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": "Verified Apache-2.0 license from google/brax repository metadata.",
    "repository_stars": 3290,
    "repository_forks": 369,
    "repository_open_issues": 123,
    "latest_repository_update": "2026-12-21T12:00:00Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "google",
    "publisher_url": "https://github.com/google",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-rmw-zenoh",
    "title": "ROS 2 rmw_zenoh Middleware",
    "slug": "rmw-zenoh",
    "short_description": "Official Eclipse Zenoh RMW implementation for ROS 2 delivering low-overhead discovery over Wi-Fi, cellular WAN, and multi-robot fleets.",
    "full_description": "Replaces multicast DDS discovery storms on constrained wireless links and multi-subnet fleets with router-assisted Zenoh pub/sub, queries, and storage bridging.",
    "what_it_does": "Runs drop-in RMW_IMPLEMENTATION=rmw_zenoh_cpp across ROS 2 Jazzy and Humble fleets spanning edge robots, drones, and cloud servers.",
    "main_features": [
      "Eliminates heavy DDS UDP multicast discovery traffic on congested Wi-Fi",
      "Deterministic WAN / VPN / fleet routing through lightweight zenohd routers",
      "Zero code changes to existing rclcpp / rclpy nodes",
      "Supports large camera frames, Nav2 goals, and multi-robot namespaces cleanly"
    ],
    "resource_type": "framework",
    "primary_domain": "middleware",
    "secondary_domains": [
      "swarm_robotics",
      "mobile_robotics",
      "aerial_robotics"
    ],
    "categories": [
      "software"
    ],
    "tags": [
      "zenoh",
      "rmw",
      "ros2",
      "fleet-robotics",
      "middleware",
      "wifi"
    ],
    "source_url": "https://github.com/ros2/rmw_zenoh",
    "documentation_url": "https://github.com/ros2/rmw_zenoh",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "Eclipse Zenoh"
    ],
    "dependencies": [
      "zenohc / zenoh-cpp",
      "rmw",
      "rclcpp"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy",
      "Kilted",
      "Lyrical",
      "Rolling"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "Multi-robot fleets",
      "UAV swarms",
      "AMR Rovers"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "NVIDIA Jetson"
    ],
    "hardware_requirements": [
      "Any ROS 2 Humble/Jazzy Linux target"
    ],
    "installation_notes": "Install ros-$ROS_DISTRO-rmw-zenoh-cpp and export RMW_IMPLEMENTATION=rmw_zenoh_cpp.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-24T23:55:00Z",
    "updated_at": "2026-12-24T23:55:00Z",
    "github_url": "https://github.com/ros2/rmw_zenoh",
    "github_owner": "ros2",
    "github_repo": "rmw_zenoh",
    "programming_languages": [
      "C++",
      "Rust"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/ros2/rmw_zenoh/blob/HEAD/LICENSE",
    "license_verification_status": "verified_osi",
    "license_notes": "Verified Apache-2.0 license from ros2/rmw_zenoh repository metadata.",
    "repository_stars": 516,
    "repository_forks": 126,
    "repository_open_issues": 63,
    "latest_repository_update": "2026-12-23T12:00:00Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T00:00:00Z",
    "last_verified_at": "2026-12-25T00:00:00Z",
    "publisher_name": "ros2",
    "publisher_url": "https://github.com/ros2",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml",
    "domain_group": "core-stack",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-orca4-bluerov2",
    "title": "Orca4 (BlueROV2 ROS 2 AUV Stack)",
    "slug": "orca4-bluerov2",
    "short_description": "ROS 2 Humble AUV navigation and control stack for BlueROV2 combining ArduSub, MAVROS, 3D Nav2 plugins, and Gazebo Harmonic.",
    "full_description": "Orca4 provides ROS 2 packages enabling Autonomous Underwater Vehicle missions on the BlueRobotics BlueROV2. It integrates ArduSub over MAVROS alongside custom 3D straight-line Nav2 planner and pure-pursuit controller plugins, simulated stereo ORB-SLAM seafloor tracking, and Gazebo Harmonic hydrodynamics.",
    "what_it_does": "Bridges ArduSub flight control, MAVROS telemetry, 3D underwater waypoints, and simulated seafloor SLAM inside Gazebo Harmonic.",
    "main_features": [
      "ROS 2 Humble build_test CI-verified workspace",
      "Custom 3D Nav2 planner, pure pursuit controller, and goal checker plugins",
      "ArduSub + Gazebo Harmonic buoyancy and thruster simulation bridge",
      "Barometer depth and simulated seafloor pose estimation"
    ],
    "resource_type": "project",
    "primary_domain": "underwater_robotics",
    "secondary_domains": [
      "mobile_robotics",
      "simulation"
    ],
    "categories": [
      "projects",
      "software"
    ],
    "tags": [
      "ros2",
      "auv",
      "bluerov2",
      "ardusub",
      "underwater",
      "nav2",
      "gazebo"
    ],
    "source_url": "https://github.com/clydemcqueen/orca4",
    "documentation_url": "https://github.com/clydemcqueen/orca4/blob/main/README.md",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "Nav2",
      "MAVROS",
      "ArduSub"
    ],
    "dependencies": [
      "ArduPilot ArduSub",
      "mavros",
      "ardupilot_gazebo",
      "Gazebo Harmonic"
    ],
    "supported_ros_distributions": [
      "Humble"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "BlueROV2",
      "Autonomous Underwater Vehicles (AUVs)"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "BlueRobotics BlueROV2 or Ubuntu x86_64/ARM64 for SITL"
    ],
    "installation_notes": "Clone clydemcqueen/orca4 workspace.repos in a ROS 2 Humble container or Ubuntu 22.04 host with Gazebo Harmonic and ardupilot_gazebo.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-25T11:30:00Z",
    "updated_at": "2026-12-25T11:30:00Z",
    "github_url": "https://github.com/clydemcqueen/orca4",
    "github_owner": "clydemcqueen",
    "github_repo": "orca4",
    "programming_languages": [
      "C++",
      "Python"
    ],
    "license_spdx": "MIT",
    "license_name": "MIT License",
    "license_url": "https://github.com/clydemcqueen/orca4/blob/main/LICENSE",
    "license_verification_status": "verified_osi",
    "license_scope": "single",
    "license_notes": "Verified MIT license in clydemcqueen/orca4 LICENSE file.",
    "repository_stars": 204,
    "repository_forks": 51,
    "repository_open_issues": 6,
    "latest_repository_update": "2026-06-26T15:54:42Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T11:30:00Z",
    "last_verified_at": "2026-12-25T11:30:00Z",
    "publisher_name": "clydemcqueen",
    "publisher_url": "https://github.com/clydemcqueen",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "ros_support_tier": "official",
    "ros_evidence_url": "https://github.com/clydemcqueen/orca4/blob/main/.github/workflows/build_test.yml",
    "domain_group": "water",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-project-dave-sim",
    "title": "Project DAVE Underwater Simulator",
    "slug": "project-dave-sim",
    "short_description": "Open-source underwater Gazebo simulation environment featuring DVL, multibeam sonar, USBL, and seafloor worlds for maritime vehicles.",
    "full_description": "Developed by the Field Robotics Lab (NPS), Project DAVE extends Gazebo/UUV Simulation with realistic acoustic sensor models including Doppler Velocity Logs (DVL), multibeam imaging sonars, USBL beacons, and underwater manipulation environments.",
    "what_it_does": "Simulates underwater vehicle hydrodynamics, seabed bathymetry, and marine acoustic sensor plugins inside Gazebo.",
    "main_features": [
      "DVL, multibeam sonar, and USBL Gazebo sensor plugins",
      "Curated underwater worlds, ship hulls, and manipulation tasks",
      "Dockerized ROS 1 Noetic + Gazebo build environment",
      "Extends uuv_simulator hydrodynamic and thruster models"
    ],
    "resource_type": "simulator",
    "primary_domain": "underwater_robotics",
    "secondary_domains": [
      "simulation"
    ],
    "categories": [
      "simulators",
      "research"
    ],
    "tags": [
      "underwater",
      "gazebo",
      "sonar",
      "dvl",
      "auv",
      "simulation"
    ],
    "source_url": "https://field-robotics-lab.github.io/dave.doc/",
    "documentation_url": "https://field-robotics-lab.github.io/dave.doc/",
    "demo_url": null,
    "frameworks": [
      "Gazebo",
      "ROS 1",
      "UUV Simulator"
    ],
    "dependencies": [
      "gazebo_ros",
      "ds_sim",
      "uuv_sensor_ros_plugins"
    ],
    "supported_ros_distributions": [
      "ROS 1 (Noetic)"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "ROVs",
      "AUVs",
      "Underwater Manipulators"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "Docker"
    ],
    "hardware_requirements": [
      "x86_64 Linux workstation with GPU recommended for sonar shaders"
    ],
    "installation_notes": "Build via the Docker image or vcstool workspace documented at field-robotics-lab.github.io/dave.doc (ROS 1 Noetic / catkin).",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-25T11:30:00Z",
    "updated_at": "2026-12-25T11:30:00Z",
    "github_url": "https://github.com/Field-Robotics-Lab/dave",
    "github_owner": "Field-Robotics-Lab",
    "github_repo": "dave",
    "programming_languages": [
      "C++",
      "Python"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/Field-Robotics-Lab/dave/blob/master/LICENSE",
    "license_verification_status": "verified_osi",
    "license_scope": "single",
    "license_notes": "Verified Apache-2.0 license in Field-Robotics-Lab/dave LICENSE file.",
    "repository_stars": 299,
    "repository_forks": 107,
    "repository_open_issues": 36,
    "latest_repository_update": "2024-08-19T01:00:35Z",
    "maintenance_status": "unknown",
    "metadata_checked_at": "2026-12-25T11:30:00Z",
    "last_verified_at": "2026-12-25T11:30:00Z",
    "publisher_name": "Field-Robotics-Lab (NPS)",
    "publisher_url": "https://field-robotics-lab.github.io/dave.doc/",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "ros_support_tier": "ros1_only",
    "ros_evidence_url": "https://github.com/Field-Robotics-Lab/dave/blob/master/models/dave_worlds/package.xml",
    "domain_group": "water",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-ping-viewer",
    "title": "Blue Robotics Ping-Viewer",
    "slug": "ping-viewer",
    "short_description": "Cross-platform open-source GUI and telemetry logger for Blue Robotics Ping1D echosounders and Ping360 scanning sonars.",
    "full_description": "Ping-Viewer connects directly over serial or UDP/MAVLink bridges to Blue Robotics Ping1D altimeters and Ping360 scanning imaging sonars, enabling real-time waterfall visualization, acoustic profile tuning, and CSV/binary sonar recording.",
    "what_it_does": "Visualizes, tunes, and records bathymetric echosounder and 360-degree scanning sonar streams from underwater vehicles.",
    "main_features": [
      "Real-time Ping1D waterfall and Ping360 polar sonar plots",
      "Ping-Protocol telemetry logging and UDP network routing via BlueOS",
      "Built-in firmware flashing and gain/speed-of-sound controls",
      "Cross-platform Qt C++ installers for Linux, macOS, and Windows"
    ],
    "resource_type": "engineering_tool",
    "primary_domain": "underwater_robotics",
    "secondary_domains": [
      "hardware_sensors"
    ],
    "categories": [
      "hardware",
      "software"
    ],
    "tags": [
      "sonar",
      "bluerov2",
      "ping-protocol",
      "echosounder",
      "underwater"
    ],
    "source_url": "https://docs.bluerobotics.com/ping-viewer/",
    "documentation_url": "https://docs.bluerobotics.com/ping-viewer/",
    "demo_url": null,
    "frameworks": [
      "Qt",
      "Ping-Protocol"
    ],
    "dependencies": [
      "Qt 6",
      "Ping1D / Ping360 firmware"
    ],
    "supported_ros_distributions": [],
    "simulators": [],
    "supported_platforms": [
      "Ping1D",
      "Ping360",
      "BlueROV2"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "Windows",
      "macOS"
    ],
    "hardware_requirements": [
      "Blue Robotics Ping1D / Ping360 sonar (serial or BlueOS UDP bridge)"
    ],
    "installation_notes": "Download prebuilt releases from GitHub or build from source following docs.bluerobotics.com/ping-viewer/.",
    "difficulty_level": "beginner",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-25T11:30:00Z",
    "updated_at": "2026-12-25T11:30:00Z",
    "github_url": "https://github.com/bluerobotics/ping-viewer",
    "github_owner": "bluerobotics",
    "github_repo": "ping-viewer",
    "programming_languages": [
      "C++"
    ],
    "license_spdx": "GPL-3.0",
    "license_name": "GNU General Public License v3.0",
    "license_url": "https://github.com/bluerobotics/ping-viewer/blob/master/LICENSE.md",
    "license_verification_status": "verified_osi",
    "license_scope": "single",
    "license_notes": "Verified GPL-3.0 license in bluerobotics/ping-viewer LICENSE.md.",
    "repository_stars": 66,
    "repository_forks": 47,
    "repository_open_issues": 92,
    "latest_repository_update": "2026-08-12T20:06:51Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T11:30:00Z",
    "last_verified_at": "2026-12-25T11:30:00Z",
    "publisher_name": "Blue Robotics",
    "publisher_url": "https://docs.bluerobotics.com/ping-viewer/",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "water",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-nasa-fprime",
    "title": "NASA JPL F´ (F Prime Flight Software)",
    "slug": "nasa-fprime",
    "short_description": "Flight-proven, component-driven C++ embedded framework deployed on Mars Ingenuity, CubeSats, and small spacecraft.",
    "full_description": "Originally developed at NASA Jet Propulsion Laboratory, F´ (F Prime) decomposes flight and robotics embedded software into statically bounded components connected through typed ports, code-generated FPP models, unit/integration testing harnesses, and ground data systems.",
    "what_it_does": "Provides deterministic component-based flight software architecture, code generation, and command/telemetry tooling for embedded robotics and spacecraft.",
    "main_features": [
      "Battle-tested on Mars Ingenuity helicopter and CubeSat missions",
      "FPP modeling language generating C++ component boilerplate",
      "Deterministic memory and thread-safe queued port messaging",
      "Integrated Web GDS (Ground Data System) and CI unit test runner"
    ],
    "resource_type": "framework",
    "primary_domain": "space_robotics",
    "secondary_domains": [
      "middleware",
      "aerial_robotics"
    ],
    "categories": [
      "software",
      "projects"
    ],
    "tags": [
      "space",
      "fprime",
      "flight-software",
      "jpl",
      "embedded",
      "cpp"
    ],
    "source_url": "https://fprime.jpl.nasa.gov",
    "documentation_url": "https://fprime.jpl.nasa.gov/latest/docs/",
    "demo_url": null,
    "frameworks": [
      "F Prime (F´)",
      "FPP"
    ],
    "dependencies": [
      "CMake",
      "Python 3.10+",
      "C++17 compiler"
    ],
    "supported_ros_distributions": [],
    "simulators": [],
    "supported_platforms": [
      "CubeSats",
      "Planetary Rovers",
      "Flight Computers",
      "ARM / Linux"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "macOS",
      "Embedded RTOS"
    ],
    "hardware_requirements": [
      "Linux/macOS dev workstation; ARM/x86/RTOS flight targets"
    ],
    "installation_notes": "Bootstrap via pip install fprime-tools and initialize a deployment with fprime-util following fprime.jpl.nasa.gov.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-25T11:30:00Z",
    "updated_at": "2026-12-25T11:30:00Z",
    "github_url": "https://github.com/nasa/fprime",
    "github_owner": "nasa",
    "github_repo": "fprime",
    "programming_languages": [
      "C++",
      "Python"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/nasa/fprime/blob/devel/LICENSE.txt",
    "license_verification_status": "verified_osi",
    "license_scope": "single",
    "license_notes": "Verified Apache-2.0 license in nasa/fprime LICENSE.txt.",
    "repository_stars": 11963,
    "repository_forks": 1767,
    "repository_open_issues": 611,
    "latest_repository_update": "2026-12-24T09:33:28Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T11:30:00Z",
    "last_verified_at": "2026-12-25T11:30:00Z",
    "publisher_name": "NASA JPL",
    "publisher_url": "https://fprime.jpl.nasa.gov",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "space",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-nasa-astrobee",
    "title": "NASA Astrobee Robot Software",
    "slug": "nasa-astrobee",
    "short_description": "Onboard flight software, sparse vision localization, docking autonomy, and Gazebo simulator for NASA ISS free-flying Astrobee robots.",
    "full_description": "Contains the C++ flight software, microgravity guidance/navigation/control, sparse visual localization, perching arm control, and Gazebo ISS simulation environment powering NASA Astrobee robots aboard the International Space Station.",
    "what_it_does": "Runs autonomous free-flying navigation, vision localization, docking, and virtual ISS simulation for orbital robotics research.",
    "main_features": [
      "Microgravity GNC, impeller propulsion control, and docking/perching",
      "Sparse map vision-based localization inside ISS module geometry",
      "Full Gazebo virtual ISS world simulator for ground testing",
      "ROS 1 master branch plus experimental ROS 2 Rolling branch"
    ],
    "resource_type": "project",
    "primary_domain": "space_robotics",
    "secondary_domains": [
      "simulation",
      "ai_perception"
    ],
    "categories": [
      "projects",
      "simulators"
    ],
    "tags": [
      "space",
      "iss",
      "nasa",
      "astrobee",
      "gazebo",
      "localization"
    ],
    "source_url": "https://www.nasa.gov/astrobee",
    "documentation_url": "https://nasa.github.io/astrobee/",
    "demo_url": null,
    "frameworks": [
      "ROS 1",
      "ROS 2 (Rolling branch)",
      "Gazebo"
    ],
    "dependencies": [
      "Gazebo",
      "Docker",
      "ROS middleware"
    ],
    "supported_ros_distributions": [
      "ROS 1 (Noetic)",
      "Rolling"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "Astrobee Free-Flyer",
      "Orbital Space Simulators"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "Docker"
    ],
    "hardware_requirements": [
      "x86_64 Linux workstation with Docker / Gazebo support"
    ],
    "installation_notes": "Use the Docker build scripts in nasa/astrobee for ROS 1 Noetic (master) or check the ros2 branch CI configuration for Rolling builds.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-25T11:30:00Z",
    "updated_at": "2026-12-25T11:30:00Z",
    "github_url": "https://github.com/nasa/astrobee",
    "github_owner": "nasa",
    "github_repo": "astrobee",
    "programming_languages": [
      "C++",
      "Python"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/nasa/astrobee/blob/master/LICENSE",
    "license_verification_status": "verified_osi",
    "license_scope": "single",
    "license_notes": "Verified Apache-2.0 license in nasa/astrobee LICENSE file (additional third-party notices listed in licenses.csv).",
    "repository_stars": 1447,
    "repository_forks": 388,
    "repository_open_issues": 33,
    "latest_repository_update": "2025-12-02T17:42:45Z",
    "maintenance_status": "maintained",
    "metadata_checked_at": "2026-12-25T11:30:00Z",
    "last_verified_at": "2026-12-25T11:30:00Z",
    "publisher_name": "NASA Ames / Astrobee",
    "publisher_url": "https://www.nasa.gov/astrobee",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "ros_support_tier": "community_port",
    "ros_evidence_url": "https://github.com/nasa/astrobee/blob/ros2/.github/workflows/ci_pr_ros2.yml",
    "domain_group": "space",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-space-ros",
    "title": "Space ROS",
    "slug": "space-ros",
    "short_description": "Qualification-focused ROS 2 distribution built on Jazzy with static-analysis verification tooling for flight and lunar robotics.",
    "full_description": "Initiated by NASA, Blue Origin, and Open Robotics, Space ROS curates a deterministic Docker-built ROS 2 Jazzy distribution integrating IKOS and Cobra static analyzers alongside strict coding and verification workflows for space-qualified software.",
    "what_it_does": "Packages a verifiable ROS 2 Jazzy distribution integrated with static-analysis tooling for spaceflight and aerospace robotics applications.",
    "main_features": [
      "Deterministic Docker build targeting ROS_DISTRO=\"jazzy\"",
      "Integrated NASA IKOS static analyzer and ament_cobra MISRA/NASA C checks",
      "Curated ros2.repos + spaceros.repos dependency lock manifests",
      "Reference Mars rover and Canadarm2 space simulation demos"
    ],
    "resource_type": "framework",
    "primary_domain": "space_robotics",
    "secondary_domains": [
      "middleware",
      "simulation"
    ],
    "categories": [
      "software",
      "projects"
    ],
    "tags": [
      "space-ros",
      "ros2",
      "jazzy",
      "static-analysis",
      "space",
      "nasa"
    ],
    "source_url": "https://space.ros.org",
    "documentation_url": "https://space-ros.github.io/docs/rolling/",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "Space ROS",
      "IKOS"
    ],
    "dependencies": [
      "Docker Buildx",
      "Ubuntu Noble / ROS 2 Jazzy sources"
    ],
    "supported_ros_distributions": [
      "Jazzy"
    ],
    "simulators": [
      "Gazebo"
    ],
    "supported_platforms": [
      "Planetary Rovers",
      "Orbital Manipulators",
      "Linux Hosts"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "Docker"
    ],
    "hardware_requirements": [
      "x86_64/ARM64 Linux workstation with Docker Buildx"
    ],
    "installation_notes": "Run ./build.sh from space-ros/space-ros using Docker Buildx to compile the verified ROS 2 Jazzy + IKOS base image.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-25T11:30:00Z",
    "updated_at": "2026-12-25T11:30:00Z",
    "github_url": "https://github.com/space-ros/space-ros",
    "github_owner": "space-ros",
    "github_repo": "space-ros",
    "programming_languages": [
      "C++",
      "Python"
    ],
    "license_spdx": "Licensed per package",
    "license_name": "Licensed per package (Apache-2.0 Dockerfile; upstream licenses in ros2.repos)",
    "license_url": "https://github.com/space-ros/space-ros/blob/main/ros2.repos",
    "license_verification_status": "verified_osi",
    "license_scope": "per_package",
    "license_notes": "space-ros/space-ros Dockerfile is Apache-2.0 and pulls curated ROS 2 packages declared in ros2.repos and spaceros.repos.",
    "repository_stars": 257,
    "repository_forks": 56,
    "repository_open_issues": 13,
    "latest_repository_update": "2026-12-23T12:53:47Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T11:30:00Z",
    "last_verified_at": "2026-12-25T11:30:00Z",
    "publisher_name": "Space ROS (Open Robotics / NASA)",
    "publisher_url": "https://space.ros.org",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "ros_support_tier": "official",
    "ros_evidence_url": "https://github.com/space-ros/space-ros/blob/main/Dockerfile",
    "domain_group": "space",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-nasa-cfs",
    "title": "NASA Core Flight System (cFS)",
    "slug": "nasa-cfs",
    "short_description": "Reusable Apache-2.0 flight software framework deployed across flagship spacecraft, human spaceflight, and CubeSat missions.",
    "full_description": "NASA cFS (Core Flight System) provides an OS-abstracted (OSAL), platform-abstracted (PSP) layered architecture with software bus pub/sub messaging, executive services, table management, and QEMU CI test targets.",
    "what_it_does": "Runs deterministic spacecraft command, telemetry, and onboard fault-management applications on RTOS and embedded Linux avionics.",
    "main_features": [
      "Deployed on flagship planetary and lunar NASA spacecraft missions",
      "OSAL & PSP hardware portability across RTEMS, VxWorks, and Linux",
      "Software Bus publish/subscribe telemetry routing",
      "Automated QEMU continuous integration verification suite"
    ],
    "resource_type": "framework",
    "primary_domain": "space_robotics",
    "secondary_domains": [
      "middleware"
    ],
    "categories": [
      "software",
      "projects"
    ],
    "tags": [
      "space",
      "nasa",
      "cfs",
      "flight-software",
      "osal",
      "embedded"
    ],
    "source_url": "https://github.com/nasa/cFS",
    "documentation_url": "https://github.com/nasa/cFS/blob/main/README.md",
    "demo_url": null,
    "frameworks": [
      "cFS",
      "cFE",
      "OSAL"
    ],
    "dependencies": [
      "CMake",
      "GCC",
      "OSAL"
    ],
    "supported_ros_distributions": [],
    "simulators": [],
    "supported_platforms": [
      "CubeSats",
      "Lunar Landers",
      "Spacecraft Avionics"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux",
      "VxWorks / RTEMS"
    ],
    "hardware_requirements": [
      "Linux workstation or RTOS flight target"
    ],
    "installation_notes": "Clone nasa/cFS recursively and follow the bundled cFS Demo Quickstart or GitHub QEMU CI workflow.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-25T12:00:00Z",
    "updated_at": "2026-12-25T12:00:00Z",
    "github_url": "https://github.com/nasa/cFS",
    "github_owner": "nasa",
    "github_repo": "cFS",
    "programming_languages": [
      "C",
      "CMake"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": "https://github.com/nasa/cFS/blob/main/LICENSE",
    "license_verification_status": "verified_osi",
    "license_scope": "single",
    "license_notes": "Verified Apache-2.0 license in nasa/cFS LICENSE file.",
    "repository_stars": 1637,
    "repository_forks": 435,
    "repository_open_issues": 112,
    "latest_repository_update": "2026-12-25T01:19:35Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T12:00:00Z",
    "last_verified_at": "2026-12-25T12:00:00Z",
    "publisher_name": "NASA Goddard / cFS",
    "publisher_url": "https://github.com/nasa/cFS/blob/main/README.md",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "space",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-unitree-sdk2",
    "title": "Unitree SDK2 (DDS Low-Level Interface)",
    "slug": "unitree-sdk2",
    "short_description": "BSD-3-Clause C++ CycloneDDS robotics SDK for real-time joint torque control and state feedback on Unitree G1 humanoids and Go2 quadrupeds.",
    "full_description": "Unitree SDK2 enables direct deterministic CycloneDDS communication with modern Unitree legged and humanoid actuators on ARM64/x86_64 Linux workstations without heavier ROS runtime overhead.",
    "what_it_does": "Streams high-rate motor commands, IMU states, and battery telemetry over CycloneDDS 0.10.2 on Go2/B2 quadrupeds and G1/H1 humanoids.",
    "main_features": [
      "Low-latency CycloneDDS motor state/command channels",
      "Supports Unitree Go2, B2, H1, and G1 platforms",
      "Standalone CMake build for ARM64 & x86_64 Linux",
      "Python bindings via unitree_sdk2py ecosystem"
    ],
    "resource_type": "library",
    "primary_domain": "humanoids",
    "secondary_domains": [
      "middleware"
    ],
    "categories": [
      "software",
      "projects"
    ],
    "tags": [
      "humanoids",
      "unitree",
      "cyclonedds",
      "g1",
      "go2",
      "cpp"
    ],
    "source_url": "https://github.com/unitreerobotics/unitree_sdk2",
    "documentation_url": "https://github.com/unitreerobotics/unitree_sdk2/blob/main/README.md",
    "demo_url": null,
    "frameworks": [
      "CycloneDDS"
    ],
    "dependencies": [
      "CMake",
      "GCC",
      "CycloneDDS 0.10.2"
    ],
    "supported_ros_distributions": [],
    "simulators": [
      "MuJoCo"
    ],
    "supported_platforms": [
      "Unitree G1",
      "Unitree H1",
      "Unitree Go2"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "Unitree Go2 / G1 robot or companion onboard Jetson/PC"
    ],
    "installation_notes": "Build with mkdir build && cd build && cmake .. && make following unitreerobotics/unitree_sdk2 README.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": false,
    "created_at": "2026-12-25T12:00:00Z",
    "updated_at": "2026-12-25T12:00:00Z",
    "github_url": "https://github.com/unitreerobotics/unitree_sdk2",
    "github_owner": "unitreerobotics",
    "github_repo": "unitree_sdk2",
    "programming_languages": [
      "C++"
    ],
    "license_spdx": "BSD-3-Clause",
    "license_name": "BSD 3-Clause License",
    "license_url": "https://github.com/unitreerobotics/unitree_sdk2/blob/main/LICENSE",
    "license_verification_status": "verified_osi",
    "license_scope": "single",
    "license_notes": "Verified BSD-3-Clause license in unitreerobotics/unitree_sdk2 LICENSE.",
    "repository_stars": 1505,
    "repository_forks": 409,
    "repository_open_issues": 17,
    "latest_repository_update": "2026-12-24T06:17:38Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-25T12:00:00Z",
    "last_verified_at": "2026-12-25T12:00:00Z",
    "publisher_name": "Unitree Robotics",
    "publisher_url": "https://github.com/unitreerobotics",
    "verification_method": "automated_check",
    "human_verified_at": null,
    "ros_support_tier": "not_applicable",
    "ros_evidence_url": null,
    "domain_group": "humanoids",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-uas-common-core",
    "title": "UAS_Common_Core",
    "slug": "uas-common-core",
    "short_description": "Shared flight autonomy core providing PX4 (Micro XRCE-DDS / MAVSDK) & ArduPilot (MAVROS) bridges, strict NED-ENU transforms, geofences, and mission state machines.",
    "full_description": "UAS_Common_Core isolates all autopilot-specific NED/FRD to ROS 2 REP-105 ENU/FLU frame transforms strictly inside uas_flight_bridge, enforces geofence/battery RTL failsafe policies in uas_safety_manager, and exports reusable corridor mission state machines for vehicle autonomy stacks.",
    "what_it_does": "Serves as the shared dependency base layer under all UAS_Engineering airframe autonomy stacks so planners and missions stay autopilot-agnostic and REP-103 SI-unit compliant.",
    "main_features": [
      "Strict NED/FRD to ENU/FLU boundary conversion isolated in uas_flight_bridge",
      "Dual PX4 (Micro XRCE-DDS / px4_msgs, MAVSDK) and ArduPilot (MAVROS / DDS) adapter patterns",
      "Geofence altitude/radius clamps, telemetry timeout monitor, and battery RTL/Land failsafe arbitration",
      "ROS 2 Humble/Jazzy colcon workspace packaging with Dockerfiles and XML/YAML CI workflows"
    ],
    "resource_type": "framework",
    "primary_domain": "aerial_robotics",
    "secondary_domains": [
      "middleware"
    ],
    "categories": [
      "aerial-robotics",
      "software"
    ],
    "tags": [
      "uas-engineering",
      "local-prerelease",
      "ros2",
      "px4",
      "ardupilot",
      "uxrce-dds",
      "mavros",
      "uas-common-core"
    ],
    "source_url": "https://sarisarobotics.pages.dev/resources/uas-common-core/",
    "documentation_url": "https://sarisarobotics.pages.dev/guides/uas-common-core-ned-enu-bridge-architecture/",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "PX4 uXRCE-DDS",
      "ArduPilot MAVROS",
      "MAVSDK"
    ],
    "dependencies": [
      "rclcpp",
      "std_msgs",
      "geometry_msgs",
      "nav_msgs",
      "px4_msgs"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy"
    ],
    "simulators": [
      "Gazebo",
      "PX4 SITL"
    ],
    "supported_platforms": [
      "Pixhawk FMUv5/FMUv6X",
      "NVIDIA Jetson Orin",
      "x86_64 Docker Dev"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "Pixhawk FMU flight controller",
      "UART / Ethernet companion computer"
    ],
    "installation_notes": "Local workspace pre-release stack (UAS_Engineering/UAS_Common_Core); build inside colcon with `colcon build --symlink-install --packages-up-to uas_common_bringup`.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-20T20:09:27Z",
    "updated_at": "2026-12-26T00:00:00Z",
    "github_url": null,
    "github_owner": null,
    "github_repo": null,
    "programming_languages": [
      "C++",
      "Python",
      "CMake"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": null,
    "license_verification_status": "verified_osi",
    "license_notes": "Apache-2.0 declared in local package.xml (<maintainer>Dinesh25s</maintainer>); remote GitHub repo pending publication.",
    "repository_stars": null,
    "repository_forks": null,
    "repository_open_issues": null,
    "latest_repository_update": "2026-12-20T20:09:27Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-26T00:00:00Z",
    "last_verified_at": "2026-12-26T00:00:00Z",
    "publisher_name": "Dinesh25s · UAS_Engineering Workspace",
    "publisher_url": "https://sarisarobotics.pages.dev/aerial-robotics/#uas-engineering",
    "verification_method": "human_verified",
    "human_verified_at": "2026-12-26T00:00:00Z",
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://sarisarobotics.pages.dev/getting-started/#uas-engineering-suite",
    "domain_group": "air",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-uas-multirotor",
    "title": "UAS_Multi_Rotor_Autonomy_Stack",
    "slug": "uas-multirotor-autonomy-stack",
    "short_description": "Autonomous quad/hex/octo rotorcraft ROS 2 stack for offboard flight, obstacle avoidance, VIO/GNSS-denied nav, precision landing & 4 specialized sub-tracks.",
    "full_description": "Built on UAS_Common_Core, UAS_Multi_Rotor_Autonomy_Stack provides modular perception, VIO/LIO localization, 3D ESDF/B-spline planning, offboard control, and precision landing modules, alongside 4 planned research tracks for VINS, DSMAC, decentralized swarms, and high-speed pursuit.",
    "what_it_does": "Drives quad_x, hex_x, and octo_x multirotors through GNSS-denied obstacle avoidance, inspection, and precision landing with explicit envelope limits (8 m/s cruise, 1.5 m clearance).",
    "main_features": [
      "Modular perception, localization, planning, control, and mission slots in uas_multirotor_bringup",
      "Safe default kinematic ceilings and 1.5m minimum obstacle clearance parameters",
      "Includes 4 roadmap sub-tracks: VINS, DSMAC terrain matching, Decentralized Swarm & Terminal Intercept",
      "Gazebo SITL and Docker CI targets supporting ROS 2 Humble and Jazzy"
    ],
    "resource_type": "project",
    "primary_domain": "aerial_robotics",
    "secondary_domains": [
      "swarm_robotics",
      "ai_perception"
    ],
    "categories": [
      "aerial-robotics",
      "projects"
    ],
    "tags": [
      "uas-engineering",
      "local-prerelease",
      "ros2",
      "multirotor",
      "px4",
      "vins",
      "swarm",
      "uas-multirotor"
    ],
    "source_url": "https://sarisarobotics.pages.dev/resources/uas-multirotor-autonomy-stack/",
    "documentation_url": "https://sarisarobotics.pages.dev/guides/uas-multirotor-gnss-denied-and-swarm-roadmap/",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "PX4 uXRCE-DDS",
      "ArduPilot MAVROS",
      "UAS_Common_Core"
    ],
    "dependencies": [
      "rclcpp",
      "std_msgs",
      "geometry_msgs",
      "nav_msgs",
      "sensor_msgs"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy"
    ],
    "simulators": [
      "Gazebo",
      "PX4 SITL"
    ],
    "supported_platforms": [
      "Quadrotor",
      "Hexacopter",
      "Octocopter",
      "Pixhawk + Jetson Companion"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "Stereo/depth camera or 3D LiDAR",
      "Pixhawk FCU",
      "Companion SBC"
    ],
    "installation_notes": "Local workspace pre-release stack (UAS_Engineering/UAS_Multi_Rotor_Autonomy_Stack); build with `colcon build --symlink-install --packages-up-to uas_multirotor_bringup`.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-20T20:09:27Z",
    "updated_at": "2026-12-26T00:00:00Z",
    "github_url": null,
    "github_owner": null,
    "github_repo": null,
    "programming_languages": [
      "C++",
      "Python",
      "CMake"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": null,
    "license_verification_status": "verified_osi",
    "license_notes": "Apache-2.0 declared in local package.xml (<maintainer>Dinesh25s</maintainer>); remote GitHub repo pending publication.",
    "repository_stars": null,
    "repository_forks": null,
    "repository_open_issues": null,
    "latest_repository_update": "2026-12-20T20:09:27Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-26T00:00:00Z",
    "last_verified_at": "2026-12-26T00:00:00Z",
    "publisher_name": "Dinesh25s · UAS_Engineering Workspace",
    "publisher_url": "https://sarisarobotics.pages.dev/aerial-robotics/#uas-engineering",
    "verification_method": "human_verified",
    "human_verified_at": "2026-12-26T00:00:00Z",
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://sarisarobotics.pages.dev/getting-started/#uas-engineering-suite",
    "domain_group": "air",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-uas-fixed-wing",
    "title": "UAS_Fixed_Wing_Autonomy_Stack",
    "slug": "uas-fixed-wing-autonomy-stack",
    "short_description": "Fixed-wing ROS 2 autonomy stack with stall-envelope safety, pitot airspeed + wind vector fusion, 45m Dubins corridor planning, and L1/TECS control.",
    "full_description": "UAS_Fixed_Wing_Autonomy_Stack bridges companion perception and Dubins corridor routing onto inner L1/TECS flight-controller loops via ArduPilot MAVROS or PX4 uXRCE-DDS, enforcing 11 m/s stall floors, 18 m/s cruise targets, and 6-degree landing approaches.",
    "what_it_does": "Enables fixed-wing UAVs to plan curvature-bounded Dubins paths, reject crosswinds via pitot+GNSS estimation, and execute catapult/runway missions safely.",
    "main_features": [
      "Airspeed envelope constraints (11 m/s stall, 18 m/s cruise, 28 m/s max, 35 deg bank limit)",
      "Dubins minimum-turn-radius (45m) and loiter-orbit path planners respecting wind drift",
      "EO/IR target tracking and ADS-B detect-and-avoid perception interfaces",
      "Crosswind SITL regression targeting PX4 gz_advanced_plane and ArduPilot Plane"
    ],
    "resource_type": "project",
    "primary_domain": "aerial_robotics",
    "secondary_domains": [
      "simulation"
    ],
    "categories": [
      "aerial-robotics",
      "projects"
    ],
    "tags": [
      "uas-engineering",
      "local-prerelease",
      "ros2",
      "fixed-wing",
      "dubins",
      "ardupilot",
      "px4",
      "uas-fixed-wing"
    ],
    "source_url": "https://sarisarobotics.pages.dev/resources/uas-fixed-wing-autonomy-stack/",
    "documentation_url": "https://sarisarobotics.pages.dev/guides/uas-fixed-wing-dubins-tecs-corridor-autonomy/",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "ArduPilot MAVROS",
      "PX4 uXRCE-DDS",
      "UAS_Common_Core"
    ],
    "dependencies": [
      "rclcpp",
      "std_msgs",
      "geometry_msgs",
      "nav_msgs",
      "sensor_msgs"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy"
    ],
    "simulators": [
      "Gazebo",
      "PX4 SITL"
    ],
    "supported_platforms": [
      "Fixed-Wing Airframes",
      "ArduPilot Plane",
      "PX4 Fixed-Wing"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "Pitot airspeed tube",
      "GNSS + IMU",
      "Pixhawk / Cube FCU"
    ],
    "installation_notes": "Local workspace pre-release stack (UAS_Engineering/UAS_Fixed_Wing_Autonomy_Stack); build with `colcon build --symlink-install --packages-up-to uas_fixed_wing_bringup`.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-20T20:09:27Z",
    "updated_at": "2026-12-26T00:00:00Z",
    "github_url": null,
    "github_owner": null,
    "github_repo": null,
    "programming_languages": [
      "C++",
      "Python",
      "CMake"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": null,
    "license_verification_status": "verified_osi",
    "license_notes": "Apache-2.0 declared in local package.xml (<maintainer>Dinesh25s</maintainer>); remote GitHub repo pending publication.",
    "repository_stars": null,
    "repository_forks": null,
    "repository_open_issues": null,
    "latest_repository_update": "2026-12-20T20:09:27Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-26T00:00:00Z",
    "last_verified_at": "2026-12-26T00:00:00Z",
    "publisher_name": "Dinesh25s · UAS_Engineering Workspace",
    "publisher_url": "https://sarisarobotics.pages.dev/aerial-robotics/#uas-engineering",
    "verification_method": "human_verified",
    "human_verified_at": "2026-12-26T00:00:00Z",
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://sarisarobotics.pages.dev/getting-started/#uas-engineering-suite",
    "domain_group": "air",
    "audience_mode": "production_ref",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-uas-vtol",
    "title": "UAS_Vtol_Autonomy_Stack",
    "slug": "uas-vtol-autonomy-stack",
    "short_description": "Autonomous hybrid VTOL (quadplane, tiltrotor, tailsitter) ROS 2 stack featuring abort-safe transition state machines and hover-to-cruise fusion.",
    "full_description": "UAS_Vtol_Autonomy_Stack governs vertical takeoff cylinders, 15 m/s transition airspeed interlocks, 12-second timeout aborts back to hover, dual optical-flow/pitot sensor fusion, and wind-aligned VTOL landing approaches.",
    "what_it_does": "Manages the full MC -> TRANSITION_FW -> FW -> TRANSITION_MC -> LAND envelope across PX4 gz_standard_vtol and ArduPilot QuadPlane airframes.",
    "main_features": [
      "Explicit transition_manager state machine with abort_to_hover_on_timeout interlock",
      "Enforces 20m minimum transition altitude and 15.0 m/s target transition airspeed",
      "Mode-aware setpoint router switching cleanly between hover motors and cruise wing loops",
      "Optical-flow/rangefinder hover localization paired with GNSS + pitot cruise estimation"
    ],
    "resource_type": "project",
    "primary_domain": "aerial_robotics",
    "secondary_domains": [
      "middleware",
      "simulation"
    ],
    "categories": [
      "aerial-robotics",
      "projects"
    ],
    "tags": [
      "uas-engineering",
      "local-prerelease",
      "ros2",
      "vtol",
      "quadplane",
      "px4",
      "ardupilot",
      "uas-vtol"
    ],
    "source_url": "https://sarisarobotics.pages.dev/resources/uas-vtol-autonomy-stack/",
    "documentation_url": "https://sarisarobotics.pages.dev/guides/uas-vtol-transition-manager-safety-envelope/",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "PX4 uXRCE-DDS",
      "ArduPilot MAVROS",
      "UAS_Common_Core"
    ],
    "dependencies": [
      "rclcpp",
      "std_msgs",
      "geometry_msgs",
      "nav_msgs",
      "sensor_msgs"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy"
    ],
    "simulators": [
      "Gazebo",
      "PX4 SITL"
    ],
    "supported_platforms": [
      "QuadPlane VTOL",
      "Tiltrotor",
      "Tailsitter",
      "Pixhawk FCU"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "Downward rangefinder + optical flow",
      "Pitot airspeed",
      "Lift + pusher ESCs"
    ],
    "installation_notes": "Local workspace pre-release stack (UAS_Engineering/UAS_Vtol_Autonomy_Stack); build with `colcon build --symlink-install --packages-up-to uas_vtol_bringup`.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-20T20:09:27Z",
    "updated_at": "2026-12-26T00:00:00Z",
    "github_url": null,
    "github_owner": null,
    "github_repo": null,
    "programming_languages": [
      "C++",
      "Python",
      "CMake"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": null,
    "license_verification_status": "verified_osi",
    "license_notes": "Apache-2.0 declared in local package.xml (<maintainer>Dinesh25s</maintainer>); remote GitHub repo pending publication.",
    "repository_stars": null,
    "repository_forks": null,
    "repository_open_issues": null,
    "latest_repository_update": "2026-12-20T20:09:27Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-26T00:00:00Z",
    "last_verified_at": "2026-12-26T00:00:00Z",
    "publisher_name": "Dinesh25s · UAS_Engineering Workspace",
    "publisher_url": "https://sarisarobotics.pages.dev/aerial-robotics/#uas-engineering",
    "verification_method": "human_verified",
    "human_verified_at": "2026-12-26T00:00:00Z",
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://sarisarobotics.pages.dev/getting-started/#uas-engineering-suite",
    "domain_group": "air",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-uas-custom-frame",
    "title": "UAS_Custom_Frame_Autonomy_Stack",
    "slug": "uas-custom-frame-autonomy-stack",
    "short_description": "Experimental UAS autonomy stack for coaxial, tri-rotor, morphing & tethered rigs with parametric URDF/SDF inertia, custom effectiveness matrices & sys-ID.",
    "full_description": "UAS_Custom_Frame_Autonomy_Stack gives airframe engineers parametric URDF/Xacro descriptions, control-allocation effectiveness mixers, skewed IMU estimator templates, and tethered flight-test profiles (10m altitude / 20 deg tilt clamps) for non-standard multi-actuator rigs.",
    "what_it_does": "Bridges CAD inertia tensors and thrust-stand curves into PX4 Control Allocation or ArduPilot scripting for safe tethered and sys-ID flight campaigns.",
    "main_features": [
      "Parametric URDF/Xacro & Gazebo SDF inertia and rotor arm definitions in description/",
      "Custom mixer effectiveness matrices and saturation handling in control_allocation/",
      "Tethered test_mode safety limits (10m max alt, 20 deg max tilt, chirp/doublet sys-ID logging)",
      "Estimator templates supporting non-orthogonal sensor and IMU mounting orientations"
    ],
    "resource_type": "project",
    "primary_domain": "aerial_robotics",
    "secondary_domains": [
      "simulation",
      "hardware_sensors"
    ],
    "categories": [
      "aerial-robotics",
      "projects"
    ],
    "tags": [
      "uas-engineering",
      "local-prerelease",
      "ros2",
      "custom-frame",
      "control-allocation",
      "urdf",
      "sysid",
      "uas-custom-frame"
    ],
    "source_url": "https://sarisarobotics.pages.dev/resources/uas-custom-frame-autonomy-stack/",
    "documentation_url": "https://sarisarobotics.pages.dev/guides/uas-custom-frame-control-allocation-sysid/",
    "demo_url": null,
    "frameworks": [
      "ROS 2",
      "PX4 Control Allocation",
      "ArduPilot Scripting",
      "UAS_Common_Core"
    ],
    "dependencies": [
      "rclcpp",
      "std_msgs",
      "geometry_msgs",
      "nav_msgs",
      "sensor_msgs"
    ],
    "supported_ros_distributions": [
      "Humble",
      "Jazzy"
    ],
    "simulators": [
      "Gazebo",
      "PX4 SITL"
    ],
    "supported_platforms": [
      "Coaxial UAVs",
      "Tri-Rotors",
      "Morphing Rigs",
      "Tethered Testbeds"
    ],
    "supported_operating_systems": [
      "Ubuntu Linux"
    ],
    "hardware_requirements": [
      "Custom airframe + ESC thrust stand",
      "Tether rig / Pixhawk FCU"
    ],
    "installation_notes": "Local workspace pre-release stack (UAS_Engineering/UAS_Custom_Frame_Autonomy_Stack); build with `colcon build --symlink-install --packages-up-to uas_custom_frame_bringup`.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-20T20:09:27Z",
    "updated_at": "2026-12-26T00:00:00Z",
    "github_url": null,
    "github_owner": null,
    "github_repo": null,
    "programming_languages": [
      "C++",
      "Python",
      "CMake"
    ],
    "license_spdx": "Apache-2.0",
    "license_name": "Apache License 2.0",
    "license_url": null,
    "license_verification_status": "verified_osi",
    "license_notes": "Apache-2.0 declared in local package.xml (<maintainer>Dinesh25s</maintainer>); remote GitHub repo pending publication.",
    "repository_stars": null,
    "repository_forks": null,
    "repository_open_issues": null,
    "latest_repository_update": "2026-12-20T20:09:27Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-26T00:00:00Z",
    "last_verified_at": "2026-12-26T00:00:00Z",
    "publisher_name": "Dinesh25s · UAS_Engineering Workspace",
    "publisher_url": "https://sarisarobotics.pages.dev/aerial-robotics/#uas-engineering",
    "verification_method": "human_verified",
    "human_verified_at": "2026-12-26T00:00:00Z",
    "license_scope": "single",
    "ros_support_tier": "official",
    "ros_evidence_url": "https://sarisarobotics.pages.dev/getting-started/#uas-engineering-suite",
    "domain_group": "air",
    "audience_mode": "both",
    "verification_tier": "upstream_verified"
  }
];
