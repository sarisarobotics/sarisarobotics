-- ============================================================================
-- SARISA Robotics — Complete Verified Catalogue Seed SQL
-- Generated deterministically from verified TypeScript/JSON catalogue
-- ============================================================================

BEGIN;

-- Categories
INSERT INTO public.categories (slug, name, description, icon, sort_order) VALUES ('projects', 'Robotics Projects', 'Complete open-source robotic platforms spanning mobile robots, UGVs, manipulators, humanoids, UAVs, underwater, agricultural, and space rovers.', 'cpu', 1) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, icon = EXCLUDED.icon, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (slug, name, description, icon, sort_order) VALUES ('software', 'Software & Frameworks', 'Core robotics middleware, navigation stacks, motion planning, flight control firmware, behavior trees, and hardware control frameworks.', 'layers', 2) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, icon = EXCLUDED.icon, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (slug, name, description, icon, sort_order) VALUES ('simulators', 'Simulation & Digital Twins', 'Physics engines, sensor-realistic virtual worlds, hardware-in-the-loop UAV simulators, and photorealistic digital-twin platforms.', 'box', 3) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, icon = EXCLUDED.icon, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (slug, name, description, icon, sort_order) VALUES ('ai-robotics', 'AI & Robotic Perception', 'Computer vision, SLAM, visual-inertial odometry, 3D point-cloud processing, object detection, reinforcement learning, and vision-language-action policies.', 'eye', 4) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, icon = EXCLUDED.icon, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (slug, name, description, icon, sort_order) VALUES ('aerial-robotics', 'Aerial Robotics & UAS', 'Multirotor, fixed-wing, and VTOL autopilots, MAVLink SDKs, trajectory planners, swarm autonomy, GPS-denied navigation, and drone simulation.', 'plane', 5) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, icon = EXCLUDED.icon, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (slug, name, description, icon, sort_order) VALUES ('hardware', 'Hardware & Components', 'LiDAR sensors, depth and stereo cameras, IMUs, flight controllers, actuators, and edge compute modules with documented ROS 2 drivers.', 'circuit-board', 6) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, icon = EXCLUDED.icon, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (slug, name, description, icon, sort_order) VALUES ('datasets', 'Datasets & Benchmarks', 'Curated multimodal SLAM, autonomous driving, UAV visual-inertial, and robot manipulation datasets with attribution and licensing metadata.', 'database', 7) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, icon = EXCLUDED.icon, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (slug, name, description, icon, sort_order) VALUES ('research', 'Research & Implementations', 'Peer-reviewed robotics algorithms, open research codebases, transformer robot policies, and benchmark frameworks.', 'flask-conical', 8) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, icon = EXCLUDED.icon, sort_order = EXCLUDED.sort_order;
INSERT INTO public.categories (slug, name, description, icon, sort_order) VALUES ('tutorials', 'Learning & Guides', 'Official documentation, hands-on engineering guides, robotics courses, and structured learning paths from fundamentals to field deployment.', 'book-open', 9) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, icon = EXCLUDED.icon, sort_order = EXCLUDED.sort_order;

-- Tags
INSERT INTO public.tags (slug, name) VALUES ('aerial-robotics', 'aerial-robotics') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('arducopter', 'arducopter') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('ardupilot', 'ardupilot') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('arduplane', 'arduplane') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('ardusub', 'ardusub') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('autopilot', 'autopilot') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('colcon', 'colcon') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('commercial-saas', 'commercial-saas') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('control-allocation', 'control-allocation') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('cpp', 'cpp') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('custom-frame', 'custom-frame') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('dds', 'dds') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('digital-twin', 'digital-twin') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('drone-sdk', 'drone-sdk') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('dubins', 'dubins') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('fixed-wing', 'fixed-wing') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('flight-controller', 'flight-controller') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('gazebo', 'gazebo') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('integration-prereq', 'integration-prereq') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('mavlink', 'mavlink') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('mavros', 'mavros') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('mavsdk', 'mavsdk') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('middleware', 'middleware') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('multirotor', 'multirotor') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('ned-enu', 'ned-enu') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('offboard', 'offboard') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('px4', 'px4') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('px4-sitl', 'px4-sitl') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('python', 'python') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('quadplane', 'quadplane') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('robotics-os', 'robotics-os') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('ros2', 'ros2') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('sarisa-uas-stack', 'sarisa-uas-stack') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('sdf', 'sdf') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('simulation', 'simulation') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('swarm', 'swarm') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('sysid', 'sysid') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('tf2', 'tf2') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('uas-common-core', 'uas-common-core') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('uas-custom-frame', 'uas-custom-frame') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('uas-engineering', 'uas-engineering') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('uas-fixed-wing', 'uas-fixed-wing') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('uas-multirotor', 'uas-multirotor') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('uas-vtol', 'uas-vtol') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('uav', 'uav') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('urdf', 'urdf') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('uxrce-dds', 'uxrce-dds') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('vins', 'vins') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('vtol', 'vtol') ON CONFLICT (slug) DO NOTHING;

