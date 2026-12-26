import type { EngineeringCaseStudy } from '../types/robotics';

export const ENGINEERING_CASE_STUDIES: EngineeringCaseStudy[] = [
  {
    slug: 'px4-offboard-ned-enu-attitude-hazard',
    code: 'CASE-01',
    title: 'Preventing PX4 Offboard Flip-on-Takeoff With UAS_Common_Core Frame Isolation',
    domain: 'aerial_robotics',
    symptom:
      'Companion ROS 2 offboard scripts publish ENU +Z coordinates directly into PX4 NED frames without sign conversion, or confuse TrajectorySetpoint fields (position, velocity, acceleration, yaw, yawspeed) with quaternion attitude targets.',
    root_cause:
      'PX4 and ArduPilot internally operate in aerospace NED (North-East-Down world) and FRD (Forward-Right-Down body), whereas ROS 2 REP-103 standardizes ENU (East-North-Up) and FLU (Forward-Left-Up). Allowing planners to touch raw flight-controller coordinates causes catastrophic takeoff sign inversions.',
    resolution_steps: [
      'Route all companion-to-FCU commands strictly through UAS_Common_Core uas_flight_bridge instead of writing ad-hoc transforms in planners.',
      'Validate target NED <-> ENU quaternion transformations interactively in Workbench Quaternion Converter (?preset=ned-enu).',
      'Enforce >= 5 Hz OffboardControlMode heartbeat streaming in Gazebo SITL before switching offboard mode.',
      'Confirm altitude sign and heading convergence in Gazebo gz_x500 SITL telemetry prior to props-off bench testing.'
    ],
    metrics_verified: 'Grounded in PX4 TrajectorySetpoint.msg contracts and SARISA UAS_Common_Core uas_flight_bridge design.',
    related_resource_slugs: ['uas-common-core', 'px4-autopilot', 'px4-ros-com', 'mavsdk', 'gazebo-sim'],
    workbench_tool_href: '/workbench/?tool=quaternion&preset=ned-enu',
    workbench_tool_label: 'Inspect NED ↔ ENU Quaternions',
    last_verified_at: '2026-12-26T00:00:00Z'
  },
  {
    slug: 'vtol-back-transition-timeout-recovery',
    code: 'CASE-02',
    title: 'Abort-Safe QuadPlane VTOL Transitions Under Crosswind Shear',
    domain: 'aerial_robotics',
    symptom:
      'Autonomous VTOL aircraft stall or lose excessive altitude during hover-to-fixed-wing transition in gusting crosswinds when lift motors shut down prematurely.',
    root_cause:
      'Timer-only transition commands ignore actual pitot airspeed deficits and fail to revert to multicopter hover authority when minimum airspeed gates are missed.',
    resolution_steps: [
      'Enforce climb above min_transition_altitude_m (20.0 m) inside UAS_Vtol_Autonomy_Stack transition_manager before pitching nose down.',
      'Gate lift-motor ramp-down strictly on measured pitot airspeed reaching target_transition_airspeed_mps (15.0 m/s).',
      'Set max_transition_duration_s to 12.0 s with abort_to_hover_on_timeout: true to restore multirotor lift automatically.',
      'Validate front and back transitions in headwind and crosswind Gazebo gz_standard_vtol scenarios.'
    ],
    metrics_verified: 'Verified directly against UAS_Vtol_Autonomy_Stack config/platform.params.yaml safety parameters.',
    related_resource_slugs: ['uas-vtol-autonomy-stack', 'uas-common-core', 'px4-autopilot', 'ardupilot', 'gazebo-sim'],
    workbench_tool_href: '/workbench/?tool=uav',
    workbench_tool_label: 'Verify VTOL Hover Thrust Margin',
    last_verified_at: '2026-12-26T00:00:00Z'
  }
];
