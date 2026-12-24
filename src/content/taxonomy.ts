import type { CategoryRecord } from '../types/robotics';

export const CATEGORIES: CategoryRecord[] = [
  {
    id: 'cat-projects',
    slug: 'projects',
    name: 'Robotics Projects',
    description:
      'Complete open-source robotic platforms spanning mobile robots, autonomous ground vehicles, manipulators, legged, aerial, underwater, agricultural, and space rovers.',
    icon: 'cpu',
    sort_order: 1
  },
  {
    id: 'cat-software',
    slug: 'software',
    name: 'Software & Frameworks',
    description:
      'Core robotics middleware, navigation stacks, motion planning, flight control firmware, behavior trees, and hardware control frameworks.',
    icon: 'layers',
    sort_order: 2
  },
  {
    id: 'cat-simulators',
    slug: 'simulators',
    name: 'Simulation & Digital Twins',
    description:
      'Physics engines, sensor-realistic virtual worlds, hardware-in-the-loop UAV simulators, and photorealistic digital-twin platforms.',
    icon: 'box',
    sort_order: 3
  },
  {
    id: 'cat-ai-perception',
    slug: 'ai-robotics',
    name: 'AI & Robotic Perception',
    description:
      'Computer vision, SLAM, visual-inertial odometry, 3D point-cloud processing, object detection, reinforcement learning, and vision-language-action policies.',
    icon: 'eye',
    sort_order: 4
  },
  {
    id: 'cat-aerial',
    slug: 'aerial-robotics',
    name: 'Aerial Robotics & UAS',
    description:
      'Multirotor, fixed-wing, and VTOL autopilots, MAVLink SDKs, trajectory planners, swarm autonomy, GPS-denied navigation, and drone simulation.',
    icon: 'plane',
    sort_order: 5
  },
  {
    id: 'cat-hardware',
    slug: 'hardware',
    name: 'Hardware & Components',
    description:
      'LiDAR sensors, depth and stereo cameras, IMUs, flight controllers, actuators, and edge compute modules with documented ROS 2 drivers.',
    icon: 'circuit-board',
    sort_order: 6
  },
  {
    id: 'cat-datasets',
    slug: 'datasets',
    name: 'Datasets & Benchmarks',
    description:
      'Curated multimodal SLAM, autonomous driving, UAV visual-inertial, and robot manipulation datasets with attribution and licensing metadata.',
    icon: 'database',
    sort_order: 7
  },
  {
    id: 'cat-research',
    slug: 'research',
    name: 'Research & Implementations',
    description:
      'Peer-reviewed robotics algorithms, open research codebases, transformer robot policies, and benchmark frameworks.',
    icon: 'flask-conical',
    sort_order: 8
  },
  {
    id: 'cat-tutorials',
    slug: 'tutorials',
    name: 'Learning & Guides',
    description:
      'Official documentation, hands-on engineering guides, robotics courses, and structured learning paths from fundamentals to field deployment.',
    icon: 'book-open',
    sort_order: 9
  }
];