-- Resources
INSERT INTO public.resources (
  title, slug, short_description, full_description, what_it_does, main_features,
  resource_type, primary_domain, secondary_domains, source_url, github_url, github_owner, github_repo,
  publisher_name, publisher_url, documentation_url, demo_url, programming_languages, frameworks, dependencies,
  supported_ros_distributions, ros_support_tier, ros_evidence_url, simulators, supported_platforms, supported_operating_systems,
  hardware_requirements, installation_notes, difficulty_level, license_name, license_spdx,
  license_url, license_verification_status, license_scope, license_breakdown, license_notes,
  repository_stars, repository_forks, repository_open_issues, latest_repository_update,
  maintenance_status, metadata_checked_at, last_verified_at, verification_method, human_verified_at,
  publication_status, featured
) VALUES (
  'ROS 2 (Robot Operating System 2)', 'ros2', 'Industry-standard open robotics middleware ecosystem built on DDS for modular, real-time multi-robot and autonomous systems.', 'ROS 2 provides publish/subscribe topics, services, actions, tf2 coordinate transforms, lifecycle node management, and build tooling (colcon) over pluggable DDS middleware implementations.', 'Provides standardized inter-process communication, hardware abstraction, introspection CLI tools, and package distribution across Linux, Windows, and embedded RTOS targets.', '{"DDS-based deterministic pub/sub QoS profiles","Managed lifecycle nodes and composable zero-copy executors","tf2 distributed coordinate frame tree","Cross-platform colcon build system and rosbag2 data recording"}'::TEXT[],
  'framework'::public.resource_type_enum, 'aerial_robotics'::public.robotics_domain_enum, '{"aerial_robotics"}'::public.robotics_domain_enum[],
  'https://docs.ros.org', 'https://github.com/ros2/ros2', 'ros2', 'ros2',
  'ros2', 'https://github.com/ros2',
  'https://docs.ros.org/en/jazzy/', NULL, '{"C++","Python"}'::TEXT[], '{"ROS 2","DDS"}'::TEXT[], '{"Fast DDS / CycloneDDS","CMake","Python 3","colcon"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Gazebo","Webots","NVIDIA Isaac Sim","CoppeliaSim"}'::TEXT[], '{"Mobile robots","Manipulators","UAVs","Quadrupeds","Autonomous vehicles"}'::TEXT[], '{"Ubuntu Linux","Windows","macOS"}'::TEXT[],
  '{"x86_64 or ARM64 host (Ubuntu 22.04/24.04 Tier 1)"}'::TEXT[], 'Install Tier-1 binary packages via apt on Ubuntu 24.04 (Jazzy) or Ubuntu 22.04 (Humble) following docs.ros.org.', 'beginner'::public.difficulty_level_enum,
  'Licensed per package (predominantly Apache-2.0 / BSD-3-Clause in ros2.repos)', 'Licensed per package', 'https://github.com/ros2/ros2/blob/rolling/ros2.repos',
  'verified_osi'::public.license_verification_enum, 'per_package',
  NULL, 'ros2/ros2 is a meta-repository referencing upstream ROS 2 packages in ros2.repos; each package repository declares its own license (predominantly Apache-2.0 and BSD-3-Clause).',
  6530, 1008, 142,
  '2026-12-17T03:27:01Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
  'published'::public.publication_status_enum, FALSE
) ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  short_description = EXCLUDED.short_description,
  full_description = EXCLUDED.full_description,
  what_it_does = EXCLUDED.what_it_does,
  publisher_name = EXCLUDED.publisher_name,
  publisher_url = EXCLUDED.publisher_url,
  supported_ros_distributions = EXCLUDED.supported_ros_distributions,
  ros_support_tier = EXCLUDED.ros_support_tier,
  ros_evidence_url = EXCLUDED.ros_evidence_url,
  license_name = EXCLUDED.license_name,
  license_spdx = EXCLUDED.license_spdx,
  license_url = EXCLUDED.license_url,
  license_verification_status = EXCLUDED.license_verification_status,
  license_scope = EXCLUDED.license_scope,
  license_breakdown = EXCLUDED.license_breakdown,
  license_notes = EXCLUDED.license_notes,
  repository_stars = EXCLUDED.repository_stars,
  repository_forks = EXCLUDED.repository_forks,
  repository_open_issues = EXCLUDED.repository_open_issues,
  latest_repository_update = EXCLUDED.latest_repository_update,
  metadata_checked_at = EXCLUDED.metadata_checked_at,
  last_verified_at = EXCLUDED.last_verified_at,
  verification_method = EXCLUDED.verification_method,
  human_verified_at = EXCLUDED.human_verified_at;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ros2' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ros2' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2' AND t.slug = 'dds' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2' AND t.slug = 'middleware' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2' AND t.slug = 'tf2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2' AND t.slug = 'colcon' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2' AND t.slug = 'robotics-os' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2' AND t.slug = 'integration-prereq' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2' AND t.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resources (
  title, slug, short_description, full_description, what_it_does, main_features,
  resource_type, primary_domain, secondary_domains, source_url, github_url, github_owner, github_repo,
  publisher_name, publisher_url, documentation_url, demo_url, programming_languages, frameworks, dependencies,
  supported_ros_distributions, ros_support_tier, ros_evidence_url, simulators, supported_platforms, supported_operating_systems,
  hardware_requirements, installation_notes, difficulty_level, license_name, license_spdx,
  license_url, license_verification_status, license_scope, license_breakdown, license_notes,
  repository_stars, repository_forks, repository_open_issues, latest_repository_update,
  maintenance_status, metadata_checked_at, last_verified_at, verification_method, human_verified_at,
  publication_status, featured
) VALUES (
  'PX4 Autopilot', 'px4-autopilot', 'Autopilot flight control runtime for multirotors, fixed-wing aircraft, VTOLs, and autonomous unmanned systems.', 'PX4 Autopilot delivers deterministic NuttX/Linux flight control, EKF2 multi-sensor state estimation, actuator mixing, safety failsafes, and native ROS 2 uXRCE-DDS integration.', 'Runs real-time inner-loop stabilization, GPS/VIO state fusion, mission state machines, and MAVLink/DDS telemetry on Pixhawk-class autopilots and SITL simulators.', '{"Supports multicopter, fixed-wing, VTOL, rover, and USV airframes","EKF2 sensor fusion supporting GNSS, optical flow, LiDAR range, and external vision","Native ROS 2 uXRCE-DDS client for low-latency companion offboard control","Comprehensive Gazebo and jMAVSim Software-in-the-Loop (SITL) targets"}'::TEXT[],
  'software'::public.resource_type_enum, 'aerial_robotics'::public.robotics_domain_enum, '{"middleware"}'::public.robotics_domain_enum[],
  'https://px4.io', 'https://github.com/PX4/PX4-Autopilot', 'PX4', 'PX4-Autopilot',
  'PX4', 'https://github.com/PX4',
  'https://docs.px4.io/main/en/', NULL, '{"C++","C","Python","CMake"}'::TEXT[], '{"PX4","NuttX","MAVLink","ROS 2 (uXRCE-DDS)"}'::TEXT[], '{"ARM GCC toolchain","CMake","Python 3","Gazebo (for SITL)"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://docs.px4.io/main/en/ros2/user_guide.html',
  '{"Gazebo","jMAVSim","FlightGear"}'::TEXT[], '{"Multirotors","Fixed-wing UAVs","VTOLs","Pixhawk FMUv5/FMUv6X"}'::TEXT[], '{"NuttX RTOS","Ubuntu Linux","macOS"}'::TEXT[],
  '{"Pixhawk FMUv5/v6X flight controller","IMU/barometer/magnetometer","Optional companion computer"}'::TEXT[], 'Build SITL locally with `make px4_sitl gz_x500` on Ubuntu Linux after running `Tools/setup/ubuntu.sh`.', 'intermediate'::public.difficulty_level_enum,
  'BSD 3-Clause "New" or "Revised" License', 'BSD-3-Clause', 'https://github.com/PX4/PX4-Autopilot',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  13294, 16425, 616,
  '2026-12-23T17:53:38Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
  'published'::public.publication_status_enum, FALSE
) ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  short_description = EXCLUDED.short_description,
  full_description = EXCLUDED.full_description,
  what_it_does = EXCLUDED.what_it_does,
  publisher_name = EXCLUDED.publisher_name,
  publisher_url = EXCLUDED.publisher_url,
  supported_ros_distributions = EXCLUDED.supported_ros_distributions,
  ros_support_tier = EXCLUDED.ros_support_tier,
  ros_evidence_url = EXCLUDED.ros_evidence_url,
  license_name = EXCLUDED.license_name,
  license_spdx = EXCLUDED.license_spdx,
  license_url = EXCLUDED.license_url,
  license_verification_status = EXCLUDED.license_verification_status,
  license_scope = EXCLUDED.license_scope,
  license_breakdown = EXCLUDED.license_breakdown,
  license_notes = EXCLUDED.license_notes,
  repository_stars = EXCLUDED.repository_stars,
  repository_forks = EXCLUDED.repository_forks,
  repository_open_issues = EXCLUDED.repository_open_issues,
  latest_repository_update = EXCLUDED.latest_repository_update,
  metadata_checked_at = EXCLUDED.metadata_checked_at,
  last_verified_at = EXCLUDED.last_verified_at,
  verification_method = EXCLUDED.verification_method,
  human_verified_at = EXCLUDED.human_verified_at;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'px4-autopilot' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'px4-autopilot' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-autopilot' AND t.slug = 'px4' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-autopilot' AND t.slug = 'uav' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-autopilot' AND t.slug = 'autopilot' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-autopilot' AND t.slug = 'flight-controller' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-autopilot' AND t.slug = 'mavlink' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-autopilot' AND t.slug = 'vtol' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-autopilot' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-autopilot' AND t.slug = 'integration-prereq' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-autopilot' AND t.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resources (
  title, slug, short_description, full_description, what_it_does, main_features,
  resource_type, primary_domain, secondary_domains, source_url, github_url, github_owner, github_repo,
  publisher_name, publisher_url, documentation_url, demo_url, programming_languages, frameworks, dependencies,
  supported_ros_distributions, ros_support_tier, ros_evidence_url, simulators, supported_platforms, supported_operating_systems,
  hardware_requirements, installation_notes, difficulty_level, license_name, license_spdx,
  license_url, license_verification_status, license_scope, license_breakdown, license_notes,
  repository_stars, repository_forks, repository_open_issues, latest_repository_update,
  maintenance_status, metadata_checked_at, last_verified_at, verification_method, human_verified_at,
  publication_status, featured
) VALUES (
  'ArduPilot', 'ardupilot', 'Versatile GPL-3.0 autopilot suite powering ArduCopter, ArduPlane, ArduRover, and ArduSub across drones, rovers, and ROVs.', 'ArduPilot is a field-proven autopilot runtime suite offering Lua scripting, EKF3 estimation, terrain following, and native DDS/ROS 2 support for SARISA UAV platforms.', 'Provides flight and vehicle stabilization, autonomous waypoint navigation, geofencing, and hardware abstraction across hundreds of autopilot boards.', '{"Unified codebase for copters, planes, VTOLs, ground rovers, and submarines (ArduSub)","Onboard Lua scripting for custom payloads and mission triggers","Native AP_DDS support alongside MAVLink telemetry","Extensive SITL simulator bridge with Gazebo, Webots, and RealFlight"}'::TEXT[],
  'software'::public.resource_type_enum, 'aerial_robotics'::public.robotics_domain_enum, '{}'::public.robotics_domain_enum[],
  'https://ardupilot.org/', 'https://github.com/ArduPilot/ardupilot', 'ArduPilot', 'ardupilot',
  'ArduPilot', 'https://github.com/ArduPilot',
  'https://ardupilot.org/dev/', NULL, '{"C++","Python","C","Objective-C"}'::TEXT[], '{"ArduPilot","ChibiOS","MAVLink","ROS 2 (AP_DDS)"}'::TEXT[], '{"Waf build system","ARM GCC","Python 3","MAVProxy"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://ardupilot.org/dev/docs/ros2.html',
  '{"Gazebo","Webots","Cosys-AirSim"}'::TEXT[], '{"Multirotors","Fixed-wing","VTOL","UGVs","ROVs"}'::TEXT[], '{"ChibiOS RTOS","Ubuntu Linux"}'::TEXT[],
  '{"CubePilot / Pixhawk / Matek / Holybro autopilot board"}'::TEXT[], 'Follow the ArduPilot Dev Wiki to install build prerequisites and run `sim_vehicle.py` for SITL.', 'intermediate'::public.difficulty_level_enum,
  'GNU General Public License v3.0', 'GPL-3.0', 'https://github.com/ArduPilot/ardupilot',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  16626, 22047, 3631,
  '2026-12-23T08:29:53Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
  'published'::public.publication_status_enum, FALSE
) ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  short_description = EXCLUDED.short_description,
  full_description = EXCLUDED.full_description,
  what_it_does = EXCLUDED.what_it_does,
  publisher_name = EXCLUDED.publisher_name,
  publisher_url = EXCLUDED.publisher_url,
  supported_ros_distributions = EXCLUDED.supported_ros_distributions,
  ros_support_tier = EXCLUDED.ros_support_tier,
  ros_evidence_url = EXCLUDED.ros_evidence_url,
  license_name = EXCLUDED.license_name,
  license_spdx = EXCLUDED.license_spdx,
  license_url = EXCLUDED.license_url,
  license_verification_status = EXCLUDED.license_verification_status,
  license_scope = EXCLUDED.license_scope,
  license_breakdown = EXCLUDED.license_breakdown,
  license_notes = EXCLUDED.license_notes,
  repository_stars = EXCLUDED.repository_stars,
  repository_forks = EXCLUDED.repository_forks,
  repository_open_issues = EXCLUDED.repository_open_issues,
  latest_repository_update = EXCLUDED.latest_repository_update,
  metadata_checked_at = EXCLUDED.metadata_checked_at,
  last_verified_at = EXCLUDED.last_verified_at,
  verification_method = EXCLUDED.verification_method,
  human_verified_at = EXCLUDED.human_verified_at;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ardupilot' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ardupilot' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ardupilot' AND t.slug = 'ardupilot' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ardupilot' AND t.slug = 'arducopter' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ardupilot' AND t.slug = 'arduplane' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ardupilot' AND t.slug = 'ardusub' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ardupilot' AND t.slug = 'uav' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ardupilot' AND t.slug = 'mavlink' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ardupilot' AND t.slug = 'integration-prereq' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ardupilot' AND t.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resources (
  title, slug, short_description, full_description, what_it_does, main_features,
  resource_type, primary_domain, secondary_domains, source_url, github_url, github_owner, github_repo,
  publisher_name, publisher_url, documentation_url, demo_url, programming_languages, frameworks, dependencies,
  supported_ros_distributions, ros_support_tier, ros_evidence_url, simulators, supported_platforms, supported_operating_systems,
  hardware_requirements, installation_notes, difficulty_level, license_name, license_spdx,
  license_url, license_verification_status, license_scope, license_breakdown, license_notes,
  repository_stars, repository_forks, repository_open_issues, latest_repository_update,
  maintenance_status, metadata_checked_at, last_verified_at, verification_method, human_verified_at,
  publication_status, featured
) VALUES (
  'MAVSDK', 'mavsdk', 'Cross-language SDK (C++, Python, Swift, Rust/gRPC) for controlling MAVLink-compatible drones, missions, telemetry, and offboard flight.', 'MAVSDK provides ergonomic high-level APIs over raw MAVLink protocols, allowing companion computers and ground apps to execute takeoff, waypoint uploads, camera control, and offboard velocity setpoints safely.', 'Abstracts MAVLink microservice state machines (missions, params, telemetry, gimbal, FTP, offboard) behind async typed SDKs.', '{"Core C++ library with official Python, Swift, and gRPC language wrappers","Reliable mission upload/download and geofence management","Offboard velocity, attitude, and trajectory control plugins","Direct serial, UDP, and TCP transport to PX4 and ArduPilot"}'::TEXT[],
  'library'::public.resource_type_enum, 'aerial_robotics'::public.robotics_domain_enum, '{"middleware"}'::public.robotics_domain_enum[],
  'https://mavsdk.mavlink.io', 'https://github.com/mavlink/MAVSDK', 'mavlink', 'MAVSDK',
  'mavlink', 'https://github.com/mavlink',
  'https://mavsdk.mavlink.io/main/en/', NULL, '{"C++","Python","C","Kotlin"}'::TEXT[], '{"MAVLink","PX4","ArduPilot"}'::TEXT[], '{"C++17 / Python 3.9+","gRPC (for non-C++ bindings)"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{"Gazebo","jMAVSim"}'::TEXT[], '{"Jetson","Raspberry Pi","Ground control stations"}'::TEXT[], '{"Ubuntu Linux","macOS","Windows","Android / iOS"}'::TEXT[],
  '{"Companion computer or ground workstation connected via UART/UDP"}'::TEXT[], 'Install Python bindings with `pip install mavsdk` or build C++ core via CMake.', 'beginner'::public.difficulty_level_enum,
  'BSD 3-Clause "New" or "Revised" License', 'BSD-3-Clause', 'https://github.com/mavlink/MAVSDK',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  982, 676, 16,
  '2026-12-22T06:07:58Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
  'published'::public.publication_status_enum, FALSE
) ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  short_description = EXCLUDED.short_description,
  full_description = EXCLUDED.full_description,
  what_it_does = EXCLUDED.what_it_does,
  publisher_name = EXCLUDED.publisher_name,
  publisher_url = EXCLUDED.publisher_url,
  supported_ros_distributions = EXCLUDED.supported_ros_distributions,
  ros_support_tier = EXCLUDED.ros_support_tier,
  ros_evidence_url = EXCLUDED.ros_evidence_url,
  license_name = EXCLUDED.license_name,
  license_spdx = EXCLUDED.license_spdx,
  license_url = EXCLUDED.license_url,
  license_verification_status = EXCLUDED.license_verification_status,
  license_scope = EXCLUDED.license_scope,
  license_breakdown = EXCLUDED.license_breakdown,
  license_notes = EXCLUDED.license_notes,
  repository_stars = EXCLUDED.repository_stars,
  repository_forks = EXCLUDED.repository_forks,
  repository_open_issues = EXCLUDED.repository_open_issues,
  latest_repository_update = EXCLUDED.latest_repository_update,
  metadata_checked_at = EXCLUDED.metadata_checked_at,
  last_verified_at = EXCLUDED.last_verified_at,
  verification_method = EXCLUDED.verification_method,
  human_verified_at = EXCLUDED.human_verified_at;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'mavsdk' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'mavsdk' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mavsdk' AND t.slug = 'mavsdk' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mavsdk' AND t.slug = 'mavlink' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mavsdk' AND t.slug = 'uav' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mavsdk' AND t.slug = 'drone-sdk' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mavsdk' AND t.slug = 'px4' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mavsdk' AND t.slug = 'python' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mavsdk' AND t.slug = 'cpp' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mavsdk' AND t.slug = 'integration-prereq' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mavsdk' AND t.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resources (
  title, slug, short_description, full_description, what_it_does, main_features,
  resource_type, primary_domain, secondary_domains, source_url, github_url, github_owner, github_repo,
  publisher_name, publisher_url, documentation_url, demo_url, programming_languages, frameworks, dependencies,
  supported_ros_distributions, ros_support_tier, ros_evidence_url, simulators, supported_platforms, supported_operating_systems,
  hardware_requirements, installation_notes, difficulty_level, license_name, license_spdx,
  license_url, license_verification_status, license_scope, license_breakdown, license_notes,
  repository_stars, repository_forks, repository_open_issues, latest_repository_update,
  maintenance_status, metadata_checked_at, last_verified_at, verification_method, human_verified_at,
  publication_status, featured
) VALUES (
  'MAVROS', 'mavros', 'Official MAVLink-to-ROS 1/ROS 2 gateway bridging flight controllers (PX4/ArduPilot) with ROS topics, services, and tf2.', 'MAVROS translates MAVLink telemetry, IMU data, GPS, local position setpoints, and ground-station proxy links into standard ROS 2 messages with automatic ENU/NED coordinate handling.', 'Provides a production-tested ROS 2 node connecting autopilot flight stacks to Nav2, VIO pipelines, and Ground Control Stations.', '{"Bidirectional MAVLink <-> ROS 2 topic and service translation","Automatic ENU (ROS) <-> NED (MAVLink) frame conversion","Plugin architecture for vision pose, optical flow, and obstacle distance","Built-in GCS proxy bridge for QGroundControl / Mission Planner"}'::TEXT[],
  'software'::public.resource_type_enum, 'aerial_robotics'::public.robotics_domain_enum, '{"middleware"}'::public.robotics_domain_enum[],
  'https://github.com/mavlink/mavros', 'https://github.com/mavlink/mavros', 'mavlink', 'mavros',
  'mavlink', 'https://github.com/mavlink',
  'https://github.com/mavlink/mavros/blob/ros2/mavros/README.md', NULL, '{"C++","Python","CMake","Shell"}'::TEXT[], '{"ROS 2","MAVLink","PX4","ArduPilot"}'::TEXT[], '{"ROS 2","mavlink","GeographicLib","tf2_ros"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Gazebo","Cosys-AirSim"}'::TEXT[], '{"PX4 UAVs","ArduPilot UAVs/UGVs/ROVs"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Companion Linux SBC connected over UART or UDP"}'::TEXT[], 'Install via `sudo apt install ros-$ROS_DISTRO-mavros ros-$ROS_DISTRO-mavros-extras` and install GeographicLib datasets.', 'intermediate'::public.difficulty_level_enum,
  'BSD-3-Clause / GPL-3.0 / LGPL-3.0', 'BSD-3-Clause', 'https://github.com/mavlink/mavros',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified triple-licensed repository under BSD, GPLv3, and LGPLv3 per LICENSE.md.',
  1273, 1136, 29,
  '2026-12-23T11:39:44Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
  'published'::public.publication_status_enum, FALSE
) ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  short_description = EXCLUDED.short_description,
  full_description = EXCLUDED.full_description,
  what_it_does = EXCLUDED.what_it_does,
  publisher_name = EXCLUDED.publisher_name,
  publisher_url = EXCLUDED.publisher_url,
  supported_ros_distributions = EXCLUDED.supported_ros_distributions,
  ros_support_tier = EXCLUDED.ros_support_tier,
  ros_evidence_url = EXCLUDED.ros_evidence_url,
  license_name = EXCLUDED.license_name,
  license_spdx = EXCLUDED.license_spdx,
  license_url = EXCLUDED.license_url,
  license_verification_status = EXCLUDED.license_verification_status,
  license_scope = EXCLUDED.license_scope,
  license_breakdown = EXCLUDED.license_breakdown,
  license_notes = EXCLUDED.license_notes,
  repository_stars = EXCLUDED.repository_stars,
  repository_forks = EXCLUDED.repository_forks,
  repository_open_issues = EXCLUDED.repository_open_issues,
  latest_repository_update = EXCLUDED.latest_repository_update,
  metadata_checked_at = EXCLUDED.metadata_checked_at,
  last_verified_at = EXCLUDED.last_verified_at,
  verification_method = EXCLUDED.verification_method,
  human_verified_at = EXCLUDED.human_verified_at;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'mavros' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'mavros' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mavros' AND t.slug = 'mavros' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mavros' AND t.slug = 'mavlink' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mavros' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mavros' AND t.slug = 'px4' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mavros' AND t.slug = 'ardupilot' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mavros' AND t.slug = 'uav' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mavros' AND t.slug = 'integration-prereq' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mavros' AND t.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resources (
  title, slug, short_description, full_description, what_it_does, main_features,
  resource_type, primary_domain, secondary_domains, source_url, github_url, github_owner, github_repo,
  publisher_name, publisher_url, documentation_url, demo_url, programming_languages, frameworks, dependencies,
  supported_ros_distributions, ros_support_tier, ros_evidence_url, simulators, supported_platforms, supported_operating_systems,
  hardware_requirements, installation_notes, difficulty_level, license_name, license_spdx,
  license_url, license_verification_status, license_scope, license_breakdown, license_notes,
  repository_stars, repository_forks, repository_open_issues, latest_repository_update,
  maintenance_status, metadata_checked_at, last_verified_at, verification_method, human_verified_at,
  publication_status, featured
) VALUES (
  'Gazebo (gz-sim)', 'gazebo-sim', 'Modular physics simulator with realistic LiDAR/camera/IMU plugins and native ROS 2 & PX4 aerial SITL integration.', 'Modern Gazebo (Harmonic / Ionic) replaces legacy Gazebo Classic with a distributed Entity-Component-System (ECS) simulation kernel, SDFormat world modeling, and `ros_gz_bridge`.', 'Simulates multi-robot physics, sensors, and environmental conditions so ROS 2 and PX4 software stacks run unmodified against virtual robots.', '{"Entity-Component-System architecture with DART, Bullet, and TPE physics plugins","Simulated 2D/3D LiDAR, RGB-D, stereo, IMU, GPS, and optical flow sensors","First-class ROS 2 transport bridge (`ros_gz`) and PX4/ArduPilot SITL worlds","Distributed multi-machine simulation and headless cloud CI execution"}'::TEXT[],
  'simulator'::public.resource_type_enum, 'aerial_robotics'::public.robotics_domain_enum, '{"aerial_robotics"}'::public.robotics_domain_enum[],
  'https://gazebosim.org', 'https://github.com/gazebosim/gz-sim', 'gazebosim', 'gz-sim',
  'gazebosim', 'https://github.com/gazebosim',
  'https://gazebosim.org/docs', NULL, '{"C++","QML","CMake","Starlark"}'::TEXT[], '{"Gazebo Transport","ROS 2 (ros_gz)","PX4","ArduPilot"}'::TEXT[], '{"SDFormat","gz-physics","gz-rendering","Ogre 2"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Gazebo"}'::TEXT[], '{"Wheeled UGVs","Multirotors","VTOLs","Manipulators","USVs"}'::TEXT[], '{"Ubuntu Linux","macOS","Windows"}'::TEXT[],
  '{"OpenGL/Vulkan GPU recommended; headless CPU mode supported"}'::TEXT[], 'Install Gazebo Harmonic paired with ROS 2 Jazzy (`ros-jazzy-ros-gz`) on Ubuntu 24.04.', 'beginner'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/gazebosim/gz-sim',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  1636, 564, 725,
  '2026-12-23T18:12:50Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
  'published'::public.publication_status_enum, FALSE
) ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  short_description = EXCLUDED.short_description,
  full_description = EXCLUDED.full_description,
  what_it_does = EXCLUDED.what_it_does,
  publisher_name = EXCLUDED.publisher_name,
  publisher_url = EXCLUDED.publisher_url,
  supported_ros_distributions = EXCLUDED.supported_ros_distributions,
  ros_support_tier = EXCLUDED.ros_support_tier,
  ros_evidence_url = EXCLUDED.ros_evidence_url,
  license_name = EXCLUDED.license_name,
  license_spdx = EXCLUDED.license_spdx,
  license_url = EXCLUDED.license_url,
  license_verification_status = EXCLUDED.license_verification_status,
  license_scope = EXCLUDED.license_scope,
  license_breakdown = EXCLUDED.license_breakdown,
  license_notes = EXCLUDED.license_notes,
  repository_stars = EXCLUDED.repository_stars,
  repository_forks = EXCLUDED.repository_forks,
  repository_open_issues = EXCLUDED.repository_open_issues,
  latest_repository_update = EXCLUDED.latest_repository_update,
  metadata_checked_at = EXCLUDED.metadata_checked_at,
  last_verified_at = EXCLUDED.last_verified_at,
  verification_method = EXCLUDED.verification_method,
  human_verified_at = EXCLUDED.human_verified_at;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'gazebo-sim' AND c.slug = 'simulators' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'gazebo-sim' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'gazebo-sim' AND t.slug = 'gazebo' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'gazebo-sim' AND t.slug = 'simulation' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'gazebo-sim' AND t.slug = 'sdf' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'gazebo-sim' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'gazebo-sim' AND t.slug = 'px4-sitl' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'gazebo-sim' AND t.slug = 'digital-twin' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'gazebo-sim' AND t.slug = 'integration-prereq' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'gazebo-sim' AND t.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resources (
  title, slug, short_description, full_description, what_it_does, main_features,
  resource_type, primary_domain, secondary_domains, source_url, github_url, github_owner, github_repo,
  publisher_name, publisher_url, documentation_url, demo_url, programming_languages, frameworks, dependencies,
  supported_ros_distributions, ros_support_tier, ros_evidence_url, simulators, supported_platforms, supported_operating_systems,
  hardware_requirements, installation_notes, difficulty_level, license_name, license_spdx,
  license_url, license_verification_status, license_scope, license_breakdown, license_notes,
  repository_stars, repository_forks, repository_open_issues, latest_repository_update,
  maintenance_status, metadata_checked_at, last_verified_at, verification_method, human_verified_at,
  publication_status, featured
) VALUES (
  'PX4 ROS 2 Bridge (px4_ros_com)', 'px4-ros-com', 'Official PX4 uXRCE-DDS C++ and Python ROS 2 interface exposing VehicleOdometry, TrajectorySetpoint, and OffboardControlMode topics.', 'Provides production examples, timestamp synchronization, NED-to-ENU frame utilities, and offboard trajectory streaming between ROS 2 nodes and PX4 v1.14/v1.15 autopilots.', 'Enables companion computers (Jetson Orin / Raspberry Pi 5) running ROS 2 Humble/Jazzy to fly PX4 drones autonomously in offboard mode.', '{"Direct uXRCE-DDS topic mapping without legacy MAVROS serialization latency","Built-in aerospace NED <-> ROS 2 REP-103 ENU quaternion conversion helpers","Offboard position, velocity, acceleration, and attitude setpoint examples","Identical ROS 2 interface for Gazebo SITL and real Pixhawk flight hardware"}'::TEXT[],
  'library'::public.resource_type_enum, 'aerial_robotics'::public.robotics_domain_enum, '{"middleware"}'::public.robotics_domain_enum[],
  'https://docs.px4.io/main/en/ros2/user_guide.html', 'https://github.com/PX4/px4_ros_com', 'PX4', 'px4_ros_com',
  'PX4', 'https://github.com/PX4',
  'https://docs.px4.io/main/en/ros2/user_guide.html', NULL, '{"C++","Python"}'::TEXT[], '{"PX4","ROS 2","uXRCE-DDS"}'::TEXT[], '{"px4_msgs","Micro-XRCE-DDS-Agent","Eigen3"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://github.com/PX4/px4_ros_com/blob/main/README.md',
  '{"Gazebo"}'::TEXT[], '{"Multirotors","VTOL UAVs","Fixed-wing UAS"}'::TEXT[], '{"Ubuntu Linux","NVIDIA Jetson"}'::TEXT[],
  '{"Pixhawk FCU + companion computer over UART telemetry or Ethernet"}'::TEXT[], 'Clone px4_msgs and px4_ros_com into a colcon workspace and launch MicroXRCEAgent.', 'intermediate'::public.difficulty_level_enum,
  'BSD 3-Clause "New" or "Revised" License', 'BSD-3-Clause', 'https://github.com/PX4/px4_ros_com/blob/HEAD/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified BSD-3-Clause license from PX4/px4_ros_com repository metadata.',
  232, 231, 70,
  '2025-11-21T12:00:00Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
  'published'::public.publication_status_enum, FALSE
) ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  short_description = EXCLUDED.short_description,
  full_description = EXCLUDED.full_description,
  what_it_does = EXCLUDED.what_it_does,
  publisher_name = EXCLUDED.publisher_name,
  publisher_url = EXCLUDED.publisher_url,
  supported_ros_distributions = EXCLUDED.supported_ros_distributions,
  ros_support_tier = EXCLUDED.ros_support_tier,
  ros_evidence_url = EXCLUDED.ros_evidence_url,
  license_name = EXCLUDED.license_name,
  license_spdx = EXCLUDED.license_spdx,
  license_url = EXCLUDED.license_url,
  license_verification_status = EXCLUDED.license_verification_status,
  license_scope = EXCLUDED.license_scope,
  license_breakdown = EXCLUDED.license_breakdown,
  license_notes = EXCLUDED.license_notes,
  repository_stars = EXCLUDED.repository_stars,
  repository_forks = EXCLUDED.repository_forks,
  repository_open_issues = EXCLUDED.repository_open_issues,
  latest_repository_update = EXCLUDED.latest_repository_update,
  metadata_checked_at = EXCLUDED.metadata_checked_at,
  last_verified_at = EXCLUDED.last_verified_at,
  verification_method = EXCLUDED.verification_method,
  human_verified_at = EXCLUDED.human_verified_at;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'px4-ros-com' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'px4-ros-com' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-ros-com' AND t.slug = 'px4' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-ros-com' AND t.slug = 'uxrce-dds' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-ros-com' AND t.slug = 'offboard' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-ros-com' AND t.slug = 'ned-enu' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-ros-com' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-ros-com' AND t.slug = 'uav' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-ros-com' AND t.slug = 'integration-prereq' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-ros-com' AND t.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resources (
  title, slug, short_description, full_description, what_it_does, main_features,
  resource_type, primary_domain, secondary_domains, source_url, github_url, github_owner, github_repo,
  publisher_name, publisher_url, documentation_url, demo_url, programming_languages, frameworks, dependencies,
  supported_ros_distributions, ros_support_tier, ros_evidence_url, simulators, supported_platforms, supported_operating_systems,
  hardware_requirements, installation_notes, difficulty_level, license_name, license_spdx,
  license_url, license_verification_status, license_scope, license_breakdown, license_notes,
  repository_stars, repository_forks, repository_open_issues, latest_repository_update,
  maintenance_status, metadata_checked_at, last_verified_at, verification_method, human_verified_at,
  publication_status, featured
) VALUES (
  'UAS_Common_Core', 'uas-common-core', 'Shared flight autonomy core providing PX4 (Micro XRCE-DDS / MAVSDK) & ArduPilot (MAVROS) bridges, strict NED-ENU transforms, geofences, and mission state machines.', 'UAS_Common_Core isolates all autopilot-specific NED/FRD to ROS 2 REP-105 ENU/FLU frame transforms strictly inside uas_flight_bridge, enforces geofence/battery RTL failsafe policies in uas_safety_manager, and exports reusable corridor mission state machines for vehicle autonomy stacks.', 'Serves as the shared dependency base layer under all UAS_Engineering airframe autonomy stacks so planners and missions stay autopilot-agnostic and REP-103 SI-unit compliant.', '{"Strict NED/FRD to ENU/FLU boundary conversion isolated in uas_flight_bridge","Dual PX4 (Micro XRCE-DDS / px4_msgs, MAVSDK) and ArduPilot (MAVROS / DDS) adapter patterns","Geofence altitude/radius clamps, telemetry timeout monitor, and battery RTL/Land failsafe arbitration","ROS 2 Humble/Jazzy colcon workspace packaging with Dockerfiles and XML/YAML CI workflows"}'::TEXT[],
  'framework'::public.resource_type_enum, 'aerial_robotics'::public.robotics_domain_enum, '{"middleware"}'::public.robotics_domain_enum[],
  'https://sarisarobotics.pages.dev/resources/uas-common-core/', 'https://github.com/sarisarobotics/UAS_Common_Core', 'sarisarobotics', 'UAS_Common_Core',
  'SARISA Robotics', 'https://github.com/sarisarobotics',
  'https://sarisarobotics.pages.dev/guides/uas-common-core-ned-enu-bridge-architecture/', NULL, '{"C++","Python","CMake"}'::TEXT[], '{"ROS 2","PX4 uXRCE-DDS","ArduPilot MAVROS","MAVSDK"}'::TEXT[], '{"rclcpp","std_msgs","geometry_msgs","nav_msgs","px4_msgs"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://sarisarobotics.pages.dev/getting-started/#uas-engineering-suite',
  '{"Gazebo","PX4 SITL"}'::TEXT[], '{"Pixhawk FMUv5/FMUv6X","NVIDIA Jetson Orin","x86_64 Docker Dev"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Pixhawk FMU flight controller","UART / Ethernet companion computer"}'::TEXT[], 'Review the project docs and clone integration manifests from https://github.com/sarisarobotics/UAS_Common_Core.git inside your ROS 2 colcon workspace.', 'intermediate'::public.difficulty_level_enum,
  'SARISA Commercial SaaS · Evaluation & SDK Docs', 'Commercial SaaS', 'https://github.com/sarisarobotics/UAS_Common_Core',
  'verified_non_commercial_or_custom'::public.license_verification_enum, 'single',
  NULL, 'Commercial aerial autonomy software by SARISA Robotics; project documentation and integration SDK hosted on GitHub Pages (https://github.com/sarisarobotics/UAS_Common_Core).',
  NULL, NULL, NULL,
  '2026-12-20T20:09:27Z', 'active'::public.maintenance_status_enum,
  '2026-12-26T00:00:00Z', '2026-12-26T00:00:00Z',
  'human_verified', '2026-12-26T00:00:00Z',
  'published'::public.publication_status_enum, TRUE
) ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  short_description = EXCLUDED.short_description,
  full_description = EXCLUDED.full_description,
  what_it_does = EXCLUDED.what_it_does,
  publisher_name = EXCLUDED.publisher_name,
  publisher_url = EXCLUDED.publisher_url,
  supported_ros_distributions = EXCLUDED.supported_ros_distributions,
  ros_support_tier = EXCLUDED.ros_support_tier,
  ros_evidence_url = EXCLUDED.ros_evidence_url,
  license_name = EXCLUDED.license_name,
  license_spdx = EXCLUDED.license_spdx,
  license_url = EXCLUDED.license_url,
  license_verification_status = EXCLUDED.license_verification_status,
  license_scope = EXCLUDED.license_scope,
  license_breakdown = EXCLUDED.license_breakdown,
  license_notes = EXCLUDED.license_notes,
  repository_stars = EXCLUDED.repository_stars,
  repository_forks = EXCLUDED.repository_forks,
  repository_open_issues = EXCLUDED.repository_open_issues,
  latest_repository_update = EXCLUDED.latest_repository_update,
  metadata_checked_at = EXCLUDED.metadata_checked_at,
  last_verified_at = EXCLUDED.last_verified_at,
  verification_method = EXCLUDED.verification_method,
  human_verified_at = EXCLUDED.human_verified_at;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'uas-common-core' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'uas-common-core' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-common-core' AND t.slug = 'uas-engineering' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-common-core' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-common-core' AND t.slug = 'px4' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-common-core' AND t.slug = 'ardupilot' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-common-core' AND t.slug = 'uxrce-dds' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-common-core' AND t.slug = 'mavros' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-common-core' AND t.slug = 'uas-common-core' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-common-core' AND t.slug = 'sarisa-uas-stack' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-common-core' AND t.slug = 'commercial-saas' ON CONFLICT DO NOTHING;
