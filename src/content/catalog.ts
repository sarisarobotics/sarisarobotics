import type { RoboticsResource } from '../types/robotics';

/**
 * SARISA Robotics Aerial Autonomy Stack & Flight Prerequisite Catalog.
 * Strictly scopes the platform to SARISA proprietary UAS stacks and required flight/sim runtimes.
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
    "primary_domain": "aerial_robotics",
    "secondary_domains": [
      "aerial_robotics"
    ],
    "categories": [
      "aerial-robotics",
      "software"
    ],
    "tags": [
      "ros2",
      "dds",
      "middleware",
      "tf2",
      "colcon",
      "robotics-os",
      "integration-prereq",
      "aerial-robotics"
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
    "featured": false,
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
    "domain_group": "air",
    "audience_mode": "learning_path",
    "verification_tier": "upstream_verified"
  },
  {
    "id": "res-px4",
    "title": "PX4 Autopilot",
    "slug": "px4-autopilot",
    "short_description": "Autopilot flight control runtime for multirotors, fixed-wing aircraft, VTOLs, and autonomous unmanned systems.",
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
      "ros2",
      "integration-prereq",
      "aerial-robotics"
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
    "featured": false,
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
    "full_description": "ArduPilot is a field-proven autopilot runtime suite offering Lua scripting, EKF3 estimation, terrain following, and native DDS/ROS 2 support for SARISA UAV platforms.",
    "what_it_does": "Provides flight and vehicle stabilization, autonomous waypoint navigation, geofencing, and hardware abstraction across hundreds of autopilot boards.",
    "main_features": [
      "Unified codebase for copters, planes, VTOLs, ground rovers, and submarines (ArduSub)",
      "Onboard Lua scripting for custom payloads and mission triggers",
      "Native AP_DDS support alongside MAVLink telemetry",
      "Extensive SITL simulator bridge with Gazebo, Webots, and RealFlight"
    ],
    "resource_type": "software",
    "primary_domain": "aerial_robotics",
    "secondary_domains": [],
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
      "mavlink",
      "integration-prereq",
      "aerial-robotics"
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
    "featured": false,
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
      "cpp",
      "integration-prereq",
      "aerial-robotics"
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
      "uav",
      "integration-prereq",
      "aerial-robotics"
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
    "id": "res-gazebo",
    "title": "Gazebo (gz-sim)",
    "slug": "gazebo-sim",
    "short_description": "Modular physics simulator with realistic LiDAR/camera/IMU plugins and native ROS 2 & PX4 aerial SITL integration.",
    "full_description": "Modern Gazebo (Harmonic / Ionic) replaces legacy Gazebo Classic with a distributed Entity-Component-System (ECS) simulation kernel, SDFormat world modeling, and `ros_gz_bridge`.",
    "what_it_does": "Simulates multi-robot physics, sensors, and environmental conditions so ROS 2 and PX4 software stacks run unmodified against virtual robots.",
    "main_features": [
      "Entity-Component-System architecture with DART, Bullet, and TPE physics plugins",
      "Simulated 2D/3D LiDAR, RGB-D, stereo, IMU, GPS, and optical flow sensors",
      "First-class ROS 2 transport bridge (`ros_gz`) and PX4/ArduPilot SITL worlds",
      "Distributed multi-machine simulation and headless cloud CI execution"
    ],
    "resource_type": "simulator",
    "primary_domain": "aerial_robotics",
    "secondary_domains": [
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
      "digital-twin",
      "integration-prereq",
      "aerial-robotics"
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
    "featured": false,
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
    "domain_group": "air",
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
      "uav",
      "integration-prereq",
      "aerial-robotics"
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
      "projects"
    ],
    "tags": [
      "uas-engineering",
      "ros2",
      "px4",
      "ardupilot",
      "uxrce-dds",
      "mavros",
      "uas-common-core",
      "sarisa-uas-stack",
      "commercial-saas"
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
    "installation_notes": "Review the project docs and clone integration manifests from https://github.com/sarisarobotics/UAS_Common_Core.git inside your ROS 2 colcon workspace.",
    "difficulty_level": "intermediate",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-20T20:09:27Z",
    "updated_at": "2026-12-26T00:00:00Z",
    "github_url": "https://github.com/sarisarobotics/UAS_Common_Core",
    "github_owner": "sarisarobotics",
    "github_repo": "UAS_Common_Core",
    "programming_languages": [
      "C++",
      "Python",
      "CMake"
    ],
    "license_spdx": "Commercial SaaS",
    "license_name": "SARISA Commercial SaaS · Evaluation & SDK Docs",
    "license_url": "https://github.com/sarisarobotics/UAS_Common_Core",
    "license_verification_status": "verified_non_commercial_or_custom",
    "license_notes": "Commercial aerial autonomy software by SARISA Robotics; project documentation and integration SDK hosted on GitHub Pages (https://github.com/sarisarobotics/UAS_Common_Core).",
    "repository_stars": null,
    "repository_forks": null,
    "repository_open_issues": null,
    "latest_repository_update": "2026-12-20T20:09:27Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-26T00:00:00Z",
    "last_verified_at": "2026-12-26T00:00:00Z",
    "publisher_name": "SARISA Robotics",
    "publisher_url": "https://github.com/sarisarobotics",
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
      "ros2",
      "multirotor",
      "px4",
      "vins",
      "swarm",
      "uas-multirotor",
      "sarisa-uas-stack",
      "commercial-saas"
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
    "installation_notes": "Review the project docs and clone integration manifests from https://github.com/sarisarobotics/UAS_Multi_Rotor_Autonomy_Stack.git inside your ROS 2 colcon workspace.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-20T20:09:27Z",
    "updated_at": "2026-12-26T00:00:00Z",
    "github_url": "https://github.com/sarisarobotics/UAS_Multi_Rotor_Autonomy_Stack",
    "github_owner": "sarisarobotics",
    "github_repo": "UAS_Multi_Rotor_Autonomy_Stack",
    "programming_languages": [
      "C++",
      "Python",
      "CMake"
    ],
    "license_spdx": "Commercial SaaS",
    "license_name": "SARISA Commercial SaaS · Evaluation & SDK Docs",
    "license_url": "https://github.com/sarisarobotics/UAS_Multi_Rotor_Autonomy_Stack",
    "license_verification_status": "verified_non_commercial_or_custom",
    "license_notes": "Commercial aerial autonomy software by SARISA Robotics; project documentation and integration SDK hosted on GitHub Pages (https://github.com/sarisarobotics/UAS_Multi_Rotor_Autonomy_Stack).",
    "repository_stars": null,
    "repository_forks": null,
    "repository_open_issues": null,
    "latest_repository_update": "2026-12-20T20:09:27Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-26T00:00:00Z",
    "last_verified_at": "2026-12-26T00:00:00Z",
    "publisher_name": "SARISA Robotics",
    "publisher_url": "https://github.com/sarisarobotics",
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
      "ros2",
      "fixed-wing",
      "dubins",
      "ardupilot",
      "px4",
      "uas-fixed-wing",
      "sarisa-uas-stack",
      "commercial-saas"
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
    "installation_notes": "Review the project docs and clone integration manifests from https://github.com/sarisarobotics/UAS_Fixed_Wing_Autonomy_Stack.git inside your ROS 2 colcon workspace.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-20T20:09:27Z",
    "updated_at": "2026-12-26T00:00:00Z",
    "github_url": "https://github.com/sarisarobotics/UAS_Fixed_Wing_Autonomy_Stack",
    "github_owner": "sarisarobotics",
    "github_repo": "UAS_Fixed_Wing_Autonomy_Stack",
    "programming_languages": [
      "C++",
      "Python",
      "CMake"
    ],
    "license_spdx": "Commercial SaaS",
    "license_name": "SARISA Commercial SaaS · Evaluation & SDK Docs",
    "license_url": "https://github.com/sarisarobotics/UAS_Fixed_Wing_Autonomy_Stack",
    "license_verification_status": "verified_non_commercial_or_custom",
    "license_notes": "Commercial aerial autonomy software by SARISA Robotics; project documentation and integration SDK hosted on GitHub Pages (https://github.com/sarisarobotics/UAS_Fixed_Wing_Autonomy_Stack).",
    "repository_stars": null,
    "repository_forks": null,
    "repository_open_issues": null,
    "latest_repository_update": "2026-12-20T20:09:27Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-26T00:00:00Z",
    "last_verified_at": "2026-12-26T00:00:00Z",
    "publisher_name": "SARISA Robotics",
    "publisher_url": "https://github.com/sarisarobotics",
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
      "ros2",
      "vtol",
      "quadplane",
      "px4",
      "ardupilot",
      "uas-vtol",
      "sarisa-uas-stack",
      "commercial-saas"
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
    "installation_notes": "Review the project docs and clone integration manifests from https://github.com/sarisarobotics/UAS_Vtol_Autonomy_Stack.git inside your ROS 2 colcon workspace.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-20T20:09:27Z",
    "updated_at": "2026-12-26T00:00:00Z",
    "github_url": "https://github.com/sarisarobotics/UAS_Vtol_Autonomy_Stack",
    "github_owner": "sarisarobotics",
    "github_repo": "UAS_Vtol_Autonomy_Stack",
    "programming_languages": [
      "C++",
      "Python",
      "CMake"
    ],
    "license_spdx": "Commercial SaaS",
    "license_name": "SARISA Commercial SaaS · Evaluation & SDK Docs",
    "license_url": "https://github.com/sarisarobotics/UAS_Vtol_Autonomy_Stack",
    "license_verification_status": "verified_non_commercial_or_custom",
    "license_notes": "Commercial aerial autonomy software by SARISA Robotics; project documentation and integration SDK hosted on GitHub Pages (https://github.com/sarisarobotics/UAS_Vtol_Autonomy_Stack).",
    "repository_stars": null,
    "repository_forks": null,
    "repository_open_issues": null,
    "latest_repository_update": "2026-12-20T20:09:27Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-26T00:00:00Z",
    "last_verified_at": "2026-12-26T00:00:00Z",
    "publisher_name": "SARISA Robotics",
    "publisher_url": "https://github.com/sarisarobotics",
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
      "ros2",
      "custom-frame",
      "control-allocation",
      "urdf",
      "sysid",
      "uas-custom-frame",
      "sarisa-uas-stack",
      "commercial-saas"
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
    "installation_notes": "Review the project docs and clone integration manifests from https://github.com/sarisarobotics/UAS_Custom_Frame_Autonomy_Stack.git inside your ROS 2 colcon workspace.",
    "difficulty_level": "advanced",
    "publication_status": "published",
    "featured": true,
    "created_at": "2026-12-20T20:09:27Z",
    "updated_at": "2026-12-26T00:00:00Z",
    "github_url": "https://github.com/sarisarobotics/UAS_Custom_Frame_Autonomy_Stack",
    "github_owner": "sarisarobotics",
    "github_repo": "UAS_Custom_Frame_Autonomy_Stack",
    "programming_languages": [
      "C++",
      "Python",
      "CMake"
    ],
    "license_spdx": "Commercial SaaS",
    "license_name": "SARISA Commercial SaaS · Evaluation & SDK Docs",
    "license_url": "https://github.com/sarisarobotics/UAS_Custom_Frame_Autonomy_Stack",
    "license_verification_status": "verified_non_commercial_or_custom",
    "license_notes": "Commercial aerial autonomy software by SARISA Robotics; project documentation and integration SDK hosted on GitHub Pages (https://github.com/sarisarobotics/UAS_Custom_Frame_Autonomy_Stack).",
    "repository_stars": null,
    "repository_forks": null,
    "repository_open_issues": null,
    "latest_repository_update": "2026-12-20T20:09:27Z",
    "maintenance_status": "active",
    "metadata_checked_at": "2026-12-26T00:00:00Z",
    "last_verified_at": "2026-12-26T00:00:00Z",
    "publisher_name": "SARISA Robotics",
    "publisher_url": "https://github.com/sarisarobotics",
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
