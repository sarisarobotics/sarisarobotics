import type { CuratedCollection } from '../types/robotics';

export const CURATED_COLLECTIONS: CuratedCollection[] = [
  {
    id: 'col-uas-engineering-suite',
    slug: 'uas-engineering-autonomy-suite',
    title: 'SARISA UAS Commercial Autonomy Suite (5 Stacks)',
    subtitle: 'Modular proprietary aerial autonomy stack suite spanning Common Core, Multi-Rotor, Fixed-Wing, VTOL, and Custom Frame platforms.',
    editorial_intro:
      'Engineered around strict downward dependency isolation: UAS_Common_Core handles autopilot frame boundaries, geofence/battery failsafes, and mission sequencing, powering four dedicated airframe stacks for production UAV deployments.',
    target_audience: 'UAV engineering teams, commercial drone OEMs, and GNC flight-software engineers.',
    featured: true,
    publication_status: 'published',
    resource_slugs: [
      'uas-common-core',
      'uas-multirotor-autonomy-stack',
      'uas-fixed-wing-autonomy-stack',
      'uas-vtol-autonomy-stack',
      'uas-custom-frame-autonomy-stack'
    ],
    curator_notes: {
      'uas-common-core': 'Houses uas_flight_bridge so NED/ENU frame conversions stay strictly outside vehicle planners.',
      'uas-vtol-autonomy-stack': 'Includes transition_manager FSM enforcing airspeed gates and timeout aborts back to hover.'
    },
    created_at: '2026-12-26T00:00:00Z',
    updated_at: '2026-12-26T00:00:00Z'
  },
  {
    id: 'col-uav-stack',
    slug: 'open-source-uav-software-stack',
    title: 'Flight Controllers & Companion Integration Prerequisites',
    subtitle: 'Core autopilot firmware targets, ROS 2 middleware, MAVLink bridges, and Gazebo SITL runtimes integrated by SARISA stacks.',
    editorial_intro:
      'SARISA autonomy modules plug directly onto deterministic flight controllers (PX4 and ArduPilot) and ROS 2 DDS transport runtimes. These seven foundational runtime prerequisites cover firmware, simulation, and companion bridges.',
    target_audience: 'Integrators setting up ROS 2 Humble/Jazzy companion computers and Gazebo SITL benches.',
    featured: true,
    publication_status: 'published',
    resource_slugs: [
      'px4-autopilot',
      'ardupilot',
      'ros2',
      'px4-ros-com',
      'mavsdk',
      'mavros',
      'gazebo-sim'
    ],
    curator_notes: {
      'px4-autopilot': 'Target BSD-3-Clause flight controller using Micro XRCE-DDS for native ROS 2 offboard flight.',
      'gazebo-sim': 'Runs gz_x500, gz_advanced_plane, and gz_standard_vtol SIL worlds before hardware bench tests.'
    },
    created_at: '2026-12-20T00:00:00Z',
    updated_at: '2026-12-26T00:00:00Z'
  }
];