INSERT INTO public.resources (
  title, slug, short_description, full_description, what_it_does, main_features,
  resource_type, primary_domain, secondary_domains, source_url, github_url, github_owner, github_repo,
  publisher_name, publisher_url, documentation_url, demo_url, programming_languages, frameworks, dependencies,
  supported_ros_distributions, ros_support_tier, ros_evidence_url, simulators, supported_platforms, supported_operating_systems,
  hardware_requirements, installation_notes, difficulty_level, license_name, license_spdx,
  license_url, license_verification_status, license_scope, license_breakdown, license_notes,
  repository_stars, repository_forks, repository_open_issues, latest_repository_update,
  maintenance_status, metadata_checked_at, last_verified_at, verification_method, human_verified_at,
  publication_status, featured
) VALUES (
  'UAS_Multi_Rotor_Autonomy_Stack', 'uas-multirotor-autonomy-stack', 'Autonomous quad/hex/octo rotorcraft ROS 2 stack for offboard flight, obstacle avoidance, VIO/GNSS-denied nav, precision landing & 4 specialized sub-tracks.', 'Built on UAS_Common_Core, UAS_Multi_Rotor_Autonomy_Stack provides modular perception, VIO/LIO localization, 3D ESDF/B-spline planning, offboard control, and precision landing modules, alongside 4 planned research tracks for VINS, DSMAC, decentralized swarms, and high-speed pursuit.', 'Drives quad_x, hex_x, and octo_x multirotors through GNSS-denied obstacle avoidance, inspection, and precision landing with explicit envelope limits (8 m/s cruise, 1.5 m clearance).', '{"Modular perception, localization, planning, control, and mission slots in uas_multirotor_bringup","Safe default kinematic ceilings and 1.5m minimum obstacle clearance parameters","Includes 4 roadmap sub-tracks: VINS, DSMAC terrain matching, Decentralized Swarm & Terminal Intercept","Gazebo SITL and Docker CI targets supporting ROS 2 Humble and Jazzy"}'::TEXT[],
  'project'::public.resource_type_enum, 'aerial_robotics'::public.robotics_domain_enum, '{"swarm_robotics","ai_perception"}'::public.robotics_domain_enum[],
  'https://sarisarobotics.pages.dev/resources/uas-multirotor-autonomy-stack/', 'https://github.com/sarisarobotics/UAS_Multi_Rotor_Autonomy_Stack', 'sarisarobotics', 'UAS_Multi_Rotor_Autonomy_Stack',
  'SARISA Robotics', 'https://github.com/sarisarobotics',
  'https://sarisarobotics.pages.dev/guides/uas-multirotor-gnss-denied-and-swarm-roadmap/', NULL, '{"C++","Python","CMake"}'::TEXT[], '{"ROS 2","PX4 uXRCE-DDS","ArduPilot MAVROS","UAS_Common_Core"}'::TEXT[], '{"rclcpp","std_msgs","geometry_msgs","nav_msgs","sensor_msgs"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://sarisarobotics.pages.dev/getting-started/#uas-engineering-suite',
  '{"Gazebo","PX4 SITL"}'::TEXT[], '{"Quadrotor","Hexacopter","Octocopter","Pixhawk + Jetson Companion"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Stereo/depth camera or 3D LiDAR","Pixhawk FCU","Companion SBC"}'::TEXT[], 'Review the project docs and clone integration manifests from https://github.com/sarisarobotics/UAS_Multi_Rotor_Autonomy_Stack.git inside your ROS 2 colcon workspace.', 'advanced'::public.difficulty_level_enum,
  'SARISA Commercial SaaS · Evaluation & SDK Docs', 'Commercial SaaS', 'https://github.com/sarisarobotics/UAS_Multi_Rotor_Autonomy_Stack',
  'verified_non_commercial_or_custom'::public.license_verification_enum, 'single',
  NULL, 'Commercial aerial autonomy software by SARISA Robotics; project documentation and integration SDK hosted on GitHub Pages (https://github.com/sarisarobotics/UAS_Multi_Rotor_Autonomy_Stack).',
  NULL, NULL, NULL,
  '2026-12-20T20:09:27Z', 'active'::public.maintenance_status_enum,
  '2026-12-26T00:00:00Z', '2026-12-26T00:00:00Z',
  'human_verified', '2026-12-26T00:00:00Z',
  'published'::public.publication_status_enum, TRUE
) ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  short_description = EXCLUDED.short_description,
  full_description = EXCLUDED.full_description,
  what_it_does = EXCLUDED.what_it_does,
  publisher_name = EXCLUDED.publisher_name,
  publisher_url = EXCLUDED.publisher_url,
  supported_ros_distributions = EXCLUDED.supported_ros_distributions,
  ros_support_tier = EXCLUDED.ros_support_tier,
  ros_evidence_url = EXCLUDED.ros_evidence_url,
  license_name = EXCLUDED.license_name,
  license_spdx = EXCLUDED.license_spdx,
  license_url = EXCLUDED.license_url,
  license_verification_status = EXCLUDED.license_verification_status,
  license_scope = EXCLUDED.license_scope,
  license_breakdown = EXCLUDED.license_breakdown,
  license_notes = EXCLUDED.license_notes,
  repository_stars = EXCLUDED.repository_stars,
  repository_forks = EXCLUDED.repository_forks,
  repository_open_issues = EXCLUDED.repository_open_issues,
  latest_repository_update = EXCLUDED.latest_repository_update,
  metadata_checked_at = EXCLUDED.metadata_checked_at,
  last_verified_at = EXCLUDED.last_verified_at,
  verification_method = EXCLUDED.verification_method,
  human_verified_at = EXCLUDED.human_verified_at;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'uas-multirotor-autonomy-stack' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'uas-multirotor-autonomy-stack' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-multirotor-autonomy-stack' AND t.slug = 'uas-engineering' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-multirotor-autonomy-stack' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-multirotor-autonomy-stack' AND t.slug = 'multirotor' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-multirotor-autonomy-stack' AND t.slug = 'px4' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-multirotor-autonomy-stack' AND t.slug = 'vins' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-multirotor-autonomy-stack' AND t.slug = 'swarm' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-multirotor-autonomy-stack' AND t.slug = 'uas-multirotor' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-multirotor-autonomy-stack' AND t.slug = 'sarisa-uas-stack' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-multirotor-autonomy-stack' AND t.slug = 'commercial-saas' ON CONFLICT DO NOTHING;
