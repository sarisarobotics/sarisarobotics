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
INSERT INTO public.tags (slug, name) VALUES ('2d-lidar', '2d-lidar') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('2d-scan', '2d-scan') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('3d-detection', '3d-detection') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('3d-lidar', '3d-lidar') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('3d-object-detection', '3d-object-detection') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('3d-perception', '3d-perception') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('3d-printing', '3d-printing') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('actuators', 'actuators') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('adas', 'adas') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('aerial', 'aerial') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('agriculture', 'agriculture') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('ahrs', 'ahrs') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('airsim', 'airsim') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('amr', 'amr') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('aprilgrid', 'aprilgrid') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('arducopter', 'arducopter') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('ardupilot', 'ardupilot') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('arduplane', 'arduplane') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('ardusub', 'ardusub') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('arm64', 'arm64') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('astrobee', 'astrobee') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('autonomous-driving', 'autonomous-driving') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('autonomous-navigation', 'autonomous-navigation') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('autonomy', 'autonomy') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('autopilot', 'autopilot') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('autosteer', 'autosteer') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('autoware', 'autoware') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('auv', 'auv') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('beginner', 'beginner') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('behavior-tree', 'behavior-tree') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('behavior-trees', 'behavior-trees') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('benchmark', 'benchmark') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('bevfusion', 'bevfusion') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('bldc', 'bldc') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('blue-robotics', 'blue-robotics') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('bluerov2', 'bluerov2') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('bridge', 'bridge') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('bspline', 'bspline') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('calibration', 'calibration') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('camera-calibration', 'camera-calibration') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('camera-imu', 'camera-imu') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('can-bus', 'can-bus') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('cc-by-4-0', 'cc-by-4.0') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('cfs', 'cfs') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('colcon', 'colcon') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('computer-vision', 'computer-vision') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('control', 'control') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('control-allocation', 'control-allocation') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('controllers', 'controllers') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('coppeliasim', 'coppeliasim') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('costmap', 'costmap') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('course', 'course') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('cpp', 'cpp') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('cuda', 'cuda') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('custom-frame', 'custom-frame') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('cuvslam', 'cuvslam') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('cyclonedds', 'cyclonedds') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('dataset', 'dataset') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('dds', 'dds') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('decision-making', 'decision-making') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('deep-learning', 'deep-learning') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('deepmind', 'deepmind') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('dense-slam', 'dense-slam') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('depth', 'depth') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('depth-camera', 'depth-camera') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('diff-drive', 'diff-drive') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('diffusion-policy', 'diffusion-policy') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('digital-twin', 'digital-twin') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('diy-robot', 'diy-robot') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('docker', 'docker') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('documentation', 'documentation') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('drake', 'drake') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('drone-sdk', 'drone-sdk') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('dubins', 'dubins') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('dvl', 'dvl') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('dynamics', 'dynamics') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('dynamixel', 'dynamixel') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('echosounder', 'echosounder') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('edge-ai', 'edge-ai') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('edge-compute', 'edge-compute') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('education', 'education') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('ekf', 'ekf') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('embedded', 'embedded') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('embodied-ai', 'embodied-ai') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('end-to-end-policy', 'end-to-end-policy') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('esdf', 'esdf') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('esp32', 'esp32') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('eth-zurich', 'eth-zurich') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('euroc', 'euroc') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('extrinsics', 'extrinsics') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('factor-graph', 'factor-graph') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('fast-lio', 'fast-lio') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('field-robotics', 'field-robotics') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('fixed-wing', 'fixed-wing') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('fleet-robotics', 'fleet-robotics') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('flight-controller', 'flight-controller') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('flight-software', 'flight-software') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('flow-matching', 'flow-matching') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('fmuv6x', 'fmuv6x') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('foundation-models', 'foundation-models') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('foxglove', 'foxglove') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('fprime', 'fprime') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('g1', 'g1') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('gazebo', 'gazebo') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('genesis', 'genesis') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('go2', 'go2') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('gps-denied', 'gps-denied') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('gps-rtk', 'gps-rtk') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('gpu-physics', 'gpu-physics') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('gpu-simulation', 'gpu-simulation') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('gtsam', 'gtsam') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('hkust', 'hkust') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('huggingface', 'huggingface') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('huggingface-dataset', 'huggingface-dataset') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('humanoid', 'humanoid') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('humanoids', 'humanoids') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('icp', 'icp') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('ik', 'ik') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('imitation-learning', 'imitation-learning') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('imu', 'imu') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('imu-preintegration', 'imu-preintegration') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('isaac-lab', 'isaac-lab') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('isaac-ros', 'isaac-ros') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('isaac-sim', 'isaac-sim') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('isam2', 'isam2') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('iss', 'iss') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('jax', 'jax') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('jazzy', 'jazzy') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('jetson', 'jetson') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('jetson-orin', 'jetson-orin') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('jpl', 'jpl') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('kinematics', 'kinematics') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('kitti', 'kitti') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('lanelet2', 'lanelet2') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('legged-robotics', 'legged-robotics') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('lerobot', 'lerobot') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('lidar', 'lidar') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('lidar-inertial', 'lidar-inertial') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('lidar-odometry', 'lidar-odometry') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('lidar-sim', 'lidar-sim') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('linorobot2', 'linorobot2') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('lio', 'lio') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('livox', 'livox') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('local-prerelease', 'local-prerelease') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('localization', 'localization') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('locomotion', 'locomotion') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('loop-closure', 'loop-closure') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('madgwick', 'madgwick') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('maker', 'maker') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('manipulation', 'manipulation') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('manipulator', 'manipulator') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('mapping', 'mapping') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('marine-robotics', 'marine-robotics') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('mavlink', 'mavlink') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('mavros', 'mavros') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('mavsdk', 'mavsdk') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('mcap', 'mcap') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('micro-ros', 'micro-ros') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('mid-360', 'mid-360') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('middleware', 'middleware') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('minco', 'minco') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('mit', 'mit') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('mjcf', 'mjcf') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('mjx', 'mjx') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('mobile-robot', 'mobile-robot') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('mobile-robots', 'mobile-robots') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('motion-planning', 'motion-planning') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('moveit2', 'moveit2') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('mpc', 'mpc') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('msckf', 'msckf') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('mujoco', 'mujoco') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('multirotor', 'multirotor') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('nasa', 'nasa') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('nasa-jpl', 'nasa-jpl') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('nav2', 'nav2') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('navigation', 'navigation') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('ned-enu', 'ned-enu') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('nitros', 'nitros') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('nuscenes', 'nuscenes') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('nvidia', 'nvidia') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('oak-d', 'oak-d') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('obstacle-avoidance', 'obstacle-avoidance') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('odometry', 'odometry') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('offboard', 'offboard') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('omniverse', 'omniverse') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('open-hardware', 'open-hardware') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('open-x-embodiment', 'open-x-embodiment') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('open3d', 'open3d') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('opencv', 'opencv') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('openvdb', 'openvdb') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('optimal-control', 'optimal-control') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('orb-slam3', 'orb-slam3') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('osal', 'osal') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('ouster', 'ouster') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('parquet', 'parquet') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('path-planning', 'path-planning') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('pcb', 'pcb') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('pcl', 'pcl') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('perception', 'perception') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('physical-ai', 'physical-ai') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('physics-engine', 'physics-engine') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('pi0', 'pi0') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('pick-and-place', 'pick-and-place') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('pid-tuning', 'pid-tuning') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('ping-protocol', 'ping-protocol') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('pinocchio', 'pinocchio') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('pixhawk', 'pixhawk') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('plotjuggler', 'plotjuggler') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('point-cloud', 'point-cloud') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('pointcloud', 'pointcloud') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('pointpillars', 'pointpillars') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('precision-farming', 'precision-farming') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('predictive-control', 'predictive-control') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('px4', 'px4') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('px4-sitl', 'px4-sitl') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('pybullet', 'pybullet') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('python', 'python') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('pytorch', 'pytorch') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('quadplane', 'quadplane') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('quadruped', 'quadruped') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('quadrupeds', 'quadrupeds') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('quaternion', 'quaternion') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('radar', 'radar') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('real-time', 'real-time') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('realsense', 'realsense') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('rectification', 'rectification') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('reinforcement-learning', 'reinforcement-learning') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('rerun', 'rerun') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('research', 'research') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('rgbd', 'rgbd') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('rlds', 'rlds') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('rmw', 'rmw') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('robot-learning', 'robot-learning') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('robotic-arm', 'robotic-arm') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('robotics-data', 'robotics-data') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('robotics-os', 'robotics-os') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('rocker-bogie', 'rocker-bogie') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('ros2', 'ros2') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('ros2-control', 'ros2-control') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('ros2-driver', 'ros2-driver') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('rosbag2', 'rosbag2') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('rov', 'rov') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('rover', 'rover') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('rplidar', 'rplidar') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('rtk-gps', 'rtk-gps') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('rtos', 'rtos') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('rust', 'rust') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('screw-theory', 'screw-theory') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('sdf', 'sdf') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('se3-control', 'se3-control') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('sensor', 'sensor') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('sensor-driver', 'sensor-driver') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('sensor-fusion', 'sensor-fusion') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('serialization', 'serialization') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('servos', 'servos') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('sim-to-real', 'sim-to-real') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('simulation', 'simulation') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('simulator', 'simulator') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('sitl', 'sitl') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('slam', 'slam') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('slam-benchmark', 'slam-benchmark') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('slam-toolbox', 'slam-toolbox') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('sonar', 'sonar') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('space', 'space') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('space-robotics', 'space-robotics') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('space-ros', 'space-ros') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('static-analysis', 'static-analysis') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('stem', 'stem') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('stereo', 'stereo') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('stereo-camera', 'stereo-camera') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('stereo-vision', 'stereo-vision') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('stm32', 'stm32') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('swarm', 'swarm') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('synthetic-data', 'synthetic-data') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('sysid', 'sysid') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('task-planning', 'task-planning') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('telemetry', 'telemetry') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('teleoperation', 'teleoperation') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('tensorrt', 'tensorrt') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('textbook', 'textbook') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('tf2', 'tf2') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('trajectory-optimization', 'trajectory-optimization') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('trajectory-planning', 'trajectory-planning') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('transformer', 'transformer') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('tum-rgbd', 'tum-rgbd') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('tuning', 'tuning') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('turtlebot4', 'turtlebot4') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('tutorials', 'tutorials') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('uas-common-core', 'uas-common-core') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('uas-custom-frame', 'uas-custom-frame') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('uas-engineering', 'uas-engineering') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('uas-fixed-wing', 'uas-fixed-wing') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('uas-multirotor', 'uas-multirotor') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('uas-vtol', 'uas-vtol') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('uav', 'uav') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('uav-dataset', 'uav-dataset') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('uav-hardware', 'uav-hardware') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('uav-simulation', 'uav-simulation') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('ugv', 'ugv') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('ukf', 'ukf') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('ulog', 'ulog') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('underwater', 'underwater') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('unitree', 'unitree') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('unreal-engine', 'unreal-engine') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('urdf', 'urdf') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('usv', 'usv') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('uxrce-dds', 'uxrce-dds') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('v-rep', 'v-rep') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('velodyne', 'velodyne') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('vins', 'vins') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('vio', 'vio') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('vision-language-action', 'vision-language-action') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('visual-inertial', 'visual-inertial') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('visual-slam', 'visual-slam') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('visualization', 'visualization') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('vla', 'vla') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('voxel', 'voxel') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('vslam', 'vslam') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('vtol', 'vtol') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('webots', 'webots') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('websocket', 'websocket') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('whole-body-control', 'whole-body-control') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('wifi', 'wifi') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('zed', 'zed') ON CONFLICT (slug) DO NOTHING;
INSERT INTO public.tags (slug, name) VALUES ('zenoh', 'zenoh') ON CONFLICT (slug) DO NOTHING;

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
  'framework'::public.resource_type_enum, 'middleware'::public.robotics_domain_enum, '{"mobile_robotics","manipulators","aerial_robotics"}'::public.robotics_domain_enum[],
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ros2' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ros2' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2' AND t.slug = 'dds' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2' AND t.slug = 'middleware' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2' AND t.slug = 'tf2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2' AND t.slug = 'colcon' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2' AND t.slug = 'robotics-os' ON CONFLICT DO NOTHING;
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
  'Nav2 (ROS 2 Navigation Framework)', 'nav2', 'Production-grade ROS 2 autonomous mobile robot navigation stack featuring BehaviorTree orchestration, layered costmaps, and modern planners.', 'Nav2 enables mobile robots of diverse kinematics (differential, omnidirectional, Ackermann, legged) to localize, build 2D/3D costmaps, plan collision-free paths, and execute smooth trajectories safely.', 'Executes configurable navigation behavior trees combining global planners (Smac, NavFn), local controllers (MPPI, Regulated Pure Pursuit), collision monitors, and recovery servers.', '{"Configurable BehaviorTree.CPP navigation task orchestration","MPPI, DWB, and Regulated Pure Pursuit trajectory controllers","Smac Hybrid-A* / State Lattice planners for Ackermann & arbitrary footprints","Built-in collision monitor, keepout zones, and speed filters"}'::TEXT[],
  'framework'::public.resource_type_enum, 'mobile_robotics'::public.robotics_domain_enum, '{"autonomous_ground_vehicles","middleware"}'::public.robotics_domain_enum[],
  'https://nav2.org/', 'https://github.com/ros-navigation/navigation2', 'ros-navigation', 'navigation2',
  'ros-navigation', 'https://github.com/ros-navigation',
  'https://docs.nav2.org/', NULL, '{"C++","Python","CMake","C"}'::TEXT[], '{"ROS 2","Nav2","BehaviorTree.CPP"}'::TEXT[], '{"ROS 2","tf2_ros","BehaviorTree.CPP","costmap_2d"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Gazebo","NVIDIA Isaac Sim","Webots"}'::TEXT[], '{"Differential-drive AMRs","Ackermann UGVs","Omnidirectional bases"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"2D/3D LiDAR or depth camera","Wheel odometry / IMU","x86_64 or ARM64 Linux"}'::TEXT[], 'Install via `sudo apt install ros-$ROS_DISTRO-navigation2 ros-$ROS_DISTRO-nav2-bringup`.', 'intermediate'::public.difficulty_level_enum,
  'Apache-2.0 / BSD-3-Clause / LGPL-2.1-or-later', 'Apache-2.0', 'https://github.com/ros-navigation/navigation2',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified multi-license repository: packages are Apache-2.0, BSD-3-Clause, or LGPL-2.1-or-later as documented in LICENSE.',
  5251, 2097, 114,
  '2026-12-23T16:40:52Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'nav2' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'nav2' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nav2' AND t.slug = 'nav2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nav2' AND t.slug = 'navigation' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nav2' AND t.slug = 'path-planning' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nav2' AND t.slug = 'costmap' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nav2' AND t.slug = 'amr' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nav2' AND t.slug = 'behavior-tree' ON CONFLICT DO NOTHING;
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
  'MoveIt 2', 'moveit-2', 'Leading open-source robotic manipulation platform in ROS 2 for inverse kinematics, collision-free motion planning, and real-time servoing.', 'MoveIt 2 integrates OMPL, Pilz industrial motion planners, STOMP, CHOMP, FCL collision checking, and MoveIt Servo for teleoperation and dynamic arm control.', 'Computes collision-aware joint trajectories from 3D perception scenes and streams them to ros2_control hardware interfaces.', '{"OMPL, Pilz, CHOMP, and STOMP planning pipelines","Real-time Cartesian & joint-space MoveIt Servo","Hybrid planning combining global and reactive local planners","Direct integration with ros2_control and OctoMap collision scenes"}'::TEXT[],
  'framework'::public.resource_type_enum, 'manipulators'::public.robotics_domain_enum, '{"industrial_robotics","middleware"}'::public.robotics_domain_enum[],
  'https://moveit.ai/', 'https://github.com/moveit/moveit2', 'moveit', 'moveit2',
  'moveit', 'https://github.com/moveit',
  'https://moveit.picknik.ai/', NULL, '{"C++","C","Python","CMake"}'::TEXT[], '{"ROS 2","MoveIt 2","ros2_control"}'::TEXT[], '{"ROS 2","OMPL","FCL","Eigen3","ros2_control"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Gazebo","NVIDIA Isaac Sim","MuJoCo"}'::TEXT[], '{"6-DOF / 7-DOF industrial arms","Mobile manipulators","Dual-arm robots"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Articulated arm with ros2_control driver","Optional RGB-D camera for collision scene"}'::TEXT[], 'Install via apt (`ros-$ROS_DISTRO-moveit`) or build from source in a colcon workspace.', 'intermediate'::public.difficulty_level_enum,
  'BSD 3-Clause "New" or "Revised" License', 'BSD-3-Clause', 'https://github.com/moveit/moveit2',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  2178, 877, 553,
  '2026-12-18T16:36:32Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'moveit-2' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'moveit-2' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'moveit-2' AND t.slug = 'moveit2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'moveit-2' AND t.slug = 'manipulation' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'moveit-2' AND t.slug = 'motion-planning' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'moveit-2' AND t.slug = 'kinematics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'moveit-2' AND t.slug = 'robotic-arm' ON CONFLICT DO NOTHING;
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
  'ros2_control', 'ros2-control', 'Real-time hardware abstraction and deterministic controller framework for ROS 2 actuators, transmissions, and sensors.', 'ros2_control decouples hardware communication plugins from reusable controllers such as diff_drive_controller, joint_trajectory_controller, and admittance controllers.', 'Manages deterministic read/update/write control loops across physical fieldbuses and simulated Gazebo/MuJoCo plugins.', '{"Real-time capable controller manager lifecycle","Standard controllers for differential drive, Ackermann, and arm trajectories","Hardware chaining, joint limits, and emergency-stop resource locking","Seamless swap between physical hardware and Gazebo Sim plugins"}'::TEXT[],
  'framework'::public.resource_type_enum, 'middleware'::public.robotics_domain_enum, '{"mobile_robotics","manipulators","industrial_robotics"}'::public.robotics_domain_enum[],
  'https://control.ros.org', 'https://github.com/ros-controls/ros2_control', 'ros-controls', 'ros2_control',
  'ros-controls', 'https://github.com/ros-controls',
  'https://control.ros.org/rolling/index.html', NULL, '{"C++","Python","CMake","Dockerfile"}'::TEXT[], '{"ROS 2","ros2_control"}'::TEXT[], '{"ROS 2","hardware_interface","controller_manager"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Gazebo","MuJoCo","Webots"}'::TEXT[], '{"Mobile bases","Robotic arms","Legged actuators"}'::TEXT[], '{"Ubuntu Linux","Linux RT-PREEMPT"}'::TEXT[],
  '{"Motor drives / CAN / EtherCAT / serial actuator bus"}'::TEXT[], 'Install `ros-$ROS_DISTRO-ros2-control` and `ros-$ROS_DISTRO-ros2-controllers` via apt.', 'intermediate'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/ros-controls/ros2_control',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  1100, 529, 173,
  '2026-12-23T09:21:53Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ros2-control' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2-control' AND t.slug = 'ros2-control' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2-control' AND t.slug = 'real-time' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2-control' AND t.slug = 'actuators' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2-control' AND t.slug = 'controllers' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2-control' AND t.slug = 'urdf' ON CONFLICT DO NOTHING;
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
  'BehaviorTree.CPP', 'behaviortree-cpp', 'Modern C++ library for reactive, modular behavior trees used across Nav2, industrial automation, and autonomous missions.', 'BehaviorTree.CPP provides type-safe data blackboards, asynchronous coroutine action nodes, XML tree definitions, and live execution monitoring via Groot2.', 'Structures complex autonomous decision logic into composable fallback, sequence, parallel, and decorator nodes without state-machine spaghetti.', '{"Zero-boilerplate C++ node registration with typed blackboard ports","Reactive async action execution and XML runtime reloading","Built-in logging hooks for Groot2 visualization","Framework-agnostic (works standalone or inside ROS 2)"}'::TEXT[],
  'library'::public.resource_type_enum, 'middleware'::public.robotics_domain_enum, '{"mobile_robotics","aerial_robotics"}'::public.robotics_domain_enum[],
  'https://behaviortree.dev', 'https://github.com/BehaviorTree/BehaviorTree.CPP', 'BehaviorTree', 'BehaviorTree.CPP',
  'BehaviorTree', 'https://github.com/BehaviorTree',
  'https://www.behaviortree.dev/docs/intro', NULL, '{"C++","CMake","Python","Shell"}'::TEXT[], '{"Standalone C++","ROS 2","Nav2"}'::TEXT[], '{"C++17 compiler","CMake"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Gazebo","Webots","NVIDIA Isaac Sim"}'::TEXT[], '{"AMRs","UAV mission executives","Manipulators"}'::TEXT[], '{"Ubuntu Linux","Windows","macOS"}'::TEXT[],
  '{"Standard x86_64 or ARM64 CPU"}'::TEXT[], 'Build with CMake (`FetchContent` or system package) or install `ros-$ROS_DISTRO-behaviortree-cpp`.', 'intermediate'::public.difficulty_level_enum,
  'MIT License', 'MIT', 'https://github.com/BehaviorTree/BehaviorTree.CPP',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  4349, 893, 24,
  '2026-12-14T07:14:15Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'behaviortree-cpp' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'behaviortree-cpp' AND t.slug = 'behavior-trees' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'behaviortree-cpp' AND t.slug = 'cpp' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'behaviortree-cpp' AND t.slug = 'autonomy' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'behaviortree-cpp' AND t.slug = 'decision-making' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'behaviortree-cpp' AND t.slug = 'nav2' ON CONFLICT DO NOTHING;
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
  'micro-ROS', 'micro-ros', 'Official bridge bringing ROS 2 nodes, publishers, subscribers, and DDS-XRCE communication onto resource-constrained microcontrollers.', 'micro-ROS puts ROS 2 directly onto microcontrollers running FreeRTOS, Zephyr, NuttX, or bare-metal firmware and bridges to a host ROS 2 graph via micro-ROS Agent.', 'Bridges embedded sensor/motor MCUs directly into the ROS 2 DDS network using Micro XRCE-DDS over UART, UDP, USB, or CAN-FD.', '{"Deterministic static memory footprint for Cortex-M / ESP32 MCUs","Support for FreeRTOS, Zephyr, NuttX, and Arduino","Standard rclc C API aligned with ROS 2 concepts","Agent bridge connecting serial/UDP MCUs to standard DDS"}'::TEXT[],
  'framework'::public.resource_type_enum, 'middleware'::public.robotics_domain_enum, '{"hardware_sensors","mobile_robotics"}'::public.robotics_domain_enum[],
  'https://micro.ros.org/', 'https://github.com/micro-ROS/micro_ros_setup', 'micro-ROS', 'micro_ros_setup',
  'micro-ROS', 'https://github.com/micro-ROS',
  'https://micro.ros.org/', NULL, '{"Shell","Python","CMake"}'::TEXT[], '{"ROS 2","micro-ROS","Zephyr","FreeRTOS"}'::TEXT[], '{"Micro-XRCE-DDS-Agent","ROS 2 colcon workspace","ARM/Xtensa toolchain"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Renode","Gazebo"}'::TEXT[], '{"STM32","ESP32","Raspberry Pi Pico","Teensy"}'::TEXT[], '{"Ubuntu Linux","FreeRTOS / Zephyr"}'::TEXT[],
  '{"32-bit MCU with >= 64 KB RAM (STM32F4/F7/H7, ESP32, RP2040)"}'::TEXT[], 'Clone micro_ros_setup into a ROS 2 workspace to generate target firmware and build micro_ros_agent.', 'intermediate'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/micro-ROS/micro_ros_setup',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  535, 189, 66,
  '2026-12-15T08:35:03Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'micro-ros' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'micro-ros' AND c.slug = 'hardware' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'micro-ros' AND t.slug = 'micro-ros' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'micro-ros' AND t.slug = 'embedded' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'micro-ros' AND t.slug = 'rtos' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'micro-ros' AND t.slug = 'stm32' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'micro-ros' AND t.slug = 'esp32' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'micro-ros' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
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
  'PX4 Autopilot', 'px4-autopilot', 'Open-source flight control software for multirotors, fixed-wing aircraft, VTOLs, and autonomous unmanned systems.', 'PX4 Autopilot delivers deterministic NuttX/Linux flight control, EKF2 multi-sensor state estimation, actuator mixing, safety failsafes, and native ROS 2 uXRCE-DDS integration.', 'Runs real-time inner-loop stabilization, GPS/VIO state fusion, mission state machines, and MAVLink/DDS telemetry on Pixhawk-class autopilots and SITL simulators.', '{"Supports multicopter, fixed-wing, VTOL, rover, and USV airframes","EKF2 sensor fusion supporting GNSS, optical flow, LiDAR range, and external vision","Native ROS 2 uXRCE-DDS client for low-latency companion offboard control","Comprehensive Gazebo and jMAVSim Software-in-the-Loop (SITL) targets"}'::TEXT[],
  'software'::public.resource_type_enum, 'aerial_robotics'::public.robotics_domain_enum, '{"swarm_robotics","middleware"}'::public.robotics_domain_enum[],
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'px4-autopilot' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'px4-autopilot' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-autopilot' AND t.slug = 'px4' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-autopilot' AND t.slug = 'uav' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-autopilot' AND t.slug = 'autopilot' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-autopilot' AND t.slug = 'flight-controller' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-autopilot' AND t.slug = 'mavlink' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-autopilot' AND t.slug = 'vtol' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-autopilot' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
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
  'ArduPilot', 'ardupilot', 'Versatile GPL-3.0 autopilot suite powering ArduCopter, ArduPlane, ArduRover, and ArduSub across drones, rovers, and ROVs.', 'ArduPilot is one of the longest-running and most field-proven open-source autopilot stacks, offering Lua scripting, EKF3 estimation, terrain following, and native DDS/ROS 2 support.', 'Provides flight and vehicle stabilization, autonomous waypoint navigation, geofencing, and hardware abstraction across hundreds of autopilot boards.', '{"Unified codebase for copters, planes, VTOLs, ground rovers, and submarines (ArduSub)","Onboard Lua scripting for custom payloads and mission triggers","Native AP_DDS support alongside MAVLink telemetry","Extensive SITL simulator bridge with Gazebo, Webots, and RealFlight"}'::TEXT[],
  'software'::public.resource_type_enum, 'aerial_robotics'::public.robotics_domain_enum, '{"underwater_robotics","autonomous_ground_vehicles"}'::public.robotics_domain_enum[],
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ardupilot' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ardupilot' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ardupilot' AND t.slug = 'ardupilot' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ardupilot' AND t.slug = 'arducopter' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ardupilot' AND t.slug = 'arduplane' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ardupilot' AND t.slug = 'ardusub' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ardupilot' AND t.slug = 'uav' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ardupilot' AND t.slug = 'mavlink' ON CONFLICT DO NOTHING;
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
  'OpenCV', 'opencv', 'Foundational open-source computer vision library for camera calibration, stereo geometry, feature tracking, and real-time image pipelines.', 'OpenCV powers camera calibration, AprilTag/ArUco fiducial detection, optical flow, stereo disparity, and DNN inference across virtually every vision-equipped robot.', 'Provides optimized C++ and Python computer vision primitives accelerated across CPU SIMD, OpenCL, and CUDA backends.', '{"Camera calibration, undistortion, and stereo rectification","ORB, SIFT, Lucas-Kanade optical flow, and ArUco fiducials","cv_bridge integration across ROS 2 sensor_msgs/Image pipelines","Hardware acceleration for x86, ARM NEON, and NVIDIA CUDA"}'::TEXT[],
  'library'::public.resource_type_enum, 'ai_perception'::public.robotics_domain_enum, '{"mobile_robotics","aerial_robotics"}'::public.robotics_domain_enum[],
  'https://opencv.org', 'https://github.com/opencv/opencv', 'opencv', 'opencv',
  'opencv', 'https://github.com/opencv',
  'https://docs.opencv.org/', NULL, '{"C++","Python","C","CMake"}'::TEXT[], '{"Standalone C++/Python","ROS 2 (cv_bridge)"}'::TEXT[], '{"C++11+","CMake","NumPy (for Python)"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'bridge', 'https://github.com/ros-perception/vision_opencv',
  '{"Gazebo","Webots","NVIDIA Isaac Sim"}'::TEXT[], '{"Embedded SBCs","Desktop workstations","Mobile & aerial robots"}'::TEXT[], '{"Ubuntu Linux","Windows","macOS","Android / iOS"}'::TEXT[],
  '{"Any CPU; optional GPU/CUDA for DNN and stereo modules"}'::TEXT[], 'Install `libopencv-dev` on Ubuntu or `pip install opencv-python` for Python.', 'beginner'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/opencv/opencv',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  92153, 57187, 3046,
  '2026-12-23T14:29:36Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'opencv' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'opencv' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'opencv' AND t.slug = 'opencv' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'opencv' AND t.slug = 'computer-vision' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'opencv' AND t.slug = 'calibration' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'opencv' AND t.slug = 'stereo' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'opencv' AND t.slug = 'cpp' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'opencv' AND t.slug = 'python' ON CONFLICT DO NOTHING;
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
  'Point Cloud Library (PCL)', 'point-cloud-library', 'Large-scale C++ library for 3D point-cloud filtering, segmentation, surface normals, ICP/NDT registration, and KdTree search.', 'PCL is the classic workhorse for LiDAR and RGB-D point-cloud processing in C++ and ROS 2 perception_pcl pipelines.', 'Provides fast spatial data structures and algorithms for denoising, plane fitting, clustering, and 3D scan matching.', '{"VoxelGrid, StatisticalOutlierRemoval, and PassThrough filters","RANSAC plane/cylinder segmentation and Euclidean clustering","ICP, GICP, and NDT 3D registration algorithms","Direct conversion with ROS 2 sensor_msgs/PointCloud2 via pcl_conversions"}'::TEXT[],
  'library'::public.resource_type_enum, 'ai_perception'::public.robotics_domain_enum, '{"mobile_robotics","manipulators"}'::public.robotics_domain_enum[],
  'https://pointclouds.org/', 'https://github.com/PointCloudLibrary/pcl', 'PointCloudLibrary', 'pcl',
  'PointCloudLibrary', 'https://github.com/PointCloudLibrary',
  'https://pcl.readthedocs.io/', NULL, '{"C++","Cuda","CMake","C"}'::TEXT[], '{"Standalone C++","ROS 2 (perception_pcl)"}'::TEXT[], '{"Eigen3","Boost","FLANN","VTK (optional visualization)"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'bridge', 'https://github.com/ros-perception/perception_pcl',
  '{"Gazebo","NVIDIA Isaac Sim"}'::TEXT[], '{"3D LiDAR AMRs","Autonomous vehicles","Pick-and-place cells"}'::TEXT[], '{"Ubuntu Linux","Windows","macOS"}'::TEXT[],
  '{"Multi-core CPU; optional CUDA for GPU modules"}'::TEXT[], 'Install `libpcl-dev` and `ros-$ROS_DISTRO-perception-pcl` via apt.', 'intermediate'::public.difficulty_level_enum,
  'BSD-3-Clause (PCL License)', 'BSD-3-Clause', 'https://github.com/PointCloudLibrary/pcl',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified BSD 3-Clause License text in LICENSE.txt.',
  11254, 4713, 609,
  '2026-12-19T15:44:02Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'point-cloud-library' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'point-cloud-library' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'point-cloud-library' AND t.slug = 'pcl' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'point-cloud-library' AND t.slug = 'point-cloud' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'point-cloud-library' AND t.slug = 'lidar' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'point-cloud-library' AND t.slug = '3d-perception' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'point-cloud-library' AND t.slug = 'icp' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'point-cloud-library' AND t.slug = 'cpp' ON CONFLICT DO NOTHING;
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
  'Open3D', 'open3d', 'Modern MIT-licensed library for 3D data processing, RGB-D reconstruction, point-cloud registration, and Python/C++ visualization.', 'Open3D offers clean Pythonic and C++ APIs for 3D perception, TSDF volumetric integration, colored ICP, tensor geometry, and GPU-accelerated nearest neighbors.', 'Bridges rapid Python prototyping and high-performance C++/CUDA 3D perception for robotics and ML workflows.', '{"Unified CPU and CUDA Tensor-based 3D geometry primitives","TSDF volume integration and RGB-D odometry","Global FGR/RANSAC and colored ICP registration","Interactive 3D scene visualizer and headless rendering"}'::TEXT[],
  'library'::public.resource_type_enum, 'ai_perception'::public.robotics_domain_enum, '{"manipulators","datasets_research"}'::public.robotics_domain_enum[],
  'http://www.open3d.org', 'https://github.com/isl-org/Open3D', 'isl-org', 'Open3D',
  'isl-org', 'https://github.com/isl-org',
  'https://www.open3d.org/docs/latest/', NULL, '{"C++","Python","Cuda","CMake"}'::TEXT[], '{"PyTorch","Standalone C++/Python","ROS 2"}'::TEXT[], '{"Eigen","CMake","Python 3.9+"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', 'https://www.open3d.org/docs/latest/',
  '{"Gazebo","NVIDIA Isaac Sim","MuJoCo"}'::TEXT[], '{"Depth camera workstations","Manipulation cells","Mobile mapping"}'::TEXT[], '{"Ubuntu Linux","Windows","macOS"}'::TEXT[],
  '{"x86_64 or ARM64 CPU; optional NVIDIA CUDA GPU"}'::TEXT[], 'Install Python package with `pip install open3d` or compile C++ library from source.', 'beginner'::public.difficulty_level_enum,
  'MIT License', 'MIT', 'https://github.com/isl-org/Open3D',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified MIT License in root LICENSE file.',
  14377, 2675, 1400,
  '2026-12-20T09:23:25Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'open3d' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'open3d' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'open3d' AND t.slug = 'open3d' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'open3d' AND t.slug = '3d-perception' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'open3d' AND t.slug = 'point-cloud' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'open3d' AND t.slug = 'rgbd' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'open3d' AND t.slug = 'python' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'open3d' AND t.slug = 'cpp' ON CONFLICT DO NOTHING;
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
  'SLAM Toolbox', 'slam-toolbox', 'Default ROS 2 2D LiDAR SLAM package supporting synchronous/asynchronous mapping, serialized pose-graph persistence, and lifelong localization.', 'Built on a customized Karto scan matcher and Ceres solver backend, SLAM Toolbox maps large industrial facilities and continues refining maps over robot lifetimes.', 'Consumes LaserScan and odometry tf transforms to publish `map -> odom` transforms and 2D occupancy grid maps for Nav2.', '{"Online synchronous and asynchronous mapping modes","Pose-graph serialization for continuing or localizing in prior maps","Lifelong mapping for slowly changing warehouse environments","RViz plugin for interactive loop closure and map editing"}'::TEXT[],
  'software'::public.resource_type_enum, 'mobile_robotics'::public.robotics_domain_enum, '{"ai_perception"}'::public.robotics_domain_enum[],
  'https://github.com/SteveMacenski/slam_toolbox', 'https://github.com/SteveMacenski/slam_toolbox', 'SteveMacenski', 'slam_toolbox',
  'SteveMacenski', 'https://github.com/SteveMacenski',
  'https://github.com/SteveMacenski/slam_toolbox#readme', NULL, '{"C++","CMake","Python","C"}'::TEXT[], '{"ROS 2","Nav2","Ceres Solver"}'::TEXT[], '{"ROS 2","Ceres Solver","Boost","tf2_ros"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Gazebo","Webots"}'::TEXT[], '{"Wheeled AMRs","TurtleBot 4","Service robots"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"2D planar LiDAR (or projected 3D scan)","Wheel/IMU odometry"}'::TEXT[], 'Install via `sudo apt install ros-$ROS_DISTRO-slam-toolbox`.', 'beginner'::public.difficulty_level_enum,
  'GNU Lesser General Public License v2.1', 'LGPL-2.1', 'https://github.com/SteveMacenski/slam_toolbox',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  2826, 760, 50,
  '2026-12-16T20:14:28Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'slam-toolbox' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'slam-toolbox' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'slam-toolbox' AND t.slug = 'slam' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'slam-toolbox' AND t.slug = '2d-lidar' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'slam-toolbox' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'slam-toolbox' AND t.slug = 'nav2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'slam-toolbox' AND t.slug = 'localization' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'slam-toolbox' AND t.slug = 'mapping' ON CONFLICT DO NOTHING;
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
  'OpenVINS', 'open-vins', 'Research-grade MSCKF sliding-window Visual-Inertial Odometry platform with online camera-IMU extrinsic and time-offset calibration.', 'Developed by the Robot Perception and Navigation Group (RPNG), OpenVINS delivers real-time monocular, stereo, and multi-camera VIO with comprehensive documentation and error-state derivations.', 'Fuses IMU inertial measurements with tracked visual landmarks in a consistent MSCKF filter to estimate 6-DOF pose and velocity in GPS-denied flight or ground travel.', '{"Monocular, stereo, and multi-camera MSCKF VIO","Online estimation of camera intrinsics, extrinsics, and time offset","Built-in ROS 2 wrapper and simulation trajectory generator","Thorough mathematical documentation and EuRoC/TUM evaluation scripts"}'::TEXT[],
  'software'::public.resource_type_enum, 'ai_perception'::public.robotics_domain_enum, '{"aerial_robotics","datasets_research"}'::public.robotics_domain_enum[],
  'https://docs.openvins.com', 'https://github.com/rpng/open_vins', 'rpng', 'open_vins',
  'rpng', 'https://github.com/rpng',
  'https://docs.openvins.com/', NULL, '{"C++","CMake","Shell","Python"}'::TEXT[], '{"ROS 2","OpenCV","Eigen"}'::TEXT[], '{"Eigen3","OpenCV","Ceres Solver","Boost"}'::TEXT[],
  '{"Humble","ROS 1 (Noetic)"}'::TEXT[], 'official', 'https://github.com/rpng/open_vins/blob/master/ov_msckf/package.xml',
  '{"Gazebo","OpenVINS Simulator"}'::TEXT[], '{"Micro aerial vehicles","Handheld sensor rigs","UGVs"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Synchronized global-shutter camera + IMU"}'::TEXT[], 'Build inside a ROS 2 colcon workspace following docs.openvins.com installation instructions.', 'advanced'::public.difficulty_level_enum,
  'GNU General Public License v3.0', 'GPL-3.0', 'https://github.com/rpng/open_vins',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  3243, 967, 78,
  '2025-11-30T08:23:17Z', 'maintained'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'open-vins' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'open-vins' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'open-vins' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'open-vins' AND t.slug = 'vio' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'open-vins' AND t.slug = 'msckf' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'open-vins' AND t.slug = 'slam' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'open-vins' AND t.slug = 'visual-inertial' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'open-vins' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'open-vins' AND t.slug = 'gps-denied' ON CONFLICT DO NOTHING;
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
  'ORB-SLAM3', 'orb-slam3', 'Versatile visual, visual-inertial, and multi-map SLAM library supporting monocular, stereo, and RGB-D pinhole and fisheye cameras.', 'ORB-SLAM3 combines ORB feature tracking, factor-graph bundle adjustment via g2o, and multi-session Atlas map merging with place recognition loop closure.', 'Reconstructs sparse 3D landmark maps and recovers drift-corrected camera trajectories across indoor/outdoor environments.', '{"Monocular, stereo, and RGB-D modes with optional inertial tight coupling","Multi-map Atlas architecture surviving tracking loss and relocalization","Supports both pinhole and Kannala-Brandt fisheye lens models","Verified benchmarks across EuRoC MAV and TUM-VI datasets"}'::TEXT[],
  'software'::public.resource_type_enum, 'ai_perception'::public.robotics_domain_enum, '{"datasets_research","aerial_robotics"}'::public.robotics_domain_enum[],
  'https://github.com/UZ-SLAMLab/ORB_SLAM3', 'https://github.com/UZ-SLAMLab/ORB_SLAM3', 'UZ-SLAMLab', 'ORB_SLAM3',
  'UZ-SLAMLab', 'https://github.com/UZ-SLAMLab',
  'https://github.com/UZ-SLAMLab/ORB_SLAM3#readme', NULL, '{"C++","Python","CMake","Shell"}'::TEXT[], '{"Standalone C++","Pangolin","g2o","DBoW2"}'::TEXT[], '{"OpenCV","Eigen3","Pangolin","OpenSSL"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{}'::TEXT[], '{"Workstations","Embedded ARM64 SBCs"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Calibrated stereo/RGB-D or camera+IMU sensor"}'::TEXT[], 'Build Thirdparty (DBoW2, g2o, Sophus) and main CMake targets using `./build.sh` (community forks exist for C++17/OpenCV 4.x).', 'advanced'::public.difficulty_level_enum,
  'GNU General Public License v3.0', 'GPL-3.0', 'https://github.com/UZ-SLAMLab/ORB_SLAM3',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  9329, 3230, 580,
  '2024-07-24T08:41:52Z', 'unknown'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'orb-slam3' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'orb-slam3' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'orb-slam3' AND t.slug = 'slam' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'orb-slam3' AND t.slug = 'visual-slam' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'orb-slam3' AND t.slug = 'vio' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'orb-slam3' AND t.slug = 'orb-slam3' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'orb-slam3' AND t.slug = 'loop-closure' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'orb-slam3' AND t.slug = 'cpp' ON CONFLICT DO NOTHING;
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
  'VINS-Fusion', 'vins-fusion', 'Optimization-based multi-sensor state estimator fusing stereo/mono cameras, IMU, and optional GNSS into globally consistent UAV trajectories.', 'Built by HKUST Aerial Robotics Group, VINS-Fusion extends VINS-Mono with stereo camera support, online camera-IMU extrinsic calibration, and pose-graph GNSS fusion.', 'Provides real-time local visual-inertial odometry and global drift-free pose graph optimization for aerial and mobile platforms.', '{"Mono+IMU, Stereo+IMU, and Stereo-only configurations","Pose-graph fusion combining local VIO with intermittent GPS measurements","Online camera-IMU spatial extrinsic calibration","Widely adopted baseline for autonomous drone competitions"}'::TEXT[],
  'software'::public.resource_type_enum, 'aerial_robotics'::public.robotics_domain_enum, '{"ai_perception","datasets_research"}'::public.robotics_domain_enum[],
  'https://github.com/HKUST-Aerial-Robotics/VINS-Fusion', 'https://github.com/HKUST-Aerial-Robotics/VINS-Fusion', 'HKUST-Aerial-Robotics', 'VINS-Fusion',
  'HKUST-Aerial-Robotics', 'https://github.com/HKUST-Aerial-Robotics',
  'https://github.com/HKUST-Aerial-Robotics/VINS-Fusion#readme', NULL, '{"C++","CMake","Shell","C"}'::TEXT[], '{"ROS (community ROS 2 ports available)","Ceres Solver"}'::TEXT[], '{"Ceres Solver","OpenCV","Eigen3"}'::TEXT[],
  '{"ROS 1 (Noetic / Melodic)"}'::TEXT[], 'ros1_only', 'https://github.com/HKUST-Aerial-Robotics/VINS-Fusion/blob/master/vins_estimator/package.xml',
  '{"Gazebo"}'::TEXT[], '{"Autonomous quadrotors","Handheld VIO rigs"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Stereo global-shutter cameras + high-rate IMU (200+ Hz)"}'::TEXT[], 'Upstream targets ROS 1; use maintained community ROS 2 forks when deploying on ROS 2 Humble/Jazzy.', 'advanced'::public.difficulty_level_enum,
  'GNU General Public License v3.0', 'GPL-3.0', 'https://github.com/HKUST-Aerial-Robotics/VINS-Fusion',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  4819, 1644, 214,
  '2024-05-23T09:17:03Z', 'unknown'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'vins-fusion' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'vins-fusion' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'vins-fusion' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'vins-fusion' AND t.slug = 'vins' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'vins-fusion' AND t.slug = 'vio' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'vins-fusion' AND t.slug = 'sensor-fusion' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'vins-fusion' AND t.slug = 'gps-denied' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'vins-fusion' AND t.slug = 'uav' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'vins-fusion' AND t.slug = 'hkust' ON CONFLICT DO NOTHING;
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
  'Gazebo (gz-sim)', 'gazebo-sim', 'Open-source robotics simulator with modular physics engines, realistic LiDAR/camera/IMU plugins, and native ROS 2 & PX4 integration.', 'Modern Gazebo (Harmonic / Ionic) replaces legacy Gazebo Classic with a distributed Entity-Component-System (ECS) simulation kernel, SDFormat world modeling, and `ros_gz_bridge`.', 'Simulates multi-robot physics, sensors, and environmental conditions so ROS 2 and PX4 software stacks run unmodified against virtual robots.', '{"Entity-Component-System architecture with DART, Bullet, and TPE physics plugins","Simulated 2D/3D LiDAR, RGB-D, stereo, IMU, GPS, and optical flow sensors","First-class ROS 2 transport bridge (`ros_gz`) and PX4/ArduPilot SITL worlds","Distributed multi-machine simulation and headless cloud CI execution"}'::TEXT[],
  'simulator'::public.resource_type_enum, 'simulation'::public.robotics_domain_enum, '{"mobile_robotics","aerial_robotics"}'::public.robotics_domain_enum[],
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'gazebo-sim' AND c.slug = 'simulators' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'gazebo-sim' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'gazebo-sim' AND t.slug = 'gazebo' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'gazebo-sim' AND t.slug = 'simulation' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'gazebo-sim' AND t.slug = 'sdf' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'gazebo-sim' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'gazebo-sim' AND t.slug = 'px4-sitl' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'gazebo-sim' AND t.slug = 'digital-twin' ON CONFLICT DO NOTHING;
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
  'MuJoCo', 'mujoco', 'High-precision C/C++ physics engine by Google DeepMind optimized for articulated contact dynamics, dexterous manipulation, and RL.', 'MuJoCo (Multi-Joint dynamics with Contact) solves generalized coordinates with convex soft contact models, enabling fast and physically stable control research for humanoids, quadrupeds, and hands.', 'Simulates multi-body contact physics, tendon actuators, and GPU-batched rollouts (MJX) for reinforcement learning and optimal control.', '{"Convex optimization contact solver in generalized coordinates","MJX JAX-accelerated physics for massively parallel RL training","Native Python bindings (`pip install mujoco`) and C API","Supports MJCF XML and URDF robot models"}'::TEXT[],
  'simulator'::public.resource_type_enum, 'simulation'::public.robotics_domain_enum, '{"humanoids","manipulators"}'::public.robotics_domain_enum[],
  'https://mujoco.org', 'https://github.com/google-deepmind/mujoco', 'google-deepmind', 'mujoco',
  'google-deepmind', 'https://github.com/google-deepmind',
  'https://mujoco.readthedocs.io/', NULL, '{"C++","Python","C","Jupyter Notebook"}'::TEXT[], '{"Standalone C/Python","JAX (MJX)","Gymnasium","ros2_control"}'::TEXT[], '{"C++17 / Python 3.9+"}'::TEXT[],
  '{}'::TEXT[], 'community_port', 'https://mujoco.readthedocs.io/en/latest/',
  '{"MuJoCo","MuJoCo MJX"}'::TEXT[], '{"Humanoids","Quadrupeds","Dexterous hands","Manipulators"}'::TEXT[], '{"Ubuntu Linux","macOS","Windows"}'::TEXT[],
  '{"CPU (standard); NVIDIA/TPU GPU for MJX parallel RL"}'::TEXT[], 'Install Python runtime immediately via `pip install mujoco`.', 'intermediate'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/google-deepmind/mujoco',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  19213, 2282, 446,
  '2026-12-23T14:51:50Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'mujoco' AND c.slug = 'simulators' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'mujoco' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'mujoco' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mujoco' AND t.slug = 'mujoco' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mujoco' AND t.slug = 'physics-engine' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mujoco' AND t.slug = 'reinforcement-learning' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mujoco' AND t.slug = 'humanoid' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mujoco' AND t.slug = 'manipulation' ON CONFLICT DO NOTHING;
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
  'Webots', 'webots', 'Cross-platform open-source 3D robot simulator bundling a rich library of pre-built ground, aerial, and legged robot models with ROS 2 bridge.', 'Developed by Cyberbotics under Apache-2.0, Webots combines an intuitive visual world editor, ODE physics, sensor noise simulation, and `webots_ros2` middleware drivers.', 'Provides ready-to-run robotic environments and hardware-accurate sensors across Linux, Windows, and macOS without complex manual dependency wiring.', '{"Pre-packaged robot models (TurtleBot, e-puck, UR arms, quadrupeds, UAVs)","Official `webots_ros2` bridge supporting Nav2 and MoveIt 2","Controllers writable in C, C++, Python, Java, or MATLAB","Built-in video/animation export and headless CI support"}'::TEXT[],
  'simulator'::public.resource_type_enum, 'simulation'::public.robotics_domain_enum, '{"mobile_robotics","learning_guides"}'::public.robotics_domain_enum[],
  'https://cyberbotics.com', 'https://github.com/cyberbotics/webots', 'cyberbotics', 'webots',
  'cyberbotics', 'https://github.com/cyberbotics',
  'https://www.cyberbotics.com/doc/guide/index', NULL, '{"C++","C","JavaScript","Python"}'::TEXT[], '{"Webots API","ROS 2 (webots_ros2)","ArduPilot"}'::TEXT[], '{"OpenGL 3.3+ GPU"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Webots"}'::TEXT[], '{"Mobile robots","Robotic arms","Legged robots","UAVs"}'::TEXT[], '{"Ubuntu Linux","Windows","macOS"}'::TEXT[],
  '{"Desktop GPU with OpenGL 3.3+ (integrated or discrete)"}'::TEXT[], 'Download binary installer from cyberbotics.com or install `ros-$ROS_DISTRO-webots-ros2`.', 'beginner'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/cyberbotics/webots',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  4839, 2120, 199,
  '2026-12-23T11:17:52Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'webots' AND c.slug = 'simulators' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'webots' AND c.slug = 'tutorials' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'webots' AND t.slug = 'webots' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'webots' AND t.slug = 'simulator' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'webots' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'webots' AND t.slug = 'education' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'webots' AND t.slug = 'mobile-robots' ON CONFLICT DO NOTHING;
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
  'NVIDIA Isaac Sim', 'nvidia-isaac-sim', 'GPU-accelerated robotics simulator on NVIDIA Omniverse for physically accurate sensors, synthetic data generation, and Isaac Lab RL.', 'NVIDIA Isaac Sim combines PhysX 5 GPU physics, RTX ray-traced LiDAR/camera simulation, domain randomization (Replicator), and ROS 2 bridges for large-scale synthetic training and digital twins.', 'Simulates photorealistic perception scenes and parallelized RL environments on RTX GPUs with native USD asset pipelines.', '{"PhysX 5 GPU-accelerated rigid, deformable, and articulated dynamics","RTX physically based camera, stereo, and multi-return LiDAR simulation","Native ROS 2 bridge and Omniverse Replicator synthetic data generation","Companion Isaac Lab framework for GPU-parallel policy learning"}'::TEXT[],
  'simulator'::public.resource_type_enum, 'simulation'::public.robotics_domain_enum, '{"ai_perception","industrial_robotics"}'::public.robotics_domain_enum[],
  'https://developer.nvidia.com/isaac/sim', 'https://github.com/isaac-sim/IsaacSim', 'isaac-sim', 'IsaacSim',
  'isaac-sim', 'https://github.com/isaac-sim',
  'https://docs.isaacsim.omniverse.nvidia.com/', NULL, '{"Python","C++","Lua","Shell"}'::TEXT[], '{"NVIDIA Omniverse / USD","ROS 2","Isaac Lab (PyTorch)"}'::TEXT[], '{"NVIDIA Driver","CUDA / Vulkan","Omniverse Kit"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://docs.isaacsim.omniverse.nvidia.com/latest/ros2_tutorials/ros2_landing_page.html',
  '{"NVIDIA Isaac Sim"}'::TEXT[], '{"AMRs","Industrial arms","Humanoids","Warehouse digital twins"}'::TEXT[], '{"Ubuntu Linux","Windows"}'::TEXT[],
  '{"NVIDIA RTX GPU (RTX 3070+ / 4080 / Ada; >= 8-16 GB VRAM recommended)","32 GB+ RAM"}'::TEXT[], 'Install via pip/workstation binary or NGC container; verify RTX GPU driver compatibility.', 'intermediate'::public.difficulty_level_enum,
  'Apache-2.0 open source code + NVIDIA proprietary runtime & asset agreements', 'Apache-2.0 (Code) / NVIDIA Omniverse EULA', 'https://github.com/isaac-sim/IsaacSim/blob/release/6.3/LICENSE',
  'verified_non_commercial_or_custom'::public.license_verification_enum, 'single',
  '{"code":"Apache-2.0 (github.com/isaac-sim/IsaacSim)","runtime":"NVIDIA Omniverse License Agreement (Kit SDK required)","data":"NVIDIA Isaac Sim Asset License (3D models & textures)"}'::jsonb, 'Simulation source code is Apache-2.0, while running binary workflows depends on NVIDIA Omniverse Kit SDK and NVIDIA Asset licenses.',
  4680, 621, 94,
  '2026-12-23T03:37:55Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'nvidia-isaac-sim' AND c.slug = 'simulators' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'nvidia-isaac-sim' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nvidia-isaac-sim' AND t.slug = 'isaac-sim' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nvidia-isaac-sim' AND t.slug = 'nvidia' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nvidia-isaac-sim' AND t.slug = 'omniverse' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nvidia-isaac-sim' AND t.slug = 'digital-twin' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nvidia-isaac-sim' AND t.slug = 'synthetic-data' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nvidia-isaac-sim' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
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
  'Cosys-AirSim', 'cosys-airsim', 'Actively maintained Unreal Engine 5 simulator for drones, autonomous cars, and multi-sensor robots continuing Microsoft AirSim.', 'Maintained by Cosys-Lab (University of Antwerp), Cosys-AirSim updates the original MIT-licensed AirSim architecture to modern Unreal Engine 5 with enhanced LiDAR, radar, event camera, and ROS 2 APIs.', 'Provides photorealistic outdoor/indoor environments with PX4/ArduPilot flight control hooks and programmable Python/C++/ROS 2 sensor APIs.', '{"Unreal Engine 5 support with GPU-accelerated ray-traced LiDAR and event cameras","PX4 and ArduPilot Hardware/Software-in-the-Loop drone flight","Python, C++, and ROS 2 sensor & control client APIs","Active community successor to archived Microsoft AirSim workflows"}'::TEXT[],
  'simulator'::public.resource_type_enum, 'simulation'::public.robotics_domain_enum, '{"aerial_robotics","autonomous_ground_vehicles"}'::public.robotics_domain_enum[],
  'https://cosys-lab.github.io/Cosys-AirSim/', 'https://github.com/Cosys-Lab/Cosys-AirSim', 'Cosys-Lab', 'Cosys-AirSim',
  'Cosys-Lab', 'https://github.com/Cosys-Lab',
  'https://cosys-lab.github.io/Cosys-AirSim/', NULL, '{"C++","C#","Python","C"}'::TEXT[], '{"Unreal Engine 5","PX4","ArduPilot","ROS 2"}'::TEXT[], '{"Unreal Engine 5.x","CMake","Python 3"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://github.com/Cosys-Lab/Cosys-AirSim/tree/ros2',
  '{"Cosys-AirSim"}'::TEXT[], '{"Multirotor UAVs","Autonomous cars","Skid-steer UGVs"}'::TEXT[], '{"Ubuntu Linux","Windows"}'::TEXT[],
  '{"Dedicated RTX/Vulkan GPU (>= 8 GB VRAM) and >= 32 GB RAM for UE5 builds"}'::TEXT[], 'Build plugin against Unreal Engine 5 following Cosys-Lab documentation or run prebuilt Linux binaries.', 'advanced'::public.difficulty_level_enum,
  'MIT License', 'MIT', 'https://github.com/Cosys-Lab/Cosys-AirSim',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified MIT License (MSR AirSim original MIT license + Cosys-Lab additions) in LICENSE.',
  464, 154, 38,
  '2026-12-14T15:04:11Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'cosys-airsim' AND c.slug = 'simulators' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'cosys-airsim' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'cosys-airsim' AND t.slug = 'airsim' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'cosys-airsim' AND t.slug = 'unreal-engine' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'cosys-airsim' AND t.slug = 'uav-simulation' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'cosys-airsim' AND t.slug = 'px4' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'cosys-airsim' AND t.slug = 'lidar-sim' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'cosys-airsim' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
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
  'Drake', 'drake', 'Model-based dynamics, trajectory optimization, Lyapunov verification, and multibody simulation toolbox from MIT/TRI.', 'Developed by the Robot Locomotion Group at MIT CSAIL and Toyota Research Institute, Drake treats dynamical systems as mathematical graphs for planning, estimation, and rigorous verification.', 'Combines multibody kinematics/dynamics, convex/NLP trajectory optimization (MathematicalProgram), and hydroelastic contact simulation.', '{"Hydroelastic contact physics for rich manipulation modeling","Unified MathematicalProgram interface for Snopt, Clarabel, OSQP, and IPOPT","Automatic differentiation across dynamical system diagrams","Clean Python (`pydrake`) and C++ APIs with Meshcat 3D web visualization"}'::TEXT[],
  'engineering_tool'::public.resource_type_enum, 'simulation'::public.robotics_domain_enum, '{"manipulators","humanoids"}'::public.robotics_domain_enum[],
  'https://drake.mit.edu/', 'https://github.com/RobotLocomotion/drake', 'RobotLocomotion', 'drake',
  'RobotLocomotion', 'https://github.com/RobotLocomotion',
  'https://drake.mit.edu/doxygen_cxx/index.html', NULL, '{"C++","Python","Starlark","Jupyter Notebook"}'::TEXT[], '{"Drake / pydrake","Meshcat"}'::TEXT[], '{"Python 3.10+ or Bazel/CMake"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{"Drake"}'::TEXT[], '{"Manipulators","Bipeds","Aerial vehicles"}'::TEXT[], '{"Ubuntu Linux","macOS"}'::TEXT[],
  '{"x86_64 or Apple Silicon workstation"}'::TEXT[], 'Install Python bindings cleanly with `pip install drake` on Linux or macOS.', 'advanced'::public.difficulty_level_enum,
  'BSD 3-Clause License', 'BSD-3-Clause', 'https://github.com/RobotLocomotion/drake',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified BSD-3-Clause License in LICENSE.TXT.',
  4306, 1400, 613,
  '2026-12-23T18:21:37Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'drake' AND c.slug = 'simulators' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'drake' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'drake' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'drake' AND t.slug = 'drake' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'drake' AND t.slug = 'optimal-control' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'drake' AND t.slug = 'trajectory-optimization' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'drake' AND t.slug = 'manipulation' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'drake' AND t.slug = 'mit' ON CONFLICT DO NOTHING;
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
  'CoppeliaSim', 'coppeliasim', 'Integrated robotics simulation environment featuring scriptable Lua/Python scenes, multiple physics engines, and ROS 2 interfaces.', 'CoppeliaSim (formerly V-REP) uses a distributed control architecture where objects, joints, and sensors carry embedded scripts or communicate via ZeroMQ Remote API and ROS 2.', 'Simulates industrial workcells, mobile manipulators, and sensor pipelines across Bullet, ODE, Vortex, Newton, and MuJoCo physics backends.', '{"Five switchable physics engines (MuJoCo, Bullet, ODE, Newton, Vortex)","ZeroMQ Remote API in Python, C++, MATLAB, and Java","Official ROS 2 plugin (`simROS2`)","Inverse kinematics, path planning, and vision sensor shaders"}'::TEXT[],
  'simulator'::public.resource_type_enum, 'simulation'::public.robotics_domain_enum, '{"industrial_robotics","manipulators"}'::public.robotics_domain_enum[],
  'https://www.coppeliarobotics.com/', NULL, NULL, NULL,
  'Coppelia Robotics', 'https://www.coppeliarobotics.com/',
  'https://manual.coppeliarobotics.com/', NULL, '{"Lua","Python","C++"}'::TEXT[], '{"ZeroMQ Remote API","ROS 2 (simROS2)"}'::TEXT[], '{"Standalone desktop runtime"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://manual.coppeliarobotics.com/',
  '{"CoppeliaSim"}'::TEXT[], '{"Industrial arms","Mobile robots","Conveyors"}'::TEXT[], '{"Ubuntu Linux","Windows","macOS"}'::TEXT[],
  '{"OpenGL-capable desktop GPU"}'::TEXT[], 'Download CoppeliaSim Edu (free for educational/non-commercial use) or Pro from coppeliarobotics.com.', 'beginner'::public.difficulty_level_enum,
  'CoppeliaSim Dual License (Edu free for non-commercial; Pro commercial)', 'Dual (Edu / Pro / GPL-3.0 core)', NULL,
  'verified_non_commercial_or_custom'::public.license_verification_enum, 'single',
  NULL, 'Core library components under GPL-3.0; CoppeliaSim Edu is free for educational entities while commercial use requires CoppeliaSim Pro.',
  NULL, NULL, NULL,
  NULL, 'maintained'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'coppeliasim' AND c.slug = 'simulators' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'coppeliasim' AND t.slug = 'coppeliasim' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'coppeliasim' AND t.slug = 'v-rep' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'coppeliasim' AND t.slug = 'simulation' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'coppeliasim' AND t.slug = 'kinematics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'coppeliasim' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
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
  'TurtleBot 4', 'turtlebot-4', 'Official ROS 2 mobile robotics reference platform combining iRobot Create 3 base, Raspberry Pi 4, 2D LiDAR, and OAK-D stereo vision.', 'Developed by Clearpath Robotics and Open Robotics, TurtleBot 4 ships open-source ROS 2 packages for mapping, Nav2 autonomy, Gazebo simulation, and hardware diagnostics.', 'Provides a standardized, reproducible ROS 2 mobile robot hardware + simulation platform for education, SLAM benchmarking, and Nav2 testing.', '{"Complete ROS 2 Humble/Jazzy bringup, URDF, and Gazebo simulation packages","Integrated RPLIDAR A1M8 and Luxonis OAK-D spatial AI camera","iRobot Create 3 mobile base with built-in micro-ROS odometry","Well-documented tutorials for SLAM Toolbox and Nav2"}'::TEXT[],
  'project'::public.resource_type_enum, 'mobile_robotics'::public.robotics_domain_enum, '{"learning_guides"}'::public.robotics_domain_enum[],
  'https://turtlebot.github.io/turtlebot4-user-manual/', 'https://github.com/turtlebot/turtlebot4', 'turtlebot', 'turtlebot4',
  'turtlebot', 'https://github.com/turtlebot',
  'https://turtlebot.github.io/turtlebot4-user-manual/', NULL, '{"C++","Python","CMake"}'::TEXT[], '{"ROS 2","Nav2","SLAM Toolbox","Create 3"}'::TEXT[], '{"ROS 2","ros2_control","slam_toolbox","navigation2"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/jazzy/distribution.yaml',
  '{"Gazebo"}'::TEXT[], '{"TurtleBot 4 Standard / Lite","Gazebo simulated TurtleBot 4"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"iRobot Create 3 + Raspberry Pi 4 (or simulation-only PC)"}'::TEXT[], 'Install simulation packages with `sudo apt install ros-$ROS_DISTRO-turtlebot4-simulator`.', 'beginner'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/turtlebot/turtlebot4',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  171, 78, 18,
  '2025-09-09T14:17:17Z', 'maintained'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'turtlebot-4' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'turtlebot-4' AND c.slug = 'tutorials' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'turtlebot-4' AND t.slug = 'turtlebot4' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'turtlebot-4' AND t.slug = 'mobile-robot' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'turtlebot-4' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'turtlebot-4' AND t.slug = 'nav2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'turtlebot-4' AND t.slug = 'slam' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'turtlebot-4' AND t.slug = 'education' ON CONFLICT DO NOTHING;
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
  'Autoware', 'autoware', 'World''s leading open-source ROS 2 software stack for autonomous driving, shuttles, delivery pods, and off-road ground vehicles.', 'Governed by the Autoware Foundation under Apache-2.0, Autoware Universe integrates NDT LiDAR localization, Lanelet2 HD maps, 3D perception, behavior planning, and vehicle control.', 'Provides an end-to-end production-oriented autonomous driving architecture running on ROS 2.', '{"NDT scan-matching localization and EKF pose estimation","Lanelet2 semantic vector map planning and traffic-rule reasoning","CenterPoint/BEVFusion 3D LiDAR-camera perception pipelines","Compatible with AWSIM, CARLA, and Planning Simulator"}'::TEXT[],
  'project'::public.resource_type_enum, 'autonomous_ground_vehicles'::public.robotics_domain_enum, '{"ai_perception","mobile_robotics"}'::public.robotics_domain_enum[],
  'https://www.autoware.org/', 'https://github.com/autowarefoundation/autoware', 'autowarefoundation', 'autoware',
  'autowarefoundation', 'https://github.com/autowarefoundation',
  'https://autowarefoundation.github.io/autoware-documentation/main/', NULL, '{"C++","Python","Dockerfile"}'::TEXT[], '{"ROS 2","Autoware Universe","Lanelet2"}'::TEXT[], '{"ROS 2 Humble","CUDA / TensorRT (for GPU perception)","Docker / Ansible"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"AWSIM","CARLA","Autoware Planning Simulator"}'::TEXT[], '{"Passenger EVs","Autonomous shuttles","Heavy UGVs"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"3D LiDAR(s), GNSS/IMU, cameras, NVIDIA GPU workstation / Jetson Orin"}'::TEXT[], 'Follow Autoware Foundation Ansible/Docker installation guide on Ubuntu 22.04.', 'advanced'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/autowarefoundation/autoware',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  12337, 3756, 83,
  '2026-12-23T09:09:12Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'autoware' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'autoware' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'autoware' AND t.slug = 'autoware' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'autoware' AND t.slug = 'autonomous-driving' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'autoware' AND t.slug = 'ugv' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'autoware' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'autoware' AND t.slug = 'lidar' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'autoware' AND t.slug = 'lanelet2' ON CONFLICT DO NOTHING;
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
  'LeRobot', 'lerobot', 'Open-source PyTorch robotics library by Hugging Face providing pretrained policies, datasets, and drivers for real-world AI manipulation.', 'LeRobot standardizes teleoperation data collection, LeRobotDataset parquet/video formatting, and state-of-the-art imitation/RL policies (ACT, Diffusion Policy, SmolVLA).', 'Lowers the barrier to training and deploying end-to-end visuomotor robot policies on affordable open-hardware arms.', '{"Pretrained policies including ACT, Diffusion Policy, TDMPC, and VQ-BeT","Direct hardware calibration and teleoperation for SO-100/SO-101, Koch, and Aloha arms","Hugging Face Hub dataset streaming and reproducible training scripts","Simulation benchmarks including PushT, Aloha, and XArm"}'::TEXT[],
  'framework'::public.resource_type_enum, 'manipulators'::public.robotics_domain_enum, '{"ai_perception","datasets_research"}'::public.robotics_domain_enum[],
  'https://huggingface.co/docs/lerobot', 'https://github.com/huggingface/lerobot', 'huggingface', 'lerobot',
  'huggingface', 'https://github.com/huggingface',
  'https://huggingface.co/docs/lerobot/index', NULL, '{"Python","Makefile"}'::TEXT[], '{"PyTorch","Hugging Face Hub","Gymnasium"}'::TEXT[], '{"Python 3.10+","PyTorch","FFmpeg"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{"MuJoCo","Gym-Aloha","Gym-PushT"}'::TEXT[], '{"SO-ARM100 / SO-101","ALOHA","Koch v1.1"}'::TEXT[], '{"Ubuntu Linux","macOS"}'::TEXT[],
  '{"CUDA GPU recommended for training; low-cost servo arm + USB cameras for real robot"}'::TEXT[], 'Install via `pip install lerobot` or editable clone in a Conda/venv Python 3.10 environment.', 'intermediate'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/huggingface/lerobot',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  29646, 6328, 1196,
  '2026-12-23T15:37:59Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'lerobot' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'lerobot' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'lerobot' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'lerobot' AND t.slug = 'lerobot' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'lerobot' AND t.slug = 'imitation-learning' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'lerobot' AND t.slug = 'vla' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'lerobot' AND t.slug = 'pytorch' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'lerobot' AND t.slug = 'manipulation' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'lerobot' AND t.slug = 'huggingface' ON CONFLICT DO NOTHING;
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
  'SO-ARM100 (Standard Open Arm 100)', 'so-arm100', 'Low-cost, 3D-printable 6-DOF open-source robotic arm hardware design built for leader-follower teleoperation and LeRobot training.', 'Created by TheRobotStudio, SO-ARM100 provides complete STEP/STL CAD files, BOMs, Feetech STS3215 servo assembly guides, and URDFs for building accessible bimanual manipulation setups.', 'Gives makers and researchers an open-source physical manipulator arm pair reproducible for low-cost teleoperation and policy learning.', '{"Complete 3D-printable mechanical CAD (STEP/STL) and assembly bill of materials","6-DOF leader-follower configuration using Feetech STS3215 smart bus servos","First-class URDF and LeRobot software calibration support","Apache-2.0 open hardware/documentation licensing"}'::TEXT[],
  'project'::public.resource_type_enum, 'manipulators'::public.robotics_domain_enum, '{"hardware_sensors"}'::public.robotics_domain_enum[],
  'https://github.com/TheRobotStudio/SO-ARM100', 'https://github.com/TheRobotStudio/SO-ARM100', 'TheRobotStudio', 'SO-ARM100',
  'TheRobotStudio', 'https://github.com/TheRobotStudio',
  'https://github.com/TheRobotStudio/SO-ARM100#readme', NULL, '{"CAD / STEP","URDF","Python"}'::TEXT[], '{"LeRobot","ROS 2 (URDF)","MoveIt 2 (community)"}'::TEXT[], '{"Feetech STS3215 bus servos","3D printer (PLA/PETG)"}'::TEXT[],
  '{}'::TEXT[], 'community_port', 'https://github.com/TheRobotStudio/SO-ARM100',
  '{"MuJoCo","Gazebo","NVIDIA Isaac Sim"}'::TEXT[], '{"Desktop leader-follower manipulator"}'::TEXT[], '{"Ubuntu Linux","macOS","Windows"}'::TEXT[],
  '{"Feetech STS3215 servos, USB-TTL controller boards, 5V/12V PSU, 3D-printed parts"}'::TEXT[], 'Print STL files from repo, wire Feetech servo bus, and calibrate via LeRobot CLI.', 'beginner'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/TheRobotStudio/SO-ARM100',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  8635, 818, 98,
  '2026-11-20T15:10:12Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'so-arm100' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'so-arm100' AND c.slug = 'hardware' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'so-arm100' AND t.slug = 'robotic-arm' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'so-arm100' AND t.slug = 'open-hardware' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'so-arm100' AND t.slug = '3d-printing' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'so-arm100' AND t.slug = 'teleoperation' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'so-arm100' AND t.slug = 'lerobot' ON CONFLICT DO NOTHING;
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
  'BlueOS', 'blueos', 'Open-source companion operating platform by Blue Robotics for ROVs, USVs, ArduSub telemetry, sonar, and underwater extensions.', 'BlueOS runs on Raspberry Pi inside tethered or autonomous underwater vehicles (such as BlueROV2), exposing a Docker-based extension ecosystem, MAVLink routing, video streaming, and autopilot configuration.', 'Provides web-based telemetry management, firmware updates, camera/sonar streaming, and containerized companion autonomy for marine robots.', '{"Turnkey ArduSub / ArduRover MAVLink routing and parameter management","Low-latency H.264/WebRTC underwater video streaming","Docker-based BlueOS Extensions ecosystem (DVL, sonar, ROS 2)","Built-in Wi-Fi, tethered Ethernet, and system health diagnostics"}'::TEXT[],
  'project'::public.resource_type_enum, 'underwater_robotics'::public.robotics_domain_enum, '{"middleware"}'::public.robotics_domain_enum[],
  'https://blueos.cloud/docs/', 'https://github.com/bluerobotics/BlueOS', 'bluerobotics', 'BlueOS',
  'bluerobotics', 'https://github.com/bluerobotics',
  'https://blueos.cloud/docs/', NULL, '{"Python","Vue","TypeScript","Shell"}'::TEXT[], '{"ArduSub","MAVLink","Docker","ROS 2 (via extension)"}'::TEXT[], '{"Raspberry Pi OS / Docker","ArduPilot / Navigator flight controller"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', 'https://blueos.cloud/docs/',
  '{"Gazebo"}'::TEXT[], '{"BlueROV2","Custom ROVs","Unmanned Surface Vessels (USVs)"}'::TEXT[], '{"Raspberry Pi Linux"}'::TEXT[],
  '{"Raspberry Pi 4 + Blue Robotics Navigator or Pixhawk"}'::TEXT[], 'Flash official BlueOS Raspberry Pi SD card image or run installer script on Debian/Pi OS.', 'beginner'::public.difficulty_level_enum,
  'Dual-licensed under GNU AGPL-3.0-only or BlueOS Custom Commercial License', 'AGPL-3.0-only OR LicenseRef-BlueOS-Custom', 'https://github.com/bluerobotics/BlueOS/blob/master/LICENSE.md',
  'verified_non_commercial_or_custom'::public.license_verification_enum, 'single',
  NULL, 'Verified from bluerobotics/BlueOS LICENSE.md: choose AGPL-3.0-only OR negotiate a custom license for proprietary deployments.',
  481, 164, 767,
  '2026-12-21T11:43:19Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'blueos' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'blueos' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'blueos' AND t.slug = 'underwater' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'blueos' AND t.slug = 'rov' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'blueos' AND t.slug = 'usv' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'blueos' AND t.slug = 'ardusub' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'blueos' AND t.slug = 'marine-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'blueos' AND t.slug = 'blue-robotics' ON CONFLICT DO NOTHING;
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
  'EGO-Planner-v2 (Swarm Playground)', 'ego-planner-v2', 'MINCO-based decentralized swarm trajectory planner for autonomous micro flying robots navigating cluttered unknown forests.', 'From ZJU FAST-Lab (Science Robotics 2022), EGO-Planner-v2 generates minimum-control spatial-temporal B-spline/MINCO trajectories without precomputing expensive ESDF maps.', 'Plans smooth, collision-free, dynamically feasible trajectories for single UAVs and multi-drone swarms onboard using depth sensing.', '{"ESDF-free gradient-based obstacle avoidance for low onboard CPU overhead","Decentralized multi-UAV collision avoidance via trajectory broadcast","Joint spatial-temporal MINCO trajectory optimization","Includes multi-agent simulator benchmark and real-flight setup"}'::TEXT[],
  'project'::public.resource_type_enum, 'swarm_robotics'::public.robotics_domain_enum, '{"aerial_robotics","datasets_research"}'::public.robotics_domain_enum[],
  'https://github.com/ZJU-FAST-Lab/EGO-Planner-v2', 'https://github.com/ZJU-FAST-Lab/EGO-Planner-v2', 'ZJU-FAST-Lab', 'EGO-Planner-v2',
  'ZJU-FAST-Lab', 'https://github.com/ZJU-FAST-Lab',
  'https://github.com/ZJU-FAST-Lab/EGO-Planner-v2#readme', NULL, '{"C++","CMake","Python","Cuda"}'::TEXT[], '{"ROS (community ROS 2 ports exist)","MINCO"}'::TEXT[], '{"Eigen3","PCL","Armadillo"}'::TEXT[],
  '{"ROS 1 (Noetic)"}'::TEXT[], 'ros1_only', 'https://github.com/ZJU-FAST-Lab/EGO-Planner-v2/blob/main/README.md',
  '{"Built-in Swarm Simulator","Gazebo"}'::TEXT[], '{"Micro quadrotors","Swarm UAV teams"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Depth camera + VIO state estimation + companion compute"}'::TEXT[], 'Build `swarm-playground` catkin workspace in Ubuntu Linux or check community ROS 2 Humble ports.', 'advanced'::public.difficulty_level_enum,
  'GNU General Public License v3.0', 'GPL-3.0', 'https://github.com/ZJU-FAST-Lab/EGO-Planner-v2',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  763, 122, 39,
  '2023-10-16T03:08:09Z', 'unknown'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ego-planner-v2' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ego-planner-v2' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ego-planner-v2' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ego-planner-v2' AND t.slug = 'uav' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ego-planner-v2' AND t.slug = 'swarm' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ego-planner-v2' AND t.slug = 'trajectory-planning' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ego-planner-v2' AND t.slug = 'obstacle-avoidance' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ego-planner-v2' AND t.slug = 'minco' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ego-planner-v2' AND t.slug = 'cpp' ON CONFLICT DO NOTHING;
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
  'unitree_ros2', 'unitree-ros2', 'Official BSD-3-Clause ROS 2 CycloneDDS SDK and message definitions for Unitree Go2 quadrupeds and G1/H1 humanoid robots.', 'unitree_ros2 connects ROS 2 Humble/Foxy directly to Unitree legged and humanoid robots over CycloneDDS without proprietary middleware bridges.', 'Exposes low-level joint states/motor commands, high-level locomotion sport APIs, IMU, and battery telemetry as native ROS 2 DDS topics.', '{"Low-level actuator torque/position/velocity command topics","High-level locomotion mode and velocity command wrappers","Direct CycloneDDS interoperability across Go2, B2, H1, and G1 platforms","C++ examples for custom locomotion and state monitoring"}'::TEXT[],
  'project'::public.resource_type_enum, 'humanoids'::public.robotics_domain_enum, '{"mobile_robotics","middleware"}'::public.robotics_domain_enum[],
  'https://github.com/unitreerobotics/unitree_ros2', 'https://github.com/unitreerobotics/unitree_ros2', 'unitreerobotics', 'unitree_ros2',
  'unitreerobotics', 'https://github.com/unitreerobotics',
  'https://support.unitree.com/home/en/developer', NULL, '{"C++","CMake","Shell"}'::TEXT[], '{"ROS 2","CycloneDDS"}'::TEXT[], '{"ROS 2","rmw_cyclonedds_cpp"}'::TEXT[],
  '{"Humble","Foxy"}'::TEXT[], 'official', 'https://github.com/unitreerobotics/unitree_ros2/blob/master/README.md',
  '{"MuJoCo","Gazebo"}'::TEXT[], '{"Unitree Go2","Unitree B2","Unitree H1","Unitree G1"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Ethernet/Wi-Fi connection to Unitree robot or simulation"}'::TEXT[], 'Configure `RMW_IMPLEMENTATION=rmw_cyclonedds_cpp` and build `unitree_ros2` with colcon.', 'intermediate'::public.difficulty_level_enum,
  'BSD 3-Clause "New" or "Revised" License', 'BSD-3-Clause', 'https://github.com/unitreerobotics/unitree_ros2',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  916, 268, 15,
  '2026-07-02T12:45:51Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'unitree-ros2' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'unitree-ros2' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'unitree-ros2' AND t.slug = 'unitree' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'unitree-ros2' AND t.slug = 'quadruped' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'unitree-ros2' AND t.slug = 'humanoid' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'unitree-ros2' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'unitree-ros2' AND t.slug = 'legged-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'unitree-ros2' AND t.slug = 'cyclonedds' ON CONFLICT DO NOTHING;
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
  'Open Dynamic Robot Initiative (ODRI)', 'open-dynamic-robot-initiative', 'Open-source BSD-3-Clause quasi-direct-drive actuator modules and Solo-8/Solo-12 quadruped hardware designs.', 'Developed by Max Planck Institute for Intelligent Systems and NYU, ODRI shares CAD files, custom motor driver PCBs, and assembly instructions for research-grade torque-controlled legged robots.', 'Provides reproducible low-cost, backdrivable brushless actuator modules suitable for agile quadruped and bipedal research.', '{"9:1 timing-belt quasi-direct-drive brushless actuator module CAD","Open-source dual-motor driver board schematics and firmware references","Solo-8 and Solo-12 quadruped mechanical designs and URDFs","BSD-3-Clause open hardware/research documentation"}'::TEXT[],
  'project'::public.resource_type_enum, 'industrial_robotics'::public.robotics_domain_enum, '{"humanoids","hardware_sensors"}'::public.robotics_domain_enum[],
  'https://open-dynamic-robot-initiative.github.io', 'https://github.com/open-dynamic-robot-initiative/open_robot_actuator_hardware', 'open-dynamic-robot-initiative', 'open_robot_actuator_hardware',
  'open-dynamic-robot-initiative', 'https://github.com/open-dynamic-robot-initiative',
  'https://open-dynamic-robot-initiative.github.io/', NULL, '{"CAD / STEP","Electronics Schematics","Markdown"}'::TEXT[], '{"Solo12","PyBullet / MuJoCo URDF"}'::TEXT[], '{"TI LaunchPad / MasterBoard","3D-printed & CNC parts"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{"MuJoCo","PyBullet","Gazebo"}'::TEXT[], '{"Solo-8","Solo-12","Bolt biped"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"BLDC motors, optical encoders, custom driver PCBs"}'::TEXT[], 'Download mechanical CAD and electronics BOM from repository directories.', 'advanced'::public.difficulty_level_enum,
  'BSD 3-Clause "New" or "Revised" License', 'BSD-3-Clause', 'https://github.com/open-dynamic-robot-initiative/open_robot_actuator_hardware',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  1567, 267, 4,
  '2022-09-06T15:20:50Z', 'unknown'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'open-dynamic-robot-initiative' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'open-dynamic-robot-initiative' AND c.slug = 'hardware' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'open-dynamic-robot-initiative' AND t.slug = 'quadruped' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'open-dynamic-robot-initiative' AND t.slug = 'open-hardware' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'open-dynamic-robot-initiative' AND t.slug = 'actuators' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'open-dynamic-robot-initiative' AND t.slug = 'bldc' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'open-dynamic-robot-initiative' AND t.slug = 'legged-robotics' ON CONFLICT DO NOTHING;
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
  'AgOpenGPS', 'agopengps', 'Open-source Apache-2.0 precision agriculture guidance, RTK autosteer, and field section-control software for autonomous farm machinery.', 'AgOpenGPS turns standard tractors and field vehicles into sub-inch RTK-guided autonomous platforms with AB-line/contour steering, headland turns, and ISOBUS/UDP hardware interfaces.', 'Processes NMEA/RTK GNSS and IMU heading data to drive steering actuators and implement section relays across agricultural fields.', '{"AB-line, curved contour, and boundary-aware autonomous steering","Dual-antenna GNSS heading and IMU roll compensation","Section control and variable-rate implement coverage mapping","Open hardware PCB designs for Teensy/ESP32 autosteer modules"}'::TEXT[],
  'project'::public.resource_type_enum, 'agricultural_robotics'::public.robotics_domain_enum, '{"autonomous_ground_vehicles"}'::public.robotics_domain_enum[],
  'https://github.com/AgOpenGPS-Official/AgOpenGPS', 'https://github.com/AgOpenGPS-Official/AgOpenGPS', 'AgOpenGPS-Official', 'AgOpenGPS',
  'AgOpenGPS-Official', 'https://github.com/AgOpenGPS-Official',
  'https://github.com/AgOpenGPS-Official/AgOpenGPS#readme', NULL, '{"C#"}'::TEXT[], '{"Standalone (.NET / AgIO)","NTRIP / RTK GNSS"}'::TEXT[], '{".NET Runtime","RTK GNSS receiver (e.g., u-blox ZED-F9P)"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{"Built-in SITL Simulator"}'::TEXT[], '{"Tractors","Field rovers","Sprayers"}'::TEXT[], '{"Windows","Ubuntu Linux"}'::TEXT[],
  '{"RTK GNSS receiver, IMU (BNO085), steering motor/valve controller"}'::TEXT[], 'Build or install official release and pair with AgIO hardware bridge.', 'intermediate'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/AgOpenGPS-Official/AgOpenGPS/blob/develop/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified directly in AgOpenGPS-Official/AgOpenGPS develop/LICENSE (Apache-2.0). WinForms v6 entered maintenance mode April 2026 while Avalonia v7 is active.',
  1017, 374, 24,
  '2026-12-12T00:26:43Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'agopengps' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'agopengps' AND t.slug = 'agriculture' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'agopengps' AND t.slug = 'rtk-gps' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'agopengps' AND t.slug = 'autosteer' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'agopengps' AND t.slug = 'precision-farming' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'agopengps' AND t.slug = 'field-robotics' ON CONFLICT DO NOTHING;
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
  'NASA JPL Open Source Rover', 'nasa-jpl-open-source-rover', 'Scaled-down Apache-2.0 6-wheel rocker-bogie planetary rover build by NASA Jet Propulsion Laboratory for STEM and autonomy learning.', 'Designed by NASA JPL engineers, the Open Source Rover teaches rocker-bogie suspension mechanics, Ackermann 4-wheel steering, Raspberry Pi control, and embedded motor interfacing.', 'Provides complete mechanical, electrical, and software instructions to construct a rugged 6-wheel Mars-inspired rover with off-the-shelf components.', '{"Authentic mechanical rocker-bogie suspension and differential bar","6-wheel drive with 4 corner independent steering servos","Complete parts list, wiring schematics, and step-by-step build handbook","Community ROS 2 navigation extensions"}'::TEXT[],
  'project'::public.resource_type_enum, 'space_robotics'::public.robotics_domain_enum, '{"mobile_robotics","learning_guides"}'::public.robotics_domain_enum[],
  'https://open-source-rover.readthedocs.io', 'https://github.com/nasa-jpl/open-source-rover', 'nasa-jpl', 'open-source-rover',
  'nasa-jpl', 'https://github.com/nasa-jpl',
  'https://open-source-rover.readthedocs.io/en/latest/', NULL, '{"Python","HTML","JavaScript"}'::TEXT[], '{"Raspberry Pi Python","Community ROS 2"}'::TEXT[], '{"Python 3","RoboClaw motor controller drivers"}'::TEXT[],
  '{"Jazzy","Foxy"}'::TEXT[], 'official', 'https://github.com/nasa-jpl/osr-rover-code/blob/master/README.md',
  '{"Gazebo"}'::TEXT[], '{"6-wheel planetary rover"}'::TEXT[], '{"Raspberry Pi Linux"}'::TEXT[],
  '{"Aluminum extrusion chassis, 6 geared DC motors, RoboClaw controllers, Raspberry Pi"}'::TEXT[], 'Follow ReadTheDocs mechanical assembly, electrical harness, and software bringup phases.', 'intermediate'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/nasa-jpl/open-source-rover',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  9865, 1537, 15,
  '2026-12-09T02:58:00Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'nasa-jpl-open-source-rover' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'nasa-jpl-open-source-rover' AND c.slug = 'hardware' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'nasa-jpl-open-source-rover' AND c.slug = 'tutorials' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-jpl-open-source-rover' AND t.slug = 'space-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-jpl-open-source-rover' AND t.slug = 'nasa-jpl' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-jpl-open-source-rover' AND t.slug = 'rover' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-jpl-open-source-rover' AND t.slug = 'rocker-bogie' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-jpl-open-source-rover' AND t.slug = 'stem' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-jpl-open-source-rover' AND t.slug = 'open-hardware' ON CONFLICT DO NOTHING;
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
  'MMDetection3D', 'mmdetection3d', 'OpenMMLab PyTorch toolbox for 3D object detection, LiDAR-camera fusion, and semantic segmentation across indoor and driving benchmarks.', 'MMDetection3D supports PointPillars, CenterPoint, VoteNet, BEVFusion, and PV-RCNN with reproducible training configs for nuScenes, KITTI, Waymo, and ScanNet.', 'Trains, evaluates, and exports 3D bounding-box detectors and LiDAR point-cloud segmentation networks in PyTorch.', '{"Unified framework for indoor RGB-D, outdoor LiDAR, and multi-modal BEV models","Built-in evaluation pipelines for KITTI and nuScenes benchmarks","Modular voxelization, backbone, and detection head components","Supports ONNX / TensorRT deployment via MMDeploy"}'::TEXT[],
  'library'::public.resource_type_enum, 'ai_perception'::public.robotics_domain_enum, '{"autonomous_ground_vehicles","datasets_research"}'::public.robotics_domain_enum[],
  'https://mmdetection3d.readthedocs.io/en/latest/', 'https://github.com/open-mmlab/mmdetection3d', 'open-mmlab', 'mmdetection3d',
  'open-mmlab', 'https://github.com/open-mmlab',
  'https://mmdetection3d.readthedocs.io/en/latest/', NULL, '{"Python","Cuda","Shell","C++"}'::TEXT[], '{"PyTorch","OpenMMLab (MMEngine)"}'::TEXT[], '{"PyTorch","CUDA","mmcv","mmdet"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{}'::TEXT[], '{"GPU workstations","Autonomous vehicle perception stacks"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"NVIDIA CUDA GPU (>= 8-16 GB VRAM for training)"}'::TEXT[], 'Install via MIM (`mim install mmdet3d`) matching your PyTorch and CUDA versions.', 'advanced'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/open-mmlab/mmdetection3d',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  6593, 1791, 661,
  '2024-07-10T15:19:34Z', 'unknown'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'mmdetection3d' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'mmdetection3d' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mmdetection3d' AND t.slug = '3d-object-detection' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mmdetection3d' AND t.slug = 'lidar' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mmdetection3d' AND t.slug = 'pytorch' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mmdetection3d' AND t.slug = 'pointpillars' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mmdetection3d' AND t.slug = 'bevfusion' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mmdetection3d' AND t.slug = 'deep-learning' ON CONFLICT DO NOTHING;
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
  'NVIDIA Isaac ROS (Common)', 'isaac-ros-common', 'Hardware-accelerated CUDA/NITROS ROS 2 package foundation and Jetson development containers for high-throughput robotic perception.', 'Isaac ROS accelerates ROS 2 perception nodes (visual SLAM, AprilTag, stereo depth, object detection) on NVIDIA Jetson Orin and discrete GPUs using zero-copy NITROS memory transport.', 'Provides GPU-accelerated ROS 2 containers, build tooling, and zero-copy type negotiation infrastructure for Isaac ROS GEMs.', '{"Zero-copy NITROS GPU buffer transport between ROS 2 nodes","Preconfigured Docker development environments for Jetson & x86_64 CUDA","Foundation for Isaac ROS Visual SLAM, nvblox, and FoundationPose","Benchmarking utilities for throughput and latency validation"}'::TEXT[],
  'software'::public.resource_type_enum, 'ai_perception'::public.robotics_domain_enum, '{"hardware_sensors","middleware"}'::public.robotics_domain_enum[],
  'https://developer.nvidia.com/isaac-ros-gems', 'https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_common', 'NVIDIA-ISAAC-ROS', 'isaac_ros_common',
  'NVIDIA-ISAAC-ROS', 'https://github.com/NVIDIA-ISAAC-ROS',
  'https://nvidia-isaac-ros.github.io/index.html', NULL, '{"C++","CMake","Shell","Makefile"}'::TEXT[], '{"ROS 2","CUDA","NITROS"}'::TEXT[], '{"Docker","NVIDIA Container Toolkit","JetPack (on Jetson)"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://nvidia-isaac-ros.github.io/',
  '{"NVIDIA Isaac Sim"}'::TEXT[], '{"NVIDIA Jetson Orin","x86_64 CUDA workstations"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"NVIDIA Jetson Orin or RTX/CUDA GPU"}'::TEXT[], 'Run `isaac_ros_common` Docker workflow per nvidia-isaac-ros.github.io documentation.', 'intermediate'::public.difficulty_level_enum,
  'NVIDIA Isaac ROS Software License (NVIDIA GPU restriction)', 'NVIDIA Isaac ROS License', 'https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_common/blob/main/LICENSE',
  'verified_non_commercial_or_custom'::public.license_verification_enum, 'single',
  '{"code":"NVIDIA Isaac ROS Software License","runtime":"Licensed for use exclusively on systems equipped with NVIDIA GPUs"}'::jsonb, 'Custom NVIDIA proprietary software license permitting source modification on NVIDIA GPUs only.',
  326, 229, 78,
  '2026-12-22T00:23:48Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'isaac-ros-common' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'isaac-ros-common' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'isaac-ros-common' AND t.slug = 'isaac-ros' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'isaac-ros-common' AND t.slug = 'nvidia' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'isaac-ros-common' AND t.slug = 'jetson' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'isaac-ros-common' AND t.slug = 'cuda' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'isaac-ros-common' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'isaac-ros-common' AND t.slug = 'nitros' ON CONFLICT DO NOTHING;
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
  'Octo', 'octo-robot-policy', 'Open-source MIT-licensed generalist transformer robot manipulation policy pretrained on 800k Open X-Embodiment trajectories.', 'Developed by researchers from UC Berkeley, Stanford, CMU, and Google DeepMind, Octo is a diffusion-transformer generalist policy supporting flexible observation spaces and rapid fine-tuning to new robotic arms.', 'Provides pretrained weights and JAX fine-tuning pipelines for language- and goal-conditioned robotic manipulation.', '{"Pretrained on 800,000+ diverse robot manipulation episodes","Supports both language instructions and goal images","Adapts to new camera viewpoints and action spaces in hours on a single GPU","MIT open-source license with public Hugging Face checkpoints"}'::TEXT[],
  'research_paper'::public.resource_type_enum, 'datasets_research'::public.robotics_domain_enum, '{"manipulators","ai_perception"}'::public.robotics_domain_enum[],
  'https://octo-models.github.io/', 'https://github.com/octo-models/octo', 'octo-models', 'octo',
  'octo-models', 'https://github.com/octo-models',
  'https://octo-models.github.io/', NULL, '{"Python"}'::TEXT[], '{"JAX","Flax","RLDS"}'::TEXT[], '{"Python 3.10","JAX / CUDA"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{"SimplerEnv"}'::TEXT[], '{"WidowX","Franka Panda","UR5","Custom arms"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"NVIDIA GPU (>= 24 GB VRAM for fine-tuning)"}'::TEXT[], 'Follow conda environment instructions and pull `octo-base` / `octo-small` weights from Hugging Face.', 'research'::public.difficulty_level_enum,
  'MIT License', 'MIT', 'https://github.com/octo-models/octo',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  1877, 291, 102,
  '2024-07-31T00:26:15Z', 'unknown'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'octo-robot-policy' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'octo-robot-policy' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'octo-robot-policy' AND t.slug = 'vla' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'octo-robot-policy' AND t.slug = 'robot-learning' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'octo-robot-policy' AND t.slug = 'transformer' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'octo-robot-policy' AND t.slug = 'manipulation' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'octo-robot-policy' AND t.slug = 'jax' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'octo-robot-policy' AND t.slug = 'research' ON CONFLICT DO NOTHING;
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
  'Open X-Embodiment', 'open-x-embodiment', 'Large-scale collaborative open robotics dataset uniting 1M+ real robot manipulation trajectories across 22 robot embodiments.', 'Curated by Google DeepMind and 30+ academic robotics labs, Open X-Embodiment standardizes RLDS episode formatting across diverse single-arm, bimanual, and mobile manipulators.', 'Provides standardized multi-embodiment robot trajectory datasets and Colab/Python inspection tools for generalist robot policy research.', '{"1M+ real-robot episodes spanning 22 distinct embodiments and 527 skills","Unified TFDS/RLDS schema for joint states, RGB images, and language annotations","Reference datasets powering RT-X and Octo foundation models","Apache-2.0 codebase with per-dataset attribution"}'::TEXT[],
  'dataset'::public.resource_type_enum, 'datasets_research'::public.robotics_domain_enum, '{"manipulators","ai_perception"}'::public.robotics_domain_enum[],
  'https://robotics-transformer-x.github.io/', 'https://github.com/google-deepmind/open_x_embodiment', 'google-deepmind', 'open_x_embodiment',
  'google-deepmind', 'https://github.com/google-deepmind',
  'https://github.com/google-deepmind/open_x_embodiment#readme', NULL, '{"Python","Jupyter Notebook"}'::TEXT[], '{"TensorFlow Datasets (RLDS)","PyTorch / JAX"}'::TEXT[], '{"tensorflow_datasets","Python 3.9+"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{}'::TEXT[], '{"Workstations & ML training clusters"}'::TEXT[], '{"Ubuntu Linux","macOS"}'::TEXT[],
  '{"Large NVMe storage (subsets range from GBs to TBs)"}'::TEXT[], 'Stream individual sub-datasets directly via Google Cloud Storage buckets listed in the repository.', 'research'::public.difficulty_level_enum,
  'CC-BY-4.0 (Dataset Materials) & Apache-2.0 (RLDS Software)', 'CC-BY-4.0 / Apache-2.0', 'https://github.com/google-deepmind/open_x_embodiment/blob/main/README.md',
  'verified_open_content'::public.license_verification_enum, 'single',
  '{"code":"Apache-2.0 (RLDS loader scripts & tooling)","data":"CC-BY-4.0 (repository materials; sub-datasets carry per-source terms)"}'::jsonb, 'README specifies Apache-2.0 for code and CC-BY-4.0 for materials; constituent contributed robot datasets follow individual spreadsheet licenses.',
  2123, 134, 57,
  '2026-12-03T00:33:34Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'open-x-embodiment' AND c.slug = 'datasets' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'open-x-embodiment' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'open-x-embodiment' AND t.slug = 'dataset' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'open-x-embodiment' AND t.slug = 'manipulation' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'open-x-embodiment' AND t.slug = 'embodied-ai' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'open-x-embodiment' AND t.slug = 'rlds' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'open-x-embodiment' AND t.slug = 'foundation-models' ON CONFLICT DO NOTHING;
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
  'Intel RealSense Depth Cameras & ROS 2 Wrapper', 'realsense-ros', 'Official Apache-2.0 ROS 2 driver for Intel RealSense D400-series RGB-D depth cameras and hardware-synced IMU streams.', 'Maintained under `realsenseai/realsense-ros`, this driver publishes aligned depth, RGB, infrared, point clouds, and synchronized IMU topics with dynamic ROS 2 parameters.', 'Streams depth images, colored PointCloud2 clouds, and camera intrinsics into Nav2, VIO, and MoveIt perception pipelines.', '{"Aligned color-to-depth streams and hardware auto-exposure controls","Built-in PointCloud2 generation and IMU gyro/accel publishing (D435i/D455)","Composable ROS 2 node support for zero-copy intra-process pipelines","Official apt packages for ROS 2 Humble and Jazzy"}'::TEXT[],
  'sensor'::public.resource_type_enum, 'hardware_sensors'::public.robotics_domain_enum, '{"ai_perception","mobile_robotics"}'::public.robotics_domain_enum[],
  'https://github.com/realsenseai/realsense-ros', 'https://github.com/realsenseai/realsense-ros', 'realsenseai', 'realsense-ros',
  'realsenseai', 'https://github.com/realsenseai',
  'https://github.com/realsenseai/realsense-ros#readme', NULL, '{"Python","C++","CMake","Shell"}'::TEXT[], '{"ROS 2","librealsense2"}'::TEXT[], '{"librealsense2","cv_bridge","image_transport"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Gazebo"}'::TEXT[], '{"RealSense D435 / D435i / D455 / D405"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"USB 3.0+ port (mandatory for full depth FPS/resolution)"}'::TEXT[], 'Install `ros-$ROS_DISTRO-realsense2-camera` and librealsense2 udev rules.', 'beginner'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/realsenseai/realsense-ros',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  3499, 2038, 10,
  '2026-12-23T14:38:26Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'realsense-ros' AND c.slug = 'hardware' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'realsense-ros' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'realsense-ros' AND t.slug = 'realsense' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'realsense-ros' AND t.slug = 'depth-camera' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'realsense-ros' AND t.slug = 'rgbd' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'realsense-ros' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'realsense-ros' AND t.slug = 'sensor-driver' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'realsense-ros' AND t.slug = 'imu' ON CONFLICT DO NOTHING;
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
  'Stereolabs ZED Stereo Camera & ROS 2 Wrapper', 'zed-ros2-wrapper', 'Official Apache-2.0 ROS 2 driver for Stereolabs ZED 2i / ZED X stereo depth cameras, positional tracking, and spatial mapping.', 'Exposes GPU-computed neural stereo depth, visual-inertial odometry, 3D object detection, and ROS 2 composable nodes for Jetson and desktop CUDA robots.', 'Bridges ZED SDK stereo depth, point clouds, and built-in positional tracking into Nav2 and MoveIt 2.', '{"Long-range passive stereo depth (up to 20 m outdoor)","ROS 2 composable component architecture and Nitros compatibility","Hardware-synchronized IMU and GMSL2 support (ZED X on Jetson)","Direct body tracking and 3D bounding-box topics"}'::TEXT[],
  'sensor'::public.resource_type_enum, 'hardware_sensors'::public.robotics_domain_enum, '{"ai_perception","autonomous_ground_vehicles"}'::public.robotics_domain_enum[],
  'https://www.stereolabs.com/docs/ros2/', 'https://github.com/stereolabs/zed-ros2-wrapper', 'stereolabs', 'zed-ros2-wrapper',
  'stereolabs', 'https://github.com/stereolabs',
  'https://www.stereolabs.com/docs/ros2/', NULL, '{"C++","Shell","Python","CMake"}'::TEXT[], '{"ROS 2","ZED SDK (proprietary CUDA runtime)"}'::TEXT[], '{"NVIDIA CUDA","Stereolabs ZED SDK"}'::TEXT[],
  '{"Humble","Jazzy","Lyrical","Rolling"}'::TEXT[], 'official', 'https://github.com/stereolabs/zed-ros2-wrapper/blob/master/README.md',
  '{"NVIDIA Isaac Sim","Gazebo"}'::TEXT[], '{"ZED 2 / 2i","ZED Mini","ZED X / X Mini"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"NVIDIA Jetson Orin/Xavier or x86_64 NVIDIA CUDA GPU"}'::TEXT[], 'Install Stereolabs ZED SDK first, then compile `zed-ros2-wrapper` inside your colcon workspace.', 'intermediate'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/stereolabs/zed-ros2-wrapper',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'ROS 2 wrapper repository is Apache-2.0; requires proprietary Stereolabs ZED SDK runtime.',
  344, 364, 20,
  '2026-12-09T09:06:19Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'zed-ros2-wrapper' AND c.slug = 'hardware' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'zed-ros2-wrapper' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'zed-ros2-wrapper' AND t.slug = 'zed' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'zed-ros2-wrapper' AND t.slug = 'stereo-camera' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'zed-ros2-wrapper' AND t.slug = 'depth' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'zed-ros2-wrapper' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'zed-ros2-wrapper' AND t.slug = 'jetson' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'zed-ros2-wrapper' AND t.slug = 'sensor' ON CONFLICT DO NOTHING;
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
  'Slamtec RPLIDAR & sllidar_ros2', 'sllidar-ros2', 'Official BSD-2-Clause ROS 2 driver for Slamtec A1, A2, A3, S1, S2, and S3 2D scanning LiDAR sensors.', 'sllidar_ros2 provides lightweight serial/UDP drivers publishing `sensor_msgs/LaserScan` for indoor/outdoor 2D SLAM and obstacle avoidance.', 'Streams 360-degree 2D range scans into SLAM Toolbox, Cartographer, and Nav2 costmaps.', '{"Supports RPLIDAR A1/A2/A3/S1/S2/S3/T1 hardware series","Configurable scan modes, motor PWM, and angle inversion","Minimal CPU overhead on Raspberry Pi and Jetson SBCs","Clean BSD-2-Clause licensing"}'::TEXT[],
  'sensor'::public.resource_type_enum, 'hardware_sensors'::public.robotics_domain_enum, '{"mobile_robotics"}'::public.robotics_domain_enum[],
  'https://github.com/Slamtec/sllidar_ros2', 'https://github.com/Slamtec/sllidar_ros2', 'Slamtec', 'sllidar_ros2',
  'Slamtec', 'https://github.com/Slamtec',
  'https://github.com/Slamtec/sllidar_ros2#readme', NULL, '{"C++","Python","C","Makefile"}'::TEXT[], '{"ROS 2"}'::TEXT[], '{"ROS 2","sensor_msgs"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://github.com/Slamtec/sllidar_ros2/blob/main/README.md',
  '{"Gazebo"}'::TEXT[], '{"Raspberry Pi","Jetson","x86_64"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Slamtec RPLIDAR unit + USB-UART or Ethernet adapter"}'::TEXT[], 'Clone into colcon src, build, and set dialout udev permissions on `/dev/ttyUSB*`.', 'beginner'::public.difficulty_level_enum,
  'BSD 2-Clause "Simplified" License', 'BSD-2-Clause', 'https://github.com/Slamtec/sllidar_ros2',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  235, 187, 39,
  '2024-07-12T04:41:37Z', 'unknown'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'sllidar-ros2' AND c.slug = 'hardware' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'sllidar-ros2' AND t.slug = 'lidar' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'sllidar-ros2' AND t.slug = 'rplidar' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'sllidar-ros2' AND t.slug = '2d-scan' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'sllidar-ros2' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'sllidar-ros2' AND t.slug = 'amr' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'sllidar-ros2' AND t.slug = 'sensor' ON CONFLICT DO NOTHING;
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
  'Livox 3D LiDAR & livox_ros_driver2', 'livox-ros-driver2', 'Official MIT-licensed ROS/ROS 2 driver for Livox Mid-360 and HAP solid-state 3D LiDARs widely used in FAST-LIO2 and aerial mapping.', 'livox_ros_driver2 connects Ethernet-based Livox 3D LiDARs with built-in IMUs, emitting standard `PointCloud2` and Livox `CustomMsg` formats with hardware PTP time sync.', 'Streams dense 360x59-deg Mid-360 3D point clouds and built-in IMU readings to 3D LiDAR-inertial SLAM stacks.', '{"Supports Livox Mid-360 and HAP over Gigabit Ethernet","Publishes both standard PointCloud2 and timestamped CustomMsg","Built-in IMU topic stream for tightly coupled LIO (FAST-LIO2, Point-LIO)","Multi-LiDAR synchronization support"}'::TEXT[],
  'sensor'::public.resource_type_enum, 'hardware_sensors'::public.robotics_domain_enum, '{"aerial_robotics","mobile_robotics"}'::public.robotics_domain_enum[],
  'https://github.com/Livox-SDK/livox_ros_driver2', 'https://github.com/Livox-SDK/livox_ros_driver2', 'Livox-SDK', 'livox_ros_driver2',
  'Livox-SDK', 'https://github.com/Livox-SDK',
  'https://github.com/Livox-SDK/livox_ros_driver2#readme', NULL, '{"C++","Python","CMake","C"}'::TEXT[], '{"ROS 2","Livox-SDK2"}'::TEXT[], '{"Livox-SDK2","ROS 2"}'::TEXT[],
  '{"Humble","Jazzy","Foxy","ROS 1 (Noetic)"}'::TEXT[], 'official', 'https://github.com/Livox-SDK/livox_ros_driver2/blob/master/README.md',
  '{"Gazebo"}'::TEXT[], '{"Mid-360","HAP","UAVs & UGVs"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Livox Mid-360 / HAP + 12V power + Gigabit Ethernet"}'::TEXT[], 'Build Livox-SDK2 via CMake first, then run `./build.sh humble` in `livox_ros_driver2`.', 'intermediate'::public.difficulty_level_enum,
  'MIT License', 'MIT', 'https://github.com/Livox-SDK/livox_ros_driver2',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified MIT License terms in LICENSE.txt.',
  932, 749, 183,
  '2026-09-21T13:54:24Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'livox-ros-driver2' AND c.slug = 'hardware' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'livox-ros-driver2' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'livox-ros-driver2' AND t.slug = 'livox' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'livox-ros-driver2' AND t.slug = 'mid-360' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'livox-ros-driver2' AND t.slug = '3d-lidar' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'livox-ros-driver2' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'livox-ros-driver2' AND t.slug = 'fast-lio' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'livox-ros-driver2' AND t.slug = 'sensor' ON CONFLICT DO NOTHING;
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
  'Pixhawk Hardware Reference Designs', 'pixhawk-hardware', 'Official Pixhawk flight controller electrical schematics, FMUv5/v6 standards, and connector pinout reference repository.', 'Hosts hardware schematics, KiCad/Altium design files, and pinout documentation for Pixhawk standard flight controller generations powering PX4 and ArduPilot.', 'Serves as the architectural reference for autopilot carrier boards, redundant IMU buses, CAN-FD, and Pixhawk standard connectors.', '{"Reference carrier board and FMU design files across Pixhawk generations","Standardized JST-GH telemetry, GPS, CAN, and power module pinouts","Electrical guidelines for vibration-isolated triple-redundant IMUs"}'::TEXT[],
  'hardware'::public.resource_type_enum, 'aerial_robotics'::public.robotics_domain_enum, '{"hardware_sensors"}'::public.robotics_domain_enum[],
  'https://pixhawk.org/', 'https://github.com/pixhawk/Hardware', 'pixhawk', 'Hardware',
  'pixhawk', 'https://github.com/pixhawk',
  'https://docs.px4.io/main/en/flight_controller/', NULL, '{"Shell"}'::TEXT[], '{"PX4","ArduPilot","Dronecode Pixhawk Standard"}'::TEXT[], '{"KiCad / Altium Designer"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{}'::TEXT[], '{"FMUv5","FMUv5X","FMUv6X carrier boards"}'::TEXT[], '{"NuttX RTOS"}'::TEXT[],
  '{"Custom PCB fabrication or COTS Pixhawk 6X board"}'::TEXT[], 'Review Pixhawk connector standard docs at pixhawk.org before fabricating carrier boards.', 'advanced'::public.difficulty_level_enum,
  'Creative Commons Attribution-ShareAlike 3.0', 'CC-BY-SA-3.0', 'https://github.com/pixhawk/Hardware/blob/master/README.md#licensing',
  'verified_open_content'::public.license_verification_enum, 'single',
  NULL, 'Pixhawk open hardware schematics and reference designs are licensed under CC-BY-SA 3.0; the Pixhawk name is a trademark.',
  1425, 933, 44,
  '2022-08-25T14:56:06Z', 'unknown'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'pixhawk-hardware' AND c.slug = 'hardware' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'pixhawk-hardware' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'pixhawk-hardware' AND t.slug = 'pixhawk' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'pixhawk-hardware' AND t.slug = 'flight-controller' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'pixhawk-hardware' AND t.slug = 'pcb' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'pixhawk-hardware' AND t.slug = 'fmuv6x' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'pixhawk-hardware' AND t.slug = 'uav-hardware' ON CONFLICT DO NOTHING;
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
  'Jetson Containers (NVIDIA Jetson AI Lab)', 'jetson-containers', 'Modular MIT-licensed Docker containers for ROS 2, PyTorch, TensorRT, VLAs, and computer vision on NVIDIA Jetson Orin edge compute.', 'Maintained by dusty-nv and Jetson AI Lab, jetson-containers resolves complex ARM64 JetPack/CUDA/cuDNN dependency matrices into reproducible edge robotics containers.', 'Builds and pulls pre-tested L4T Docker images combining ROS 2 Humble/Jazzy, PyTorch, OpenCV CUDA, and vision-language models.', '{"Reproducible ROS 2 + PyTorch + TensorRT containers for Jetson Orin Nano/NX/AGX","Supports JetPack 5 and JetPack 6 L4T releases","Automated dependency resolver across robotics and edge AI packages","MIT License"}'::TEXT[],
  'engineering_tool'::public.resource_type_enum, 'hardware_sensors'::public.robotics_domain_enum, '{"ai_perception","middleware"}'::public.robotics_domain_enum[],
  'https://www.jetson-ai-lab.com/', 'https://github.com/dusty-nv/jetson-containers', 'dusty-nv', 'jetson-containers',
  'dusty-nv', 'https://github.com/dusty-nv',
  'https://github.com/dusty-nv/jetson-containers#readme', NULL, '{"Python","Shell","Dockerfile"}'::TEXT[], '{"Docker","ROS 2","PyTorch","TensorRT"}'::TEXT[], '{"NVIDIA JetPack 5/6","Docker"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://www.jetson-ai-lab.com/',
  '{}'::TEXT[], '{"Jetson Orin Nano","Jetson Orin NX","Jetson AGX Orin"}'::TEXT[], '{"NVIDIA Jetson"}'::TEXT[],
  '{"NVIDIA Jetson Orin / Xavier developer kit or carrier board"}'::TEXT[], 'Clone repository on Jetson and launch packages via `jetson-containers run $(autotag ros:humble-desktop)`.', 'intermediate'::public.difficulty_level_enum,
  'MIT License', 'MIT', 'https://github.com/dusty-nv/jetson-containers',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified MIT License header in LICENSE.md.',
  4914, 854, 205,
  '2026-12-21T07:03:33Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'jetson-containers' AND c.slug = 'hardware' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'jetson-containers' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'jetson-containers' AND t.slug = 'jetson-orin' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'jetson-containers' AND t.slug = 'edge-compute' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'jetson-containers' AND t.slug = 'docker' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'jetson-containers' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'jetson-containers' AND t.slug = 'tensorrt' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'jetson-containers' AND t.slug = 'arm64' ON CONFLICT DO NOTHING;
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
  'nuScenes Dataset & Devkit', 'nuscenes-devkit', 'Full-sensor-suite urban autonomous driving benchmark (6 cameras, 32-beam LiDAR, 5 radars) with Apache-2.0 Python evaluation toolkit.', 'Created by Motional, nuScenes provides 1,000 urban driving scenes across Boston and Singapore with 3D bounding box annotations, HD maps, and standardized detection/tracking/prediction metrics.', 'Supplies multi-modal sensor fusion data and standardized quantitative evaluation scripts for autonomous driving research.', '{"1,000 20-second scenes with synchronized 360-deg camera, LiDAR, and radar sweeps","23 object classes annotated with accurate 3D oriented bounding boxes","nuScenes Detection Score (NDS) and prediction evaluation suite","Apache-2.0 devkit (dataset itself follows nuScenes non-commercial Terms of Use)"}'::TEXT[],
  'dataset'::public.resource_type_enum, 'datasets_research'::public.robotics_domain_enum, '{"autonomous_ground_vehicles","ai_perception"}'::public.robotics_domain_enum[],
  'https://www.nuscenes.org', 'https://github.com/nutonomy/nuscenes-devkit', 'nutonomy', 'nuscenes-devkit',
  'nutonomy', 'https://github.com/nutonomy',
  'https://www.nuscenes.org/nuscenes', NULL, '{"Python","Jupyter Notebook","Shell","Dockerfile"}'::TEXT[], '{"PyTorch","MMDetection3D","Python"}'::TEXT[], '{"Python 3","nuscenes-devkit"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{}'::TEXT[], '{"Workstations & GPU clusters"}'::TEXT[], '{"Ubuntu Linux","macOS","Windows"}'::TEXT[],
  '{"30+ GB disk for mini split; ~300+ GB for full dataset"}'::TEXT[], 'Install devkit with `pip install nuscenes-devkit` and download v1.0-mini from nuscenes.org.', 'intermediate'::public.difficulty_level_enum,
  'Apache-2.0 (Devkit) / Non-Commercial (Dataset)', 'Apache-2.0', 'https://github.com/nutonomy/nuscenes-devkit',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Devkit code is verified Apache-2.0 in LICENSE.txt; the underlying nuScenes dataset media carries Motional non-commercial research terms.',
  2834, 716, 38,
  '2026-08-06T02:06:21Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'nuscenes-devkit' AND c.slug = 'datasets' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'nuscenes-devkit' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nuscenes-devkit' AND t.slug = 'nuscenes' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nuscenes-devkit' AND t.slug = 'autonomous-driving' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nuscenes-devkit' AND t.slug = 'dataset' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nuscenes-devkit' AND t.slug = 'lidar' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nuscenes-devkit' AND t.slug = 'radar' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nuscenes-devkit' AND t.slug = '3d-detection' ON CONFLICT DO NOTHING;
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
  'KITTI Vision Benchmark Suite', 'kitti-vision-benchmark', 'Canonical outdoor stereo, 64-beam Velodyne LiDAR, visual odometry, and 3D object detection benchmark from Karlsruhe Institute of Technology.', 'KITTI remains one of the most cited outdoor robotics and autonomous driving benchmarks for evaluating stereo matching, optical flow, LiDAR/visual odometry, and 3D bounding-box detection.', 'Provides synchronized real-world driving sequences with Velodyne HDL-64E point clouds, grayscale/color stereo frames, and OxTS GPS/IMU ground truth.', '{"Odometry benchmark with 22 stereo + Velodyne sequences and ground-truth poses","3D object detection and bird''s-eye-view evaluation splits","Raw unsynced and rectified sequences for SLAM and depth completion","CC BY-NC-SA 3.0 academic/non-commercial attribution license"}'::TEXT[],
  'dataset'::public.resource_type_enum, 'datasets_research'::public.robotics_domain_enum, '{"autonomous_ground_vehicles","ai_perception"}'::public.robotics_domain_enum[],
  'https://www.cvlibs.net/datasets/kitti/', NULL, NULL, NULL,
  'KIT & TTIC', 'https://www.cvlibs.net/datasets/kitti/',
  'https://www.cvlibs.net/datasets/kitti/eval_odometry.php', NULL, '{"Python","C++"}'::TEXT[], '{"MMDetection3D","ORB-SLAM3","PCL"}'::TEXT[], '{"Python / C++ evaluation tools"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{}'::TEXT[], '{"Workstations"}'::TEXT[], '{"Ubuntu Linux","macOS","Windows"}'::TEXT[],
  '{"Storage >= 50-175 GB depending on benchmark subset"}'::TEXT[], 'Download sequences directly from cvlibs.net and attribute Geiger et al. per CC BY-NC-SA 3.0.', 'intermediate'::public.difficulty_level_enum,
  'Creative Commons Attribution-NonCommercial-ShareAlike 3.0', 'CC-BY-NC-SA-3.0', 'https://www.cvlibs.net/datasets/kitti/',
  'verified_non_commercial_or_custom'::public.license_verification_enum, 'single',
  NULL, 'Non-Commercial (NC) ShareAlike terms apply to KITTI benchmark data.',
  NULL, NULL, NULL,
  NULL, 'maintained'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'kitti-vision-benchmark' AND c.slug = 'datasets' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'kitti-vision-benchmark' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'kitti-vision-benchmark' AND t.slug = 'kitti' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'kitti-vision-benchmark' AND t.slug = 'benchmark' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'kitti-vision-benchmark' AND t.slug = 'odometry' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'kitti-vision-benchmark' AND t.slug = 'slam' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'kitti-vision-benchmark' AND t.slug = 'autonomous-driving' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'kitti-vision-benchmark' AND t.slug = 'velodyne' ON CONFLICT DO NOTHING;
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
  'EuRoC MAV Visual-Inertial Dataset', 'euroc-mav-dataset', 'Gold-standard ETH Zurich aerial micro-robot dataset with 20 Hz synchronized stereo frames, 200 Hz IMU, and Leica/Vicon ground truth.', 'Captured onboard an AscTec Firefly hex-rotor inside machine halls and Vicon rooms, EuRoC MAV is the standard validation benchmark for aerial VIO and SLAM algorithms.', 'Benchmarks monocular and stereo visual-inertial estimators across slow, medium, and aggressive fast/low-light flight sequences.', '{"11 sequences ranging from easy bright flight (MH_01) to aggressive motion blur (V2_03)","Hardware-synchronized WVGA global-shutter stereo + 200 Hz ADIS16448 IMU","Millimeter-accurate ground truth from Vicon motion capture and Leica laser tracker","Available as both raw ASL CSV archives and ROS bag files"}'::TEXT[],
  'dataset'::public.resource_type_enum, 'datasets_research'::public.robotics_domain_enum, '{"aerial_robotics","ai_perception"}'::public.robotics_domain_enum[],
  'https://projects.asl.ethz.ch/datasets/doku.php?id=kmavvisualinertialdatasets', NULL, NULL, NULL,
  'ETH Zurich ASL', 'https://projects.asl.ethz.ch/datasets/doku.php?id=kmavvisualinertialdatasets',
  'https://projects.asl.ethz.ch/datasets/doku.php?id=kmavvisualinertialdatasets', NULL, '{"Python","C++"}'::TEXT[], '{"OpenVINS","ORB-SLAM3","VINS-Fusion"}'::TEXT[], '{"evo or rpg_trajectory_evaluation for ATE/RPE metrics"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{}'::TEXT[], '{"VIO/SLAM evaluation workstations"}'::TEXT[], '{"Ubuntu Linux","macOS","Windows"}'::TEXT[],
  '{"~20 GB storage for all 11 sequences"}'::TEXT[], 'Download from ETH Zurich Research Collection (DOI: 10.3929/ethz-b-000690084) and convert ROS1 bags with `rosbags` if needed.', 'intermediate'::public.difficulty_level_enum,
  'ETH Zurich ASL Non-Commercial Research Terms', 'Academic Non-Commercial', NULL,
  'verified_non_commercial_or_custom'::public.license_verification_enum, 'single',
  NULL, 'Free for academic research and education with citation to Burri et al. (IJRR 2016).',
  NULL, NULL, NULL,
  NULL, 'maintained'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'euroc-mav-dataset' AND c.slug = 'datasets' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'euroc-mav-dataset' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'euroc-mav-dataset' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'euroc-mav-dataset' AND t.slug = 'euroc' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'euroc-mav-dataset' AND t.slug = 'vio' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'euroc-mav-dataset' AND t.slug = 'uav-dataset' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'euroc-mav-dataset' AND t.slug = 'slam-benchmark' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'euroc-mav-dataset' AND t.slug = 'eth-zurich' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'euroc-mav-dataset' AND t.slug = 'imu' ON CONFLICT DO NOTHING;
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
  'TUM RGB-D SLAM Dataset & Benchmark', 'tum-rgbd-dataset', 'CC-BY-4.0 Technical University of Munich indoor RGB-D camera, accelerometer, and motion-capture trajectory benchmark.', 'Containing 39 indoor handheld and wheeled-robot sequences with 640x480 RGB-D frames and 100 Hz ground-truth poses, TUM RGB-D is the baseline evaluation suite for RGB-D SLAM and dense reconstruction.', 'Provides aligned RGB, depth, and ground-truth pose streams alongside standardized ATE and RPE trajectory error scripts.', '{"39 sequences covering static rooms, dynamic objects, and textureless corridors","Time-synchronized 100 Hz motion capture ground truth","Official Python ATE/RPE evaluation metrics","Permissive CC-BY-4.0 license allowing commercial and academic use with attribution"}'::TEXT[],
  'dataset'::public.resource_type_enum, 'datasets_research'::public.robotics_domain_enum, '{"ai_perception"}'::public.robotics_domain_enum[],
  'https://cvg.cit.tum.de/data/datasets/rgbd-dataset', NULL, NULL, NULL,
  'TUM Computer Vision Group', 'https://cvg.cit.tum.de/data/datasets/rgbd-dataset',
  'https://cvg.cit.tum.de/data/datasets/rgbd-dataset', NULL, '{"Python"}'::TEXT[], '{"ORB-SLAM3","Open3D","evo"}'::TEXT[], '{"Python 3"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{}'::TEXT[], '{"Workstations"}'::TEXT[], '{"Ubuntu Linux","macOS","Windows"}'::TEXT[],
  '{"1-50 GB storage depending on chosen sequences"}'::TEXT[], 'Download tarballs or rosbags from cvg.cit.tum.de and cite Sturm et al. (IROS 2012).', 'beginner'::public.difficulty_level_enum,
  'Creative Commons Attribution 4.0 International', 'CC-BY-4.0', 'https://cvg.cit.tum.de/data/datasets/rgbd-dataset',
  'verified_open_content'::public.license_verification_enum, 'single',
  NULL, 'Open content under CC-BY-4.0 (attribution required when publishing benchmarks). Not an OSI software license.',
  NULL, NULL, NULL,
  NULL, 'maintained'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'tum-rgbd-dataset' AND c.slug = 'datasets' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'tum-rgbd-dataset' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'tum-rgbd-dataset' AND t.slug = 'tum-rgbd' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'tum-rgbd-dataset' AND t.slug = 'slam-benchmark' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'tum-rgbd-dataset' AND t.slug = 'rgbd' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'tum-rgbd-dataset' AND t.slug = 'dense-slam' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'tum-rgbd-dataset' AND t.slug = 'cc-by-4-0' ON CONFLICT DO NOTHING;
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
  'Official ROS 2 Documentation & Tutorials', 'ros2-documentation', 'Canonical CC-BY-4.0 tutorials covering ROS 2 installation, CLI tools, C++/Python client libraries, URDF, tf2, and lifecycle nodes.', 'Maintained by Open Robotics and the ROS 2 community, this documentation hub provides progressive step-by-step tutorials verified across Humble, Jazzy, and Rolling distributions.', 'Guides engineers from creating their first colcon package to writing real-time C++ executors, tf2 listeners, and custom messages.', '{"Beginner CLI and C++/Python client library tutorials","Intermediate tf2, URDF, launch files, and ros2bag guides","Distribution-specific installation guides for Ubuntu, Windows, and Docker","Open CC-BY-4.0 documentation repository"}'::TEXT[],
  'documentation'::public.resource_type_enum, 'learning_guides'::public.robotics_domain_enum, '{"middleware"}'::public.robotics_domain_enum[],
  'https://docs.ros.org', 'https://github.com/ros2/ros2_documentation', 'ros2', 'ros2_documentation',
  'ros2', 'https://github.com/ros2',
  'https://docs.ros.org/en/jazzy/Tutorials.html', NULL, '{"Python","JavaScript","C++","CSS"}'::TEXT[], '{"ROS 2"}'::TEXT[], '{"Web browser or ROS 2 Linux environment"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Turtlesim","Gazebo"}'::TEXT[], '{"Ubuntu Linux","Docker"}'::TEXT[], '{"Ubuntu Linux","Windows"}'::TEXT[],
  '{"Any development PC (no hardware needed for tutorials)"}'::TEXT[], 'Start with the Jazzy or Humble Installation & Beginner CLI Tools tracks.', 'beginner'::public.difficulty_level_enum,
  'Creative Commons Attribution 4.0 International', 'CC-BY-4.0', 'https://github.com/ros2/ros2_documentation/blob/rolling/LICENSE',
  'verified_open_content'::public.license_verification_enum, 'single',
  NULL, 'Official ROS 2 documentation content licensed under CC-BY-4.0 (code snippets may follow Apache-2.0).',
  1100, 1374, 98,
  '2026-12-23T17:45:01Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ros2-documentation' AND c.slug = 'tutorials' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ros2-documentation' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2-documentation' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2-documentation' AND t.slug = 'tutorials' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2-documentation' AND t.slug = 'documentation' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2-documentation' AND t.slug = 'tf2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2-documentation' AND t.slug = 'urdf' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2-documentation' AND t.slug = 'beginner' ON CONFLICT DO NOTHING;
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
  'Nav2 Official Engineering Documentation', 'nav2-documentation', 'Comprehensive Apache-2.0 documentation, tuning guides, plugin tutorials, and first-time robot setup manuals for Nav2.', 'Maintained by Steve Macenski and Open Navigation LLC, docs.nav2.org teaches mobile robot setup from URDF/odometry calibration to MPPI controller tuning and custom C++ plugins.', 'Provides production setup checklists, configuration schemas, and architectural explanations for every Nav2 server and plugin.', '{"First-Time Robot Setup Guide covering TF, odometry, and sensor checks","Deep-dive tuning guides for Costmaps, MPPI, and Smac Planners","Tutorials for custom BehaviorTree nodes and GPS waypoint following","Apache-2.0 documentation repository"}'::TEXT[],
  'documentation'::public.resource_type_enum, 'learning_guides'::public.robotics_domain_enum, '{"mobile_robotics"}'::public.robotics_domain_enum[],
  'https://docs.nav2.org/', 'https://github.com/ros-navigation/docs.nav2.org', 'ros-navigation', 'docs.nav2.org',
  'ros-navigation', 'https://github.com/ros-navigation',
  'https://docs.nav2.org/', NULL, '{"Markdown","Python"}'::TEXT[], '{"ROS 2","Nav2"}'::TEXT[], '{"ROS 2 Humble or Jazzy"}'::TEXT[],
  '{"Humble","Jazzy","Lyrical","Rolling"}'::TEXT[], 'official', 'https://github.com/ros-navigation/docs.nav2.org/branches',
  '{"Gazebo"}'::TEXT[], '{"Mobile robots"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"PC for simulation; LiDAR/odometry robot for physical setup"}'::TEXT[], 'Follow the Getting Started sandbox simulation before porting parameters to your robot.', 'intermediate'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/ros-navigation/docs.nav2.org',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  194, 293, 31,
  '2026-12-16T20:24:27Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'nav2-documentation' AND c.slug = 'tutorials' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'nav2-documentation' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nav2-documentation' AND t.slug = 'nav2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nav2-documentation' AND t.slug = 'documentation' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nav2-documentation' AND t.slug = 'autonomous-navigation' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nav2-documentation' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nav2-documentation' AND t.slug = 'tuning' ON CONFLICT DO NOTHING;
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
  'PX4 Autopilot User & Developer Guide', 'px4-documentation', 'Official CC-BY-4.0 PX4 hardware setup, PID tuning, EKF2 configuration, ROS 2 uXRCE-DDS, and Gazebo SITL handbook.', 'Maintained alongside the PX4-Autopilot source tree, the PX4 User Guide walks builders from airframe assembly and safety failsafes to companion-computer offboard control.', 'Provides authoritative guidance on Pixhawk wiring, sensor calibration, flight modes, MAVLink parameters, and ROS 2 integration.', '{"Airframe build logs for quadrotors, fixed-wing, and VTOLs","ROS 2 User Guide explaining uXRCE-DDS and NED/ENU conventions","Pre-flight safety, geofence, and RC failsafe configuration manuals","Gazebo and jMAVSim simulation guides"}'::TEXT[],
  'documentation'::public.resource_type_enum, 'aerial_robotics'::public.robotics_domain_enum, '{"learning_guides"}'::public.robotics_domain_enum[],
  'https://docs.px4.io/', NULL, NULL, NULL,
  'Dronecode / PX4 Maintainers', 'https://docs.px4.io/',
  'https://docs.px4.io/main/en/', NULL, '{"Markdown","C++"}'::TEXT[], '{"PX4","ROS 2","MAVLink"}'::TEXT[], '{"VitePress","Node.js","PX4 Firmware Submodule"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://docs.px4.io/main/en/ros2/user_guide.html',
  '{"Gazebo","jMAVSim"}'::TEXT[], '{"PX4 UAVs","Pixhawk boards"}'::TEXT[], '{"Ubuntu Linux","NuttX RTOS"}'::TEXT[],
  '{}'::TEXT[], 'Browse directly at docs.px4.io; documentation source lives inside PX4/PX4-Autopilot/docs.', 'beginner'::public.difficulty_level_enum,
  'Creative Commons Attribution 4.0 International', 'CC-BY-4.0', 'https://github.com/PX4/PX4-user_guide/blob/main/LICENSE',
  'verified_open_content'::public.license_verification_enum, 'single',
  NULL, 'Official PX4 User & Developer Guide licensed under CC-BY-4.0.',
  NULL, NULL, NULL,
  NULL, 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'px4-documentation' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'px4-documentation' AND c.slug = 'tutorials' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-documentation' AND t.slug = 'px4' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-documentation' AND t.slug = 'documentation' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-documentation' AND t.slug = 'uav' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-documentation' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-documentation' AND t.slug = 'sitl' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'px4-documentation' AND t.slug = 'tuning' ON CONFLICT DO NOTHING;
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
  'Modern Robotics: Mechanics, Planning, and Control', 'modern-robotics-textbook', 'Open-access textbook, Coursera specialization, video lectures, and Python/MATLAB code library by Kevin Lynch and Frank Park.', 'Modern Robotics presents modern screw-theory kinematics, twists, wrenches, dynamics, trajectory generation, motion planning, and robot control with a unified mathematical foundation.', 'Equips students and practicing engineers with rigorous SE(3) kinematics, manipulator dynamics, and control laws backed by code libraries.', '{"Free downloadable preprint PDF textbook via Northwestern University","100+ short structured video lectures and Coursera exercises","Official Python, MATLAB, and Mathematica `modern_robotics` code packages","CoppeliaSim practical manipulation & mobile robot capstone scenes"}'::TEXT[],
  'course'::public.resource_type_enum, 'learning_guides'::public.robotics_domain_enum, '{"manipulators","mobile_robotics"}'::public.robotics_domain_enum[],
  'http://modernrobotics.org', NULL, NULL, NULL,
  'Northwestern Univ. (Lynch & Park)', 'http://modernrobotics.org',
  'https://modernrobotics.northwestern.edu/', NULL, '{"Python","MATLAB"}'::TEXT[], '{"modern_robotics Python package","CoppeliaSim"}'::TEXT[], '{"Python 3","NumPy"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{"CoppeliaSim"}'::TEXT[], '{"Manipulators","Mobile robots"}'::TEXT[], '{"Ubuntu Linux","macOS","Windows"}'::TEXT[],
  '{"None (theoretical + simulation)"}'::TEXT[], 'Install companion library via `pip install modern_robotics` and read preprint at modernrobotics.org.', 'intermediate'::public.difficulty_level_enum,
  'Open course preprint PDF (code companions MIT)', 'Educational Open Access', 'http://modernrobotics.org',
  'verified_non_commercial_or_custom'::public.license_verification_enum, 'single',
  '{"code":"MIT (companion Python/MATLAB libraries on GitHub)","data":"Free educational open access preprint PDF via Northwestern University"}'::jsonb, 'Free educational preprint PDF and lecture videos for personal/academic study; companion software packages open-sourced on GitHub.',
  NULL, NULL, NULL,
  NULL, 'maintained'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'modern-robotics-textbook' AND c.slug = 'tutorials' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'modern-robotics-textbook' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'modern-robotics-textbook' AND t.slug = 'kinematics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'modern-robotics-textbook' AND t.slug = 'dynamics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'modern-robotics-textbook' AND t.slug = 'control' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'modern-robotics-textbook' AND t.slug = 'course' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'modern-robotics-textbook' AND t.slug = 'screw-theory' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'modern-robotics-textbook' AND t.slug = 'textbook' ON CONFLICT DO NOTHING;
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
  'Articulated Robotics (ROS 2 Mobile Robot Series)', 'articulated-robotics', 'Practical engineering blog and video walkthroughs by Josh Newans on building a real differential-drive ROS 2 robot from URDF to Nav2.', 'Articulated Robotics bridges the gap between textbook theory and physical hardware by walking step-by-step through URDF inertia, Gazebo simulation, ros2_control Arduino bridges, SLAM Toolbox, and Nav2.', 'Teaches makers and students how real hardware quirks (encoders, motor drivers, LiDAR mounting, TF bugs) map cleanly into ROS 2 packages.', '{"Complete ''Build a Mobile Robot with ROS 2'' practical article & video series","Hands-on tutorials covering URDF/Xacro, Gazebo, ros2_control, and SLAM","Practical explanations of coordinate transforms, serial motor bridges, and camera feeds"}'::TEXT[],
  'tutorial'::public.resource_type_enum, 'learning_guides'::public.robotics_domain_enum, '{"mobile_robotics"}'::public.robotics_domain_enum[],
  'https://articulatedrobotics.xyz/', NULL, NULL, NULL,
  'Josh Newans (Articulated Robotics)', 'https://articulatedrobotics.xyz/',
  'https://articulatedrobotics.xyz/', NULL, '{"C++","Python"}'::TEXT[], '{"ROS 2","Gazebo","ros2_control","Nav2"}'::TEXT[], '{"ROS 2 Humble/Jazzy"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://articulatedrobotics.xyz/',
  '{"Gazebo"}'::TEXT[], '{"DIY Raspberry Pi differential-drive rovers"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"PC for simulation; optional Raspberry Pi + Arduino + LiDAR for hardware build"}'::TEXT[], 'Follow the structured tutorial index on articulatedrobotics.xyz.', 'beginner'::public.difficulty_level_enum,
  NULL, NULL, NULL,
  'unverified_no_license'::public.license_verification_enum, 'single',
  NULL, 'External educational website; individual companion GitHub example repositories carry their own licenses.',
  NULL, NULL, NULL,
  NULL, 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'articulated-robotics' AND c.slug = 'tutorials' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'articulated-robotics' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'articulated-robotics' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'articulated-robotics' AND t.slug = 'tutorials' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'articulated-robotics' AND t.slug = 'mobile-robot' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'articulated-robotics' AND t.slug = 'urdf' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'articulated-robotics' AND t.slug = 'ros2-control' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'articulated-robotics' AND t.slug = 'maker' ON CONFLICT DO NOTHING;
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
  'OpenVLA (Vision-Language-Action Model)', 'openvla', '7B open-source Vision-Language-Action model trained on Open X-Embodiment trajectories for generalizable multi-embodiment robot manipulation.', 'OpenVLA pairs SigLIP and DINOv2 visual encoders with a Llama 2 7B language backbone fine-tuned on 970k real-robot manipulation episodes from Open X-Embodiment. Open weights and Hugging Face Transformers checkpoints (openvla/openvla-7b) support LoRA parameter-efficient fine-tuning on custom robot hardware.', 'Maps camera RGB observations and natural-language manipulation instructions directly to 7-DoF continuous end-effector delta actions.', '{"Open-weight 7B Vision-Language-Action model hosted on Hugging Face Hub (openvla/openvla-7b)","4-bit quantized inference and LoRA/QLoRA fine-tuning recipes via PyTorch and PEFT","Trained across 970,000 trajectories from the Open X-Embodiment dataset","Built-in evaluation bridges for WidowX, Franka, and BridgeData V2 setups"}'::TEXT[],
  'research_paper'::public.resource_type_enum, 'ai_perception'::public.robotics_domain_enum, '{"manipulators","datasets_research"}'::public.robotics_domain_enum[],
  'https://openvla.github.io/', 'https://github.com/openvla/openvla', 'openvla', 'openvla',
  'openvla', 'https://github.com/openvla',
  'https://huggingface.co/openvla/openvla-7b', NULL, '{"Python","Makefile"}'::TEXT[], '{"PyTorch","Hugging Face Transformers","Open X-Embodiment"}'::TEXT[], '{"Python 3.10+","PyTorch","transformers","timm","flash-attn"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{"MuJoCo","Gazebo"}'::TEXT[], '{"Franka Emika","WidowX 250","Multi-embodiment robot arms"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"NVIDIA GPU (16+ GB VRAM for BF16/4-bit inference; A100/H100 for LoRA training)"}'::TEXT[], 'Install Python package via git clone + pip install -e . and load openvla/openvla-7b via Hugging Face AutoModelForVision2Seq.', 'advanced'::public.difficulty_level_enum,
  'MIT License (Code & Model Weights)', 'MIT', 'https://github.com/openvla/openvla/blob/main/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  '{"code":"MIT (github.com/openvla/openvla)","weights":"MIT (huggingface.co/openvla/openvla-7b)","data":"Pretrained on Open X-Embodiment / BridgeData V2 (per-dataset terms)"}'::jsonb, 'Both training/inference code and published openvla-7b checkpoints are MIT licensed.',
  7443, 892, 124,
  '2025-03-23T23:41:01Z', 'maintained'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'openvla' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'openvla' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'openvla' AND t.slug = 'vla' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'openvla' AND t.slug = 'vision-language-action' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'openvla' AND t.slug = 'huggingface' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'openvla' AND t.slug = 'manipulation' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'openvla' AND t.slug = 'pytorch' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'openvla' AND t.slug = 'open-x-embodiment' ON CONFLICT DO NOTHING;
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
  'openpi (π₀ & π₀.₅ Robotics VLA)', 'openpi', 'Open-source Physical Intelligence VLA checkpoints and JAX/PyTorch fine-tuning stack covering flow-matching π₀, π₀-FAST, and π₀.₅ models.', 'openpi distributes base and fine-tuned Vision-Language-Action checkpoints from Physical Intelligence across flow-matching (π₀, π₀.₅) and FAST autoregressive action-tokenization architectures, with inference servers and LeRobot-compatible dataset pipelines for ALOHA, DROID, and custom manipulators.', 'Runs high-frequency chunked action generation from multi-camera images, robot proprioception states, and task prompts.', '{"Open-weight π₀, π₀-FAST, and π₀.₅ flow-matching and autoregressive VLA policies","Inference WebSocket server decoupling GPU policy execution from real-time robot loops","Out-of-the-box fine-tuning pipelines compatible with LeRobot dataset schemas","Dockerfile workflows and PyTorch / JAX checkpoint conversion"}'::TEXT[],
  'framework'::public.resource_type_enum, 'ai_perception'::public.robotics_domain_enum, '{"manipulators","datasets_research"}'::public.robotics_domain_enum[],
  'https://github.com/Physical-Intelligence/openpi', 'https://github.com/Physical-Intelligence/openpi', 'Physical-Intelligence', 'openpi',
  'Physical-Intelligence', 'https://github.com/Physical-Intelligence',
  'https://github.com/Physical-Intelligence/openpi/blob/main/README.md', NULL, '{"Python","Shell","Dockerfile"}'::TEXT[], '{"JAX","PyTorch","LeRobot"}'::TEXT[], '{"Python 3.11+","uv","JAX / PyTorch","Docker"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{"MuJoCo","Libero"}'::TEXT[], '{"ALOHA bimanual arms","UR5e","DROID Franka setups"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"NVIDIA RTX 4090+ (8+ GB VRAM inference) or A100/H100 for LoRA/full fine-tuning"}'::TEXT[], 'Clone with submodules (git clone --recurse-submodules) and sync environment with uv as documented in README.md.', 'advanced'::public.difficulty_level_enum,
  'Apache License 2.0 (Code & Base Checkpoints)', 'Apache-2.0', 'https://github.com/Physical-Intelligence/openpi/blob/main/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  '{"code":"Apache-2.0 (github.com/Physical-Intelligence/openpi)","weights":"Apache-2.0 (pi0 / pi0-FAST / pi0.5 base checkpoints)","data":"Fine-tuning recipes reference upstream datasets such as DROID and LIBERO"}'::jsonb, 'OpenPI codebase and base VLA checkpoints are distributed under Apache-2.0.',
  15094, 2718, 396,
  '2026-08-24T16:27:13Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'openpi' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'openpi' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'openpi' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'openpi' AND t.slug = 'vla' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'openpi' AND t.slug = 'pi0' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'openpi' AND t.slug = 'flow-matching' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'openpi' AND t.slug = 'manipulation' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'openpi' AND t.slug = 'lerobot' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'openpi' AND t.slug = 'physical-ai' ON CONFLICT DO NOTHING;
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
  'NVIDIA Isaac Lab', 'isaac-lab', 'GPU-accelerated unified robot learning framework built on Isaac Sim for parallel reinforcement learning, locomotion, and manipulation.', 'Isaac Lab provides modular actuator models, vectorized GPU physics environments, domain randomization, and RL library integrations (rsl_rl, skrl, rl_games, Stable-Baselines3) to simulate thousands of quadruped, humanoid, and manipulator instances in parallel.', 'Accelerates sim-to-real RL and imitation learning policy training using GPU tensorized physics and photorealistic camera sensors.', '{"Massively parallel GPU environment vectorization over NVIDIA Isaac Sim PhysX","Unified wrappers for rsl_rl, skrl, rl_games, Robomimic, and Stable-Baselines3","Ready-to-train locomotion and dexterous hand manipulation benchmarks","ROS 2 & USD asset pipeline integration"}'::TEXT[],
  'framework'::public.resource_type_enum, 'simulation'::public.robotics_domain_enum, '{"ai_perception","humanoids","manipulators"}'::public.robotics_domain_enum[],
  'https://isaac-sim.github.io/IsaacLab', 'https://github.com/isaac-sim/IsaacLab', 'isaac-sim', 'IsaacLab',
  'isaac-sim', 'https://github.com/isaac-sim',
  'https://isaac-sim.github.io/IsaacLab/main/index.html', NULL, '{"Python","Jupyter Notebook","Jinja","Shell"}'::TEXT[], '{"PyTorch","NVIDIA Isaac Sim","rsl_rl","ROS 2"}'::TEXT[], '{"NVIDIA Isaac Sim","Python 3.10/3.11","PyTorch","CUDA"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://isaac-sim.github.io/IsaacLab',
  '{"NVIDIA Isaac Sim"}'::TEXT[], '{"Quadrupeds","Humanoids","Multi-fingered hands","Mobile manipulators"}'::TEXT[], '{"Ubuntu Linux","Windows"}'::TEXT[],
  '{"NVIDIA RTX GPU (8+ GB VRAM minimum; RTX 4080/4090 or L40S recommended)"}'::TEXT[], 'Install alongside Isaac Sim via pip (pip install isaacsim) or container workflow per official Isaac Lab docs.', 'intermediate'::public.difficulty_level_enum,
  'BSD-3-Clause framework code + Apache-2.0 docs; depends on Isaac Sim runtime terms', 'BSD-3-Clause (Code) / Isaac Sim Runtime', 'https://github.com/isaac-sim/IsaacLab/blob/main/LICENSE',
  'verified_non_commercial_or_custom'::public.license_verification_enum, 'single',
  '{"code":"BSD-3-Clause (framework) & Apache-2.0 (docs/configs)","runtime":"Depends on NVIDIA Isaac Sim / Omniverse EULA (when using Omniverse backends)"}'::jsonb, 'Core Isaac Lab RL code is BSD-3-Clause, while GPU PhysX/RTX rendering workflows rely on Isaac Sim runtime terms.',
  8955, 4083, 256,
  '2026-12-24T05:07:48Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'isaac-lab' AND c.slug = 'simulators' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'isaac-lab' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'isaac-lab' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'isaac-lab' AND t.slug = 'isaac-lab' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'isaac-lab' AND t.slug = 'reinforcement-learning' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'isaac-lab' AND t.slug = 'sim-to-real' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'isaac-lab' AND t.slug = 'gpu-physics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'isaac-lab' AND t.slug = 'humanoids' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'isaac-lab' AND t.slug = 'quadrupeds' ON CONFLICT DO NOTHING;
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
  'Genesis Physics & Robotics Platform', 'genesis-world', 'Python-first generative and GPU-accelerated multi-physics simulation platform for robotics, soft bodies, and embodied AI learning.', 'Genesis combines rigid-body, MPM elastoplastic, SPH fluid, and FEM solvers inside a pure-Python Taichi/GPU engine built for extreme simulation throughput, differentiable physics research, and automated scene creation.', 'Simulates articulated rigid robots alongside deformable objects and liquids at high throughput purely through pip-installable Python APIs.', '{"Unified rigid-body, MPM deformable, SPH fluid, and cloth multi-physics engine","GPU-accelerated batched parallel environments directly accessible from Python","Built-in raytraced / rasterized headless camera rendering for visual policies","URDF, MJCF, and GLTF mesh import pipelines"}'::TEXT[],
  'simulator'::public.resource_type_enum, 'simulation'::public.robotics_domain_enum, '{"ai_perception","manipulators"}'::public.robotics_domain_enum[],
  'https://genesis-world.readthedocs.io', 'https://github.com/Genesis-Embodied-AI/genesis-world', 'Genesis-Embodied-AI', 'genesis-world',
  'Genesis-Embodied-AI', 'https://github.com/Genesis-Embodied-AI',
  'https://genesis-world.readthedocs.io/en/latest/', NULL, '{"Python","GLSL","HTML"}'::TEXT[], '{"Genesis","PyTorch","Taichi"}'::TEXT[], '{"Python 3.10+","PyTorch","taichi"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{"Genesis"}'::TEXT[], '{"Manipulators","Legged robots","Mobile robots","Drones"}'::TEXT[], '{"Ubuntu Linux","macOS","Windows"}'::TEXT[],
  '{"CUDA GPU recommended for parallel multi-env training; CPU/Metal supported for prototyping"}'::TEXT[], 'Install directly via pip install genesis-world once PyTorch is installed.', 'intermediate'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/Genesis-Embodied-AI/genesis-world/blob/main/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  30530, 2990, 166,
  '2026-12-24T10:22:47Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'genesis-world' AND c.slug = 'simulators' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'genesis-world' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'genesis-world' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'genesis-world' AND t.slug = 'genesis' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'genesis-world' AND t.slug = 'physics-engine' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'genesis-world' AND t.slug = 'embodied-ai' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'genesis-world' AND t.slug = 'sim-to-real' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'genesis-world' AND t.slug = 'python' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'genesis-world' AND t.slug = 'urdf' ON CONFLICT DO NOTHING;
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
  'Pinocchio (Rigid-Body Dynamics Library)', 'pinocchio', 'Ultra-fast C++ and Python implementation of rigid-body dynamics algorithms and analytical derivatives for legged, humanoid, and arm control.', 'Developed by Willow / Inria / LAAS-CNRS teams, Pinocchio implements Featherstone articulated-body forward kinematics, inverse dynamics (RNEA), mass-matrix computation (CRBA), impulse dynamics, and exact analytical gradients for whole-body MPC and trajectory optimization.', 'Computes sub-microsecond kinematics, Jacobians, center-of-mass dynamics, and analytical derivatives directly from URDF models.', '{"URDF, SDF, and MJCF parser building analytical kinematic/dynamic trees in C++ and Python","Analytical first and second derivatives for nonlinear optimal control / MPC","Zero dynamic memory allocation options for hard real-time 1 kHz control loops","Native CMake, conda-forge, and ROS 2 package distribution"}'::TEXT[],
  'library'::public.resource_type_enum, 'manipulators'::public.robotics_domain_enum, '{"humanoids","industrial_robotics","middleware"}'::public.robotics_domain_enum[],
  'http://stack-of-tasks.github.io/pinocchio/', 'https://github.com/stack-of-tasks/pinocchio', 'stack-of-tasks', 'pinocchio',
  'stack-of-tasks', 'https://github.com/stack-of-tasks',
  'https://gepettoweb.laas.fr/doc/stack-of-tasks/pinocchio/master/doxygen-html/', NULL, '{"C++","Python","CMake","C"}'::TEXT[], '{"Pinocchio","ROS 2","CasADi","Crocoddyl"}'::TEXT[], '{"Eigen3","Boost","urdfdom","CMake"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"MuJoCo","Gazebo"}'::TEXT[], '{"Humanoids","Quadrupeds","6-DOF/7-DOF manipulators"}'::TEXT[], '{"Ubuntu Linux","macOS","Windows"}'::TEXT[],
  '{"Standard x86_64 or ARM64 CPU; runs on real-time Linux RT_PREEMPT control PCs"}'::TEXT[], 'Install via apt (ros-$ROS_DISTRO-pinocchio), conda install -c conda-forge pinocchio, or pip install pin.', 'intermediate'::public.difficulty_level_enum,
  'BSD 2-Clause "Simplified" License', 'BSD-2-Clause', 'https://github.com/stack-of-tasks/pinocchio/blob/devel/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  3947, 611, 135,
  '2026-12-23T09:44:35Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'pinocchio' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'pinocchio' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'pinocchio' AND t.slug = 'dynamics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'pinocchio' AND t.slug = 'kinematics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'pinocchio' AND t.slug = 'mpc' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'pinocchio' AND t.slug = 'urdf' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'pinocchio' AND t.slug = 'humanoids' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'pinocchio' AND t.slug = 'cpp' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'pinocchio' AND t.slug = 'control' ON CONFLICT DO NOTHING;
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
  'Linorobot2 (ROS 2 Autonomous Mobile Robot)', 'linorobot2', 'Modular open-source ROS 2 framework for building 2WD, 4WD, and Mecanum autonomous mobile robots with Gazebo, SLAM Toolbox, and Nav2.', 'Linorobot2 provides complete URDF kinematics, micro-ROS ESP32/Teensy firmware bridges, Gazebo simulation worlds, laser odometry/IMU fusion, SLAM Toolbox mapping, and pre-tuned Nav2 navigation launch files.', 'Gives builders and students a turnkey open-source AMR reference architecture bridging microcontrollers cleanly into ROS 2 Nav2.', '{"Supports 2WD differential drive, 4WD skid-steer, and Mecanum omnidirectional bases","Ready-to-run Gazebo simulation, SLAM Toolbox mapping, and Nav2 waypoint launch files","Companion micro-ROS hardware firmware configuration with robot_localization EKF","Dockerized and colcon-native setup across Ubuntu + Raspberry Pi / Jetson"}'::TEXT[],
  'project'::public.resource_type_enum, 'mobile_robotics'::public.robotics_domain_enum, '{"simulation","learning_guides"}'::public.robotics_domain_enum[],
  'https://github.com/linorobot/linorobot2', 'https://github.com/linorobot/linorobot2', 'linorobot', 'linorobot2',
  'linorobot', 'https://github.com/linorobot',
  'https://github.com/linorobot/linorobot2/blob/jazzy/README.md', NULL, '{"Python","Shell","Dockerfile","CMake"}'::TEXT[], '{"ROS 2","Nav2","SLAM Toolbox","micro-ROS"}'::TEXT[], '{"ROS 2 Humble/Jazzy","Gazebo","robot_localization","slam_toolbox"}'::TEXT[],
  '{"Humble","Jazzy","Lyrical"}'::TEXT[], 'official', 'https://github.com/linorobot/linorobot2/tree/lyrical',
  '{"Gazebo"}'::TEXT[], '{"2WD, 4WD, and Mecanum DIY autonomous mobile robots"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Raspberry Pi 4/5 or Jetson Nano/Orin, Teensy/ESP32 MCU, 2D LiDAR + IMU"}'::TEXT[], 'Follow the Jazzy/Humble installer scripts in linorobot/linorobot2 README to set ROBOT_TYPE and launch Gazebo or hardware bringup.', 'beginner'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/linorobot/linorobot2/blob/jazzy/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  1122, 251, 55,
  '2026-12-12T10:47:11Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'linorobot2' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'linorobot2' AND c.slug = 'tutorials' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'linorobot2' AND t.slug = 'linorobot2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'linorobot2' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'linorobot2' AND t.slug = 'amr' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'linorobot2' AND t.slug = 'nav2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'linorobot2' AND t.slug = 'slam-toolbox' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'linorobot2' AND t.slug = 'micro-ros' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'linorobot2' AND t.slug = 'diy-robot' ON CONFLICT DO NOTHING;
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
  'LeRobot PushT Benchmark Dataset', 'lerobot-pusht', 'Canonical Hugging Face Parquet + video manipulation benchmark dataset (lerobot/pusht) for diffusion and ACT robot policy benchmarking.', 'Hosted natively on the Hugging Face Hub in standardized LeRobot v2/Parquet + MP4 format, lerobot/pusht captures 2D planar pushing trajectories with RGB observation streams, proprioceptive states, and continuous action trajectories.', 'Provides a compact, standardized benchmark dataset for validating visuomotor diffusion policies, ACT policies, and data-loader throughput in minutes.', '{"Standardized Hugging Face Hub dataset schema combining Parquet state tables and MP4 video frames","Direct streaming or one-line download via LeRobotDataset(\"lerobot/pusht\")","Reproducible Diffusion Policy & ACT training benchmark baseline","Permissive MIT license verified on dataset card"}'::TEXT[],
  'dataset'::public.resource_type_enum, 'datasets_research'::public.robotics_domain_enum, '{"ai_perception","manipulators"}'::public.robotics_domain_enum[],
  'https://huggingface.co/datasets/lerobot/pusht', NULL, NULL, NULL,
  'Hugging Face LeRobot', 'https://huggingface.co/datasets/lerobot/pusht',
  'https://huggingface.co/datasets/lerobot/pusht', NULL, '{"Python"}'::TEXT[], '{"LeRobot","Hugging Face Datasets","PyTorch"}'::TEXT[], '{"lerobot","datasets","torch"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{"Gym-PushT","MuJoCo"}'::TEXT[], '{"Visuomotor planar manipulation benchmarks"}'::TEXT[], '{"Ubuntu Linux","macOS","Windows"}'::TEXT[],
  '{"Standard PC; optional single GPU (8+ GB VRAM) for training diffusion policy baselines"}'::TEXT[], 'Load directly in Python via LeRobotDataset("lerobot/pusht") from huggingface/lerobot.', 'beginner'::public.difficulty_level_enum,
  'MIT License', 'MIT', 'https://huggingface.co/datasets/lerobot/pusht',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'MIT license declared explicitly on Hugging Face Dataset Card metadata (license:mit).',
  NULL, NULL, NULL,
  NULL, 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'lerobot-pusht' AND c.slug = 'datasets' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'lerobot-pusht' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'lerobot-pusht' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'lerobot-pusht' AND t.slug = 'huggingface-dataset' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'lerobot-pusht' AND t.slug = 'lerobot' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'lerobot-pusht' AND t.slug = 'diffusion-policy' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'lerobot-pusht' AND t.slug = 'parquet' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'lerobot-pusht' AND t.slug = 'manipulation' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'lerobot-pusht' AND t.slug = 'benchmark' ON CONFLICT DO NOTHING;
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
  'Rerun (Robotics Multimodal SDK & Viewer)', 'rerun-robotics', 'Open-source Rust/Python/C++ SDK and native 3D multimodal viewer for visualizing point clouds, TF frames, cameras, plots, and robot episodes.', 'Rerun logs time-indexed tensors, point clouds, depth images, 3D meshes, transforms, and scalar diagnostics cleanly from Python, Rust, or C++ with sub-millisecond memory overhead and deterministic playback across MCAP and .rrd recordings.', 'Streams, logs, and scrubs multi-sensor robotics perception, SLAM trajectories, and LeRobot VLA episodes interactively in 3D.', '{"Time-series 3D spatial viewer supporting point clouds, pinhole cameras, and TF transforms","High-throughput zero-copy Rust core with ergonomic Python and C++ SDK bindings","Native LeRobot, URDF mesh, and ROS 2 bridge logging integrations","Cross-platform native binary and embeddable WebAssembly viewer"}'::TEXT[],
  'engineering_tool'::public.resource_type_enum, 'ai_perception'::public.robotics_domain_enum, '{"simulation","datasets_research","middleware"}'::public.robotics_domain_enum[],
  'https://rerun.com', 'https://github.com/rerun-io/rerun', 'rerun-io', 'rerun',
  'rerun-io', 'https://github.com/rerun-io',
  'https://rerun.io/docs', NULL, '{"Rust","Python","C++","TypeScript"}'::TEXT[], '{"Rerun SDK","LeRobot","ROS 2"}'::TEXT[], '{"Python 3.9+ / Rust / C++17"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'bridge', 'https://rerun.com/docs',
  '{"MuJoCo","Gazebo"}'::TEXT[], '{"Mobile robots","Manipulators","Humanoids","Aerial systems"}'::TEXT[], '{"Ubuntu Linux","macOS","Windows"}'::TEXT[],
  '{"Standard OpenGL / Vulkan / WebGPU host for 3D viewer"}'::TEXT[], 'Install via pip install rerun-sdk or cargo install rerun-cli.', 'beginner'::public.difficulty_level_enum,
  'Apache License 2.0 / MIT Dual License', 'Apache-2.0', 'https://github.com/rerun-io/rerun/blob/main/LICENSE-APACHE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  12053, 952, 1217,
  '2026-12-23T15:32:41Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'rerun-robotics' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'rerun-robotics' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'rerun-robotics' AND c.slug = 'datasets' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'rerun-robotics' AND t.slug = 'rerun' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'rerun-robotics' AND t.slug = 'visualization' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'rerun-robotics' AND t.slug = 'point-cloud' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'rerun-robotics' AND t.slug = 'lerobot' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'rerun-robotics' AND t.slug = 'robotics-data' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'rerun-robotics' AND t.slug = 'rust' ON CONFLICT DO NOTHING;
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
  'MCAP (ROS 2 Recording Container)', 'foxglove-mcap', 'Modular, schema-embedded, high-speed container file format powering rosbag2 default recording and multi-framework telemetry playback.', 'MCAP replaces fragmented binary bag formats with indexed, chunked, crash-resilient storage holding self-describing Protobuf, JSON Schema, OMG IDL, and ROS 2 CDR schemas directly inside the recording file.', 'Stores compressed multi-topic sensor streams, images, LiDAR clouds, and logs in self-contained portable files readable without installing workspace messages.', '{"Default rosbag2 storage backend in modern ROS 2 distributions","Crash-resilient chunked writes with LZ4/Zstd compression and fast time-range indexing","Schema-embedded messages across ROS 2, Protobuf, FlatBuffers, and JSON","Official C++, Python, Rust, Go, and TypeScript readers/writers"}'::TEXT[],
  'library'::public.resource_type_enum, 'middleware'::public.robotics_domain_enum, '{"datasets_research","ai_perception"}'::public.robotics_domain_enum[],
  'https://mcap.dev', 'https://github.com/foxglove/mcap', 'foxglove', 'mcap',
  'foxglove', 'https://github.com/foxglove',
  'https://mcap.dev/', NULL, '{"Rust","TypeScript","Python","C++"}'::TEXT[], '{"ROS 2","rosbag2","MCAP"}'::TEXT[], '{"zstd","lz4"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'bridge', 'https://github.com/ros2/rosbag2',
  '{}'::TEXT[], '{"All ROS 2 and embedded Linux robots"}'::TEXT[], '{"Ubuntu Linux","macOS","Windows"}'::TEXT[],
  '{"Standard PC or companion computer NVMe/SD storage"}'::TEXT[], 'Included in ROS 2 via ros-$ROS_DISTRO-rosbag2-storage-mcap or pip install mcap.', 'beginner'::public.difficulty_level_enum,
  'MIT License', 'MIT', 'https://github.com/foxglove/mcap/blob/main/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  1181, 278, 49,
  '2026-12-22T00:18:31Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'foxglove-mcap' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'foxglove-mcap' AND c.slug = 'datasets' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'foxglove-mcap' AND t.slug = 'mcap' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'foxglove-mcap' AND t.slug = 'rosbag2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'foxglove-mcap' AND t.slug = 'serialization' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'foxglove-mcap' AND t.slug = 'telemetry' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'foxglove-mcap' AND t.slug = 'foxglove' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'foxglove-mcap' AND t.slug = 'rust' ON CONFLICT DO NOTHING;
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
  'MuJoCo Menagerie (Verified Robot Models)', 'mujoco-menagerie', 'Google DeepMind-curated collection of calibrated MJCF robot models (Franka, Unitree Go2/H1, UR5e, ALOHA, Shadow Hand) for MuJoCo.', 'MuJoCo Menagerie collects tested XML/MJCF kinematics, inertials, mesh colliders, PD actuators, and scene presets for flagship robot arms, quadrupeds, humanoids, dexterous hands, and mobile bases.', 'Provides ready-to-simulate physics models with accurate torque/actuator parameterization so simulation researchers start from validated robot dynamics.', '{"Calibrated MJCF descriptions for Franka FR3/Panda, UR5e/UR10e, ALOHA, Unitree G1/H1/Go2","Consistent gravity compensation, collision meshes, and torque actuator bounds","Ready-to-launch keyframe scenes compatible with MuJoCo, MJX, and Genesis"}'::TEXT[],
  'dataset'::public.resource_type_enum, 'simulation'::public.robotics_domain_enum, '{"manipulators","humanoids"}'::public.robotics_domain_enum[],
  'https://github.com/google-deepmind/mujoco_menagerie', 'https://github.com/google-deepmind/mujoco_menagerie', 'google-deepmind', 'mujoco_menagerie',
  'google-deepmind', 'https://github.com/google-deepmind',
  'https://github.com/google-deepmind/mujoco_menagerie/blob/main/README.md', NULL, '{"Python","Jupyter Notebook","Makefile","OpenSCAD"}'::TEXT[], '{"MuJoCo","MuJoCo MJX"}'::TEXT[], '{"mujoco"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{"MuJoCo","Genesis"}'::TEXT[], '{"Manipulators","Quadrupeds","Humanoids","Dexterous Hands"}'::TEXT[], '{"Ubuntu Linux","macOS","Windows"}'::TEXT[],
  '{"Standard CPU; GPU optional with MuJoCo MJX"}'::TEXT[], 'Clone repository or load individual robot directories directly in MuJoCo.', 'beginner'::public.difficulty_level_enum,
  'Apache-2.0 repository tooling + per-model OSI licenses across 75 subdirectories', 'Apache-2.0 / Per-Model (MIT, BSD, Apache-2.0)', 'https://github.com/google-deepmind/mujoco_menagerie/blob/main/LICENSE',
  'verified_osi'::public.license_verification_enum, 'per_model',
  '{"code":"Apache-2.0 (repository tooling & build scripts)","data":"Per-model OSI licenses in subdirectory LICENSE files (MIT, BSD-3-Clause, BSD-3-Clause-Clear, Apache-2.0)"}'::jsonb, 'Top-level repository content is Apache-2.0; each robot model directory carries its own upstream LICENSE file checked against all 75 subdirectories.',
  4690, 690, 94,
  '2026-12-22T23:01:09Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'mujoco-menagerie' AND c.slug = 'simulators' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'mujoco-menagerie' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mujoco-menagerie' AND t.slug = 'mujoco' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mujoco-menagerie' AND t.slug = 'mjcf' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mujoco-menagerie' AND t.slug = 'urdf' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mujoco-menagerie' AND t.slug = 'quadruped' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mujoco-menagerie' AND t.slug = 'manipulator' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mujoco-menagerie' AND t.slug = 'humanoid' ON CONFLICT DO NOTHING;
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
  'GTSAM (Factor Graph SLAM Library)', 'gtsam', 'Georgia Tech C++/Python factor-graph optimization library powering LIO-SAM, Kimera-VIO, and iSAM2 real-time state estimation.', 'GTSAM models Lie-group SE(2)/SE(3) poses, IMU preintegration manifolds, GPS constraints, and landmarks as factor graphs solved incrementally with iSAM2 and Levenberg-Marquardt.', 'Solves real-time incremental smoothing and mapping on SO(3)/SE(3) manifolds with tightly coupled IMU preintegration factors.', '{"Incremental iSAM2 solver maintaining sparse Bayes tree factorization","Forster IMU preintegration factors with continuous bias estimation","Native C++ header/library API and pybind11 Python bindings","Backbone for LIO-SAM, Kimera-VIO, and visual-inertial factor graphs"}'::TEXT[],
  'library'::public.resource_type_enum, 'ai_perception'::public.robotics_domain_enum, '{"aerial_robotics","mobile_robotics"}'::public.robotics_domain_enum[],
  'https://borglab.github.io/gtsam/', 'https://github.com/borglab/gtsam', 'borglab', 'gtsam',
  'borglab', 'https://github.com/borglab',
  'https://borglab.github.io/gtsam/', NULL, '{"C++","Python","SWIG"}'::TEXT[], '{"GTSAM","Eigen","ROS 2"}'::TEXT[], '{"Eigen3","Boost","TBB (optional)","CMake"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{}'::TEXT[], '{"AMRs","UAVs","Autonomous Vehicles","Legged robots"}'::TEXT[], '{"Ubuntu Linux","macOS","Windows"}'::TEXT[],
  '{"Standard x86_64 / ARM64 compute"}'::TEXT[], 'Install via Ubuntu PPA, ros-$ROS_DISTRO-gtsam, or CMake build from develop/release tag.', 'advanced'::public.difficulty_level_enum,
  'Simplified BSD License', 'BSD-3-Clause', 'https://github.com/borglab/gtsam/blob/develop/LICENSE.BSD',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  3838, 1030, 12,
  '2026-12-24T14:33:01Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'gtsam' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'gtsam' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'gtsam' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'gtsam' AND t.slug = 'gtsam' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'gtsam' AND t.slug = 'factor-graph' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'gtsam' AND t.slug = 'slam' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'gtsam' AND t.slug = 'imu-preintegration' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'gtsam' AND t.slug = 'isam2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'gtsam' AND t.slug = 'cpp' ON CONFLICT DO NOTHING;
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
  'ros2_controllers', 'ros2-controllers', 'Official production controller suite for ros2_control: diff_drive_controller, joint_trajectory_controller, tricycle, and effort/velocity PIDs.', 'Maintained by the ROS Controls working group, ros2_controllers implements deterministic real-time-safe controllers plugging cleanly into ros2_control hardware interfaces for wheeled bases and articulated arms.', 'Converts ROS 2 /cmd_vel twists and FollowJointTrajectory actions into wheel and joint actuator commands with hardware odometry feedback.', '{"diff_drive_controller, ackermann_steering_controller, and mecanum controllers","joint_trajectory_controller with MoveIt 2 action-server integration","imu_sensor_broadcaster and force_torque_sensor_broadcaster","Real-time lock-free buffer execution via controller_manager"}'::TEXT[],
  'software'::public.resource_type_enum, 'middleware'::public.robotics_domain_enum, '{"mobile_robotics","manipulators"}'::public.robotics_domain_enum[],
  'https://control.ros.org', 'https://github.com/ros-controls/ros2_controllers', 'ros-controls', 'ros2_controllers',
  'ros-controls', 'https://github.com/ros-controls',
  'https://control.ros.org/jazzy/doc/ros2_controllers/doc/controllers_index.html', NULL, '{"C++","Python","CMake"}'::TEXT[], '{"ROS 2","ros2_control"}'::TEXT[], '{"ros2_control","realtime_tools","control_toolbox"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Gazebo","MuJoCo"}'::TEXT[], '{"Differential drive AMRs","Ackermann vehicles","6-DOF robot arms"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Standard ROS 2 controller host (RT_PREEMPT kernel recommended for kHz loops)"}'::TEXT[], 'Install binaries via sudo apt install ros-$ROS_DISTRO-ros2-controllers.', 'intermediate'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/ros-controls/ros2_controllers/blob/master/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  886, 573, 196,
  '2026-12-21T21:10:27Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ros2-controllers' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2-controllers' AND t.slug = 'ros2-control' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2-controllers' AND t.slug = 'diff-drive' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2-controllers' AND t.slug = 'controllers' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2-controllers' AND t.slug = 'actuators' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2-controllers' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros2-controllers' AND t.slug = 'cpp' ON CONFLICT DO NOTHING;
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
  'ROS image_pipeline', 'ros-image-pipeline', 'Core ROS 2 camera calibration, monochrome/color rectification, depth registration, and stereo disparity processing pipeline.', 'Fills the critical link between raw hardware camera drivers and downstream VIO/ORB-SLAM3 or Nav2 perception nodes via standardized intrinsics calibration and GPU/CPU composable rectification.', 'Calibrates camera distortion models, rectifies stereo pairs to epipolar alignment, computes depth/point clouds, and registers depth to RGB frames.', '{"Interactive checkerboard/circle camera_calibration GUI","Composable image_proc rectification and Bayer debayering","stereo_image_proc dense block matching and PointCloud2 export","depth_image_proc registered XYZRGB point cloud conversion"}'::TEXT[],
  'software'::public.resource_type_enum, 'ai_perception'::public.robotics_domain_enum, '{"middleware","hardware_sensors"}'::public.robotics_domain_enum[],
  'https://docs.ros.org/en/rolling/p/image_pipeline/', 'https://github.com/ros-perception/image_pipeline', 'ros-perception', 'image_pipeline',
  'ros-perception', 'https://github.com/ros-perception',
  'https://docs.ros.org/en/rolling/p/image_pipeline/', NULL, '{"C++","Python","C","CMake"}'::TEXT[], '{"ROS 2","OpenCV","image_transport"}'::TEXT[], '{"cv_bridge","image_transport","OpenCV"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Gazebo"}'::TEXT[], '{"USB cameras","Global shutter stereo rigs","RGB-D setups"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Standard robotics compute host with USB/MIPI/GigE camera"}'::TEXT[], 'Install via sudo apt install ros-$ROS_DISTRO-image-pipeline.', 'beginner'::public.difficulty_level_enum,
  'BSD License', 'BSD-3-Clause', 'https://github.com/ros-perception/image_pipeline/blob/rolling/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  983, 795, 80,
  '2026-12-16T21:59:39Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ros-image-pipeline' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ros-image-pipeline' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros-image-pipeline' AND t.slug = 'camera-calibration' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros-image-pipeline' AND t.slug = 'rectification' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros-image-pipeline' AND t.slug = 'stereo' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros-image-pipeline' AND t.slug = 'depth' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros-image-pipeline' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros-image-pipeline' AND t.slug = 'perception' ON CONFLICT DO NOTHING;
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
  'Spatio-Temporal Voxel Layer (STVL)', 'spatio-temporal-voxel-layer', '3D OpenVDB voxel costmap plugin for ROS 2 Nav2 tracking overhanging obstacles and time-decaying depth/LiDAR detections.', 'Written by Steve Macenski, STVL replaces heavy dense 3D voxel grids inside Nav2 with sparse OpenVDB grids supporting frustum raycasting, temporal decay, and dynamic obstacle clearing.', 'Maintains sparse 3D obstacle memory around mobile robots for forks, cables, tables, and fast dynamic environments inside Nav2.', '{"Sparse OpenVDB voxel backing minimizing RAM and CPU update latency","Sensor-frustum clearing matching RealSense/Orbbec and 3D LiDAR FoVs","Temporal decay models automatically forgetting transient dynamic objects","Drop-in pluginlib integration for nav2_costmap_2d"}'::TEXT[],
  'library'::public.resource_type_enum, 'mobile_robotics'::public.robotics_domain_enum, '{"ai_perception","middleware"}'::public.robotics_domain_enum[],
  'https://github.com/SteveMacenski/spatio_temporal_voxel_layer', 'https://github.com/SteveMacenski/spatio_temporal_voxel_layer', 'SteveMacenski', 'spatio_temporal_voxel_layer',
  'SteveMacenski', 'https://github.com/SteveMacenski',
  'https://github.com/SteveMacenski/spatio_temporal_voxel_layer/blob/ros2/README.md', NULL, '{"C++","CMake"}'::TEXT[], '{"ROS 2","Nav2","OpenVDB"}'::TEXT[], '{"nav2_costmap_2d","openvdb","pcl_conversions"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Gazebo"}'::TEXT[], '{"Warehouse AMRs","Service robots","UGVs"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"AMRs equipped with RGB-D cameras or 3D LiDAR"}'::TEXT[], 'Install via sudo apt install ros-$ROS_DISTRO-spatio-temporal-voxel-layer.', 'intermediate'::public.difficulty_level_enum,
  'GNU Lesser General Public License v2.1', 'LGPL-2.1', 'https://github.com/SteveMacenski/spatio_temporal_voxel_layer/blob/ros2/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  904, 242, 15,
  '2026-12-15T05:28:33Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'spatio-temporal-voxel-layer' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'spatio-temporal-voxel-layer' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'spatio-temporal-voxel-layer' AND t.slug = 'nav2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'spatio-temporal-voxel-layer' AND t.slug = 'costmap' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'spatio-temporal-voxel-layer' AND t.slug = 'voxel' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'spatio-temporal-voxel-layer' AND t.slug = 'openvdb' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'spatio-temporal-voxel-layer' AND t.slug = 'obstacle-avoidance' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'spatio-temporal-voxel-layer' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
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
  'Fast-Planner (Aerial Kinodynamic Trajectory Planner)', 'fast-planner', 'HKUST Aerial Robotics Group real-time kinodynamic A* and B-spline trajectory optimizer for agile autonomous quadrotor flight in clutter.', 'Fast-Planner bridges discrete Euclidean signed distance fields (ESDF), kinodynamic A* path searching, and non-uniform B-spline time-allocation refinement for smooth high-speed onboard quadrotor avoidance.', 'Computes collision-free dynamically feasible B-spline position, velocity, and acceleration setpoints on companion computers in cluttered indoor/forest flight.', '{"Kinodynamic A* search + non-uniform B-spline trajectory optimization","Real-time local ESDF volumetric occupancy mapping from depth cameras","Perception-aware yaw planning maximizing visual feature safety","Foundational baseline behind EGO-Planner-v2"}'::TEXT[],
  'research_paper'::public.resource_type_enum, 'aerial_robotics'::public.robotics_domain_enum, '{"ai_perception"}'::public.robotics_domain_enum[],
  'https://github.com/HKUST-Aerial-Robotics/Fast-Planner', 'https://github.com/HKUST-Aerial-Robotics/Fast-Planner', 'HKUST-Aerial-Robotics', 'Fast-Planner',
  'HKUST-Aerial-Robotics', 'https://github.com/HKUST-Aerial-Robotics',
  'https://github.com/HKUST-Aerial-Robotics/Fast-Planner/blob/master/README.md', NULL, '{"C++","Makefile","Python","CMake"}'::TEXT[], '{"ROS","NLopt","Eigen"}'::TEXT[], '{"NLopt","Armadillo","PCL","Eigen3"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{"Gazebo"}'::TEXT[], '{"Quadrotors","MAV companion setups"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Companion onboard CPU (x86 NUC / Jetson) + stereo depth camera"}'::TEXT[], 'Upstream targets ROS Noetic/Melodic catkin workspaces; use community ports or Docker for ROS 2.', 'research'::public.difficulty_level_enum,
  'GNU General Public License v3.0', 'GPL-3.0', 'https://github.com/HKUST-Aerial-Robotics/Fast-Planner/blob/master/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  3488, 784, 84,
  '2024-10-24T13:12:43Z', 'maintained'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'fast-planner' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'fast-planner' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'fast-planner' AND t.slug = 'uav' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'fast-planner' AND t.slug = 'trajectory-planning' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'fast-planner' AND t.slug = 'bspline' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'fast-planner' AND t.slug = 'esdf' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'fast-planner' AND t.slug = 'obstacle-avoidance' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'fast-planner' AND t.slug = 'aerial' ON CONFLICT DO NOTHING;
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
  'MoveIt Task Constructor (MTC)', 'moveit-task-constructor', 'Hierarchical multi-stage manipulation planning framework extending MoveIt 2 for complex pick, place, handover, and constrained workflows.', 'MoveIt Task Constructor composes elementary generators, propagators, and connectors into transparent hierarchical planning pipelines with RViz inspection per stage and failure diagnostics.', 'Solves multi-step pick-and-place and tool-manipulation problems by chaining grasp candidates, approach motions, and Cartesian transitions inside MoveIt 2.', '{"Modular Generator, Propagator, and Connector task planning stages","Per-stage solution visualization and failure debugging inside RViz","Fallback and Alternative container strategies for robust grasping","Full C++ and Python authoring APIs on ROS 2"}'::TEXT[],
  'framework'::public.resource_type_enum, 'manipulators'::public.robotics_domain_enum, '{"industrial_robotics","middleware"}'::public.robotics_domain_enum[],
  'https://moveit.github.io/moveit_task_constructor', 'https://github.com/moveit/moveit_task_constructor', 'moveit', 'moveit_task_constructor',
  'moveit', 'https://github.com/moveit',
  'https://moveit.github.io/moveit_task_constructor/', NULL, '{"C++","Python","CMake","C"}'::TEXT[], '{"ROS 2","MoveIt 2"}'::TEXT[], '{"moveit_core","moveit_ros_planning_interface","pybind11"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Gazebo"}'::TEXT[], '{"Industrial robot arms","Mobile manipulators","Dual-arm cells"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Standard ROS 2 workstation or industrial cell PC"}'::TEXT[], 'Install via sudo apt install ros-$ROS_DISTRO-moveit-task-constructor-core or colcon workspace.', 'intermediate'::public.difficulty_level_enum,
  'BSD 3-Clause "New" or "Revised" License', 'BSD-3-Clause', 'https://github.com/moveit/moveit_task_constructor/blob/ros2/LICENSE.txt',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  302, 197, 114,
  '2026-11-23T20:24:08Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'moveit-task-constructor' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'moveit-task-constructor' AND t.slug = 'moveit2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'moveit-task-constructor' AND t.slug = 'task-planning' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'moveit-task-constructor' AND t.slug = 'pick-and-place' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'moveit-task-constructor' AND t.slug = 'manipulation' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'moveit-task-constructor' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'moveit-task-constructor' AND t.slug = 'cpp' ON CONFLICT DO NOTHING;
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
  'Unitree RL Gym (Go2, H1, G1 Locomotion)', 'unitree-rl-gym', 'Official BSD-3-Clause reinforcement learning locomotion training and sim-to-sim (Isaac Gym -> MuJoCo) deployment repo for Unitree robots.', 'Unitree RL Gym provides ready-to-run PPO locomotion training configs for Go2 quadruped and H1 / H1_2 / G1 humanoid robots, alongside MuJoCo sim-to-sim verification and onboard deployment scripts.', 'Trains bipedal humanoids and quadrupeds to walk across uneven terrain in GPU simulation and validates policies inside MuJoCo before real robot deployment.', '{"Turnkey PPO locomotion training configs for Unitree Go2, H1, H1_2, and G1","Built-in sim-to-sim MuJoCo policy evaluation before physical hardware execution","Clean PyTorch actor-critic deployment loop interfacing unitree_sdk2"}'::TEXT[],
  'project'::public.resource_type_enum, 'humanoids'::public.robotics_domain_enum, '{"simulation","ai_perception"}'::public.robotics_domain_enum[],
  'https://github.com/unitreerobotics/unitree_rl_gym', 'https://github.com/unitreerobotics/unitree_rl_gym', 'unitreerobotics', 'unitree_rl_gym',
  'unitreerobotics', 'https://github.com/unitreerobotics',
  'https://github.com/unitreerobotics/unitree_rl_gym/blob/main/README.md', NULL, '{"Python","C++","C","CMake"}'::TEXT[], '{"PyTorch","MuJoCo","rsl_rl"}'::TEXT[], '{"Python 3.8+","PyTorch","Isaac Gym / MuJoCo","unitree_sdk2_python"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{"MuJoCo","Isaac Gym"}'::TEXT[], '{"Unitree Go2","Unitree H1 / H1_2","Unitree G1"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"NVIDIA RTX GPU for training; CPU sufficient for MuJoCo policy evaluation"}'::TEXT[], 'Configure conda environment per doc/setup_en.md and validate trained checkpoints with deploy_mujoco.', 'advanced'::public.difficulty_level_enum,
  'BSD 3-Clause "New" or "Revised" License', 'BSD-3-Clause', 'https://github.com/unitreerobotics/unitree_rl_gym/blob/main/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, NULL,
  3723, 628, 67,
  '2025-07-25T10:20:22Z', 'maintained'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'unitree-rl-gym' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'unitree-rl-gym' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'unitree-rl-gym' AND c.slug = 'simulators' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'unitree-rl-gym' AND t.slug = 'humanoid' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'unitree-rl-gym' AND t.slug = 'quadruped' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'unitree-rl-gym' AND t.slug = 'unitree' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'unitree-rl-gym' AND t.slug = 'reinforcement-learning' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'unitree-rl-gym' AND t.slug = 'mujoco' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'unitree-rl-gym' AND t.slug = 'sim-to-real' ON CONFLICT DO NOTHING;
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
  'Luxonis DepthAI ROS 2 Driver', 'depthai-ros', 'Official ROS 2 driver suite for Luxonis OAK-D spatial AI and stereo depth cameras with on-device neural inference.', 'Bridges Luxonis OAK-series vision processing units (VPUs) into ROS 2 Humble, Jazzy, and Rolling with synchronized RGB-D, hardware stereo disparity, IMU fusion, and spatial detection topics.', 'Streams rectified stereo depth clouds, calibrated RGB images, IMU packets, and SpatialDetection3D messages from OAK hardware directly onto ROS 2 image_transport topics.', '{"Composable intra-process ROS 2 camera pipelines","On-VPU neural object detection and 3D spatial coordinates","Hardware-synchronized stereo depth and IMU streaming","URDF camera descriptions for OAK-D, OAK-D Pro, and OAK-D Lite"}'::TEXT[],
  'sensor'::public.resource_type_enum, 'hardware_sensors'::public.robotics_domain_enum, '{"ai_perception","mobile_robotics","aerial_robotics"}'::public.robotics_domain_enum[],
  'https://github.com/luxonis/depthai-ros', 'https://github.com/luxonis/depthai-ros', 'luxonis', 'depthai-ros',
  'luxonis', 'https://github.com/luxonis',
  'https://github.com/luxonis/depthai-ros', NULL, '{"C++","Python"}'::TEXT[], '{"ROS 2","DepthAI"}'::TEXT[], '{"depthai-core","image_transport","vision_msgs","OpenCV"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Gazebo"}'::TEXT[], '{"AMR Rovers","UAVs","Manipulators"}'::TEXT[], '{"Ubuntu Linux","NVIDIA Jetson"}'::TEXT[],
  '{"Luxonis OAK-D / OAK-1 USB-C or PoE camera"}'::TEXT[], 'Install via apt with ros-$ROS_DISTRO-depthai-ros and configure udev rules for Movidius MyriadX / RVC2.', 'beginner'::public.difficulty_level_enum,
  'MIT License', 'MIT', 'https://github.com/luxonis/depthai-ros/blob/HEAD/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified MIT license from luxonis/depthai-ros repository metadata.',
  364, 267, 216,
  '2026-12-09T12:00:00Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'depthai-ros' AND c.slug = 'hardware' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'depthai-ros' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'depthai-ros' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'depthai-ros' AND t.slug = 'oak-d' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'depthai-ros' AND t.slug = 'depth-camera' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'depthai-ros' AND t.slug = 'stereo-vision' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'depthai-ros' AND t.slug = 'edge-ai' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'depthai-ros' AND t.slug = 'ros2-driver' ON CONFLICT DO NOTHING;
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
  'Ouster LiDAR ROS 2 Driver', 'ouster-ros', 'Official ROS 2 driver for Ouster OS0, OS1, OS2, and OSDome digital 3D spinning LiDAR sensors.', 'Converts raw UDP LiDAR and IMU packets from Ouster multi-beam flash/spinning sensors into organized PointCloud2, range, reflectivity, and near-infrared images.', 'Provides zero-copy ROS 2 lifecycle nodes to capture high-resolution 3D LiDAR scans, internal IMU streams, and metadata JSON files for SLAM and localization pipelines.', '{"Supports OS0, OS1, OS2, and OSDome firmware protocols","Organized PointCloud2, signal, reflectivity, and ambient imagery","ROS 2 managed lifecycle node with dynamic parameter tuning","Integrated sensor-frame IMU and PTP time synchronization"}'::TEXT[],
  'sensor'::public.resource_type_enum, 'hardware_sensors'::public.robotics_domain_enum, '{"autonomous_ground_vehicles","ai_perception","mobile_robotics"}'::public.robotics_domain_enum[],
  'https://ouster.com', 'https://github.com/ouster-lidar/ouster-ros', 'ouster-lidar', 'ouster-ros',
  'ouster-lidar', 'https://github.com/ouster-lidar',
  'https://github.com/ouster-lidar/ouster-ros', NULL, '{"C++","Python"}'::TEXT[], '{"ROS 2","PCL"}'::TEXT[], '{"Ouster SDK","Eigen","PCL","spdlog"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Gazebo"}'::TEXT[], '{"Autonomous vehicles","Mobile robots","Quadrupeds"}'::TEXT[], '{"Ubuntu Linux","NVIDIA Jetson"}'::TEXT[],
  '{"Ouster OS0/OS1/OS2/OSDome sensor with Gigabit Ethernet"}'::TEXT[], 'Build with colcon or install ros-$ROS_DISTRO-ouster-ros from apt; assign static subnet or link-local IP.', 'intermediate'::public.difficulty_level_enum,
  'BSD 3-Clause License', 'BSD-3-Clause', 'https://github.com/ouster-lidar/ouster-ros/blob/HEAD/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Top-level master/LICENSE verified as BSD-3-Clause copyright Ouster, Inc.',
  216, 266, 111,
  '2026-12-03T12:00:00Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ouster-ros' AND c.slug = 'hardware' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ouster-ros' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ouster-ros' AND t.slug = 'ouster' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ouster-ros' AND t.slug = 'lidar' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ouster-ros' AND t.slug = 'pointcloud' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ouster-ros' AND t.slug = '3d-perception' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ouster-ros' AND t.slug = 'slam' ON CONFLICT DO NOTHING;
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
  'ROBOTIS Dynamixel SDK', 'dynamixel-sdk', 'Official cross-language Protocol 1.0 & 2.0 actuator control SDK powering modular robotic arms, humanoids, and AMRs.', 'Low-level serial/RS-485/TTL packet library enabling C++, C, Python, ROS 2, and embedded controllers to read/write torque, velocity, position, and current feedback from Dynamixel smart actuators.', 'Implements SyncRead, SyncWrite, and BulkWrite packet transactions across baud rates up to 4.5 Mbps for multi-DOF servo chains.', '{"Full Protocol 1.0 and Protocol 2.0 packet framing and CRC verification","GroupSyncRead and GroupBulkWrite deterministic bus polling","Native C++, Python, C, and ros2_control hardware interface compatibility","Powers TurtleBot3, SO-ARM100, and OpenManipulator ecosystems"}'::TEXT[],
  'library'::public.resource_type_enum, 'hardware_sensors'::public.robotics_domain_enum, '{"manipulators","mobile_robotics","humanoids"}'::public.robotics_domain_enum[],
  'https://docs.robotis.com/docs/software/dynamixel_sdk/overview/', 'https://github.com/ROBOTIS-GIT/DynamixelSDK', 'ROBOTIS-GIT', 'DynamixelSDK',
  'ROBOTIS-GIT', 'https://github.com/ROBOTIS-GIT',
  'https://docs.robotis.com/docs/software/dynamixel_sdk/overview/', NULL, '{"C++","Python","C"}'::TEXT[], '{"ROS 2","ros2_control"}'::TEXT[], '{"U2D2 / USB-RS485 converter driver","CMake"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Gazebo"}'::TEXT[], '{"Manipulators","Humanoids","TurtleBot"}'::TEXT[], '{"Ubuntu Linux","Windows","macOS"}'::TEXT[],
  '{"ROBOTIS Dynamixel AX/MX/XL/XM/XH servos + U2D2 adapter"}'::TEXT[], 'Install ros-$ROS_DISTRO-dynamixel-sdk or pip install dynamixel-sdk.', 'beginner'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/ROBOTIS-GIT/DynamixelSDK/blob/HEAD/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified Apache-2.0 license from ROBOTIS-GIT/DynamixelSDK repository metadata.',
  627, 519, 30,
  '2026-12-23T12:00:00Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'dynamixel-sdk' AND c.slug = 'hardware' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'dynamixel-sdk' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'dynamixel-sdk' AND t.slug = 'dynamixel' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'dynamixel-sdk' AND t.slug = 'actuators' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'dynamixel-sdk' AND t.slug = 'servos' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'dynamixel-sdk' AND t.slug = 'ros2-control' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'dynamixel-sdk' AND t.slug = 'manipulator' ON CONFLICT DO NOTHING;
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
  'CCNY IMU Tools (Madgwick & Complementary Filters)', 'imu-tools', 'Widely deployed ROS 2 package suite fusing 3-axis accelerometer, gyroscope, and magnetometer readings into quaternion orientation.', 'Provides imu_filter_madgwick, imu_complementary_filter, and RViz orientation visualization plugins for mobile robots, drones, and off-the-shelf MEMS IMUs.', 'Computes drift-compensated 3D orientation quaternions from raw angular velocity and linear acceleration measurements in real time.', '{"Madgwick gradient-descent AHRS filter with optional magnetometer use","Adaptive Complementary filter tuned for low-compute embedded CPUs","Publishes standard sensor_msgs/Imu orientation and tf2 frames","Verified ROS REP-103 ENU and NWU coordinate conventions"}'::TEXT[],
  'software'::public.resource_type_enum, 'hardware_sensors'::public.robotics_domain_enum, '{"mobile_robotics","aerial_robotics"}'::public.robotics_domain_enum[],
  'https://github.com/CCNYRoboticsLab/imu_tools', 'https://github.com/CCNYRoboticsLab/imu_tools', 'CCNYRoboticsLab', 'imu_tools',
  'CCNYRoboticsLab', 'https://github.com/CCNYRoboticsLab',
  'https://github.com/CCNYRoboticsLab/imu_tools', NULL, '{"C++"}'::TEXT[], '{"ROS 2","tf2"}'::TEXT[], '{"sensor_msgs","tf2_geometry_msgs"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Gazebo"}'::TEXT[], '{"Mobile robots","UAVs","Legged platforms"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"6-DOF or 9-DOF MEMS IMU publishing sensor_msgs/Imu"}'::TEXT[], 'Install binary package via apt: sudo apt install ros-$ROS_DISTRO-imu-tools.', 'beginner'::public.difficulty_level_enum,
  'GPL-3.0 (Madgwick) / BSD-3-Clause (Complementary)', 'GPL-3.0', 'https://github.com/CCNYRoboticsLab/imu_tools/blob/HEAD/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified via package.xml on humble branch: imu_filter_madgwick uses GPL-3.0-or-later; imu_complementary_filter uses BSD.',
  1147, 487, 2,
  '2026-12-18T12:00:00Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'imu-tools' AND c.slug = 'hardware' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'imu-tools' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'imu-tools' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'imu-tools' AND t.slug = 'imu' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'imu-tools' AND t.slug = 'ahrs' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'imu-tools' AND t.slug = 'quaternion' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'imu-tools' AND t.slug = 'madgwick' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'imu-tools' AND t.slug = 'sensor-fusion' ON CONFLICT DO NOTHING;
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
  'robot_localization (EKF & UKF Sensor Fusion)', 'robot-localization', 'Canonical ROS 2 Extended Kalman Filter (EKF) and Unscented Kalman Filter (UKF) state estimation suite for mobile robots.', 'Fuses unlimited wheel odometry, IMU, GPS/RTK (via navsat_transform_node), and visual-odometry streams into continuous 3D pose, velocity, and tf2 odom/map transforms.', 'Provides non-linear state estimation filtering and UTM GPS-to-map transformation compatible directly with Nav2.', '{"Arbitrary multi-sensor EKF and UKF covariance fusion matrices","navsat_transform_node converting RTK/GNSS lat-lon into metric odom","Differential & relative pose integration preventing covariance jump","Direct tf2 odom -> base_link and map -> odom publication for Nav2"}'::TEXT[],
  'framework'::public.resource_type_enum, 'mobile_robotics'::public.robotics_domain_enum, '{"autonomous_ground_vehicles","ai_perception"}'::public.robotics_domain_enum[],
  'https://docs.ros.org/en/rolling/p/robot_localization/', 'https://github.com/cra-ros-pkg/robot_localization', 'cra-ros-pkg', 'robot_localization',
  'cra-ros-pkg', 'https://github.com/cra-ros-pkg',
  'https://docs.ros.org/en/rolling/p/robot_localization/', NULL, '{"C++"}'::TEXT[], '{"ROS 2","Nav2","tf2"}'::TEXT[], '{"Eigen","GeographicLib","tf2_ros","yaml-cpp"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Gazebo","Webots"}'::TEXT[], '{"AMR Rovers","Autonomous ground vehicles","Agricultural robots"}'::TEXT[], '{"Ubuntu Linux","NVIDIA Jetson"}'::TEXT[],
  '{"Any Linux ROS 2 compute running wheel encoders, IMU, or GPS"}'::TEXT[], 'Install via sudo apt install ros-$ROS_DISTRO-robot-localization.', 'intermediate'::public.difficulty_level_enum,
  'BSD License (Charles River Analytics)', 'BSD-3-Clause', 'https://github.com/cra-ros-pkg/robot_localization/blob/HEAD/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Top-level master/LICENSE verified as BSD 3-Clause.',
  1997, 1050, 96,
  '2026-11-02T12:00:00Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'robot-localization' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'robot-localization' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'robot-localization' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'robot-localization' AND t.slug = 'ekf' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'robot-localization' AND t.slug = 'ukf' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'robot-localization' AND t.slug = 'sensor-fusion' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'robot-localization' AND t.slug = 'nav2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'robot-localization' AND t.slug = 'gps-rtk' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'robot-localization' AND t.slug = 'odometry' ON CONFLICT DO NOTHING;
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
  'KISS-ICP (LiDAR Odometry Pipeline)', 'kiss-icp', 'Zero-tuning, sensor-agnostic 3D LiDAR odometry pipeline delivering accurate real-time ego-motion across indoor and highway scenes.', 'Developed by the University of Bonn Photogrammetry & Robotics Lab (RA-L 2023), KISS-ICP uses adaptive point-to-point ICP thresholding, voxel grid subsampling, and constant-velocity deskewing.', 'Estimates accurate 6-DOF robot pose from raw Ouster, Velodyne, Hesai, or Livox 3D LiDAR scans via C++, Python CLI, or ROS 2.', '{"Works across cars, UAVs, handheld rigs, and Segways without tuning","Adaptive correspondence distance threshold driven by motion entropy","Supports raw ROS bag, MCAP, PLY, PCD, and live ROS 2 topics","Fast multi-threaded C++ backend with zero-copy nanobind Python API"}'::TEXT[],
  'library'::public.resource_type_enum, 'ai_perception'::public.robotics_domain_enum, '{"autonomous_ground_vehicles","mobile_robotics"}'::public.robotics_domain_enum[],
  'https://www.ipb.uni-bonn.de/wp-content/papercite-data/pdf/vizzo2023ral.pdf', 'https://github.com/PRBonn/kiss-icp', 'PRBonn', 'kiss-icp',
  'PRBonn', 'https://github.com/PRBonn',
  'https://github.com/PRBonn/kiss-icp', NULL, '{"C++","Python"}'::TEXT[], '{"ROS 2","Eigen","Sophus"}'::TEXT[], '{"Eigen3","TBB","tsl-robin-map","pybind11"}'::TEXT[],
  '{"Humble","Jazzy","Rolling"}'::TEXT[], 'official', 'https://github.com/PRBonn/kiss-icp/tree/main/ros',
  '{"Gazebo"}'::TEXT[], '{"Autonomous vehicles","Mobile robots","Quadrupeds"}'::TEXT[], '{"Ubuntu Linux","macOS","Windows"}'::TEXT[],
  '{"Multi-core CPU; 3D spinning or solid-state LiDAR"}'::TEXT[], 'Run pip install kiss-icp for offline bag CLI or build the included ros/ colcon package.', 'beginner'::public.difficulty_level_enum,
  'MIT License', 'MIT', 'https://github.com/PRBonn/kiss-icp/blob/HEAD/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified MIT license from PRBonn/kiss-icp repository metadata.',
  2411, 468, 18,
  '2026-06-09T12:00:00Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'kiss-icp' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'kiss-icp' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'kiss-icp' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'kiss-icp' AND t.slug = 'lidar-odometry' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'kiss-icp' AND t.slug = 'icp' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'kiss-icp' AND t.slug = 'slam' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'kiss-icp' AND t.slug = 'localization' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'kiss-icp' AND t.slug = 'point-cloud' ON CONFLICT DO NOTHING;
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
  'FAST-LIO2 (Tightly-Coupled LiDAR-Inertial Odometry)', 'fast-lio', 'Ultra-fast direct LiDAR-inertial SLAM running on Manifold iterated Kalman filter with ikd-Tree incremental mapping.', 'Built by HKU MARS Lab, FAST-LIO2 registers raw LiDAR points directly onto a dynamic incremental k-d tree without slow feature extraction, sustaining >50 Hz updates on onboard ARM CPUs.', 'Fuses high-rate 200-500 Hz IMU packets with solid-state Livox or spinning Ouster/Velodyne scans for GPS-denied drones and legged robots.', '{"Direct raw-point registration eliminating edge/planar feature tuning","Incremental ikd-Tree O(log n) dynamic downsampling and box delete","Iterated Error-State Kalman Filter handling degenerate tunnels and fast flips","Tested extensively on agile micro-UAVs and quadrupeds on Jetson/NUC"}'::TEXT[],
  'software'::public.resource_type_enum, 'ai_perception'::public.robotics_domain_enum, '{"aerial_robotics","mobile_robotics"}'::public.robotics_domain_enum[],
  'https://github.com/hku-mars/FAST_LIO', 'https://github.com/hku-mars/FAST_LIO', 'hku-mars', 'FAST_LIO',
  'hku-mars', 'https://github.com/hku-mars',
  'https://github.com/hku-mars/FAST_LIO', NULL, '{"C++"}'::TEXT[], '{"ROS 2","PCL","Eigen"}'::TEXT[], '{"PCL","Eigen3","livox_ros_driver2"}'::TEXT[],
  '{"ROS 1 (Noetic)","Humble (Community Port)"}'::TEXT[], 'community_port', 'https://github.com/hku-mars/FAST_LIO/blob/ROS2/README.md',
  '{"Gazebo"}'::TEXT[], '{"UAVs","Quadrupeds","Handheld mappers"}'::TEXT[], '{"Ubuntu Linux","NVIDIA Jetson"}'::TEXT[],
  '{"Synchronized 3D LiDAR + IMU; ARM64 or x86_64 companion computer"}'::TEXT[], 'Clone official repo (or ROS 2 Humble fork) into colcon workspace alongside livox_ros_driver2 or ouster-ros.', 'advanced'::public.difficulty_level_enum,
  'GNU General Public License v2.0 (root LICENSE; package.xml lists BSD)', 'GPL-2.0', 'https://github.com/hku-mars/FAST_LIO/blob/main/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Root repository LICENSE file specifies GPL-2.0 while legacy package.xml lists BSD.',
  5516, 1774, 5,
  '2026-10-25T12:00:00Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'fast-lio' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'fast-lio' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'fast-lio' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'fast-lio' AND t.slug = 'lio' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'fast-lio' AND t.slug = 'lidar-inertial' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'fast-lio' AND t.slug = 'slam' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'fast-lio' AND t.slug = 'livox' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'fast-lio' AND t.slug = 'gps-denied' ON CONFLICT DO NOTHING;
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
  'Isaac ROS Visual SLAM (cuVSLAM)', 'isaac-ros-visual-slam', 'GPU-accelerated stereo visual-inertial SLAM ROS 2 package powered by NVIDIA cuVSLAM for Jetson Orin and RTX systems.', 'Runs low-latency stereo visual odometry, loop closure, and landmark mapping inside NVIDIA Isaac ROS NITROS zero-copy GPU pipelines.', 'Outputs real-time 60+ Hz visual-inertial odometry, map frames, and pose covariance from stereo cameras like RealSense, ZED, or Hawk.', '{"CUDA-accelerated stereo keypoint tracking and bundle adjustment","Optional stereo + IMU visual-inertial fusion mode","Map serialization and fast re-localization against saved landmark maps","NITROS zero-copy GPU buffer sharing with Nav2 costmaps and nvblox"}'::TEXT[],
  'software'::public.resource_type_enum, 'ai_perception'::public.robotics_domain_enum, '{"mobile_robotics","hardware_sensors"}'::public.robotics_domain_enum[],
  'https://developer.nvidia.com/isaac-ros-gems', 'https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_visual_slam', 'NVIDIA-ISAAC-ROS', 'isaac_ros_visual_slam',
  'NVIDIA-ISAAC-ROS', 'https://github.com/NVIDIA-ISAAC-ROS',
  'https://nvidia-isaac-ros.github.io/repositories_and_packages/isaac_ros_visual_slam/index.html', NULL, '{"C++","Python"}'::TEXT[], '{"ROS 2","NVIDIA Isaac ROS","Nav2"}'::TEXT[], '{"CUDA","cuVSLAM","isaac_ros_common"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://nvidia-isaac-ros.github.io/repositories_and_packages/isaac_ros_visual_slam/index.html',
  '{"NVIDIA Isaac Sim"}'::TEXT[], '{"AMR Rovers","Humanoids","Jetson Orin robots"}'::TEXT[], '{"Ubuntu Linux","NVIDIA Jetson"}'::TEXT[],
  '{"NVIDIA Jetson Orin or x86_64 RTX GPU + hardware-synced stereo camera"}'::TEXT[], 'Launch inside isaac_ros_common Docker container and install ros-humble-isaac-ros-visual-slam.', 'intermediate'::public.difficulty_level_enum,
  'Apache-2.0 ROS 2 wrapper + proprietary NVIDIA cuVSLAM / Isaac ROS runtime', 'Apache-2.0 (Wrapper) / NVIDIA Isaac ROS Runtime', 'https://github.com/NVIDIA-ISAAC-ROS/isaac_ros_visual_slam/blob/main/LICENSE',
  'verified_non_commercial_or_custom'::public.license_verification_enum, 'single',
  '{"code":"Apache-2.0 (ROS 2 wrapper node)","runtime":"NVIDIA Isaac ROS / cuVSLAM binary libraries restricted to NVIDIA GPUs"}'::jsonb, 'ROS 2 wrapper code is Apache-2.0, while the underlying cuVSLAM binary library executes under NVIDIA Isaac ROS / GPU runtime restrictions.',
  1516, 215, 77,
  '2026-12-22T12:00:00Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'isaac-ros-visual-slam' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'isaac-ros-visual-slam' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'isaac-ros-visual-slam' AND t.slug = 'cuvslam' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'isaac-ros-visual-slam' AND t.slug = 'isaac-ros' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'isaac-ros-visual-slam' AND t.slug = 'vslam' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'isaac-ros-visual-slam' AND t.slug = 'jetson' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'isaac-ros-visual-slam' AND t.slug = 'cuda' ON CONFLICT DO NOTHING;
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
  'PlotJuggler Telemetry Inspector', 'plotjuggler', 'High-performance C++ Qt time-series visualizer for ROS 2 bags, live DDS topics, MCAP recordings, and PX4 ULog flight logs.', 'Allows robotics controls and flight engineers to plot millions of telemetry samples smoothly, apply FFTs, quaternion-to-Euler transforms, and custom Lua/Python signal expressions.', 'Opens .ulg, .mcap, .db3 rosbag2, CSV, and live ROS 2 topics to inspect controller step response, PID gains, EKF innovations, and IMU noise.', '{"Built-in quaternion RPY conversion and reactive math transforms","Native PX4 ULog, ROS 2 MCAP/sqlite3, and live DDS subscriber plugins","Drag-and-drop synchronized multi-axis layouts and XY trajectory plots","Handles multi-gigabyte endurance logs at 60 FPS on desktop Linux/Windows"}'::TEXT[],
  'engineering_tool'::public.resource_type_enum, 'middleware'::public.robotics_domain_enum, '{"aerial_robotics","mobile_robotics"}'::public.robotics_domain_enum[],
  'https://www.plotjuggler.io', 'https://github.com/PlotJuggler/PlotJuggler', 'PlotJuggler', 'PlotJuggler',
  'PlotJuggler', 'https://github.com/PlotJuggler',
  'https://www.plotjuggler.io', NULL, '{"C++","Python"}'::TEXT[], '{"ROS 2","PX4","Foxglove MCAP"}'::TEXT[], '{"Qt5/Qt6","Fast DDS","LuaJIT"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Gazebo","PX4 SITL"}'::TEXT[], '{"UAVs","Mobile robots","Manipulators"}'::TEXT[], '{"Ubuntu Linux","Windows","macOS"}'::TEXT[],
  '{"Desktop CPU; Qt-compatible display"}'::TEXT[], 'Install via snap install plotjuggler or apt install ros-$ROS_DISTRO-plotjuggler-ros.', 'beginner'::public.difficulty_level_enum,
  'Mozilla Public License 2.0', 'MPL-2.0', 'https://github.com/PlotJuggler/PlotJuggler/blob/HEAD/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified MPL-2.0 license from PlotJuggler/PlotJuggler repository metadata.',
  6420, 854, 17,
  '2026-12-23T12:00:00Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'plotjuggler' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'plotjuggler' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'plotjuggler' AND t.slug = 'plotjuggler' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'plotjuggler' AND t.slug = 'ulog' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'plotjuggler' AND t.slug = 'rosbag2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'plotjuggler' AND t.slug = 'mcap' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'plotjuggler' AND t.slug = 'telemetry' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'plotjuggler' AND t.slug = 'pid-tuning' ON CONFLICT DO NOTHING;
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
  'Foxglove Multimodal Robotics SDK', 'foxglove-sdk', 'Unified Rust, C++, and Python SDK for logging high-throughput MCAP robotics data and streaming live visualization panels.', 'Replaces fragmented legacy WebSocket bridges with an official strongly-typed schema layer supporting live visualization, TF frames, camera streams, and zero-copy MCAP capture.', 'Streams live robot telemetry and records structured MCAP logs directly from Rust, C++, Python, or ROS 2 stacks without dropped messages.', '{"Unified live WebSocket visualization server + local MCAP writer","Built-in schemas for transforms, point clouds, poses, and compressed video","High-speed Rust core with ergonomic Python and C++ bindings","Direct playback inside Foxglove and Open-Source MCAP toolchains"}'::TEXT[],
  'library'::public.resource_type_enum, 'middleware'::public.robotics_domain_enum, '{"ai_perception","mobile_robotics"}'::public.robotics_domain_enum[],
  'https://docs.foxglove.dev/docs/sdk', 'https://github.com/foxglove/foxglove-sdk', 'foxglove', 'foxglove-sdk',
  'foxglove', 'https://github.com/foxglove',
  'https://docs.foxglove.dev/docs/sdk', NULL, '{"Rust","C++","Python"}'::TEXT[], '{"ROS 2","Foxglove MCAP"}'::TEXT[], '{"Cargo / Rust or CMake","Python 3.9+"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Gazebo","NVIDIA Isaac Sim"}'::TEXT[], '{"Mobile robots","Humanoids","Autonomous vehicles"}'::TEXT[], '{"Ubuntu Linux","macOS","Windows"}'::TEXT[],
  '{"x86_64 or ARM64 Linux/macOS/Windows"}'::TEXT[], 'Run pip install foxglove-sdk or add foxglove crate via Cargo.toml.', 'beginner'::public.difficulty_level_enum,
  'MIT License', 'MIT', 'https://github.com/foxglove/foxglove-sdk/blob/HEAD/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified MIT license from foxglove/foxglove-sdk repository metadata.',
  330, 125, 33,
  '2026-12-24T12:00:00Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'foxglove-sdk' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'foxglove-sdk' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'foxglove-sdk' AND t.slug = 'foxglove' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'foxglove-sdk' AND t.slug = 'mcap' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'foxglove-sdk' AND t.slug = 'visualization' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'foxglove-sdk' AND t.slug = 'telemetry' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'foxglove-sdk' AND t.slug = 'rust' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'foxglove-sdk' AND t.slug = 'websocket' ON CONFLICT DO NOTHING;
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
  'ros_gz (Official ROS 2 & Gazebo Bridge)', 'ros-gz', 'Official bidirectional transport, image, URDF/SDF spawn, and sim-clock integration bridge between ROS 2 and modern Gazebo Sim.', 'Connects Gazebo Harmonic/Ionic Transport topics cleanly to ROS 2 DDS topics, services, and gz_ros2_control plugins for closed-loop hardware-in-the-loop simulation.', 'Synchronizes /clock, /tf, /scan, RGB-D camera topics, IMU, and Twist velocity commands between Gazebo worlds and ROS 2 Nav2 / MoveIt 2.', '{"Configurable YAML parameter_bridge mapping Gazebo msgs to ROS 2","High-throughput ros_gz_image for zero-overhead simulated cameras","Command-line entity spawner (ros_gz_sim create) for URDF & xacro","Seamless ros2_control integration across Gazebo Harmonic & Ionic"}'::TEXT[],
  'framework'::public.resource_type_enum, 'simulation'::public.robotics_domain_enum, '{"middleware","mobile_robotics","aerial_robotics"}'::public.robotics_domain_enum[],
  'https://gazebosim.org', 'https://github.com/gazebosim/ros_gz', 'gazebosim', 'ros_gz',
  'gazebosim', 'https://github.com/gazebosim',
  'https://github.com/gazebosim/ros_gz', NULL, '{"C++","Python"}'::TEXT[], '{"ROS 2","Gazebo Sim"}'::TEXT[], '{"gz-transport","gz-msgs","rclcpp"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Gazebo"}'::TEXT[], '{"Mobile robots","Manipulators","UAVs"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Desktop/Laptop with OpenGL 3.3+ or Vulkan GPU for camera sims"}'::TEXT[], 'Install matching paired binaries: sudo apt install ros-$ROS_DISTRO-ros-gz.', 'beginner'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/gazebosim/ros_gz/blob/HEAD/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified Apache-2.0 license from gazebosim/ros_gz repository metadata.',
  559, 246, 67,
  '2026-12-24T12:00:00Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ros-gz' AND c.slug = 'simulators' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ros-gz' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros-gz' AND t.slug = 'gazebo' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros-gz' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros-gz' AND t.slug = 'bridge' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros-gz' AND t.slug = 'sdf' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ros-gz' AND t.slug = 'digital-twin' ON CONFLICT DO NOTHING;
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
  'CTU MRS Multi-Rotor UAV Autonomy System', 'mrs-uav-system', 'Competition-winning academic aerial robotics stack (MBZIRC / DARPA SubT) providing MPC tracking, SE(3) control, and multi-UAV coordination.', 'Developed by the Multi-robot Systems group at Czech Technical University in Prague for GPS-denied underground caves, forest autonomous flight, and aerial manipulation.', 'Delivers high-rate reference trajectory generation, geometric SE(3) + MPC controllers, state estimator bank, and safety failsafe supervisors atop PX4/Pixhawk.', '{"Real-time MPC tracker & geometric SE(3) low-level attitude controller","Multi-source estimator manager switching cleanly between VIO, LiDAR, RTK, and Optical Flow","Integrated Gazebo drone swarm worlds with synthetic LiDAR and cameras","Field-proven across DARPA Subterranean Challenge and MBZIRC"}'::TEXT[],
  'project'::public.resource_type_enum, 'aerial_robotics'::public.robotics_domain_enum, '{"swarm_robotics","ai_perception"}'::public.robotics_domain_enum[],
  'https://ctu-mrs.github.io/', 'https://github.com/ctu-mrs/mrs_uav_system', 'ctu-mrs', 'mrs_uav_system',
  'ctu-mrs', 'https://github.com/ctu-mrs',
  'https://ctu-mrs.github.io/docs/introduction/', NULL, '{"C++","Shell","Python"}'::TEXT[], '{"ROS","PX4","MAVROS"}'::TEXT[], '{"PX4 Firmware","Gazebo","Eigen3"}'::TEXT[],
  '{"Jazzy","ROS 1 (Noetic)"}'::TEXT[], 'official', 'https://github.com/ctu-mrs/mrs_uav_system/blob/ros2/README.md',
  '{"Gazebo"}'::TEXT[], '{"Custom carbon quadrotors","Hexarotors","PX4 SITL"}'::TEXT[], '{"Ubuntu Linux","Docker"}'::TEXT[],
  '{"Pixhawk 6X/Cube + Intel NUC / Jetson Orin NX companion PC"}'::TEXT[], 'Use official Apptainer/Docker workspace script or apt PPA maintained by ctumrs.', 'advanced'::public.difficulty_level_enum,
  'BSD 3-Clause "New" or "Revised" License', 'BSD-3-Clause', 'https://github.com/ctu-mrs/mrs_uav_system/blob/HEAD/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified BSD-3-Clause license from ctu-mrs/mrs_uav_system repository metadata.',
  661, 108, 0,
  '2026-12-17T12:00:00Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'mrs-uav-system' AND c.slug = 'aerial-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'mrs-uav-system' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'mrs-uav-system' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mrs-uav-system' AND t.slug = 'uav' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mrs-uav-system' AND t.slug = 'se3-control' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mrs-uav-system' AND t.slug = 'mpc' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mrs-uav-system' AND t.slug = 'gps-denied' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mrs-uav-system' AND t.slug = 'swarm' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mrs-uav-system' AND t.slug = 'px4' ON CONFLICT DO NOTHING;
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
  'OCS2 (Optimal Control for Switched Systems)', 'ocs2', 'ETH Zurich legged robotics C++ toolbox solving continuous-time DDP, SQP-MPC, and whole-body torque control for quadrupeds and humanoids.', 'Powers real-time whole-body Model Predictive Control on ANYmal quadrupeds, mobile manipulators, and humanoid robots using Pinocchio rigid-body dynamics and CppAD auto-differentiation.', 'Solves hybrid trajectory optimization problems at 100-400 Hz with switching contact schedules and collision constraints.', '{"SLQ-DDP, Gauss-Newton SQP, and Interior-Point nonlinear MPC solvers","Tight integration with Pinocchio analytical kinematics & rigid-body derivatives","Reference examples for quadrupedal locomotion, legged manipulators, and ballbots","Self-collision avoidance constraints using FCL signed distance fields"}'::TEXT[],
  'library'::public.resource_type_enum, 'humanoids'::public.robotics_domain_enum, '{"manipulators","mobile_robotics"}'::public.robotics_domain_enum[],
  'https://leggedrobotics.github.io/ocs2', 'https://github.com/leggedrobotics/ocs2', 'leggedrobotics', 'ocs2',
  'leggedrobotics', 'https://github.com/leggedrobotics',
  'https://leggedrobotics.github.io/ocs2', NULL, '{"C++"}'::TEXT[], '{"Pinocchio","ROS 2"}'::TEXT[], '{"Pinocchio","CppAD","Eigen3","Boost","HPIPM"}'::TEXT[],
  '{"Jazzy","ROS 1 (Noetic)"}'::TEXT[], 'official', 'https://github.com/leggedrobotics/ocs2/blob/ros2/README.md',
  '{"Gazebo","MuJoCo"}'::TEXT[], '{"Quadrupeds","Humanoids","Mobile manipulators"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Multi-core real-time x86_64/ARM64 PC with PREEMPT_RT kernel recommended"}'::TEXT[], 'Build CMake targets or official ROS 2 community fork with Pinocchio and HPIPM.', 'research'::public.difficulty_level_enum,
  'BSD 3-Clause "New" or "Revised" License', 'BSD-3-Clause', 'https://github.com/leggedrobotics/ocs2/blob/main/LICENCE.txt',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified BSD-3-Clause license from leggedrobotics/ocs2 repository metadata.',
  1558, 332, 55,
  '2026-09-29T12:00:00Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ocs2' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ocs2' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ocs2' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ocs2' AND t.slug = 'mpc' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ocs2' AND t.slug = 'optimal-control' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ocs2' AND t.slug = 'quadruped' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ocs2' AND t.slug = 'humanoid' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ocs2' AND t.slug = 'pinocchio' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ocs2' AND t.slug = 'whole-body-control' ON CONFLICT DO NOTHING;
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
  'Bullet3 & PyBullet Physics Engine', 'bullet3', 'Open-source C++ rigid-body, soft-body, and PyBullet Python URDF/SDF simulator powering thousands of locomotion and manipulation benchmarks.', 'Implements continuous collision detection, Featherstone articulated multibody dynamics, inverse kinematics solvers, and headless GPU/CPU rendering.', 'Loads URDF, SDF, and MJCF robot descriptions cleanly into deterministic Python RL loops or real-time C++ robotics engines.', '{"Lightweight pip install pybullet Python API for rapid RL prototyping","Exact Featherstone multibody solver with joint torque, velocity, and PD modes","Built-in analytical & damped-least-squares inverse kinematics","Cross-platform TinyRenderer & OpenGL/EGL offscreen RGB-D camera support"}'::TEXT[],
  'simulator'::public.resource_type_enum, 'simulation'::public.robotics_domain_enum, '{"manipulators","ai_perception"}'::public.robotics_domain_enum[],
  'http://bulletphysics.org', 'https://github.com/bulletphysics/bullet3', 'bulletphysics', 'bullet3',
  'bulletphysics', 'https://github.com/bulletphysics',
  'https://github.com/bulletphysics/bullet3', NULL, '{"C++","Python"}'::TEXT[], '{"PyBullet","Gymnasium"}'::TEXT[], '{"Python 3","NumPy","OpenGL (optional)"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{"PyBullet"}'::TEXT[], '{"Manipulators","Quadrupeds","Mobile robots"}'::TEXT[], '{"Ubuntu Linux","macOS","Windows"}'::TEXT[],
  '{"Standard CPU; headless server supported"}'::TEXT[], 'Run pip install pybullet or build CMake C++ shared libraries directly.', 'beginner'::public.difficulty_level_enum,
  'zlib License', 'Zlib', 'https://github.com/bulletphysics/bullet3/blob/master/LICENSE.txt',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Top-level master/LICENSE.txt verified as permissive zlib license (third-party Extras noted inside file).',
  15016, 3136, 464,
  '2026-10-09T12:00:00Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'bullet3' AND c.slug = 'simulators' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'bullet3' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'bullet3' AND t.slug = 'pybullet' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'bullet3' AND t.slug = 'physics-engine' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'bullet3' AND t.slug = 'urdf' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'bullet3' AND t.slug = 'reinforcement-learning' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'bullet3' AND t.slug = 'ik' ON CONFLICT DO NOTHING;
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
  'comma.ai openpilot (Autonomous Driving OS)', 'openpilot', 'Production-deployed open robotics driving system delivering end-to-end neural path planning, lane-centering, and ACC across 300+ vehicle models.', 'Built on an autonomous robotics architecture with Cereal Cap’n Proto messaging, neural vision policies, Kalman localization, and CAN bus actuation.', 'Runs real-time vision-based steering and longitudinal control pipelines alongside hardware-in-the-loop replay tools.', '{"End-to-end temporal neural driving policy running on embedded Snapdragon/GPU","Sub-millisecond Cereal IPC pub/sub messaging & Cabana CAN bus analyzer","Modular opendbc vehicle CAN database supporting 300+ cars","Live plotjuggler/rlog telemetry capture for policy evaluation"}'::TEXT[],
  'project'::public.resource_type_enum, 'autonomous_ground_vehicles'::public.robotics_domain_enum, '{"ai_perception","middleware"}'::public.robotics_domain_enum[],
  'https://comma.ai/openpilot', 'https://github.com/commaai/openpilot', 'commaai', 'openpilot',
  'commaai', 'https://github.com/commaai',
  'https://docs.comma.ai/', NULL, '{"Python","C++"}'::TEXT[], '{"Openpilot Cereal","opendbc","PyTorch / ONNX"}'::TEXT[], '{"Python 3.11+","CapnProto","FFmpeg","Tinygrad / ONNX Runtime"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{"CARLA","MetaDrive"}'::TEXT[], '{"Passenger vehicles","AGV testbeds"}'::TEXT[], '{"Ubuntu Linux","AGNOS ARM64"}'::TEXT[],
  '{"x86_64 GPU workstation for dev/sim or comma 3/3X hardware"}'::TEXT[], 'Clone official repository and run tools/ubuntu_setup.sh or simulated replay via MetaDrive bridge.', 'advanced'::public.difficulty_level_enum,
  'MIT License', 'MIT', 'https://github.com/commaai/openpilot/blob/HEAD/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified MIT license from commaai/openpilot repository metadata.',
  66730, 11704, 251,
  '2026-12-24T12:00:00Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'openpilot' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'openpilot' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'openpilot' AND t.slug = 'autonomous-driving' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'openpilot' AND t.slug = 'adas' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'openpilot' AND t.slug = 'can-bus' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'openpilot' AND t.slug = 'end-to-end-policy' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'openpilot' AND t.slug = 'robotics-os' ON CONFLICT DO NOTHING;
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
  'ETH ASL Kalibr (Camera-IMU Calibration Toolbox)', 'kalibr', 'Gold-standard multi-camera intrinsic/extrinsic and camera-to-IMU spatial-temporal calibration suite for SLAM and VIO rigs.', 'Uses continuous-time B-spline batch optimization to calibrate rolling-shutter cameras, AprilGrid targets, and MEMS IMUs down to sub-millisecond clock offsets.', 'Solves accurate 6-DOF SE(3) transforms between stereo/RGB cameras and IMU bodies required by VINS-Fusion, ORB-SLAM3, and OpenVINS.', '{"Continuous-time B-spline camera-IMU extrinsic & time-shift estimation","Multi-camera stereo chain intrinsic/extrinsic bundle adjustment","Unified Pinhole, Kannala-Brandt fisheye, and Double-Sphere lens models","Exports YAML calibration files directly consumable by VIO stacks"}'::TEXT[],
  'engineering_tool'::public.resource_type_enum, 'ai_perception'::public.robotics_domain_enum, '{"hardware_sensors","aerial_robotics"}'::public.robotics_domain_enum[],
  'https://github.com/ethz-asl/kalibr', 'https://github.com/ethz-asl/kalibr', 'ethz-asl', 'kalibr',
  'ethz-asl', 'https://github.com/ethz-asl',
  'https://github.com/ethz-asl/kalibr/wiki', NULL, '{"C++","Python"}'::TEXT[], '{"ETH ASL","ROS"}'::TEXT[], '{"Ceres / Schweizer Messer","Boost","Eigen3","OpenCV"}'::TEXT[],
  '{"ROS 1 (Kinetic / Melodic / Noetic)"}'::TEXT[], 'ros1_only', 'https://github.com/ethz-asl/kalibr/blob/master/aslam_offline_calibration/kalibr/package.xml',
  '{}'::TEXT[], '{"Stereo camera rigs","UAV sensor pods","Mobile robots"}'::TEXT[], '{"Docker"}'::TEXT[],
  '{"Printed AprilGrid board + synchronized camera/IMU bag capture"}'::TEXT[], 'Run inside official Docker image and convert rosbag2 recordings via rosbags CLI if needed.', 'advanced'::public.difficulty_level_enum,
  'BSD 4-Clause Original License (advertising clause)', 'BSD-4-Clause', 'https://github.com/ethz-asl/kalibr/blob/master/LICENSE',
  'verified_non_commercial_or_custom'::public.license_verification_enum, 'single',
  NULL, 'Verified in ethz-asl/kalibr LICENSE: includes the 4th BSD advertising clause (''All advertising materials... must display acknowledgement''), so not OSI-approved BSD-3-Clause.',
  5877, 1634, 146,
  '2024-03-30T12:00:00Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'kalibr' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'kalibr' AND c.slug = 'hardware' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'kalibr' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'kalibr' AND t.slug = 'calibration' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'kalibr' AND t.slug = 'camera-imu' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'kalibr' AND t.slug = 'vio' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'kalibr' AND t.slug = 'slam' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'kalibr' AND t.slug = 'aprilgrid' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'kalibr' AND t.slug = 'extrinsics' ON CONFLICT DO NOTHING;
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
  'MuJoCo MPC (MJPC Predictive Control)', 'mujoco-mpc', 'Interactive real-time predictive control framework from Google DeepMind running iLQG, gradient-descent, and MPPI over MuJoCo physics.', 'Enables fast prototyping of legged gaits, dexterous in-hand manipulation, and agile quadrotor control with interactive GUI task weight tuning.', 'Optimizes whole-body control trajectories online over differentiable MuJoCo dynamics without offline RL reward loops.', '{"Real-time iLQG, Gradient, and Cross-Entropy Predictive Sampling planners","Interactive UI sliders for cost weights and live external perturbation tests","C++, Python, and gRPC APIs for custom humanoid and manipulator tasks","Prebuilt benchmark tasks for quadrupeds, shadows, and wheeled bots"}'::TEXT[],
  'simulator'::public.resource_type_enum, 'simulation'::public.robotics_domain_enum, '{"humanoids","manipulators"}'::public.robotics_domain_enum[],
  'https://github.com/google-deepmind/mujoco_mpc', 'https://github.com/google-deepmind/mujoco_mpc', 'google-deepmind', 'mujoco_mpc',
  'google-deepmind', 'https://github.com/google-deepmind',
  'https://github.com/google-deepmind/mujoco_mpc', NULL, '{"C++","Python"}'::TEXT[], '{"MuJoCo","MJPC"}'::TEXT[], '{"MuJoCo >= 3.0","CMake","gRPC","Abseil"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{"MuJoCo"}'::TEXT[], '{"Humanoids","Quadrupeds","Dexterous hands"}'::TEXT[], '{"Ubuntu Linux","macOS"}'::TEXT[],
  '{"Multi-core workstation CPU (8+ threads recommended for real-time rollouts)"}'::TEXT[], 'Build with CMake presets or pip install mujoco_mpc Python wheel following GitHub instructions.', 'research'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/google-deepmind/mujoco_mpc/blob/HEAD/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified Apache-2.0 license from google-deepmind/mujoco_mpc repository metadata.',
  1802, 295, 70,
  '2026-12-23T12:00:00Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'mujoco-mpc' AND c.slug = 'simulators' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'mujoco-mpc' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mujoco-mpc' AND t.slug = 'mujoco' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mujoco-mpc' AND t.slug = 'mpc' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mujoco-mpc' AND t.slug = 'predictive-control' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mujoco-mpc' AND t.slug = 'humanoids' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'mujoco-mpc' AND t.slug = 'deepmind' ON CONFLICT DO NOTHING;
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
  'Google Brax (JAX Accelerated Physics & RL)', 'brax', 'Massively parallel rigid-body physics engine written natively in JAX for thousands-of-envs-per-second reinforcement learning.', 'Compiles articulated locomotion, manipulation, and MuJoCo MJX pipelines cleanly with jax.jit across GPUs and TPUs using XLA.', 'Trains locomotion and control RL policies in minutes rather than hours via vectorized JAX physics rollouts and integrated PPO/SAC baselines.', '{"Fully differentiable JAX rigid-body contact and generalized-coordinate physics","Unified MJX wrapper seamlessly exporting MuJoCo XML assets to GPU/TPU","Vectorized training over 4,096+ parallel robots on single GPU","Zero-setup Colab notebook compatibility & HTML web playback exports"}'::TEXT[],
  'simulator'::public.resource_type_enum, 'simulation'::public.robotics_domain_enum, '{"humanoids","ai_perception"}'::public.robotics_domain_enum[],
  'https://github.com/google/brax', 'https://github.com/google/brax', 'google', 'brax',
  'google', 'https://github.com/google',
  'https://github.com/google/brax', NULL, '{"Python","JAX"}'::TEXT[], '{"JAX","MuJoCo MJX","Flax"}'::TEXT[], '{"jax","mujoco","optax","flax"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{"Brax","MuJoCo"}'::TEXT[], '{"Humanoids","Quadrupeds","Continuous control agents"}'::TEXT[], '{"Ubuntu Linux","macOS"}'::TEXT[],
  '{"CUDA GPU or Cloud TPU recommended; runs on CPU for prototyping"}'::TEXT[], 'Install directly via pip install brax alongside JAX CUDA runtime.', 'intermediate'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/google/brax/blob/HEAD/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified Apache-2.0 license from google/brax repository metadata.',
  3290, 369, 123,
  '2026-12-21T12:00:00Z', 'active'::public.maintenance_status_enum,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'brax' AND c.slug = 'simulators' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'brax' AND c.slug = 'ai-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'brax' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'brax' AND t.slug = 'jax' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'brax' AND t.slug = 'gpu-simulation' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'brax' AND t.slug = 'reinforcement-learning' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'brax' AND t.slug = 'mjx' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'brax' AND t.slug = 'locomotion' ON CONFLICT DO NOTHING;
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
  'ROS 2 rmw_zenoh Middleware', 'rmw-zenoh', 'Official Eclipse Zenoh RMW implementation for ROS 2 delivering low-overhead discovery over Wi-Fi, cellular WAN, and multi-robot fleets.', 'Replaces multicast DDS discovery storms on constrained wireless links and multi-subnet fleets with router-assisted Zenoh pub/sub, queries, and storage bridging.', 'Runs drop-in RMW_IMPLEMENTATION=rmw_zenoh_cpp across ROS 2 Jazzy and Humble fleets spanning edge robots, drones, and cloud servers.', '{"Eliminates heavy DDS UDP multicast discovery traffic on congested Wi-Fi","Deterministic WAN / VPN / fleet routing through lightweight zenohd routers","Zero code changes to existing rclcpp / rclpy nodes","Supports large camera frames, Nav2 goals, and multi-robot namespaces cleanly"}'::TEXT[],
  'framework'::public.resource_type_enum, 'middleware'::public.robotics_domain_enum, '{"swarm_robotics","mobile_robotics","aerial_robotics"}'::public.robotics_domain_enum[],
  'https://github.com/ros2/rmw_zenoh', 'https://github.com/ros2/rmw_zenoh', 'ros2', 'rmw_zenoh',
  'ros2', 'https://github.com/ros2',
  'https://github.com/ros2/rmw_zenoh', NULL, '{"C++","Rust"}'::TEXT[], '{"ROS 2","Eclipse Zenoh"}'::TEXT[], '{"zenohc / zenoh-cpp","rmw","rclcpp"}'::TEXT[],
  '{"Humble","Jazzy","Kilted","Lyrical","Rolling"}'::TEXT[], 'official', 'https://raw.githubusercontent.com/ros/rosdistro/master/lyrical/distribution.yaml',
  '{"Gazebo"}'::TEXT[], '{"Multi-robot fleets","UAV swarms","AMR Rovers"}'::TEXT[], '{"Ubuntu Linux","NVIDIA Jetson"}'::TEXT[],
  '{"Any ROS 2 Humble/Jazzy Linux target"}'::TEXT[], 'Install ros-$ROS_DISTRO-rmw-zenoh-cpp and export RMW_IMPLEMENTATION=rmw_zenoh_cpp.', 'intermediate'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/ros2/rmw_zenoh/blob/HEAD/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified Apache-2.0 license from ros2/rmw_zenoh repository metadata.',
  516, 126, 63,
  '2026-12-23T12:00:00Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T00:00:00Z', '2026-12-25T00:00:00Z',
  'automated_check', NULL,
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'rmw-zenoh' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'rmw-zenoh' AND t.slug = 'zenoh' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'rmw-zenoh' AND t.slug = 'rmw' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'rmw-zenoh' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'rmw-zenoh' AND t.slug = 'fleet-robotics' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'rmw-zenoh' AND t.slug = 'middleware' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'rmw-zenoh' AND t.slug = 'wifi' ON CONFLICT DO NOTHING;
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
  'Orca4 (BlueROV2 ROS 2 AUV Stack)', 'orca4-bluerov2', 'ROS 2 Humble AUV navigation and control stack for BlueROV2 combining ArduSub, MAVROS, 3D Nav2 plugins, and Gazebo Harmonic.', 'Orca4 provides ROS 2 packages enabling Autonomous Underwater Vehicle missions on the BlueRobotics BlueROV2. It integrates ArduSub over MAVROS alongside custom 3D straight-line Nav2 planner and pure-pursuit controller plugins, simulated stereo ORB-SLAM seafloor tracking, and Gazebo Harmonic hydrodynamics.', 'Bridges ArduSub flight control, MAVROS telemetry, 3D underwater waypoints, and simulated seafloor SLAM inside Gazebo Harmonic.', '{"ROS 2 Humble build_test CI-verified workspace","Custom 3D Nav2 planner, pure pursuit controller, and goal checker plugins","ArduSub + Gazebo Harmonic buoyancy and thruster simulation bridge","Barometer depth and simulated seafloor pose estimation"}'::TEXT[],
  'project'::public.resource_type_enum, 'underwater_robotics'::public.robotics_domain_enum, '{"mobile_robotics","simulation"}'::public.robotics_domain_enum[],
  'https://github.com/clydemcqueen/orca4', 'https://github.com/clydemcqueen/orca4', 'clydemcqueen', 'orca4',
  'clydemcqueen', 'https://github.com/clydemcqueen',
  'https://github.com/clydemcqueen/orca4/blob/main/README.md', NULL, '{"C++","Python"}'::TEXT[], '{"ROS 2","Nav2","MAVROS","ArduSub"}'::TEXT[], '{"ArduPilot ArduSub","mavros","ardupilot_gazebo","Gazebo Harmonic"}'::TEXT[],
  '{"Humble"}'::TEXT[], 'official', 'https://github.com/clydemcqueen/orca4/blob/main/.github/workflows/build_test.yml',
  '{"Gazebo"}'::TEXT[], '{"BlueROV2","Autonomous Underwater Vehicles (AUVs)"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"BlueRobotics BlueROV2 or Ubuntu x86_64/ARM64 for SITL"}'::TEXT[], 'Clone clydemcqueen/orca4 workspace.repos in a ROS 2 Humble container or Ubuntu 22.04 host with Gazebo Harmonic and ardupilot_gazebo.', 'intermediate'::public.difficulty_level_enum,
  'MIT License', 'MIT', 'https://github.com/clydemcqueen/orca4/blob/main/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified MIT license in clydemcqueen/orca4 LICENSE file.',
  204, 51, 6,
  '2026-06-26T15:54:42Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T11:30:00Z', '2026-12-25T11:30:00Z',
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'orca4-bluerov2' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'orca4-bluerov2' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'orca4-bluerov2' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'orca4-bluerov2' AND t.slug = 'auv' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'orca4-bluerov2' AND t.slug = 'bluerov2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'orca4-bluerov2' AND t.slug = 'ardusub' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'orca4-bluerov2' AND t.slug = 'underwater' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'orca4-bluerov2' AND t.slug = 'nav2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'orca4-bluerov2' AND t.slug = 'gazebo' ON CONFLICT DO NOTHING;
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
  'Project DAVE Underwater Simulator', 'project-dave-sim', 'Open-source underwater Gazebo simulation environment featuring DVL, multibeam sonar, USBL, and seafloor worlds for maritime vehicles.', 'Developed by the Field Robotics Lab (NPS), Project DAVE extends Gazebo/UUV Simulation with realistic acoustic sensor models including Doppler Velocity Logs (DVL), multibeam imaging sonars, USBL beacons, and underwater manipulation environments.', 'Simulates underwater vehicle hydrodynamics, seabed bathymetry, and marine acoustic sensor plugins inside Gazebo.', '{"DVL, multibeam sonar, and USBL Gazebo sensor plugins","Curated underwater worlds, ship hulls, and manipulation tasks","Dockerized ROS 1 Noetic + Gazebo build environment","Extends uuv_simulator hydrodynamic and thruster models"}'::TEXT[],
  'simulator'::public.resource_type_enum, 'underwater_robotics'::public.robotics_domain_enum, '{"simulation"}'::public.robotics_domain_enum[],
  'https://field-robotics-lab.github.io/dave.doc/', 'https://github.com/Field-Robotics-Lab/dave', 'Field-Robotics-Lab', 'dave',
  'Field-Robotics-Lab (NPS)', 'https://field-robotics-lab.github.io/dave.doc/',
  'https://field-robotics-lab.github.io/dave.doc/', NULL, '{"C++","Python"}'::TEXT[], '{"Gazebo","ROS 1","UUV Simulator"}'::TEXT[], '{"gazebo_ros","ds_sim","uuv_sensor_ros_plugins"}'::TEXT[],
  '{"ROS 1 (Noetic)"}'::TEXT[], 'ros1_only', 'https://github.com/Field-Robotics-Lab/dave/blob/master/models/dave_worlds/package.xml',
  '{"Gazebo"}'::TEXT[], '{"ROVs","AUVs","Underwater Manipulators"}'::TEXT[], '{"Ubuntu Linux","Docker"}'::TEXT[],
  '{"x86_64 Linux workstation with GPU recommended for sonar shaders"}'::TEXT[], 'Build via the Docker image or vcstool workspace documented at field-robotics-lab.github.io/dave.doc (ROS 1 Noetic / catkin).', 'advanced'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/Field-Robotics-Lab/dave/blob/master/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified Apache-2.0 license in Field-Robotics-Lab/dave LICENSE file.',
  299, 107, 36,
  '2024-08-19T01:00:35Z', 'unknown'::public.maintenance_status_enum,
  '2026-12-25T11:30:00Z', '2026-12-25T11:30:00Z',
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'project-dave-sim' AND c.slug = 'simulators' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'project-dave-sim' AND c.slug = 'research' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'project-dave-sim' AND t.slug = 'underwater' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'project-dave-sim' AND t.slug = 'gazebo' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'project-dave-sim' AND t.slug = 'sonar' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'project-dave-sim' AND t.slug = 'dvl' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'project-dave-sim' AND t.slug = 'auv' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'project-dave-sim' AND t.slug = 'simulation' ON CONFLICT DO NOTHING;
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
  'Blue Robotics Ping-Viewer', 'ping-viewer', 'Cross-platform open-source GUI and telemetry logger for Blue Robotics Ping1D echosounders and Ping360 scanning sonars.', 'Ping-Viewer connects directly over serial or UDP/MAVLink bridges to Blue Robotics Ping1D altimeters and Ping360 scanning imaging sonars, enabling real-time waterfall visualization, acoustic profile tuning, and CSV/binary sonar recording.', 'Visualizes, tunes, and records bathymetric echosounder and 360-degree scanning sonar streams from underwater vehicles.', '{"Real-time Ping1D waterfall and Ping360 polar sonar plots","Ping-Protocol telemetry logging and UDP network routing via BlueOS","Built-in firmware flashing and gain/speed-of-sound controls","Cross-platform Qt C++ installers for Linux, macOS, and Windows"}'::TEXT[],
  'engineering_tool'::public.resource_type_enum, 'underwater_robotics'::public.robotics_domain_enum, '{"hardware_sensors"}'::public.robotics_domain_enum[],
  'https://docs.bluerobotics.com/ping-viewer/', 'https://github.com/bluerobotics/ping-viewer', 'bluerobotics', 'ping-viewer',
  'Blue Robotics', 'https://docs.bluerobotics.com/ping-viewer/',
  'https://docs.bluerobotics.com/ping-viewer/', NULL, '{"C++"}'::TEXT[], '{"Qt","Ping-Protocol"}'::TEXT[], '{"Qt 6","Ping1D / Ping360 firmware"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{}'::TEXT[], '{"Ping1D","Ping360","BlueROV2"}'::TEXT[], '{"Ubuntu Linux","Windows","macOS"}'::TEXT[],
  '{"Blue Robotics Ping1D / Ping360 sonar (serial or BlueOS UDP bridge)"}'::TEXT[], 'Download prebuilt releases from GitHub or build from source following docs.bluerobotics.com/ping-viewer/.', 'beginner'::public.difficulty_level_enum,
  'GNU General Public License v3.0', 'GPL-3.0', 'https://github.com/bluerobotics/ping-viewer/blob/master/LICENSE.md',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified GPL-3.0 license in bluerobotics/ping-viewer LICENSE.md.',
  66, 47, 92,
  '2026-08-12T20:06:51Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T11:30:00Z', '2026-12-25T11:30:00Z',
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ping-viewer' AND c.slug = 'hardware' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'ping-viewer' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ping-viewer' AND t.slug = 'sonar' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ping-viewer' AND t.slug = 'bluerov2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ping-viewer' AND t.slug = 'ping-protocol' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ping-viewer' AND t.slug = 'echosounder' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'ping-viewer' AND t.slug = 'underwater' ON CONFLICT DO NOTHING;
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
  'NASA JPL F´ (F Prime Flight Software)', 'nasa-fprime', 'Flight-proven, component-driven C++ embedded framework deployed on Mars Ingenuity, CubeSats, and small spacecraft.', 'Originally developed at NASA Jet Propulsion Laboratory, F´ (F Prime) decomposes flight and robotics embedded software into statically bounded components connected through typed ports, code-generated FPP models, unit/integration testing harnesses, and ground data systems.', 'Provides deterministic component-based flight software architecture, code generation, and command/telemetry tooling for embedded robotics and spacecraft.', '{"Battle-tested on Mars Ingenuity helicopter and CubeSat missions","FPP modeling language generating C++ component boilerplate","Deterministic memory and thread-safe queued port messaging","Integrated Web GDS (Ground Data System) and CI unit test runner"}'::TEXT[],
  'framework'::public.resource_type_enum, 'space_robotics'::public.robotics_domain_enum, '{"middleware","aerial_robotics"}'::public.robotics_domain_enum[],
  'https://fprime.jpl.nasa.gov', 'https://github.com/nasa/fprime', 'nasa', 'fprime',
  'NASA JPL', 'https://fprime.jpl.nasa.gov',
  'https://fprime.jpl.nasa.gov/latest/docs/', NULL, '{"C++","Python"}'::TEXT[], '{"F Prime (F´)","FPP"}'::TEXT[], '{"CMake","Python 3.10+","C++17 compiler"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{}'::TEXT[], '{"CubeSats","Planetary Rovers","Flight Computers","ARM / Linux"}'::TEXT[], '{"Ubuntu Linux","macOS","Embedded RTOS"}'::TEXT[],
  '{"Linux/macOS dev workstation; ARM/x86/RTOS flight targets"}'::TEXT[], 'Bootstrap via pip install fprime-tools and initialize a deployment with fprime-util following fprime.jpl.nasa.gov.', 'advanced'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/nasa/fprime/blob/devel/LICENSE.txt',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified Apache-2.0 license in nasa/fprime LICENSE.txt.',
  11963, 1767, 611,
  '2026-12-24T09:33:28Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T11:30:00Z', '2026-12-25T11:30:00Z',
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'nasa-fprime' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'nasa-fprime' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-fprime' AND t.slug = 'space' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-fprime' AND t.slug = 'fprime' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-fprime' AND t.slug = 'flight-software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-fprime' AND t.slug = 'jpl' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-fprime' AND t.slug = 'embedded' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-fprime' AND t.slug = 'cpp' ON CONFLICT DO NOTHING;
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
  'NASA Astrobee Robot Software', 'nasa-astrobee', 'Onboard flight software, sparse vision localization, docking autonomy, and Gazebo simulator for NASA ISS free-flying Astrobee robots.', 'Contains the C++ flight software, microgravity guidance/navigation/control, sparse visual localization, perching arm control, and Gazebo ISS simulation environment powering NASA Astrobee robots aboard the International Space Station.', 'Runs autonomous free-flying navigation, vision localization, docking, and virtual ISS simulation for orbital robotics research.', '{"Microgravity GNC, impeller propulsion control, and docking/perching","Sparse map vision-based localization inside ISS module geometry","Full Gazebo virtual ISS world simulator for ground testing","ROS 1 master branch plus experimental ROS 2 Rolling branch"}'::TEXT[],
  'project'::public.resource_type_enum, 'space_robotics'::public.robotics_domain_enum, '{"simulation","ai_perception"}'::public.robotics_domain_enum[],
  'https://www.nasa.gov/astrobee', 'https://github.com/nasa/astrobee', 'nasa', 'astrobee',
  'NASA Ames / Astrobee', 'https://www.nasa.gov/astrobee',
  'https://nasa.github.io/astrobee/', NULL, '{"C++","Python"}'::TEXT[], '{"ROS 1","ROS 2 (Rolling branch)","Gazebo"}'::TEXT[], '{"Gazebo","Docker","ROS middleware"}'::TEXT[],
  '{"ROS 1 (Noetic)","Rolling"}'::TEXT[], 'community_port', 'https://github.com/nasa/astrobee/blob/ros2/.github/workflows/ci_pr_ros2.yml',
  '{"Gazebo"}'::TEXT[], '{"Astrobee Free-Flyer","Orbital Space Simulators"}'::TEXT[], '{"Ubuntu Linux","Docker"}'::TEXT[],
  '{"x86_64 Linux workstation with Docker / Gazebo support"}'::TEXT[], 'Use the Docker build scripts in nasa/astrobee for ROS 1 Noetic (master) or check the ros2 branch CI configuration for Rolling builds.', 'advanced'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/nasa/astrobee/blob/master/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified Apache-2.0 license in nasa/astrobee LICENSE file (additional third-party notices listed in licenses.csv).',
  1447, 388, 33,
  '2025-12-02T17:42:45Z', 'maintained'::public.maintenance_status_enum,
  '2026-12-25T11:30:00Z', '2026-12-25T11:30:00Z',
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'nasa-astrobee' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'nasa-astrobee' AND c.slug = 'simulators' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-astrobee' AND t.slug = 'space' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-astrobee' AND t.slug = 'iss' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-astrobee' AND t.slug = 'nasa' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-astrobee' AND t.slug = 'astrobee' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-astrobee' AND t.slug = 'gazebo' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-astrobee' AND t.slug = 'localization' ON CONFLICT DO NOTHING;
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
  'Space ROS', 'space-ros', 'Qualification-focused ROS 2 distribution built on Jazzy with static-analysis verification tooling for flight and lunar robotics.', 'Initiated by NASA, Blue Origin, and Open Robotics, Space ROS curates a deterministic Docker-built ROS 2 Jazzy distribution integrating IKOS and Cobra static analyzers alongside strict coding and verification workflows for space-qualified software.', 'Packages a verifiable ROS 2 Jazzy distribution integrated with static-analysis tooling for spaceflight and aerospace robotics applications.', '{"Deterministic Docker build targeting ROS_DISTRO=\"jazzy\"","Integrated NASA IKOS static analyzer and ament_cobra MISRA/NASA C checks","Curated ros2.repos + spaceros.repos dependency lock manifests","Reference Mars rover and Canadarm2 space simulation demos"}'::TEXT[],
  'framework'::public.resource_type_enum, 'space_robotics'::public.robotics_domain_enum, '{"middleware","simulation"}'::public.robotics_domain_enum[],
  'https://space.ros.org', 'https://github.com/space-ros/space-ros', 'space-ros', 'space-ros',
  'Space ROS (Open Robotics / NASA)', 'https://space.ros.org',
  'https://space-ros.github.io/docs/rolling/', NULL, '{"C++","Python"}'::TEXT[], '{"ROS 2","Space ROS","IKOS"}'::TEXT[], '{"Docker Buildx","Ubuntu Noble / ROS 2 Jazzy sources"}'::TEXT[],
  '{"Jazzy"}'::TEXT[], 'official', 'https://github.com/space-ros/space-ros/blob/main/Dockerfile',
  '{"Gazebo"}'::TEXT[], '{"Planetary Rovers","Orbital Manipulators","Linux Hosts"}'::TEXT[], '{"Ubuntu Linux","Docker"}'::TEXT[],
  '{"x86_64/ARM64 Linux workstation with Docker Buildx"}'::TEXT[], 'Run ./build.sh from space-ros/space-ros using Docker Buildx to compile the verified ROS 2 Jazzy + IKOS base image.', 'advanced'::public.difficulty_level_enum,
  'Licensed per package (Apache-2.0 Dockerfile; upstream licenses in ros2.repos)', 'Licensed per package', 'https://github.com/space-ros/space-ros/blob/main/ros2.repos',
  'verified_osi'::public.license_verification_enum, 'per_package',
  NULL, 'space-ros/space-ros Dockerfile is Apache-2.0 and pulls curated ROS 2 packages declared in ros2.repos and spaceros.repos.',
  257, 56, 13,
  '2026-12-23T12:53:47Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T11:30:00Z', '2026-12-25T11:30:00Z',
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'space-ros' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'space-ros' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'space-ros' AND t.slug = 'space-ros' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'space-ros' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'space-ros' AND t.slug = 'jazzy' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'space-ros' AND t.slug = 'static-analysis' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'space-ros' AND t.slug = 'space' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'space-ros' AND t.slug = 'nasa' ON CONFLICT DO NOTHING;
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
  'NASA Core Flight System (cFS)', 'nasa-cfs', 'Reusable Apache-2.0 flight software framework deployed across flagship spacecraft, human spaceflight, and CubeSat missions.', 'NASA cFS (Core Flight System) provides an OS-abstracted (OSAL), platform-abstracted (PSP) layered architecture with software bus pub/sub messaging, executive services, table management, and QEMU CI test targets.', 'Runs deterministic spacecraft command, telemetry, and onboard fault-management applications on RTOS and embedded Linux avionics.', '{"Deployed on flagship planetary and lunar NASA spacecraft missions","OSAL & PSP hardware portability across RTEMS, VxWorks, and Linux","Software Bus publish/subscribe telemetry routing","Automated QEMU continuous integration verification suite"}'::TEXT[],
  'framework'::public.resource_type_enum, 'space_robotics'::public.robotics_domain_enum, '{"middleware"}'::public.robotics_domain_enum[],
  'https://github.com/nasa/cFS', 'https://github.com/nasa/cFS', 'nasa', 'cFS',
  'NASA Goddard / cFS', 'https://github.com/nasa/cFS/blob/main/README.md',
  'https://github.com/nasa/cFS/blob/main/README.md', NULL, '{"C","CMake"}'::TEXT[], '{"cFS","cFE","OSAL"}'::TEXT[], '{"CMake","GCC","OSAL"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{}'::TEXT[], '{"CubeSats","Lunar Landers","Spacecraft Avionics"}'::TEXT[], '{"Ubuntu Linux","VxWorks / RTEMS"}'::TEXT[],
  '{"Linux workstation or RTOS flight target"}'::TEXT[], 'Clone nasa/cFS recursively and follow the bundled cFS Demo Quickstart or GitHub QEMU CI workflow.', 'advanced'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', 'https://github.com/nasa/cFS/blob/main/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified Apache-2.0 license in nasa/cFS LICENSE file.',
  1637, 435, 112,
  '2026-12-25T01:19:35Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T12:00:00Z', '2026-12-25T12:00:00Z',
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'nasa-cfs' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'nasa-cfs' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-cfs' AND t.slug = 'space' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-cfs' AND t.slug = 'nasa' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-cfs' AND t.slug = 'cfs' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-cfs' AND t.slug = 'flight-software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-cfs' AND t.slug = 'osal' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'nasa-cfs' AND t.slug = 'embedded' ON CONFLICT DO NOTHING;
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
  'Unitree SDK2 (DDS Low-Level Interface)', 'unitree-sdk2', 'BSD-3-Clause C++ CycloneDDS robotics SDK for real-time joint torque control and state feedback on Unitree G1 humanoids and Go2 quadrupeds.', 'Unitree SDK2 enables direct deterministic CycloneDDS communication with modern Unitree legged and humanoid actuators on ARM64/x86_64 Linux workstations without heavier ROS runtime overhead.', 'Streams high-rate motor commands, IMU states, and battery telemetry over CycloneDDS 0.10.2 on Go2/B2 quadrupeds and G1/H1 humanoids.', '{"Low-latency CycloneDDS motor state/command channels","Supports Unitree Go2, B2, H1, and G1 platforms","Standalone CMake build for ARM64 & x86_64 Linux","Python bindings via unitree_sdk2py ecosystem"}'::TEXT[],
  'library'::public.resource_type_enum, 'humanoids'::public.robotics_domain_enum, '{"middleware"}'::public.robotics_domain_enum[],
  'https://github.com/unitreerobotics/unitree_sdk2', 'https://github.com/unitreerobotics/unitree_sdk2', 'unitreerobotics', 'unitree_sdk2',
  'Unitree Robotics', 'https://github.com/unitreerobotics',
  'https://github.com/unitreerobotics/unitree_sdk2/blob/main/README.md', NULL, '{"C++"}'::TEXT[], '{"CycloneDDS"}'::TEXT[], '{"CMake","GCC","CycloneDDS 0.10.2"}'::TEXT[],
  '{}'::TEXT[], 'not_applicable', NULL,
  '{"MuJoCo"}'::TEXT[], '{"Unitree G1","Unitree H1","Unitree Go2"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Unitree Go2 / G1 robot or companion onboard Jetson/PC"}'::TEXT[], 'Build with mkdir build && cd build && cmake .. && make following unitreerobotics/unitree_sdk2 README.', 'intermediate'::public.difficulty_level_enum,
  'BSD 3-Clause License', 'BSD-3-Clause', 'https://github.com/unitreerobotics/unitree_sdk2/blob/main/LICENSE',
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Verified BSD-3-Clause license in unitreerobotics/unitree_sdk2 LICENSE.',
  1505, 409, 17,
  '2026-12-24T06:17:38Z', 'active'::public.maintenance_status_enum,
  '2026-12-25T12:00:00Z', '2026-12-25T12:00:00Z',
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'unitree-sdk2' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'unitree-sdk2' AND c.slug = 'projects' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'unitree-sdk2' AND t.slug = 'humanoids' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'unitree-sdk2' AND t.slug = 'unitree' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'unitree-sdk2' AND t.slug = 'cyclonedds' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'unitree-sdk2' AND t.slug = 'g1' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'unitree-sdk2' AND t.slug = 'go2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'unitree-sdk2' AND t.slug = 'cpp' ON CONFLICT DO NOTHING;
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
  'https://sarisarobotics.pages.dev/resources/uas-common-core/', NULL, NULL, NULL,
  'Dinesh25s · UAS_Engineering Workspace', 'https://sarisarobotics.pages.dev/aerial-robotics/#uas-engineering',
  'https://sarisarobotics.pages.dev/guides/uas-common-core-ned-enu-bridge-architecture/', NULL, '{"C++","Python","CMake"}'::TEXT[], '{"ROS 2","PX4 uXRCE-DDS","ArduPilot MAVROS","MAVSDK"}'::TEXT[], '{"rclcpp","std_msgs","geometry_msgs","nav_msgs","px4_msgs"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://sarisarobotics.pages.dev/getting-started/#uas-engineering-suite',
  '{"Gazebo","PX4 SITL"}'::TEXT[], '{"Pixhawk FMUv5/FMUv6X","NVIDIA Jetson Orin","x86_64 Docker Dev"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Pixhawk FMU flight controller","UART / Ethernet companion computer"}'::TEXT[], 'Local workspace pre-release stack (UAS_Engineering/UAS_Common_Core); build inside colcon with `colcon build --symlink-install --packages-up-to uas_common_bringup`.', 'intermediate'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', NULL,
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Apache-2.0 declared in local package.xml (<maintainer>Dinesh25s</maintainer>); remote GitHub repo pending publication.',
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
INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = 'uas-common-core' AND c.slug = 'software' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-common-core' AND t.slug = 'uas-engineering' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-common-core' AND t.slug = 'local-prerelease' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-common-core' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-common-core' AND t.slug = 'px4' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-common-core' AND t.slug = 'ardupilot' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-common-core' AND t.slug = 'uxrce-dds' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-common-core' AND t.slug = 'mavros' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-common-core' AND t.slug = 'uas-common-core' ON CONFLICT DO NOTHING;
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
  'https://sarisarobotics.pages.dev/resources/uas-multirotor-autonomy-stack/', NULL, NULL, NULL,
  'Dinesh25s · UAS_Engineering Workspace', 'https://sarisarobotics.pages.dev/aerial-robotics/#uas-engineering',
  'https://sarisarobotics.pages.dev/guides/uas-multirotor-gnss-denied-and-swarm-roadmap/', NULL, '{"C++","Python","CMake"}'::TEXT[], '{"ROS 2","PX4 uXRCE-DDS","ArduPilot MAVROS","UAS_Common_Core"}'::TEXT[], '{"rclcpp","std_msgs","geometry_msgs","nav_msgs","sensor_msgs"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://sarisarobotics.pages.dev/getting-started/#uas-engineering-suite',
  '{"Gazebo","PX4 SITL"}'::TEXT[], '{"Quadrotor","Hexacopter","Octocopter","Pixhawk + Jetson Companion"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Stereo/depth camera or 3D LiDAR","Pixhawk FCU","Companion SBC"}'::TEXT[], 'Local workspace pre-release stack (UAS_Engineering/UAS_Multi_Rotor_Autonomy_Stack); build with `colcon build --symlink-install --packages-up-to uas_multirotor_bringup`.', 'advanced'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', NULL,
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Apache-2.0 declared in local package.xml (<maintainer>Dinesh25s</maintainer>); remote GitHub repo pending publication.',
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
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-multirotor-autonomy-stack' AND t.slug = 'local-prerelease' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-multirotor-autonomy-stack' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-multirotor-autonomy-stack' AND t.slug = 'multirotor' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-multirotor-autonomy-stack' AND t.slug = 'px4' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-multirotor-autonomy-stack' AND t.slug = 'vins' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-multirotor-autonomy-stack' AND t.slug = 'swarm' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-multirotor-autonomy-stack' AND t.slug = 'uas-multirotor' ON CONFLICT DO NOTHING;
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
  'https://sarisarobotics.pages.dev/resources/uas-fixed-wing-autonomy-stack/', NULL, NULL, NULL,
  'Dinesh25s · UAS_Engineering Workspace', 'https://sarisarobotics.pages.dev/aerial-robotics/#uas-engineering',
  'https://sarisarobotics.pages.dev/guides/uas-fixed-wing-dubins-tecs-corridor-autonomy/', NULL, '{"C++","Python","CMake"}'::TEXT[], '{"ROS 2","ArduPilot MAVROS","PX4 uXRCE-DDS","UAS_Common_Core"}'::TEXT[], '{"rclcpp","std_msgs","geometry_msgs","nav_msgs","sensor_msgs"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://sarisarobotics.pages.dev/getting-started/#uas-engineering-suite',
  '{"Gazebo","PX4 SITL"}'::TEXT[], '{"Fixed-Wing Airframes","ArduPilot Plane","PX4 Fixed-Wing"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Pitot airspeed tube","GNSS + IMU","Pixhawk / Cube FCU"}'::TEXT[], 'Local workspace pre-release stack (UAS_Engineering/UAS_Fixed_Wing_Autonomy_Stack); build with `colcon build --symlink-install --packages-up-to uas_fixed_wing_bringup`.', 'advanced'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', NULL,
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Apache-2.0 declared in local package.xml (<maintainer>Dinesh25s</maintainer>); remote GitHub repo pending publication.',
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
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-fixed-wing-autonomy-stack' AND t.slug = 'local-prerelease' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-fixed-wing-autonomy-stack' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-fixed-wing-autonomy-stack' AND t.slug = 'fixed-wing' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-fixed-wing-autonomy-stack' AND t.slug = 'dubins' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-fixed-wing-autonomy-stack' AND t.slug = 'ardupilot' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-fixed-wing-autonomy-stack' AND t.slug = 'px4' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-fixed-wing-autonomy-stack' AND t.slug = 'uas-fixed-wing' ON CONFLICT DO NOTHING;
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
  'https://sarisarobotics.pages.dev/resources/uas-vtol-autonomy-stack/', NULL, NULL, NULL,
  'Dinesh25s · UAS_Engineering Workspace', 'https://sarisarobotics.pages.dev/aerial-robotics/#uas-engineering',
  'https://sarisarobotics.pages.dev/guides/uas-vtol-transition-manager-safety-envelope/', NULL, '{"C++","Python","CMake"}'::TEXT[], '{"ROS 2","PX4 uXRCE-DDS","ArduPilot MAVROS","UAS_Common_Core"}'::TEXT[], '{"rclcpp","std_msgs","geometry_msgs","nav_msgs","sensor_msgs"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://sarisarobotics.pages.dev/getting-started/#uas-engineering-suite',
  '{"Gazebo","PX4 SITL"}'::TEXT[], '{"QuadPlane VTOL","Tiltrotor","Tailsitter","Pixhawk FCU"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Downward rangefinder + optical flow","Pitot airspeed","Lift + pusher ESCs"}'::TEXT[], 'Local workspace pre-release stack (UAS_Engineering/UAS_Vtol_Autonomy_Stack); build with `colcon build --symlink-install --packages-up-to uas_vtol_bringup`.', 'advanced'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', NULL,
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Apache-2.0 declared in local package.xml (<maintainer>Dinesh25s</maintainer>); remote GitHub repo pending publication.',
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
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-vtol-autonomy-stack' AND t.slug = 'local-prerelease' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-vtol-autonomy-stack' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-vtol-autonomy-stack' AND t.slug = 'vtol' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-vtol-autonomy-stack' AND t.slug = 'quadplane' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-vtol-autonomy-stack' AND t.slug = 'px4' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-vtol-autonomy-stack' AND t.slug = 'ardupilot' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-vtol-autonomy-stack' AND t.slug = 'uas-vtol' ON CONFLICT DO NOTHING;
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
  'https://sarisarobotics.pages.dev/resources/uas-custom-frame-autonomy-stack/', NULL, NULL, NULL,
  'Dinesh25s · UAS_Engineering Workspace', 'https://sarisarobotics.pages.dev/aerial-robotics/#uas-engineering',
  'https://sarisarobotics.pages.dev/guides/uas-custom-frame-control-allocation-sysid/', NULL, '{"C++","Python","CMake"}'::TEXT[], '{"ROS 2","PX4 Control Allocation","ArduPilot Scripting","UAS_Common_Core"}'::TEXT[], '{"rclcpp","std_msgs","geometry_msgs","nav_msgs","sensor_msgs"}'::TEXT[],
  '{"Humble","Jazzy"}'::TEXT[], 'official', 'https://sarisarobotics.pages.dev/getting-started/#uas-engineering-suite',
  '{"Gazebo","PX4 SITL"}'::TEXT[], '{"Coaxial UAVs","Tri-Rotors","Morphing Rigs","Tethered Testbeds"}'::TEXT[], '{"Ubuntu Linux"}'::TEXT[],
  '{"Custom airframe + ESC thrust stand","Tether rig / Pixhawk FCU"}'::TEXT[], 'Local workspace pre-release stack (UAS_Engineering/UAS_Custom_Frame_Autonomy_Stack); build with `colcon build --symlink-install --packages-up-to uas_custom_frame_bringup`.', 'advanced'::public.difficulty_level_enum,
  'Apache License 2.0', 'Apache-2.0', NULL,
  'verified_osi'::public.license_verification_enum, 'single',
  NULL, 'Apache-2.0 declared in local package.xml (<maintainer>Dinesh25s</maintainer>); remote GitHub repo pending publication.',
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
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-custom-frame-autonomy-stack' AND t.slug = 'local-prerelease' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-custom-frame-autonomy-stack' AND t.slug = 'ros2' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-custom-frame-autonomy-stack' AND t.slug = 'custom-frame' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-custom-frame-autonomy-stack' AND t.slug = 'control-allocation' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-custom-frame-autonomy-stack' AND t.slug = 'urdf' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-custom-frame-autonomy-stack' AND t.slug = 'sysid' ON CONFLICT DO NOTHING;
INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = 'uas-custom-frame-autonomy-stack' AND t.slug = 'uas-custom-frame' ON CONFLICT DO NOTHING;

-- Curated Collections
INSERT INTO public.collections (slug, title, subtitle, editorial_intro, target_audience, featured, publication_status) VALUES ('essential-ros2-autonomy-stack', 'Essential ROS 2 Autonomy Stack', 'Production middleware, navigation, manipulation, SLAM, and real-time control packages.', 'Building a modern autonomous robot in ROS 2 requires coordinating deterministic hardware interfaces, localization, path planning, and fault-tolerant task execution. This collection brings together the verified foundational repositories that power production ground robots and mobile manipulators.', 'Robotics software engineers and graduate researchers deploying ROS 2 Humble/Jazzy systems.', TRUE, 'published'::public.publication_status_enum) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, editorial_intro = EXCLUDED.editorial_intro, target_audience = EXCLUDED.target_audience, featured = EXCLUDED.featured;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 0, 'Core middleware distribution specification and DDS abstraction layer.' FROM public.collections c, public.resources r WHERE c.slug = 'essential-ros2-autonomy-stack' AND r.slug = 'ros2' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 1, 'Industry-standard BehaviorTree-driven 2D/3D autonomous navigation stack.' FROM public.collections c, public.resources r WHERE c.slug = 'essential-ros2-autonomy-stack' AND r.slug = 'nav2' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 2, 'Motion planning, kinematics, and collision checking for manipulators.' FROM public.collections c, public.resources r WHERE c.slug = 'essential-ros2-autonomy-stack' AND r.slug = 'moveit-2' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 3, 'Real-time hardware abstraction and controller manager.' FROM public.collections c, public.resources r WHERE c.slug = 'essential-ros2-autonomy-stack' AND r.slug = 'ros2-control' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 4, NULL FROM public.collections c, public.resources r WHERE c.slug = 'essential-ros2-autonomy-stack' AND r.slug = 'robot-localization' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 5, NULL FROM public.collections c, public.resources r WHERE c.slug = 'essential-ros2-autonomy-stack' AND r.slug = 'slam-toolbox' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 6, NULL FROM public.collections c, public.resources r WHERE c.slug = 'essential-ros2-autonomy-stack' AND r.slug = 'behaviortree-cpp' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 7, NULL FROM public.collections c, public.resources r WHERE c.slug = 'essential-ros2-autonomy-stack' AND r.slug = 'rmw-zenoh' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 8, NULL FROM public.collections c, public.resources r WHERE c.slug = 'essential-ros2-autonomy-stack' AND r.slug = 'plotjuggler' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 9, NULL FROM public.collections c, public.resources r WHERE c.slug = 'essential-ros2-autonomy-stack' AND r.slug = 'micro-ros' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 10, NULL FROM public.collections c, public.resources r WHERE c.slug = 'essential-ros2-autonomy-stack' AND r.slug = 'turtlebot-4' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collections (slug, title, subtitle, editorial_intro, target_audience, featured, publication_status) VALUES ('best-open-source-robotics-simulators', 'Best Robotics Simulators & Digital Twins', 'Physics engines, sensor-faithful robot worlds, and GPU-accelerated simulation.', 'Sim-to-real verification prevents costly hardware crashes and accelerates autonomy iteration. We curated the primary open-source and open-core robotics simulators across rigid-body contact dynamics, ROS 2 sensor bridges, and photorealistic GPU environments.', 'Autonomy teams, RL researchers, and UAV/AMR simulation engineers.', TRUE, 'published'::public.publication_status_enum) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, editorial_intro = EXCLUDED.editorial_intro, target_audience = EXCLUDED.target_audience, featured = EXCLUDED.featured;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 0, 'Primary open-source ROS 2 simulator for sensors and multi-robot worlds.' FROM public.collections c, public.resources r WHERE c.slug = 'best-open-source-robotics-simulators' AND r.slug = 'gazebo-sim' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 1, NULL FROM public.collections c, public.resources r WHERE c.slug = 'best-open-source-robotics-simulators' AND r.slug = 'ros-gz' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 2, 'High-precision contact dynamics widely used in legged locomotion and RL.' FROM public.collections c, public.resources r WHERE c.slug = 'best-open-source-robotics-simulators' AND r.slug = 'mujoco' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 3, NULL FROM public.collections c, public.resources r WHERE c.slug = 'best-open-source-robotics-simulators' AND r.slug = 'mujoco-mpc' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 4, NULL FROM public.collections c, public.resources r WHERE c.slug = 'best-open-source-robotics-simulators' AND r.slug = 'brax' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 5, NULL FROM public.collections c, public.resources r WHERE c.slug = 'best-open-source-robotics-simulators' AND r.slug = 'bullet3' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 6, NULL FROM public.collections c, public.resources r WHERE c.slug = 'best-open-source-robotics-simulators' AND r.slug = 'webots' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 7, 'Note: core repo is Apache-2.0 while Omniverse/Kit runtime carries NVIDIA license terms.' FROM public.collections c, public.resources r WHERE c.slug = 'best-open-source-robotics-simulators' AND r.slug = 'nvidia-isaac-sim' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 8, NULL FROM public.collections c, public.resources r WHERE c.slug = 'best-open-source-robotics-simulators' AND r.slug = 'isaac-lab' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 9, NULL FROM public.collections c, public.resources r WHERE c.slug = 'best-open-source-robotics-simulators' AND r.slug = 'genesis-world' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 10, NULL FROM public.collections c, public.resources r WHERE c.slug = 'best-open-source-robotics-simulators' AND r.slug = 'cosys-airsim' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 11, NULL FROM public.collections c, public.resources r WHERE c.slug = 'best-open-source-robotics-simulators' AND r.slug = 'drake' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collections (slug, title, subtitle, editorial_intro, target_audience, featured, publication_status) VALUES ('open-source-uav-software-stack', 'Open-Source UAV & Aerial Autonomy Stack', 'Flight controllers, MAVLink SDKs, ROS bridges, trajectory planners, and aerial datasets.', 'Aerial autonomy spans real-time attitude stabilization on microcontrollers, offboard companion-computer mission logic, visual-inertial state estimation, and agile obstacle avoidance. These verified tools form the backbone of open-source multirotor, fixed-wing, and VTOL development.', 'UAV engineers, flight control developers, and aerial autonomy researchers.', TRUE, 'published'::public.publication_status_enum) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, editorial_intro = EXCLUDED.editorial_intro, target_audience = EXCLUDED.target_audience, featured = EXCLUDED.featured;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 0, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-uav-software-stack' AND r.slug = 'px4-autopilot' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 1, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-uav-software-stack' AND r.slug = 'ardupilot' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 2, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-uav-software-stack' AND r.slug = 'px4-ros-com' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 3, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-uav-software-stack' AND r.slug = 'mrs-uav-system' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 4, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-uav-software-stack' AND r.slug = 'mavsdk' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 5, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-uav-software-stack' AND r.slug = 'mavros' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 6, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-uav-software-stack' AND r.slug = 'ego-planner-v2' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 7, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-uav-software-stack' AND r.slug = 'vins-fusion' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 8, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-uav-software-stack' AND r.slug = 'euroc-mav-dataset' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 9, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-uav-software-stack' AND r.slug = 'px4-documentation' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collections (slug, title, subtitle, editorial_intro, target_audience, featured, publication_status) VALUES ('slam-algorithms-and-vio-implementations', 'SLAM & Visual-Inertial Odometry Implementations', 'Verified localization, mapping, and benchmark datasets for GPS-denied navigation.', 'Reliable state estimation in GPS-denied or feature-sparse environments requires tightly coupled camera, IMU, and LiDAR pipelines. This collection pairs mature open-source VIO/SLAM implementations with the canonical benchmark datasets used to evaluate drift and loop closure.', 'Perception engineers, SLAM researchers, and mobile/aerial autonomy builders.', TRUE, 'published'::public.publication_status_enum) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, editorial_intro = EXCLUDED.editorial_intro, target_audience = EXCLUDED.target_audience, featured = EXCLUDED.featured;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 0, NULL FROM public.collections c, public.resources r WHERE c.slug = 'slam-algorithms-and-vio-implementations' AND r.slug = 'open-vins' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 1, NULL FROM public.collections c, public.resources r WHERE c.slug = 'slam-algorithms-and-vio-implementations' AND r.slug = 'orb-slam3' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 2, NULL FROM public.collections c, public.resources r WHERE c.slug = 'slam-algorithms-and-vio-implementations' AND r.slug = 'vins-fusion' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 3, NULL FROM public.collections c, public.resources r WHERE c.slug = 'slam-algorithms-and-vio-implementations' AND r.slug = 'kiss-icp' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 4, NULL FROM public.collections c, public.resources r WHERE c.slug = 'slam-algorithms-and-vio-implementations' AND r.slug = 'fast-lio' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 5, NULL FROM public.collections c, public.resources r WHERE c.slug = 'slam-algorithms-and-vio-implementations' AND r.slug = 'isaac-ros-visual-slam' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 6, NULL FROM public.collections c, public.resources r WHERE c.slug = 'slam-algorithms-and-vio-implementations' AND r.slug = 'kalibr' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 7, NULL FROM public.collections c, public.resources r WHERE c.slug = 'slam-algorithms-and-vio-implementations' AND r.slug = 'slam-toolbox' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 8, NULL FROM public.collections c, public.resources r WHERE c.slug = 'slam-algorithms-and-vio-implementations' AND r.slug = 'euroc-mav-dataset' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 9, NULL FROM public.collections c, public.resources r WHERE c.slug = 'slam-algorithms-and-vio-implementations' AND r.slug = 'tum-rgbd-dataset' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 10, NULL FROM public.collections c, public.resources r WHERE c.slug = 'slam-algorithms-and-vio-implementations' AND r.slug = 'kitti-vision-benchmark' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collections (slug, title, subtitle, editorial_intro, target_audience, featured, publication_status) VALUES ('computer-vision-and-3d-perception', 'Computer Vision & 3D Point-Cloud Perception', 'Core image processing, point-cloud registration, 3D detection, and camera drivers.', 'Transforming raw RGB, stereo, depth, and 3D LiDAR streams into traversable maps and object poses relies on battle-tested C++ and Python libraries alongside maintained ROS 2 sensor drivers.', 'Perception engineers and embedded vision developers.', FALSE, 'published'::public.publication_status_enum) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, editorial_intro = EXCLUDED.editorial_intro, target_audience = EXCLUDED.target_audience, featured = EXCLUDED.featured;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 0, NULL FROM public.collections c, public.resources r WHERE c.slug = 'computer-vision-and-3d-perception' AND r.slug = 'opencv' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 1, NULL FROM public.collections c, public.resources r WHERE c.slug = 'computer-vision-and-3d-perception' AND r.slug = 'point-cloud-library' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 2, NULL FROM public.collections c, public.resources r WHERE c.slug = 'computer-vision-and-3d-perception' AND r.slug = 'open3d' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 3, NULL FROM public.collections c, public.resources r WHERE c.slug = 'computer-vision-and-3d-perception' AND r.slug = 'mmdetection3d' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 4, NULL FROM public.collections c, public.resources r WHERE c.slug = 'computer-vision-and-3d-perception' AND r.slug = 'foxglove-sdk' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 5, NULL FROM public.collections c, public.resources r WHERE c.slug = 'computer-vision-and-3d-perception' AND r.slug = 'depthai-ros' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 6, NULL FROM public.collections c, public.resources r WHERE c.slug = 'computer-vision-and-3d-perception' AND r.slug = 'ouster-ros' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 7, NULL FROM public.collections c, public.resources r WHERE c.slug = 'computer-vision-and-3d-perception' AND r.slug = 'realsense-ros' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 8, NULL FROM public.collections c, public.resources r WHERE c.slug = 'computer-vision-and-3d-perception' AND r.slug = 'zed-ros2-wrapper' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 9, NULL FROM public.collections c, public.resources r WHERE c.slug = 'computer-vision-and-3d-perception' AND r.slug = 'livox-ros-driver2' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collections (slug, title, subtitle, editorial_intro, target_audience, featured, publication_status) VALUES ('open-source-manipulation-and-robot-ai', 'Open-Source Robotic Arms & Embodied AI', 'Affordable open-hardware manipulators, kinematics, and transformer-based robot policies.', 'Open-source 3D-printed arms combined with standardized imitation-learning frameworks and large multi-embodiment datasets have dramatically lowered the barrier to manipulation research. Explore hardware plans, control stacks, and foundation policy codebases.', 'Manipulation researchers, embodied AI developers, and makers.', TRUE, 'published'::public.publication_status_enum) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, editorial_intro = EXCLUDED.editorial_intro, target_audience = EXCLUDED.target_audience, featured = EXCLUDED.featured;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 0, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-manipulation-and-robot-ai' AND r.slug = 'so-arm100' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 1, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-manipulation-and-robot-ai' AND r.slug = 'lerobot' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 2, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-manipulation-and-robot-ai' AND r.slug = 'openvla' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 3, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-manipulation-and-robot-ai' AND r.slug = 'openpi' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 4, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-manipulation-and-robot-ai' AND r.slug = 'octo-robot-policy' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 5, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-manipulation-and-robot-ai' AND r.slug = 'moveit-2' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 6, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-manipulation-and-robot-ai' AND r.slug = 'ocs2' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 7, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-manipulation-and-robot-ai' AND r.slug = 'open-x-embodiment' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 8, NULL FROM public.collections c, public.resources r WHERE c.slug = 'open-source-manipulation-and-robot-ai' AND r.slug = 'lerobot-pusht' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collections (slug, title, subtitle, editorial_intro, target_audience, featured, publication_status) VALUES ('beginner-robotics-engineering-starter-kit', 'Beginner Robotics Engineering Starter Kit', 'Structured manuals, accessible simulators, and well-documented starter platforms.', 'Starting in robotics can feel overwhelming when tutorials mix outdated ROS 1 code with unverified hardware instructions. Every resource in this starter collection is actively maintained, cleanly documented, and suitable for building a solid engineering foundation.', 'Students, self-learners, and software engineers transitioning into robotics.', TRUE, 'published'::public.publication_status_enum) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, editorial_intro = EXCLUDED.editorial_intro, target_audience = EXCLUDED.target_audience, featured = EXCLUDED.featured;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 0, NULL FROM public.collections c, public.resources r WHERE c.slug = 'beginner-robotics-engineering-starter-kit' AND r.slug = 'ros2-documentation' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 1, NULL FROM public.collections c, public.resources r WHERE c.slug = 'beginner-robotics-engineering-starter-kit' AND r.slug = 'articulated-robotics' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 2, NULL FROM public.collections c, public.resources r WHERE c.slug = 'beginner-robotics-engineering-starter-kit' AND r.slug = 'modern-robotics-textbook' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 3, NULL FROM public.collections c, public.resources r WHERE c.slug = 'beginner-robotics-engineering-starter-kit' AND r.slug = 'dynamixel-sdk' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 4, NULL FROM public.collections c, public.resources r WHERE c.slug = 'beginner-robotics-engineering-starter-kit' AND r.slug = 'imu-tools' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 5, NULL FROM public.collections c, public.resources r WHERE c.slug = 'beginner-robotics-engineering-starter-kit' AND r.slug = 'turtlebot-4' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 6, NULL FROM public.collections c, public.resources r WHERE c.slug = 'beginner-robotics-engineering-starter-kit' AND r.slug = 'linorobot2' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 7, NULL FROM public.collections c, public.resources r WHERE c.slug = 'beginner-robotics-engineering-starter-kit' AND r.slug = 'gazebo-sim' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 8, NULL FROM public.collections c, public.resources r WHERE c.slug = 'beginner-robotics-engineering-starter-kit' AND r.slug = 'nasa-jpl-open-source-rover' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collections (slug, title, subtitle, editorial_intro, target_audience, featured, publication_status) VALUES ('underwater-and-space-robotics-stacks', 'Underwater AUV & Space Robotics Stacks', 'Verified open-source submersibles, underwater acoustic sims, orbital robots, and flight frameworks.', 'Extreme-environment autonomy demands reliable buoyancy/microgravity physics, acoustic or radiation-aware telemetry, and deterministic flight software. This collection unites audited open underwater ROV/AUV stacks alongside NASA-derived space robotics frameworks.', 'Marine robotics engineers, AUV developers, and spaceflight software engineers.', TRUE, 'published'::public.publication_status_enum) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, editorial_intro = EXCLUDED.editorial_intro, target_audience = EXCLUDED.target_audience, featured = EXCLUDED.featured;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 0, 'ROS 2 Humble Nav2 + ArduSub stack with Gazebo Harmonic buoyancy simulation.' FROM public.collections c, public.resources r WHERE c.slug = 'underwater-and-space-robotics-stacks' AND r.slug = 'orca4-bluerov2' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 1, NULL FROM public.collections c, public.resources r WHERE c.slug = 'underwater-and-space-robotics-stacks' AND r.slug = 'blueos' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 2, NULL FROM public.collections c, public.resources r WHERE c.slug = 'underwater-and-space-robotics-stacks' AND r.slug = 'ping-viewer' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 3, NULL FROM public.collections c, public.resources r WHERE c.slug = 'underwater-and-space-robotics-stacks' AND r.slug = 'project-dave-sim' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 4, NULL FROM public.collections c, public.resources r WHERE c.slug = 'underwater-and-space-robotics-stacks' AND r.slug = 'ardupilot' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 5, 'Flight-proven JPL component C++ framework deployed on Mars Ingenuity.' FROM public.collections c, public.resources r WHERE c.slug = 'underwater-and-space-robotics-stacks' AND r.slug = 'nasa-fprime' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 6, NULL FROM public.collections c, public.resources r WHERE c.slug = 'underwater-and-space-robotics-stacks' AND r.slug = 'nasa-astrobee' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 7, NULL FROM public.collections c, public.resources r WHERE c.slug = 'underwater-and-space-robotics-stacks' AND r.slug = 'space-ros' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 8, NULL FROM public.collections c, public.resources r WHERE c.slug = 'underwater-and-space-robotics-stacks' AND r.slug = 'nasa-jpl-open-source-rover' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collections (slug, title, subtitle, editorial_intro, target_audience, featured, publication_status) VALUES ('uas-engineering-autonomy-suite', 'UAS_Engineering 5-Stack ROS 2 Autonomy Suite', 'Modular Apache-2.0 pre-release aerial autonomy workspace spanning Common Core, Multi-Rotor, Fixed-Wing, VTOL, and Custom Frame stacks.', 'Designed around strict downward dependency separation: Robotics_Common_Interfaces feeds UAS_Common_Core (flight bridge, geofence, mission base), which in turn powers dedicated vehicle stacks across quadrotors, fixed-wing corridors, transition VTOLs, and experimental custom airframes.', 'UAV flight software engineers, ROS 2 GNC researchers, and multirotor/VTOL system builders.', TRUE, 'published'::public.publication_status_enum) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, editorial_intro = EXCLUDED.editorial_intro, target_audience = EXCLUDED.target_audience, featured = EXCLUDED.featured;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 0, 'Houses uas_flight_bridge so NED/ENU frame conversions stay strictly outside vehicle planners.' FROM public.collections c, public.resources r WHERE c.slug = 'uas-engineering-autonomy-suite' AND r.slug = 'uas-common-core' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 1, NULL FROM public.collections c, public.resources r WHERE c.slug = 'uas-engineering-autonomy-suite' AND r.slug = 'uas-multirotor-autonomy-stack' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 2, NULL FROM public.collections c, public.resources r WHERE c.slug = 'uas-engineering-autonomy-suite' AND r.slug = 'uas-fixed-wing-autonomy-stack' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 3, 'Includes transition_manager state machine enforcing timeout aborts back to hover.' FROM public.collections c, public.resources r WHERE c.slug = 'uas-engineering-autonomy-suite' AND r.slug = 'uas-vtol-autonomy-stack' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 4, NULL FROM public.collections c, public.resources r WHERE c.slug = 'uas-engineering-autonomy-suite' AND r.slug = 'uas-custom-frame-autonomy-stack' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 5, NULL FROM public.collections c, public.resources r WHERE c.slug = 'uas-engineering-autonomy-suite' AND r.slug = 'px4-autopilot' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 6, NULL FROM public.collections c, public.resources r WHERE c.slug = 'uas-engineering-autonomy-suite' AND r.slug = 'ardupilot' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 7, NULL FROM public.collections c, public.resources r WHERE c.slug = 'uas-engineering-autonomy-suite' AND r.slug = 'px4-ros-com' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 8, NULL FROM public.collections c, public.resources r WHERE c.slug = 'uas-engineering-autonomy-suite' AND r.slug = 'mavsdk' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;
INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, 9, NULL FROM public.collections c, public.resources r WHERE c.slug = 'uas-engineering-autonomy-suite' AND r.slug = 'gazebo-sim' ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;

-- Learning Paths
INSERT INTO public.learning_paths (slug, title, description, target_audience, difficulty_level, estimated_hours, outcomes, featured, publication_status) VALUES ('getting-started-with-ros2', 'Getting Started with ROS 2', 'Master nodes, topics, services, actions, DDS middleware, URDF robot modeling, and tf2 coordinate transforms using modern ROS 2 Jazzy/Humble conventions.', 'Students, C++/Python software engineers entering robotics', 'beginner'::public.difficulty_level_enum, 18, '{"Structure modular ROS 2 workspaces using colcon and ament_cmake/ament_python","Design coordinate frames compliant with REP-103 and REP-105","Author URDF/Xacro robot models and inspect transforms with tf2","Interface real sensors and differential-drive actuators cleanly"}'::TEXT[], TRUE, 'published'::public.publication_status_enum) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;
INSERT INTO public.learning_paths (slug, title, description, target_audience, difficulty_level, estimated_hours, outcomes, featured, publication_status) VALUES ('autonomous-mobile-robotics-with-nav2', 'Learning Autonomous Mobile Robotics', 'Build an end-to-end Autonomous Mobile Robot (AMR) pipeline from wheel odometry and 2D LiDAR mapping to costmaps, behavior trees, and recovery behaviors.', 'ROS 2 developers and ground robotics engineers', 'intermediate'::public.difficulty_level_enum, 24, '{"Configure ros2_control hardware interfaces for differential/Ackermann bases","Build persistent 2D occupancy maps using SLAM Toolbox","Tune Nav2 planner/controller plugins and BehaviorTree.CPP navigation flows","Validate obstacle avoidance in Gazebo prior to physical rollout"}'::TEXT[], TRUE, 'published'::public.publication_status_enum) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;
INSERT INTO public.learning_paths (slug, title, description, target_audience, difficulty_level, estimated_hours, outcomes, featured, publication_status) VALUES ('building-an-autonomous-uav-with-px4', 'Building an Autonomous Drone (PX4 + Companion ROS 2)', 'Understand flight controller architecture, EKF2 state estimation, MAVLink/XRCE-DDS offboard control, SITL Gazebo simulation, and precision safety geofences.', 'Aerial robotics engineers, UAV students, and researchers', 'intermediate'::public.difficulty_level_enum, 28, '{"Distinguish inner-loop flight stabilization from companion-computer offboard autonomy","Integrate PX4 uXRCE-DDS / MAVSDK with ROS 2 NED-to-ENU frame conversions","Run Software-in-the-Loop (SITL) missions in Gazebo before field testing","Design GPS-denied visual-inertial navigation pipelines"}'::TEXT[], TRUE, 'published'::public.publication_status_enum) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;
INSERT INTO public.learning_paths (slug, title, description, target_audience, difficulty_level, estimated_hours, outcomes, featured, publication_status) VALUES ('learning-slam-and-localization', 'Learning SLAM & Sensor Fusion', 'Dive into visual, visual-inertial, and LiDAR SLAM theory, calibration, loop closure, and quantitative benchmarking against EuRoC and TUM RGB-D datasets.', 'Perception engineers and autonomous vehicle researchers', 'advanced'::public.difficulty_level_enum, 30, '{"Calibrate camera intrinsics and camera-IMU extrinsics accurately","Compare filter-based VIO (OpenVINS) against optimization-based SLAM (ORB-SLAM3, VINS-Fusion)","Evaluate Absolute Trajectory Error (ATE) on standard benchmark datasets"}'::TEXT[], TRUE, 'published'::public.publication_status_enum) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;
INSERT INTO public.learning_paths (slug, title, description, target_audience, difficulty_level, estimated_hours, outcomes, featured, publication_status) VALUES ('starting-with-robotic-simulation', 'Starting with Robotic Simulation & Digital Twins', 'Select the right simulator for physics fidelity, sensor emulation, or RL throughput across Gazebo, MuJoCo, Webots, and NVIDIA Isaac Sim.', 'Robotics engineers, simulation leads, and AI researchers', 'beginner'::public.difficulty_level_enum, 16, '{"Match simulation engines to task requirements (contact physics vs sensor realism)","Bridge Gazebo sensor topics into ROS 2 with ros_gz_bridge","Avoid common sim-to-real discrepancies in inertia, friction, and latency"}'::TEXT[], FALSE, 'published'::public.publication_status_enum) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;
INSERT INTO public.learning_paths (slug, title, description, target_audience, difficulty_level, estimated_hours, outcomes, featured, publication_status) VALUES ('ai-and-computer-vision-for-robotics', 'AI & Computer Vision for Robotics', 'Combine 2D/3D perception (OpenCV, PCL, Open3D, MMDetection3D) with modern manipulation policy learning (LeRobot, Octo, Open X-Embodiment).', 'ML engineers entering physical AI and perception teams', 'intermediate'::public.difficulty_level_enum, 22, '{"Process depth clouds and perform ICP registration with Open3D and PCL","Deploy real-time RGB-D and stereo pipelines on Jetson Orin edge compute","Train and evaluate visuomotor policies on open manipulation datasets"}'::TEXT[], TRUE, 'published'::public.publication_status_enum) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;
INSERT INTO public.learning_paths (slug, title, description, target_audience, difficulty_level, estimated_hours, outcomes, featured, publication_status) VALUES ('embodied-ai-and-vla-policies', 'Embodied AI, Imitation Learning & VLA Fine-Tuning', 'Go from bilateral leader-follower teleoperation and LeRobot HDF5/Parquet episodes to fine-tuning Action-Chunking Transformers and Vision-Language-Action policies.', 'Physical AI researchers, ML engineers, and manipulation builders', 'advanced'::public.difficulty_level_enum, 26, '{"Assemble and calibrate low-cost bimanual hardware rigs like SO-ARM100 with Dynamixel SDK","Record synchronized RGB + joint-state trajectories in LeRobot / MCAP datasets","Train and deploy ACT, Diffusion Policy, Octo, and OpenVLA checkpoints smoothly at control rates"}'::TEXT[], TRUE, 'published'::public.publication_status_enum) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;
INSERT INTO public.learning_paths (slug, title, description, target_audience, difficulty_level, estimated_hours, outcomes, featured, publication_status) VALUES ('underwater-and-space-autonomy', 'Underwater AUV & Spaceflight Robotics Track', 'Build marine buoyancy/ArduSub navigation missions with Orca4 in Gazebo Harmonic alongside deterministic NASA F Prime / Space ROS avionics.', 'Marine ROV/AUV engineers and aerospace robotics builders', 'advanced'::public.difficulty_level_enum, 24, '{"Configure ArduSub + MAVROS telemetry over BlueOS and verify Gazebo Harmonic buoyancy","Design 3D underwater waypoints using Orca4 Nav2 plugins","Separate deterministic flight components with NASA JPL F Prime and Space ROS Jazzy"}'::TEXT[], TRUE, 'published'::public.publication_status_enum) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;

-- Engineering Guides
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('ros2-architecture-and-tf2-frames', 'ROS 2 Middleware Architecture & REP-105 Coordinate Frames', 'How DDS QoS profiles, lifecycle nodes, and the map -> odom -> base_link tf2 tree prevent silent synchronization bugs on mobile robots.', '## Why Coordinate Conventions Decide Autonomy Reliability

Most early mobile-robot failures stem not from broken planners, but from mismatched coordinate frames or incompatible DDS Quality-of-Service (QoS) policies.

### ROS 2 Distributions & Support Windows (from ROS Releases)
- **Lyrical Luth (May 22, 2026 – May 2031 LTS):** Current Ubuntu 26.04 LTS baseline; verify per-package availability in `rosdistro` before migrating production stacks.
- **Jazzy Jalisco (May 23, 2024 – May 2029 LTS):** Recommended Ubuntu 24.04 production LTS with full Gazebo Harmonic and MoveIt 2 support.
- **Humble Hawksbill (May 23, 2022 – May 2027 LTS):** Widely deployed Ubuntu 22.04 LTS ending May 2027; plan migrations to Jazzy or Lyrical.
- **Kilted Kaiju (May 2025 – Nov 2026) & Foxy Fitzroy (Ended Jun 2023):** Standard/earlier releases that have reached end-of-life.

### Canonical Ground Robot Frame Chain (REP-103 & REP-105)
- **X-forward, Y-left, Z-up (ENU / right-handed)** for ground robots.
- **`map -> odom`**: Published by global localization or SLAM (e.g., `slam_toolbox` or AMCL). Smoothness is **not** guaranteed here because loop closures correct accumulated drift.
- **`odom -> base_link`**: Published by continuous local odometry (wheel encoders + IMU EKF). Locally smooth and drift-accumulating, never jumping abruptly.
- **`base_link -> sensor_frame`**: Static rigid transforms from URDF/robot_state_publisher.

### QoS Pitfalls Between Sensors and Nav2
- Sensor drivers (cameras, LiDARs) usually publish with `Best Effort` + `Volatile` durability to avoid blocking real-time streams.
- Map servers and static transforms often publish with `Transient Local` durability so late-joining subscribers immediately receive the map.
- Always verify QoS compatibility with `ros2 topic info -v <topic>` when a subscriber connects without receiving messages.', 'middleware'::public.robotics_domain_enum, 'beginner'::public.difficulty_level_enum, 18, (SELECT id FROM public.learning_paths WHERE slug = 'getting-started-with-ros2'), 1, '{"Basic Linux CLI","Python or C++ fundamentals"}'::TEXT[], '{"ros2","ros2-documentation","nav2","slam-toolbox"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-23T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('urdf-and-ros2-control-basics', 'Robot Modeling with URDF/Xacro and ros2_control Hardware Interfaces', 'Structuring clean kinematic chains, inertial parameters, and real-time hardware controllers that work identically in Gazebo and physical hardware.', '## Separating Kinematics from Hardware Drivers

Using `ros2_control` allows the exact same controller YAML (`diff_drive_controller`, `joint_trajectory_controller`) to drive both a simulated Gazebo robot and physical motor drivers.

### Essential Checklist for Production URDFs
1. **Accurate Inertial Tensors**: Never leave placeholder identity matrices on moving links; physics engines become unstable or topple under acceleration.
2. **Collision vs Visual Meshes**: Keep visual meshes detailed if needed, but use primitive cylinders/boxes or convex hulls for collision geometry to keep simulation real-time.
3. **`<ros2_control>` Hardware Tag**: Switch cleanly between `gz_ros2_control/GazeboSimSystem` in simulation and your real hardware plugin on the vehicle.', 'mobile_robotics'::public.robotics_domain_enum, 'beginner'::public.difficulty_level_enum, 22, (SELECT id FROM public.learning_paths WHERE slug = 'getting-started-with-ros2'), 2, '{"ROS 2 workspace setup","REP-103 frame conventions"}'::TEXT[], '{"ros2-control","gazebo-sim","turtlebot-4","articulated-robotics"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-23T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('nav2-costmaps-and-behavior-trees', 'Designing Deterministic Navigation Flows with Nav2 & BehaviorTree.CPP', 'Practical tuning of layered costmaps, MPPI/Regulated Pure Pursuit controllers, and custom recovery subtrees in BehaviorTree.CPP.', '## Inside the Nav2 Execution Loop

Nav2 orchestrates navigation through an XML-defined **BehaviorTree.CPP** graph rather than a rigid finite-state machine.

### Layered Costmaps
- **Static Layer**: Loads occupancy grid from map server.
- **Obstacle / Voxel Layer**: Marks dynamic sensor detections and raytraces free space.
- **Inflation Layer**: Propagates lethal obstacle distance by robot inscribed radius + safety padding.

### Practical Tuning Tips
- Set `robot_radius` or exact `footprint` polygon truthfully; an understated footprint causes corner clipping in doorways.
- Pair **SmacPlanner** (for Ackermann or non-circular footprints) with **Regulated Pure Pursuit** or **MPPI Controller** depending on compute budget.', 'mobile_robotics'::public.robotics_domain_enum, 'intermediate'::public.difficulty_level_enum, 25, (SELECT id FROM public.learning_paths WHERE slug = 'autonomous-mobile-robotics-with-nav2'), 2, '{"tf2 tree verified","2D LiDAR or depth scan topic active"}'::TEXT[], '{"nav2","behaviortree-cpp","slam-toolbox","nav2-documentation"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-23T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('px4-offboard-ros2-architecture', 'PX4 Offboard Control with ROS 2: uXRCE-DDS, MAVSDK & Frame Conversions', 'Bridge PX4 internal uORB topics to ROS 2 over uXRCE-DDS, convert NED/FRD to ENU/FLU safely, and enforce hardware RC override failsafes.', '## The Golden Rule of UAV Offboard Autonomy

The flight controller (PX4 / ArduPilot) owns low-level attitude, rate loops, motor mixing, and EKF failsafes. The companion computer (Jetson Orin / Raspberry Pi) only sends high-level trajectory setpoints or mission commands.

### Coordinate Convention Mismatch (NED vs ENU)
- **PX4 / Aviation**: World frame is **NED** (North-East-Down); body frame is **FRD** (Forward-Right-Down).
- **ROS 2 (REP-103)**: World frame is **ENU** (East-North-Up); body frame is **FLU** (Forward-Left-Up).
- Mixing up sign conventions on Z or Yaw produces immediate climb/flip hazards on takeoff. Always wrap conversions in a tested, unit-verified transform helper and verify in SITL first.

### uXRCE-DDS Topic & Setpoint Contracts
- **`/fmu/in/trajectory_setpoint` (`TrajectorySetpoint.msg`)**: Expects NED `position[3]`, `velocity[3]`, `acceleration[3]`, scalar `yaw` (radians), and `yawspeed` — never attitude quaternions. Direct quaternion orientation control uses `VehicleAttitudeSetpoint` (`/fmu/in/vehicle_attitude_setpoint`).

### Choosing uXRCE-DDS vs MAVSDK vs MAVROS
- **uXRCE-DDS** (`px4_msgs`): Lowest latency native ROS 2 bridge for modern PX4 companion autonomy.
- **MAVSDK**: Clean C++/Python/async API when you don''t need full ROS 2 middleware.
- **MAVROS**: Mature MAVLink-to-ROS bridge supporting both PX4 and ArduPilot.', 'aerial_robotics'::public.robotics_domain_enum, 'intermediate'::public.difficulty_level_enum, 26, (SELECT id FROM public.learning_paths WHERE slug = 'building-an-autonomous-uav-with-px4'), 1, '{"PX4 SITL setup","ROS 2 topics & QoS"}'::TEXT[], '{"px4-autopilot","mavsdk","mavros","px4-documentation"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-23T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('uav-gps-denied-vio-workflow', 'GPS-Denied UAV Navigation: VIO, Local Trajectory Planning & Safety Checks', 'Integrating visual-inertial odometry (OpenVINS / VINS-Fusion) with PX4 EKF2 external vision fusion and B-spline planners like EGO-Planner-v2.', '## Engineering Reliable Indoor / GPS-Denied Flight

Flying without GNSS requires deterministic sensor timestamps and tight state-covariance monitoring.

### Critical Pipeline Stages
1. **Hardware Timestamp Sync**: Use hardware trigger/strobe between global-shutter stereo cameras and the IMU wherever possible; rolling-shutter USB webcams fail under aggressive drone angular rates.
2. **External Vision Fusion (`EKF2_EV_CTRL`)**: Feed VIO pose/velocity into PX4 EKF2 while checking innovation gates before switching into Position/Offboard mode.
3. **Local Trajectory Replanning**: Use ESDF-free gradient-based B-spline / MINCO planners like **EGO-Planner** and **EGO-Planner-v2** fed by depth cameras to generate dynamically feasible smooth trajectories.', 'aerial_robotics'::public.robotics_domain_enum, 'advanced'::public.difficulty_level_enum, 30, (SELECT id FROM public.learning_paths WHERE slug = 'building-an-autonomous-uav-with-px4'), 2, '{"PX4 offboard architecture","Camera-IMU hardware synchronization"}'::TEXT[], '{"open-vins","vins-fusion","ego-planner-v2","px4-autopilot"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-23T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('vio-and-slam-calibration-checklist', 'Camera-IMU Calibration & Quantitative SLAM Benchmarking Guide', 'Step-by-step field checklist for intrinsics, IMU Allan variance noise parameters, extrinsics, and trajectory error evaluation on EuRoC and TUM.', '## Garbage In, Divergent Estimator Out

Visual-inertial estimators such as **OpenVINS** and **ORB-SLAM3** are sensitive to unmodeled time offsets and inaccurate IMU noise densities.

### Verification Sequence
- **Camera Intrinsics & Distortion**: Capture AprilGrid/chessboard targets spanning every corner and depth plane; check reprojection error < 0.3 px.
- **IMU Noise Characterization**: Record a 2–4 hour static IMU log to extract random walk and bias instability via Allan variance plots.
- **Time-Offset Estimation**: Enable online temporal offset estimation (`td`) if hardware sync is absent.
- **Benchmarking**: Validate estimator builds on public sequences (**EuRoC MAV** MH_01–MH_05) before trusting your own robot calibration.', 'ai_perception'::public.robotics_domain_enum, 'advanced'::public.difficulty_level_enum, 24, (SELECT id FROM public.learning_paths WHERE slug = 'learning-slam-and-localization'), 1, '{"OpenCV or Kalibr basics","ROS bag recording"}'::TEXT[], '{"open-vins","orb-slam3","euroc-mav-dataset","tum-rgbd-dataset"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-23T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('choosing-a-robotics-simulator', 'Selecting a Robotics Simulator: Gazebo vs MuJoCo vs Webots vs Isaac Sim', 'An objective engineering comparison across rigid-body contact accuracy, GPU RL throughput, ROS 2 integration, licensing, and hardware needs.', '## Match Simulator Strengths to Your Engineering Bottleneck

No single simulator wins every workload. Choosing the wrong one wastes months on plugin maintenance or unstable contact forces.

### Decision Matrix
- **Gazebo (`gz-sim`)**: Best default for ROS 2 mobile robots, multi-sensor emulation (LiDAR, RGB-D, IMU), and PX4/ArduPilot SITL. Apache-2.0.
- **MuJoCo**: Gold standard for fast, numerically stable articulated contact physics, dexterous manipulation, and legged RL. Apache-2.0.
- **Webots**: Polished batteries-included desktop robotics simulator with strong built-in robot models and cross-platform support. Apache-2.0.
- **NVIDIA Isaac Sim**: High-throughput RTX photorealistic perception & GPU-parallel RL via Isaac Lab; requires NVIDIA RTX GPU and careful review of Omniverse runtime license terms.', 'simulation'::public.robotics_domain_enum, 'beginner'::public.difficulty_level_enum, 15, (SELECT id FROM public.learning_paths WHERE slug = 'starting-with-robotic-simulation'), 1, '{"Basic understanding of URDF/SDF"}'::TEXT[], '{"gazebo-sim","mujoco","webots","nvidia-isaac-sim"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-23T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('3d-point-cloud-perception-pipeline', '3D Point-Cloud Perception: Registration, Ground Segmentation & Edge Deployment', 'Building real-time 3D LiDAR and RGB-D filtering, voxel downsampling, ICP registration, and object detection using Open3D, PCL, and ROS 2.', '## Structuring Low-Latency 3D Perception

Raw RGB-D sensors and 3D LiDARs emit hundreds of thousands of points per second. Running naive nearest-neighbor queries on un-filtered clouds breaks real-time control budgets.

### Standard Processing Stages
1. **PassThrough / Frustum Crop**: Discard points outside the robot workspace or sensor blind-zone immediately.
2. **Voxel Grid Downsampling**: Normalize spatial density before normal estimation or registration.
3. **Ground Plane Removal**: Segment traversable floor vs obstacles using RANSAC or sloped terrain grids.
4. **Registration & Tracking**: Use Open3D or PCL point-to-plane ICP / NDT for scan matching and pose refinement.', 'ai_perception'::public.robotics_domain_enum, 'intermediate'::public.difficulty_level_enum, 20, (SELECT id FROM public.learning_paths WHERE slug = 'ai-and-computer-vision-for-robotics'), 1, '{"Python or C++","Linear algebra / SE(3) transforms"}'::TEXT[], '{"open3d","point-cloud-library","mmdetection3d","realsense-ros","livox-ros-driver2"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-23T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('differential-drive-kinematics-and-ekf', 'Differential-Drive Kinematics, Odometry & EKF State Fusion', 'Calibrate wheel radius and baseline track width, avoid angular covariance drift, and fuse IMU yaw rates cleanly using robot_localization.', '## Eliminating Wheel Slip From Local Odometry

Pure wheel-encoder dead reckoning quickly diverges whenever an AMR crosses door thresholds or turns in place. Pairing encoder linear velocity with filtered MEMS IMU yaw rate solves short-horizon drift.

### EKF Configuration Matrix (`robot_localization`)
- Fuse `odom0` linear velocity `vx` and leave angular `vyaw` disabled if tires slip heavily on polished floors.
- Fuse `imu0` angular velocity `vyaw` (`Sensor` frame ENU) and check sign orientation against REP-103.
- Validate wheelbase limits and generate controller YAML inside the **SARISA Workbench Diff-Drive Kinematics** instrument.', 'mobile_robotics'::public.robotics_domain_enum, 'intermediate'::public.difficulty_level_enum, 20, (SELECT id FROM public.learning_paths WHERE slug = 'autonomous-mobile-robotics-with-nav2'), 3, '{"ros2_control diff_drive basics","Linear & angular velocity Twist concepts"}'::TEXT[], '{"robot-localization","imu-tools","ros2-control","nav2","plotjuggler"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-24T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('embodied-ai-vla-training-workflow', 'Embodied AI & VLA Workflow: Teleop, Episode Curation & Real-Time Rollout', 'Structure leader-follower teleoperation data collection, normalization statistics, GPU fine-tuning, and closed-loop 20-50 Hz inference latency budgets.', '## From Raw Teleoperation Episodes to Reliable Manipulation

Modern visuomotor policies (ACT, Diffusion Policy, Octo, OpenVLA) fail most often due to mismatched camera white balance, missing idle-step trimming, or inference latency exceeding the control period.

### Production Data & Inference Checklist
1. **Camera + Proprioception Synchronization**: Align RGB timestamps with joint position reads within < 10 ms jitter.
2. **Action Chunking**: Predict horizons of 8-50 actions per forward pass with temporal ensembling to smooth jittery VLM token decoding.
3. **Simulation Verification**: Stress-test out-of-distribution object poses inside MuJoCo or Isaac Lab before physical hardware runs.', 'ai_perception'::public.robotics_domain_enum, 'advanced'::public.difficulty_level_enum, 28, (SELECT id FROM public.learning_paths WHERE slug = 'embodied-ai-and-vla-policies'), 1, '{"PyTorch fundamentals","Robot joint state control or LeRobot basics"}'::TEXT[], '{"lerobot","openvla","openpi","so-arm100","dynamixel-sdk"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-24T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('px4-ros2-gazebo-sitl-reproducible-workflow', 'PX4 + Gazebo + ROS 2 uXRCE-DDS Reproducible SITL Workflow', 'Step-by-step reproducible container/host workflow launching current PX4 Gazebo SITL (v1.15+ through v1.18), MicroXRCEAgent, and offboard ROS 2 trajectory nodes with telemetry verification.', '## Deterministic PX4 Offboard Bringup

Reproducible flight autonomy starts with locking exact simulator physics, DDS agent ports, and frame transforms before touching real brushless motors.

### 1. Start PX4 SITL + MicroXRCEAgent
```bash
# Terminal 1: Launch PX4 Gazebo X500 Quadrotor SITL
cd ~/PX4-Autopilot && make px4_sitl gz_x500

# Terminal 2: Start uXRCE-DDS Agent bridging uORB <-> ROS 2 DDS
MicroXRCEAgent udp4 -p 8888
```

### 2. Verify Topics & Send ENU/NED Offboard Heartbeat
- Check active PX4 topics: `ros2 topic list | grep /fmu`
- Confirm thrust margin and endurance budget in **SARISA Workbench UAV Thrust & Flight** and verify NED↔ENU frame signs with `?preset=ned-enu` in **Quaternion Converter**.
- Record every test flight `.ulg` and inspect attitude tracking in **PlotJuggler**.', 'aerial_robotics'::public.robotics_domain_enum, 'intermediate'::public.difficulty_level_enum, 25, (SELECT id FROM public.learning_paths WHERE slug = 'building-an-autonomous-uav-with-px4'), 2, '{"ROS 2 Humble or Jazzy","Docker / Ubuntu 22.04+"}'::TEXT[], '{"px4-autopilot","px4-ros-com","gazebo-sim","plotjuggler"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-25T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('ros2-nav2-gazebo-reproducible-simulation', 'Reproducible Nav2 + Gazebo (ros_gz) + SLAM Simulation Pipeline', 'Set up repeatable simulation-in-the-loop (SITL) mobile robotics testing with Gazebo Harmonic/Jazzy, ros_gz bridges, slam_toolbox, and Nav2 action verification.', '## Repeatable Navigation Regression Testing

Every change to a local planner or costmap parameter should be tested against fixed simulated worlds before warehouse deployment.

### Reproducible Bringup Sequence
```bash
# Bridge /clock, /scan, /odom, and /cmd_vel via ros_gz
ros2 launch nav2_bringup tb4_simulation_launch.py headless:=False
```

### Engineering Verification Checklist
1. Confirm `use_sim_time: true` across every ROS 2 node (`ros2 param get /bt_navigator use_sim_time`).
2. Match URDF `wheel_radius` and `wheel_separation` exactly with generated **Diff-Drive Kinematics** YAML.
3. Verify `odom -> base_link` smoothness during fast in-place turns before grading full waypoint navigation.', 'mobile_robotics'::public.robotics_domain_enum, 'intermediate'::public.difficulty_level_enum, 22, (SELECT id FROM public.learning_paths WHERE slug = 'autonomous-mobile-robotics-with-nav2'), 4, '{"ROS 2 Jazzy or Humble","Nav2 costmap basics"}'::TEXT[], '{"nav2","ros-gz","gazebo-sim","slam-toolbox","robot-localization"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-25T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('isaac-mujoco-sim-to-real-workflow', 'Reproducible MuJoCo & Isaac Lab Manipulation Policy Sim-to-Real Workflow', 'Bridge URDF/MJCF assets, contact friction randomization, control-frequency alignment, and policy evaluation checkpoints cleanly from GPU simulation to hardware.', '## Closing the Manipulation Sim-to-Real Gap

Policies trained purely inside an uncalibrated simulator fail on physical hardware when joint damping, camera latency, or link inertias diverge.

### Mandatory Reproducibility Checks
1. **Inertial Sanity**: Compute solid primitive tensors cleanly in **Workbench URDF Inertia** rather than accepting CAD default `1e-6` diagonals.
2. **Control Period Locking**: Match simulated rollout step intervals (`dt = 0.02s` / 50 Hz) to real actuator servo bus polling rates (`DynamixelSDK` SyncRead/Write).
3. **Cross-Engine Verification**: Export MJCF assets from **MuJoCo Menagerie** to compare Isaac Lab training runs against MuJoCo CPU ground-truth physics before bench deployment.', 'simulation'::public.robotics_domain_enum, 'advanced'::public.difficulty_level_enum, 26, (SELECT id FROM public.learning_paths WHERE slug = 'embodied-ai-and-vla-policies'), 2, '{"Python 3.10+","MuJoCo or Isaac Lab environment"}'::TEXT[], '{"mujoco","isaac-lab","brax","lerobot","so-arm100"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-25T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('uas-common-core-ned-enu-bridge-architecture', 'UAS_Common_Core: Isolating PX4/ArduPilot NED Frames Behind uas_flight_bridge', 'How the shared UAS_Engineering core repository enforces strict NED/FRD to ENU/FLU conversions, 120m geofences, 25% battery RTL triggers, and 2.0s link-loss timeouts.', '## Why Every Vehicle Stack Starts From UAS_Common_Core

Mixing aerospace **NED / FRD** coordinates from PX4 or ArduPilot directly into ROS 2 planners (**ENU / FLU** per REP-105) is one of the fastest ways to cause inverted-axis takeoffs on field hardware. **`UAS_Common_Core`** fixes this at the architecture boundary.

### Strictly Separated Core Modules
1. **`uas_flight_bridge/`**: The single authorized adapter translating PX4 (`Micro XRCE-DDS` / `px4_msgs` / `MAVSDK`) and ArduPilot (`MAVROS` / native DDS) topics cleanly into `map -> odom -> base_link` ENU/FLU frames with REP-103 SI units.
2. **`uas_safety_manager/`**: Enforces geofence ceilings (`max_altitude_m: 120.0`, `max_radius_m: 500.0`), monitors companion heartbeat deadlines (`telemetry_timeout_s: 2.0`), and arbitrates automatic RTL (`25.0%`) and Land (`15.0%`) battery triggers.
3. **`uas_mission_core/`**: Reusable waypoint and corridor state machine shared downwards across multi-rotor, fixed-wing, VTOL, and custom airframes.

### Reproducible Colcon Build & Validation
```bash
source /opt/ros/humble/setup.bash
rosdep install --from-paths src --ignore-src -r -y
colcon build --symlink-install --packages-up-to uas_common_bringup
source install/setup.bash
```

Verify every yaw/pitch/roll transformation matrix first inside **SARISA Workbench NED ↔ ENU Converter** before testing against PX4 SITL or ArduPilot `sim_vehicle.py`.', 'aerial_robotics'::public.robotics_domain_enum, 'intermediate'::public.difficulty_level_enum, 18, (SELECT id FROM public.learning_paths WHERE slug = 'building-an-autonomous-uav-with-px4'), 4, '{"ROS 2 Humble or Jazzy","PX4 Micro XRCE-DDS or ArduPilot MAVROS fundamentals"}'::TEXT[], '{"uas-common-core","px4-autopilot","ardupilot","px4-ros-com","mavsdk","mavros"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-26T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('uas-multirotor-gnss-denied-and-swarm-roadmap', 'UAS_Multi_Rotor Autonomy: From Offboard Hover to VINS, DSMAC & Swarms', 'Deep breakdown of uas_multirotor_bringup, obstacle-clearance defaults, and the 4 planned multi-rotor autonomy tracks (VINS, DSMAC, Decentralized Swarm, and High-Speed Intercept).', '## Core Multi-Rotor Stack (`uas_multirotor_bringup`)

Built on top of `UAS_Common_Core`, **`UAS_Multi_Rotor_Autonomy_Stack`** targets `quad_x`, `hex_x`, and `octo_x` rotorcraft running conservative operational envelope limits (`8.0 m/s` cruise, `3.0 m/s` ascent, `1.5 m` minimum obstacle clearance).

### Core Package Slots
- **`perception/`**: Depth, stereo, and 3D LiDAR obstacle fields plus AprilTag landing-pad detection.
- **`localization/`**: EKF, visual-inertial odometry, and LIO fusion nodes feeding `/fmu/in/vehicle_visual_odometry`.
- **`planning/`**: Real-time 3D B-spline / ESDF / RRT* corridor replanners.
- **`control/` & `mission/`**: Offboard trajectory setpoints, precision landing, and failsafe RTL logic.

### 4 Planned Multi-Rotor Autonomy Sub-Tracks
1. **`Vins_Autonomy_Stack`**: Hardware-triggered stereo-IMU visual-inertial odometry tuned against Kalibr extrinsics for indoor and under-canopy GNSS denial.
2. **`Dsmac_Autonomy_Stack`**: Digital Scene Matching Area Correlator aligning nadir optical frames with satellite/DEM priors to arrest long-range dead-reckoning drift.
3. **`Decentralized_Swarm_Autonomy_Stack`**: Leaderless swarm deconfliction exchanging compact trajectory polynomials over `rmw_zenoh_cpp` without DDS multicast floods.
4. **`Kamikazi_Autonomy_Stack`**: High-rate agile intercept guidance and SE(3) body-rate envelope stress tests inside SITL simulation.', 'aerial_robotics'::public.robotics_domain_enum, 'advanced'::public.difficulty_level_enum, 24, (SELECT id FROM public.learning_paths WHERE slug = 'building-an-autonomous-uav-with-px4'), 5, '{"UAS_Common_Core fundamentals","PX4 SITL or EKF2 external vision basics"}'::TEXT[], '{"uas-multirotor-autonomy-stack","uas-common-core","open-vins","vins-fusion","ego-planner-v2","mrs-uav-system"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-26T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('uas-fixed-wing-dubins-tecs-corridor-autonomy', 'UAS_Fixed_Wing Autonomy: Stall Envelopes, Wind Estimation & Dubins L1/TECS Control', 'Architecting ROS 2 fixed-wing autonomy with 11 m/s stall floors, pitot airspeed + wind vector fusion, 45m minimum-turn Dubins paths, and L1/TECS tracking.', '## Respecting Fixed-Wing Non-Holonomic Flight Envelopes

Unlike multirotors, fixed-wing aircraft cannot hover or brake in zero distance. Every companion planner inside **`UAS_Fixed_Wing_Autonomy_Stack`** binds waypoint generation directly to stall airspeed, turn radius, and wind drift.

### Default Envelope & Mission Parameters
- **Airspeed bounds**: Stall floor `11.0 m/s`, nominal cruise `18.0 m/s`, structural max `28.0 m/s`.
- **Dubins constraints**: `min_turn_radius_m: 45.0`, `max_bank_angle_deg: 35.0`, nominal `loiter_radius_m: 60.0`.
- **Approach sequencing**: `6.0 deg` glide slope aligned against online wind-vector estimates from GNSS + pitot static fusion.

### Simulation Verification
Validate crosswind and gust step responses first in **ArduPilot Plane SITL** (`ardupilot_mavros`) or **PX4 `gz_advanced_plane`** before catapult/runway bench launches.', 'aerial_robotics'::public.robotics_domain_enum, 'advanced'::public.difficulty_level_enum, 22, (SELECT id FROM public.learning_paths WHERE slug = NULL), 1, '{"Fixed-wing aerodynamics & TECS basics","ArduPilot Plane or PX4 fixed-wing SITL"}'::TEXT[], '{"uas-fixed-wing-autonomy-stack","uas-common-core","ardupilot","px4-autopilot","mavros"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-26T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('uas-vtol-transition-manager-safety-envelope', 'UAS_Vtol Autonomy: Abort-Safe MC-to-Fixed-Wing Transition State Machines', 'Implementing the transition_manager FSM (MC -> TRANSITION_FW -> FW -> TRANSITION_MC -> LAND), 15 m/s airspeed gates, 20m floor checks, and back-transition aborts.', '## Engineering Safe Quadplane / Tiltrotor Transitions

The highest-risk phase of any hybrid VTOL flight is switching lift authority between hover rotors and aerodynamic wing surfaces. **`UAS_Vtol_Autonomy_Stack`** isolates that state logic inside `transition_manager/`.

### Safe Transition Interlocks (`config/platform.params.yaml`)
1. **Minimum altitude gate**: Block forward transition until climb clears `min_transition_altitude_m: 20.0`.
2. **Airspeed authority handover**: Target `15.0 m/s` pitot-confirmed airspeed before unloading lift motors into fixed-wing cruise (`20.0 m/s`).
3. **Timeout abort recovery**: If transition stalls past `max_transition_duration_s: 12.0`, `abort_to_hover_on_timeout: true` immediately commands safe recovery back to multirotor hover.

Test front and back transitions across headwind, tailwind, and crosswind shear profiles in PX4 SITL (`gz_standard_vtol`) or ArduPilot QuadPlane SITL.', 'aerial_robotics'::public.robotics_domain_enum, 'advanced'::public.difficulty_level_enum, 20, (SELECT id FROM public.learning_paths WHERE slug = NULL), 2, '{"Fixed-wing L1/TECS + Multirotor hover control basics"}'::TEXT[], '{"uas-vtol-autonomy-stack","uas-common-core","px4-autopilot","ardupilot","gazebo-sim"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-26T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;
INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES ('uas-custom-frame-control-allocation-sysid', 'UAS_Custom_Frame Autonomy: Effectiveness Matrices, URDF Inertia & Tethered Sys-ID', 'Deploying coaxial, tri-rotor, morphing, or custom 6-actuator UAV airframes using parametric URDF/SDF inertia tensors, PX4 control allocation, and tethered flight safety clamps.', '## Bringing Unconventional UAS Airframes to First Hover

Experimental coaxial, tri-rotor, morphing, and skewed-rotor frames fail early when CAD mass properties or motor thrust curves do not match flight-controller effectiveness matrices.

### Three-Step Bringing-Up Sequence
1. **Parametric Description (`description/`)**: Check CAD-exported inertia diagonals in **SARISA Workbench URDF Inertia** and confirm symmetry before running Gazebo SDF tests.
2. **Control Allocation (`control_allocation/`)**: Derive thrust-stand calibrated effectiveness matrices for custom mixers and test actuator saturation margins.
3. **Tethered Sys-ID (`test_mode`)**: Lock conservative experimental guards (`max_altitude_m: 10.0`, `max_tilt_deg: 20.0`, `tethered_safety_limits: true`) while running step-response, doublet, and frequency-sweep chirp logging.', 'aerial_robotics'::public.robotics_domain_enum, 'advanced'::public.difficulty_level_enum, 21, (SELECT id FROM public.learning_paths WHERE slug = NULL), 3, '{"URDF/Xacro modeling & PID tuning fundamentals"}'::TEXT[], '{"uas-custom-frame-autonomy-stack","uas-common-core","px4-autopilot","gazebo-sim"}'::TEXT[], 'published'::public.publication_status_enum, '2026-12-26T00:00:00Z') ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;

COMMIT;
