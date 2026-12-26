import type { CategoryRecord } from '../types/robotics';

export const CATEGORIES: CategoryRecord[] = [
  {
    id: 'cat-aerial',
    slug: 'aerial-robotics',
    name: 'SARISA UAS Autonomy Stacks',
    description:
      'Commercial UAV flight software spanning Common Core frame bridges, Multi-Rotor offboard/swarm stacks, Fixed-Wing Dubins/TECS, Hybrid VTOL transitions, and Custom Airframes.',
    icon: 'plane',
    sort_order: 1
  },
  {
    id: 'cat-projects',
    slug: 'projects',
    name: 'Vehicle Flight Stacks',
    description:
      'Complete SARISA aerial vehicle software stacks built atop UAS_Common_Core and verified in Gazebo SITL.',
    icon: 'cpu',
    sort_order: 2
  },
  {
    id: 'cat-software',
    slug: 'software',
    name: 'Flight Bridges & Middleware Targets',
    description:
      'Autopilot firmware targets (PX4, ArduPilot), ROS 2 DDS middleware, and companion MAVLink/uXRCE-DDS integration bridges.',
    icon: 'layers',
    sort_order: 3
  },
  {
    id: 'cat-simulators',
    slug: 'simulators',
    name: 'Aerial SITL & Simulation',
    description:
      'Gazebo Harmonic simulation worlds (gz_x500, gz_advanced_plane, gz_standard_vtol) for deterministic SIL verification.',
    icon: 'box',
    sort_order: 4
  },
  {
    id: 'cat-tutorials',
    slug: 'tutorials',
    name: 'Project Guides & How-To Blogs',
    description:
      'GitHub Pages-style engineering guides explaining what each SARISA UAS stack does and how to build and simulate it safely.',
    icon: 'book-open',
    sort_order: 5
  }
];