INSERT INTO public.resources (
  title, slug, short_description, full_description, what_it_does, main_features,
  resource_type, primary_domain, secondary_domains, source_url, github_url, github_owner, github_repo,
  publisher_name, publisher_url, documentation_url, demo_url, programming_languages, frameworks, dependencies,
  supported_ros_distributions, ros_support_tier, ros_evidence_url, simulators, supported_platforms, supported_operating_systems,
  hardware_requirements, installation_notes, difficulty_level, license_name, license_spdx,
  license_url, license_verification_status, license_scope, license_breakdown, license_notes,
  repository_stars, repository_forks, repository_open_issues, latest_repository_update,
  maintenance_status, metadata_checked_at, last_verified_at, verification_method, human_verified_at,
  publication_status, featured
) VALUES (
  'UAS_Fixed_Wing_Autonomy_Stack', 'uas-fixed-wing-autonomy-stack', 'Fixed-wing ROS 2 autonomy stack with stall-envelope safety, pitot airspeed + wind vector fusion, 45m Dubins corridor planning, and L1/TECS control.', 'UAS_Fixed_Wing_Autonomy_Stack bridges companion perception and Dubins corridor routing onto inner L1/TECS flight-controller loops via ArduPilot MAVROS or PX4 uXRCE-DDS, enforcing 11 m/s stall floors, 18 m/s cruise targets, and 6-degree landing approaches.', 'Enables fixed-wing UAVs to plan curvature-bounded Dubins paths, reject crosswinds via pitot+GNSS estimation, and execute catapult/runway missions safely.', '{"Airspeed envelope constraints (11 m/s stall, 18 m/s cruise, 28 m/s max, 35 deg bank limit)","Dubins minimum-turn-radius (45m) and loiter-orbit path planners respecting wind drift","EO/IR target tracking and ADS-B detect-and-avoid perception interfaces","Crosswind SITL regression targeting PX4 gz_advanced_plane and ArduPilot Plane"}'::TEXT[],
  'project'::public.resource_type_enum, 'aerial_robotics'::public.robotics_domain_enum, '{"simulation"}'::public.robotics_domain_enum[],
  'https://sarisarobotics.pages.dev/resources/uas-fixed-wing-autonomy-stack/', 'https://github.com/sarisarobotics/UAS_Fixed_Wing_Autonomy_Stack', 'sarisarobotics', 'UAS_Fixed_Wing_Autonomy_Stack',
  'SARISA Robotics', 'https://github.com/sarisarobotics',
  'https://sarisarobotics.pages.dev/guides/uas-fixed-wing-dubins-tecs-corridor-autonomy/', NULL, '{"C++","Python","CMake"}'::TEXT[], '{"ROS 2","ArduPilot MAVROS","PX4 uXRCE-DDS","UAS_Common_Core"}'::TEXT[], '{"rclcpp","std_msgs","geometry_msgs","nav_msgs","sensor_msgs"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://sarisarobotics.pages.dev/getting-started/#uas-engineering-suite',
  '{"Gazebo","PX4 SITL"}'::TEXT[], '{"Fixed-Wing Airframes","ArduPilot Plane","PX4 Fixed-Wing"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Pitot airspeed tube","GNSS + IMU","Pixhawk / Cube FCU"}'::TEXT[], 'Review the project docs and clone integration manifests from https://github.com/sarisarobotics/UAS_Fixed_Wing_Autonomy_Stack.git inside your ROS 2 colcon workspace.', 'advanced'::public.difficulty_level_enum,
  'SARISA Commercial SaaS · Evaluation & SDK Docs', 'Commercial SaaS', 'https://github.com/sarisarobotics/UAS_Fixed_Wing_Autonomy_Stack',
  'verified_non_commercial_or_custom'::public.license_verification_enum, 'single',
  NULL, 'Commercial aerial autonomy software by SARISA Robotics; project documentation and integration SDK hosted on GitHub Pages (https://github.com/sarisarobotics/UAS_Fixed_Wing_Autonomy_Stack).',
  NULL, NULL, NULL,
  '2026-12-20T20:09:27Z', 'active'::public.maintenance_status_enum,
  '2026-12-26T00:00:00Z', '2026-12-26T00:00:00Z',
  'human_verified', '2026-12-26T00:00:00Z',
  'published'::public.publication_status_enum, TRUE
) ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  short_description = EXCLUDED.short_description,
  full_description = EXCLUDED.full_description,
  what_it_does = EXCLUDED.what_it_does,
  publisher_name = EXCLUDED.publisher_name,
  publisher_url = EXCLUDED.publisher_url,
  supported_ros_distributions = EXCLUDED.supported_ros_distributions,
  ros_support_tier = EXCLUDED.ros_support_tier,
  ros_evidence_url = EXCLUDED.ros_evidence_url,
  license_name = EXCLUDED.license_name,
  license_spdx = EXCLUDED.license_spdx,
  license_url = EXCLUDED.license_url,
  license_verification_status = EXCLUDED.license_verification_status,
  license_scope = EXCLUDED.license_scope,
  license_breakdown = EXCLUDED.license_breakdown,
  license_notes = EXCLUDED.license_notes,
  repository_stars = EXCLUDED.repository_stars,
  repository_forks = EXCLUDED.repository_forks,
  repository_open_issues = EXCLUDED.repository_open_issues,
  latest_repository_update = EXCLUDED.latest_repository_update,
  metadata_checked_at = EXCLUDED.metadata_checked_at,
  last_verified_at = EXCLUDED.last_verified_at,
  verification_method = EXCLUDED.verification_method,
  human_verified_at = EXCLUDED.human_verified_at;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'uas-fixed-wing-autonomy-stack' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'uas-fixed-wing-autonomy-stack' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-fixed-wing-autonomy-stack' AND t.slug = 'uas-engineering' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-fixed-wing-autonomy-stack' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-fixed-wing-autonomy-stack' AND t.slug = 'fixed-wing' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-fixed-wing-autonomy-stack' AND t.slug = 'dubins' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-fixed-wing-autonomy-stack' AND t.slug = 'ardupilot' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-fixed-wing-autonomy-stack' AND t.slug = 'px4' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-fixed-wing-autonomy-stack' AND t.slug = 'uas-fixed-wing' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-fixed-wing-autonomy-stack' AND t.slug = 'sarisa-uas-stack' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-fixed-wing-autonomy-stack' AND t.slug = 'commercial-saas' ON CONFLICT DO NOTHING;
INSERT INTO public.resources (
  title, slug, short_description, full_description, what_it_does, main_features,
  resource_type, primary_domain, secondary_domains, source_url, github_url, github_owner, github_repo,
  publisher_name, publisher_url, documentation_url, demo_url, programming_languages, frameworks, dependencies,
  supported_ros_distributions, ros_support_tier, ros_evidence_url, simulators, supported_platforms, supported_operating_systems,
  hardware_requirements, installation_notes, difficulty_level, license_name, license_spdx,
  license_url, license_verification_status, license_scope, license_breakdown, license_notes,
  repository_stars, repository_forks, repository_open_issues, latest_repository_update,
  maintenance_status, metadata_checked_at, last_verified_at, verification_method, human_verified_at,
  publication_status, featured
) VALUES (
  'UAS_Vtol_Autonomy_Stack', 'uas-vtol-autonomy-stack', 'Autonomous hybrid VTOL (quadplane, tiltrotor, tailsitter) ROS 2 stack featuring abort-safe transition state machines and hover-to-cruise fusion.', 'UAS_Vtol_Autonomy_Stack governs vertical takeoff cylinders, 15 m/s transition airspeed interlocks, 12-second timeout aborts back to hover, dual optical-flow/pitot sensor fusion, and wind-aligned VTOL landing approaches.', 'Manages the full MC -> TRANSITION_FW -> FW -> TRANSITION_MC -> LAND envelope across PX4 gz_standard_vtol and ArduPilot QuadPlane airframes.', '{"Explicit transition_manager state machine with abort_to_hover_on_timeout interlock","Enforces 20m minimum transition altitude and 15.0 m/s target transition airspeed","Mode-aware setpoint router switching cleanly between hover motors and cruise wing loops","Optical-flow/rangefinder hover localization paired with GNSS + pitot cruise estimation"}'::TEXT[],
  'project'::public.resource_type_enum, 'aerial_robotics'::public.robotics_domain_enum, '{"middleware","simulation"}'::public.robotics_domain_enum[],
  'https://sarisarobotics.pages.dev/resources/uas-vtol-autonomy-stack/', 'https://github.com/sarisarobotics/UAS_Vtol_Autonomy_Stack', 'sarisarobotics', 'UAS_Vtol_Autonomy_Stack',
  'SARISA Robotics', 'https://github.com/sarisarobotics',
  'https://sarisarobotics.pages.dev/guides/uas-vtol-transition-manager-safety-envelope/', NULL, '{"C++","Python","CMake"}'::TEXT[], '{"ROS 2","PX4 uXRCE-DDS","ArduPilot MAVROS","UAS_Common_Core"}'::TEXT[], '{"rclcpp","std_msgs","geometry_msgs","nav_msgs","sensor_msgs"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://sarisarobotics.pages.dev/getting-started/#uas-engineering-suite',
  '{"Gazebo","PX4 SITL"}'::TEXT[], '{"QuadPlane VTOL","Tiltrotor","Tailsitter","Pixhawk FCU"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Downward rangefinder + optical flow","Pitot airspeed","Lift + pusher ESCs"}'::TEXT[], 'Review the project docs and clone integration manifests from https://github.com/sarisarobotics/UAS_Vtol_Autonomy_Stack.git inside your ROS 2 colcon workspace.', 'advanced'::public.difficulty_level_enum,
  'SARISA Commercial SaaS · Evaluation & SDK Docs', 'Commercial SaaS', 'https://github.com/sarisarobotics/UAS_Vtol_Autonomy_Stack',
  'verified_non_commercial_or_custom'::public.license_verification_enum, 'single',
  NULL, 'Commercial aerial autonomy software by SARISA Robotics; project documentation and integration SDK hosted on GitHub Pages (https://github.com/sarisarobotics/UAS_Vtol_Autonomy_Stack).',
  NULL, NULL, NULL,
  '2026-12-20T20:09:27Z', 'active'::public.maintenance_status_enum,
  '2026-12-26T00:00:00Z', '2026-12-26T00:00:00Z',
  'human_verified', '2026-12-26T00:00:00Z',
  'published'::public.publication_status_enum, TRUE
) ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  short_description = EXCLUDED.short_description,
  full_description = EXCLUDED.full_description,
  what_it_does = EXCLUDED.what_it_does,
  publisher_name = EXCLUDED.publisher_name,
  publisher_url = EXCLUDED.publisher_url,
  supported_ros_distributions = EXCLUDED.supported_ros_distributions,
  ros_support_tier = EXCLUDED.ros_support_tier,
  ros_evidence_url = EXCLUDED.ros_evidence_url,
  license_name = EXCLUDED.license_name,
  license_spdx = EXCLUDED.license_spdx,
  license_url = EXCLUDED.license_url,
  license_verification_status = EXCLUDED.license_verification_status,
  license_scope = EXCLUDED.license_scope,
  license_breakdown = EXCLUDED.license_breakdown,
  license_notes = EXCLUDED.license_notes,
  repository_stars = EXCLUDED.repository_stars,
  repository_forks = EXCLUDED.repository_forks,
  repository_open_issues = EXCLUDED.repository_open_issues,
  latest_repository_update = EXCLUDED.latest_repository_update,
  metadata_checked_at = EXCLUDED.metadata_checked_at,
  last_verified_at = EXCLUDED.last_verified_at,
  verification_method = EXCLUDED.verification_method,
  human_verified_at = EXCLUDED.human_verified_at;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'uas-vtol-autonomy-stack' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'uas-vtol-autonomy-stack' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-vtol-autonomy-stack' AND t.slug = 'uas-engineering' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-vtol-autonomy-stack' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-vtol-autonomy-stack' AND t.slug = 'vtol' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-vtol-autonomy-stack' AND t.slug = 'quadplane' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-vtol-autonomy-stack' AND t.slug = 'px4' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-vtol-autonomy-stack' AND t.slug = 'ardupilot' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-vtol-autonomy-stack' AND t.slug = 'uas-vtol' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-vtol-autonomy-stack' AND t.slug = 'sarisa-uas-stack' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-vtol-autonomy-stack' AND t.slug = 'commercial-saas' ON CONFLICT DO NOTHING;
INSERT INTO public.resources (
  title, slug, short_description, full_description, what_it_does, main_features,
  resource_type, primary_domain, secondary_domains, source_url, github_url, github_owner, github_repo,
  publisher_name, publisher_url, documentation_url, demo_url, programming_languages, frameworks, dependencies,
  supported_ros_distributions, ros_support_tier, ros_evidence_url, simulators, supported_platforms, supported_operating_systems,
  hardware_requirements, installation_notes, difficulty_level, license_name, license_spdx,
  license_url, license_verification_status, license_scope, license_breakdown, license_notes,
  repository_stars, repository_forks, repository_open_issues, latest_repository_update,
  maintenance_status, metadata_checked_at, last_verified_at, verification_method, human_verified_at,
  publication_status, featured
) VALUES (
  'UAS_Custom_Frame_Autonomy_Stack', 'uas-custom-frame-autonomy-stack', 'Experimental UAS autonomy stack for coaxial, tri-rotor, morphing & tethered rigs with parametric URDF/SDF inertia, custom effectiveness matrices & sys-ID.', 'UAS_Custom_Frame_Autonomy_Stack gives airframe engineers parametric URDF/Xacro descriptions, control-allocation effectiveness mixers, skewed IMU estimator templates, and tethered flight-test profiles (10m altitude / 20 deg tilt clamps) for non-standard multi-actuator rigs.', 'Bridges CAD inertia tensors and thrust-stand curves into PX4 Control Allocation or ArduPilot scripting for safe tethered and sys-ID flight campaigns.', '{"Parametric URDF/Xacro & Gazebo SDF inertia and rotor arm definitions in description/","Custom mixer effectiveness matrices and saturation handling in control_allocation/","Tethered test_mode safety limits (10m max alt, 20 deg max tilt, chirp/doublet sys-ID logging)","Estimator templates supporting non-orthogonal sensor and IMU mounting orientations"}'::TEXT[],
  'project'::public.resource_type_enum, 'aerial_robotics'::public.robotics_domain_enum, '{"simulation","hardware_sensors"}'::public.robotics_domain_enum[],
  'https://sarisarobotics.pages.dev/resources/uas-custom-frame-autonomy-stack/', 'https://github.com/sarisarobotics/UAS_Custom_Frame_Autonomy_Stack', 'sarisarobotics', 'UAS_Custom_Frame_Autonomy_Stack',
  'SARISA Robotics', 'https://github.com/sarisarobotics',
  'https://sarisarobotics.pages.dev/guides/uas-custom-frame-control-allocation-sysid/', NULL, '{"C++","Python","CMake"}'::TEXT[], '{"ROS 2","PX4 Control Allocation","ArduPilot Scripting","UAS_Common_Core"}'::TEXT[], '{"rclcpp","std_msgs","geometry_msgs","nav_msgs","sensor_msgs"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://sarisarobotics.pages.dev/getting-started/#uas-engineering-suite',
  '{"Gazebo","PX4 SITL"}'::TEXT[], '{"Coaxial UAVs","Tri-Rotors","Morphing Rigs","Tethered Testbeds"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Custom airframe + ESC thrust stand","Tether rig / Pixhawk FCU"}'::TEXT[], 'Review the project docs and clone integration manifests from https://github.com/sarisarobotics/UAS_Custom_Frame_Autonomy_Stack.git inside your ROS 2 colcon workspace.', 'advanced'::public.difficulty_level_enum,
  'SARISA Commercial SaaS · Evaluation & SDK Docs', 'Commercial SaaS', 'https://github.com/sarisarobotics/UAS_Custom_Frame_Autonomy_Stack',
  'verified_non_commercial_or_custom'::public.license_verification_enum, 'single',
  NULL, 'Commercial aerial autonomy software by SARISA Robotics; project documentation and integration SDK hosted on GitHub Pages (https://github.com/sarisarobotics/UAS_Custom_Frame_Autonomy_Stack).',
  NULL, NULL, NULL,
  '2026-12-20T20:09:27Z', 'active'::public.maintenance_status_enum,
  '2026-12-26T00:00:00Z', '2026-12-26T00:00:00Z',
  'human_verified', '2026-12-26T00:00:00Z',
  'published'::public.publication_status_enum, TRUE
) ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  short_description = EXCLUDED.short_description,
  full_description = EXCLUDED.full_description,
  what_it_does = EXCLUDED.what_it_does,
  publisher_name = EXCLUDED.publisher_name,
  publisher_url = EXCLUDED.publisher_url,
  supported_ros_distributions = EXCLUDED.supported_ros_distributions,
  ros_support_tier = EXCLUDED.ros_support_tier,
  ros_evidence_url = EXCLUDED.ros_evidence_url,
  license_name = EXCLUDED.license_name,
  license_spdx = EXCLUDED.license_spdx,
  license_url = EXCLUDED.license_url,
  license_verification_status = EXCLUDED.license_verification_status,
  license_scope = EXCLUDED.license_scope,
  license_breakdown = EXCLUDED.license_breakdown,
  license_notes = EXCLUDED.license_notes,
  repository_stars = EXCLUDED.repository_stars,
  repository_forks = EXCLUDED.repository_forks,
  repository_open_issues = EXCLUDED.repository_open_issues,
  latest_repository_update = EXCLUDED.latest_repository_update,
  metadata_checked_at = EXCLUDED.metadata_checked_at,
  last_verified_at = EXCLUDED.last_verified_at,
  verification_method = EXCLUDED.verification_method,
  human_verified_at = EXCLUDED.human_verified_at;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'uas-custom-frame-autonomy-stack' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'uas-custom-frame-autonomy-stack' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-custom-frame-autonomy-stack' AND t.slug = 'uas-engineering' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-custom-frame-autonomy-stack' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-custom-frame-autonomy-stack' AND t.slug = 'custom-frame' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-custom-frame-autonomy-stack' AND t.slug = 'control-allocation' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-custom-frame-autonomy-stack' AND t.slug = 'urdf' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-custom-frame-autonomy-stack' AND t.slug = 'sysid' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-custom-frame-autonomy-stack' AND t.slug = 'uas-custom-frame' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-custom-frame-autonomy-stack' AND t.slug = 'sarisa-uas-stack' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-custom-frame-autonomy-stack' AND t.slug = 'commercial-saas' ON CONFLICT DO NOTHING;

-- Curated Collections
INSERT INTO public.collections (slug, title, subtitle, editorial_intro, target_audience, featured, publication_status) VALUES ('uas-engineering-autonomy-suite', 'SARISA UAS Commercial Autonomy Suite (5 Stacks)', 'Modular proprietary aerial autonomy stack suite spanning Common Core, Multi-Rotor, Fixed-Wing, VTOL, and Custom Frame platforms.', 'Engineered around strict downward dependency isolation: UAS_Common_Core handles autopilot frame boundaries, geofence/battery failsafes, and mission sequencing, powering four dedicated airframe stacks for production UAV deployments.', 'UAV engineering teams, commercial drone OEMs, and GNC flight-software engineers.', TRUE, 'published'::public.publication_status_enum) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, editorial_intro = EXCLUDED.editorial_intro, target_audience = EXCLUDED.target_audience, featured = EXCLUDED.featured;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 0, 'Houses uas_flight_bridge so NED/ENU frame conversions stay strictly outside vehicle planners.' FROM public.collections c, public.resources r WHERE c.slug = 'uas-engineering-autonomy-suite' AND r.slug = 'uas-common-core' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 1, NULL FROM public.collections c, public.resources r WHERE c.slug = 'uas-engineering-autonomy-suite' AND r.slug = 'uas-multirotor-autonomy-stack' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 2, NULL FROM public.collections c, public.resources r WHERE c.slug = 'uas-engineering-autonomy-suite' AND r.slug = 'uas-fixed-wing-autonomy-stack' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 3, 'Includes transition_manager FSM enforcing airspeed gates and timeout aborts back to hover.' FROM public.collections c, public.resources r WHERE c.slug = 'uas-engineering-autonomy-suite' AND r.slug = 'uas-vtol-autonomy-stack' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 4, NULL FROM public.collections c, public.resources r WHERE c.slug = 'uas-engineering-autonomy-suite' AND r.slug = 'uas-custom-frame-autonomy-stack' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collections (slug, title, subtitle, editorial_intro, target_audience, featured, publication_status) VALUES ('open-source-uav-software-stack', 'Flight Controllers & Companion Integration Prerequisites', 'Core autopilot firmware targets, ROS 2 middleware, MAVLink bridges, and Gazebo SITL runtimes integrated by SARISA stacks.', 'SARISA autonomy modules plug directly onto deterministic flight controllers (PX4 and ArduPilot) and ROS 2 DDS transport runtimes. These seven foundational runtime prerequisites cover firmware, simulation, and companion bridges.', 'Integrators setting up ROS 2 Humble/Jazzy companion computers and Gazebo SITL benches.', TRUE, 'published'::public.publication_status_enum) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, editorial_intro = EXCLUDED.editorial_intro, target_audience = EXCLUDED.target_audience, featured = EXCLUDED.featured;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 0, 'Target BSD-3-Clause flight controller using Micro XRCE-DDS for native ROS 2 offboard flight.' FROM public.collections c, public.resources r WHERE c.slug = 'open-source-uav-software-stack' AND r.slug = 'px4-autopilot' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 1, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-uav-software-stack' AND r.slug = 'ardupilot' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 2, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-uav-software-stack' AND r.slug = 'ros2' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 3, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-uav-software-stack' AND r.slug = 'px4-ros-com' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 4, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-uav-software-stack' AND r.slug = 'mavsdk' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 5, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-uav-software-stack' AND r.slug = 'mavros' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 6, 'Runs gz_x500, gz_advanced_plane, and gz_standard_vtol SIL worlds before hardware bench tests.' FROM public.collections c, public.resources r WHERE c.slug = 'open-source-uav-software-stack' AND r.slug = 'gazebo-sim' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;

-- Learning Paths
INSERT INTO public.learning_paths (slug, title, description, target_audience, difficulty_level, estimated_hours, outcomes, featured, publication_status) VALUES ('building-an-autonomous-uav-with-px4', 'SARISA Multi-Rotor & Common Core Bringup Track', 'Step-by-step workflow to deploy UAS_Common_Core, isolate NED ↔ ENU frames over PX4 uXRCE-DDS or ArduPilot MAVROS, verify Gazebo SITL, and build offboard multirotor autonomy.', 'UAV software engineers deploying SARISA UAS_Common_Core & UAS_Multi_Rotor stacks', 'intermediate'::public.difficulty_level_enum, 18, '{"Isolate PX4/ArduPilot NED/FRD transforms cleanly inside uas_flight_bridge","Enforce 120m geofences, 25% battery RTL failsafes, and 2.0s link timeouts in uas_safety_manager","Run deterministic Gazebo SITL offboard hover & obstacle-avoidance regressions","Integrate VINS, DSMAC, Decentralized Swarm, and Intercept modules on top of uas_multirotor_bringup"}'::TEXT[], TRUE, 'published'::public.publication_status_enum) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;
INSERT INTO public.learning_paths (slug, title, description, target_audience, difficulty_level, estimated_hours, outcomes, featured, publication_status) VALUES ('getting-started-with-ros2', 'Fixed-Wing, Hybrid VTOL & Custom Airframe Track', 'Configure airspeed envelopes (Dubins/TECS), engineer abort-safe quadplane transitions in transition_manager, and validate custom multi-actuator URDF inertia and mixer effectiveness matrices.', 'Senior GNC, VTOL, and custom UAV airframe integration engineers', 'advanced'::public.difficulty_level_enum, 22, '{"Enforce 11 m/s stall floors and 45 m Dubins turn radii in UAS_Fixed_Wing_Autonomy_Stack","Configure 15 m/s airspeed transition gates and 12 s timeout aborts in UAS_Vtol_Autonomy_Stack","Derive custom mixer matrices and tethered limits (10 m alt / 20 deg tilt) in UAS_Custom_Frame_Autonomy_Stack"}'::TEXT[], TRUE, 'published'::public.publication_status_enum) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;

-- Engineering Guides
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('uas-common-core-ned-enu-bridge-architecture', 'How to Build & Run UAS_Common_Core: NED/ENU Frame Isolation & Safety Arbitration', 'Step-by-step project guide showing how UAS_Common_Core separates autopilot NED/FRD frames behind uas_flight_bridge, enforces 120 m geofences, and drives mission state machines.', '## What UAS_Common_Core Does

Mixing aerospace **NED / FRD** coordinates from PX4 or ArduPilot directly inside ROS 2 autonomy planners (**ENU / FLU** per REP-105) is a top source of inverted-axis takeoff hazards. **`UAS_Common_Core`** provides the shared commercial backbone so every vehicle stack stays autopilot-agnostic.

### Core Modules Inside `src/`
1. **`uas_flight_bridge/`**: The sole boundary module converting PX4 (`Micro XRCE-DDS` / `px4_msgs` / `MAVSDK`) and ArduPilot (`MAVROS`) frames cleanly between NED/FRD and `map -> odom -> base_link` ENU/FLU.
2. **`uas_safety_manager/`**: Enforces configurable geofence bounds (`max_altitude_m: 120.0`, `max_radius_m: 500.0`), monitors heartbeat deadlines (`telemetry_timeout_s: 2.0`), and arbitrates automatic RTL (`25.0%`) and Land (`15.0%`) battery failsafes.
3. **`uas_mission_core/`**: Reusable waypoint/corridor mission state machine and structured status telemetry publisher.

### How to Build & Launch
```bash
git clone https://github.com/sarisarobotics/UAS_Common_Core.git
source /opt/ros/humble/setup.bash
rosdep install --from-paths src --ignore-src -r -y
colcon build --symlink-install --packages-up-to uas_common_bringup
source install/setup.bash
```

Verify every quaternion axis rotation first inside **SARISA Workbench NED ↔ ENU Converter** before launching SITL or HIL tests.', 'aerial_robotics'::public.robotics_domain_enum, 'intermediate'::public.difficulty_level_enum, 18, (SELECT id FROM public.learning_paths WHERE slug = 'building-an-autonomous-uav-with-px4'), 1, '{"ROS 2 Humble or Jazzy","PX4 Micro XRCE-DDS or ArduPilot MAVROS fundamentals"}'::TEXT[], '{"uas-common-core","px4-autopilot","ardupilot","px4-ros-com","mavsdk","mavros"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-26T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('uas-multirotor-gnss-denied-and-swarm-roadmap', 'How to Build UAS_Multi_Rotor: Offboard Flight, VINS, DSMAC & Decentralized Swarms', 'Complete implementation walkthrough for uas_multirotor_bringup, default safety kinematics (8 m/s cruise, 1.5 m clearance), and its 4 specialized multi-rotor autonomy tracks.', '## What UAS_Multi_Rotor_Autonomy_Stack Does

Built directly atop `UAS_Common_Core`, **`UAS_Multi_Rotor_Autonomy_Stack`** powers `quad_x`, `hex_x`, and `octo_x` multirotors with conservative safety defaults (`max_horizontal_speed_mps: 8.0`, `max_ascent_speed_mps: 3.0`, `min_obstacle_distance_m: 1.5`).

### Core Architecture Slots
- **`perception/`**: Stereo/depth/LiDAR obstacle processing and AprilTag precision-landing target detection.
- **`localization/`**: EKF, visual-inertial odometry, and LIO fusion nodes outputting smoothed state estimates.
- **`planning/` & `control/`**: Local 3D corridor replanners feeding ENU setpoints cleanly through `uas_flight_bridge`.
- **`mission/`**: Automated takeoff (`3.0 m`), inspection survey legs, precision pad alignment, and RTL fail-safe recovery.

### 4 Specialized Multi-Rotor Autonomy Modules
1. **`Vins_Autonomy_Stack`**: Hardware time-synced stereo-IMU odometry for GPS-denied interiors and forest canopy flights.
2. **`Dsmac_Autonomy_Stack`**: Nadir Digital Scene Matching Area Correlator matching camera frames to ortho-imagery priors to cancel drift.
3. **`Decentralized_Swarm_Autonomy_Stack`**: Distributed trajectory deconfliction and formation flight without a ground-station SPOF.
4. **`Kamikazi_Autonomy_Stack`**: High-rate reactive pursuit guidance and SE(3) body-rate envelope verification in SITL.', 'aerial_robotics'::public.robotics_domain_enum, 'advanced'::public.difficulty_level_enum, 24, (SELECT id FROM public.learning_paths WHERE slug = 'building-an-autonomous-uav-with-px4'), 4, '{"UAS_Common_Core built cleanly","PX4 SITL gz_x500 setup"}'::TEXT[], '{"uas-multirotor-autonomy-stack","uas-common-core","px4-autopilot","mavsdk","gazebo-sim"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-26T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('uas-fixed-wing-dubins-tecs-corridor-autonomy', 'How to Run UAS_Fixed_Wing: Stall Envelopes, Wind Estimation & Dubins L1/TECS', 'Architecting fixed-wing UAS corridors with 11 m/s stall protection, pitot+GNSS wind vector fusion, 45 m minimum-turn Dubins planning, and 6-deg glide-slope landings.', '## What UAS_Fixed_Wing_Autonomy_Stack Does

Unlike rotorcraft, fixed-wing aircraft cannot hover or turn on a zero radius. **`UAS_Fixed_Wing_Autonomy_Stack`** enforces continuous aerodynamic envelopes across every planner and mission leg.

### Key Configured Bounds (`platform.params.yaml`)
- **Airspeed Envelope**: Stall floor `11.0 m/s`, nominal cruise `18.0 m/s`, max airspeed `28.0 m/s`.
- **Dubins Corridor Constraints**: `min_turn_radius_m: 45.0`, `max_bank_angle_deg: 35.0`, and `loiter_radius_m: 60.0`.
- **Launch & Recovery**: Catapult/hand/runway launch gates, wind-corrected orbit holds, and `6.0 deg` glide-slope approach sequencing.

### How to Test in SITL
```bash
git clone https://github.com/sarisarobotics/UAS_Fixed_Wing_Autonomy_Stack.git
colcon build --symlink-install --packages-up-to uas_fixed_wing_bringup
```
Test wind gusts and crosswind crab angles in ArduPilot Plane SITL (`ardupilot_mavros`) or PX4 `gz_advanced_plane` prior to runway trials.', 'aerial_robotics'::public.robotics_domain_enum, 'advanced'::public.difficulty_level_enum, 22, (SELECT id FROM public.learning_paths WHERE slug = 'getting-started-with-ros2'), 1, '{"Fixed-wing aerodynamics & TECS basics","ArduPilot Plane or PX4 fixed-wing SITL"}'::TEXT[], '{"uas-fixed-wing-autonomy-stack","uas-common-core","ardupilot","px4-autopilot","mavros"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-26T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('uas-vtol-transition-manager-safety-envelope', 'How to Engineer UAS_Vtol: Abort-Safe MC-to-Fixed-Wing Transition State Machines', 'Implementing the transition_manager FSM (MC -> TRANSITION_FW -> FW -> TRANSITION_MC -> LAND), 15 m/s pitot gates, 20 m floor checks, and back-transition aborts.', '## What UAS_Vtol_Autonomy_Stack Does

The transition corridor between multicopter hover and forward aerodynamic wing flight is the highest-risk regime for quadplanes and tiltrotors. **`UAS_Vtol_Autonomy_Stack`** enforces deterministic interlocks inside `transition_manager/`.

### Mandatory Transition Interlocks (`config/platform.params.yaml`)
1. **Altitude Gate**: Forward transition cannot trigger below `min_transition_altitude_m: 20.0`.
2. **Airspeed Gate**: Lift rotors remain armed until pitot airspeed clears `target_transition_airspeed_mps: 15.0`, transitioning smoothly into `20.0 m/s` fixed-wing cruise.
3. **Timeout Abort**: If transition stalls past `max_transition_duration_s: 12.0`, `abort_to_hover_on_timeout: true` immediately executes safe hover recovery.

Verify headwind, tailwind, and crosswind abort scenarios in PX4 `gz_standard_vtol` or ArduPilot QuadPlane SITL.', 'aerial_robotics'::public.robotics_domain_enum, 'advanced'::public.difficulty_level_enum, 20, (SELECT id FROM public.learning_paths WHERE slug = 'getting-started-with-ros2'), 2, '{"Fixed-wing L1/TECS + Multirotor hover fundamentals"}'::TEXT[], '{"uas-vtol-autonomy-stack","uas-common-core","px4-autopilot","ardupilot","gazebo-sim"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-26T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('uas-custom-frame-control-allocation-sysid', 'How to Calibrate UAS_Custom_Frame: Mixer Matrices, URDF Inertia & Tethered Sys-ID', 'Bringing up coaxial, tri-rotor, morphing, and 6-actuator rigs with parametric URDF/SDF inertia tensors, effectiveness matrices, and 10m/20deg tethered safety clamps.', '## What UAS_Custom_Frame_Autonomy_Stack Does

Non-standard multirotors—coaxial rigs, tilted tri-rotors, and morphing experimental airframes—cannot fly reliably with off-the-shelf quad_x mixers. **`UAS_Custom_Frame_Autonomy_Stack`** provides full geometric and sys-ID tooling from CAD to first tethered hover.

### Integration Workflow
1. **Parametric URDF & SDF (`description/`)**: Validate solid link inertia diagonals in **SARISA Workbench URDF Validator** so Gazebo contact dynamics never blow up.
2. **Control Allocation (`control_allocation/`)**: Encode calibrated ESC thrust curves and effectiveness matrices supporting custom actuator counts (`actuator_count: 6`).
3. **Tethered Sys-ID (`test_mode`)**: Lock conservative experimental guards (`tethered_safety_limits: true`, `max_altitude_m: 10.0`, `max_tilt_deg: 20.0`) while logging doublet and frequency-sweep chirp excitations.', 'aerial_robotics'::public.robotics_domain_enum, 'advanced'::public.difficulty_level_enum, 21, (SELECT id FROM public.learning_paths WHERE slug = 'getting-started-with-ros2'), 3, '{"URDF/Xacro modeling & PID tuning fundamentals"}'::TEXT[], '{"uas-custom-frame-autonomy-stack","uas-common-core","px4-autopilot","gazebo-sim"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-26T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('px4-offboard-ros2-architecture', 'PX4 Offboard Control with ROS 2: uXRCE-DDS, MAVSDK & Frame Conversions', 'Learn how companion computers communicate with PX4 over Micro XRCE-DDS vs MAVLink, convert ENU-to-NED frames safely, and handle offboard keep-alive heartbeats.', '## Flight Controller vs Companion Boundaries

Never run heavy perception or trajectory optimization directly on the flight controller MCU. Let **PX4** stabilize inner rate/attitude loops at 1 kHz while your ROS 2 companion publishes outer setpoints via **`UAS_Common_Core`**.

### Critical Offboard Rules
- Stream `OffboardControlMode` keep-alive messages continuously at >= 5 Hz before engaging Offboard mode.
- Isolate NED <-> ENU frame transformations cleanly inside `uas_flight_bridge` rather than negating axes inline in planner nodes.', 'aerial_robotics'::public.robotics_domain_enum, 'intermediate'::public.difficulty_level_enum, 25, (SELECT id FROM public.learning_paths WHERE slug = 'building-an-autonomous-uav-with-px4'), 2, '{"PX4 SITL basics","ROS 2 topics & QoS"}'::TEXT[], '{"px4-autopilot","px4-ros-com","mavsdk","mavros","uas-common-core"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-26T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('px4-ros2-gazebo-sitl-reproducible-workflow', 'Reproducible PX4 + Gazebo + ROS 2 uXRCE-DDS SITL Workflow', 'Step-by-step container and host bringup launching PX4 Gazebo X500 SITL, MicroXRCEAgent, and SARISA offboard nodes safely.', '## Deterministic SITL Bringup Sequence

Every controller edit should pass Gazebo Software-in-the-Loop regression before touching brushless motors or battery packs.

```bash
# Terminal 1: PX4 Gazebo X500 SITL
cd ~/PX4-Autopilot && make px4_sitl gz_x500

# Terminal 2: Micro XRCE-DDS Agent
MicroXRCEAgent udp4 -p 8888
```

Verify `ros2 topic list | grep /fmu`, check NED/ENU signs in **SARISA Workbench**, and verify hover throttle margins before hardware bench tests.', 'aerial_robotics'::public.robotics_domain_enum, 'intermediate'::public.difficulty_level_enum, 22, (SELECT id FROM public.learning_paths WHERE slug = 'building-an-autonomous-uav-with-px4'), 3, '{"ROS 2 Humble or Jazzy","Ubuntu 22.04/24.04 or Docker"}'::TEXT[], '{"px4-autopilot","px4-ros-com","gazebo-sim","uas-common-core"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-26T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('uav-gps-denied-vio-workflow', 'GPS-Denied UAV Navigation: External Vision Fusion & Safety Checks', 'How to configure EKF2 external vision inputs, time synchronization, vibration isolation, and innovation checks for indoor and denied-GNSS flight.', '## Reliable Indoor & GNSS-Denied State Estimation

Visual-inertial navigation fails quickly when rolling-shutter cameras, poorly isolated IMUs, or uncalibrated extrinsics corrupt EKF2 innovation gates.

### Engineering Checklist
1. Use global-shutter synchronized stereo/IMU hardware wired over high-bandwidth CSI or Ethernet.
2. Pipe clean FRD/NED odometry messages to `/fmu/in/vehicle_visual_odometry` via `uas_flight_bridge`.
3. Configure downward rangefinder + optical flow backup inside `UAS_Multi_Rotor_Autonomy_Stack` for textureless zones.', 'aerial_robotics'::public.robotics_domain_enum, 'advanced'::public.difficulty_level_enum, 26, (SELECT id FROM public.learning_paths WHERE slug = NULL), 5, '{"PX4 offboard architecture","Camera-IMU hardware synchronization"}'::TEXT[], '{"uas-multirotor-autonomy-stack","uas-common-core","px4-autopilot","px4-ros-com"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-26T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;

COMMIT;
