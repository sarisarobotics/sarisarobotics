export interface Quaternion {
  x: number;
  y: number;
  z: number;
  w: number;
}

export interface EulerAngles {
  rollRad: number;
  pitchRad: number;
  yawRad: number;
  rollDeg: number;
  pitchDeg: number;
  yawDeg: number;
  norm: number;
  normalized: Quaternion;
  rotationMatrix: number[][];
}

const RAD_TO_DEG = 180 / Math.PI;
const DEG_TO_RAD = Math.PI / 180;

export function normalizeQuaternion(q: Quaternion): { normalized: Quaternion; norm: number } {
  const norm = Math.hypot(q.x, q.y, q.z, q.w);
  if (norm < 1e-12) {
    return { normalized: { x: 0, y: 0, z: 0, w: 1 }, norm: 0 };
  }
  return {
    normalized: {
      x: q.x / norm,
      y: q.y / norm,
      z: q.z / norm,
      w: q.w / norm
    },
    norm
  };
}

/**
 * Converts a ROS/Hamilton quaternion (x, y, z, w) to intrinsic ZYX (extrinsic XYZ) Euler RPY angles.
 * Matches tf2::Matrix3x3::getRPY convention used across ROS 2 REP-103.
 */
export function quaternionToEuler(input: Quaternion): EulerAngles {
  const { normalized: q, norm } = normalizeQuaternion(input);
  const { x, y, z, w } = q;

  const sinrCosp = 2 * (w * x + y * z);
  const cosrCosp = 1 - 2 * (x * x + y * y);
  const rollRad = Math.atan2(sinrCosp, cosrCosp);

  const sinp = 2 * (w * y - z * x);
  const pitchRad = Math.abs(sinp) >= 1 ? Math.sign(sinp) * (Math.PI / 2) : Math.asin(sinp);

  const sinyCosp = 2 * (w * z + x * y);
  const cosyCosp = 1 - 2 * (y * y + z * z);
  const yawRad = Math.atan2(sinyCosp, cosyCosp);

  const xx = x * x;
  const yy = y * y;
  const zz = z * z;
  const xy = x * y;
  const xz = x * z;
  const yz = y * z;
  const wx = w * x;
  const wy = w * y;
  const wz = w * z;

  const rotationMatrix = [
    [1 - 2 * (yy + zz), 2 * (xy - wz), 2 * (xz + wy)],
    [2 * (xy + wz), 1 - 2 * (xx + zz), 2 * (yz - wx)],
    [2 * (xz - wy), 2 * (yz + wx), 1 - 2 * (xx + yy)]
  ];

  return {
    rollRad,
    pitchRad,
    yawRad,
    rollDeg: rollRad * RAD_TO_DEG,
    pitchDeg: pitchRad * RAD_TO_DEG,
    yawDeg: yawRad * RAD_TO_DEG,
    norm,
    normalized: q,
    rotationMatrix
  };
}

export function eulerDegToQuaternion(rollDeg: number, pitchDeg: number, yawDeg: number): Quaternion {
  const cr = Math.cos((rollDeg * DEG_TO_RAD) * 0.5);
  const sr = Math.sin((rollDeg * DEG_TO_RAD) * 0.5);
  const cp = Math.cos((pitchDeg * DEG_TO_RAD) * 0.5);
  const sp = Math.sin((pitchDeg * DEG_TO_RAD) * 0.5);
  const cy = Math.cos((yawDeg * DEG_TO_RAD) * 0.5);
  const sy = Math.sin((yawDeg * DEG_TO_RAD) * 0.5);

  return {
    w: cr * cp * cy + sr * sp * sy,
    x: sr * cp * cy - cr * sp * sy,
    y: cr * sp * cy + sr * cp * sy,
    z: cr * cp * sy - sr * sp * cy
  };
}

export type InertiaShape = 'box' | 'cylinder' | 'sphere';

export interface InertiaInput {
  shape: InertiaShape;
  massKg: number;
  x?: number;
  y?: number;
  z?: number;
  radius?: number;
  length?: number;
}

export interface InertiaResult {
  ixx: number;
  iyy: number;
  izz: number;
  urdfXml: string;
}

export function computeUrdfInertia(input: InertiaInput): InertiaResult {
  const m = Math.max(0, input.massKg);
  let ixx = 0;
  let iyy = 0;
  let izz = 0;

  if (input.shape === 'box') {
    const x = Math.max(0, input.x ?? 0.4);
    const y = Math.max(0, input.y ?? 0.3);
    const z = Math.max(0, input.z ?? 0.15);
    ixx = (m / 12) * (y * y + z * z);
    iyy = (m / 12) * (x * x + z * z);
    izz = (m / 12) * (x * x + y * y);
  } else if (input.shape === 'cylinder') {
    const r = Math.max(0, input.radius ?? 0.1);
    const l = Math.max(0, input.length ?? 0.25);
    ixx = (m / 12) * (3 * r * r + l * l);
    iyy = ixx;
    izz = 0.5 * m * r * r;
  } else {
    const r = Math.max(0, input.radius ?? 0.12);
    ixx = 0.4 * m * r * r;
    iyy = ixx;
    izz = ixx;
  }

  const fmt = (v: number) => v.toFixed(6);
  const urdfXml = [
    '<inertial>',
    '  <origin xyz="0 0 0" rpy="0 0 0" />',
    `  <mass value="${m.toFixed(4)}" />`,
    `  <inertia ixx="${fmt(ixx)}" ixy="0.0" ixz="0.0" iyy="${fmt(iyy)}" iyz="0.0" izz="${fmt(izz)}" />`,
    '</inertial>'
  ].join('\n');

  return { ixx, iyy, izz, urdfXml };
}

export interface BandwidthInput {
  mode: 'camera' | 'lidar';
  width?: number;
  height?: number;
  fps?: number;
  bytesPerPixel?: number;
  lidarPointsPerSec?: number;
  bytesPerPoint?: number;
}

export interface BandwidthResult {
  bytesPerSec: number;
  megabitsPerSec: number;
  megabytesPerSec: number;
  gbPerMinute: number;
  gbPerHour: number;
}

export function estimateSensorBandwidth(input: BandwidthInput): BandwidthResult {
  let bytesPerSec = 0;
  if (input.mode === 'camera') {
    const w = Math.max(0, input.width ?? 1280);
    const h = Math.max(0, input.height ?? 720);
    const fps = Math.max(0, input.fps ?? 30);
    const bpp = Math.max(1, input.bytesPerPixel ?? 3);
    bytesPerSec = w * h * fps * bpp;
  } else {
    const pts = Math.max(0, input.lidarPointsPerSec ?? 1_310_720);
    const bpp = Math.max(4, input.bytesPerPoint ?? 16);
    bytesPerSec = pts * bpp;
  }

  const megabytesPerSec = bytesPerSec / 1e6;
  const megabitsPerSec = (bytesPerSec * 8) / 1e6;
  const gbPerMinute = (bytesPerSec * 60) / 1e9;
  const gbPerHour = (bytesPerSec * 3600) / 1e9;

  return {
    bytesPerSec,
    megabitsPerSec,
    megabytesPerSec,
    gbPerMinute,
    gbPerHour
  };
}

export interface DiffDriveInput {
  wheelRadiusM: number;
  trackWidthM: number;
  maxWheelRpm: number;
  targetLinearMs: number;
  targetAngularRadS: number;
}

export interface DiffDriveResult {
  wheelCircumferenceM: number;
  maxWheelRadS: number;
  maxLinearMs: number;
  maxAngularRadS: number;
  maxAngularDegS: number;
  leftWheelRpm: number;
  rightWheelRpm: number;
  wheelSaturationPct: number;
  ros2ControllerYaml: string;
}

/**
 * Computes forward speed limits and inverse Twist->wheel RPM kinematics
 * for standard two-wheel differential-drive mobile robots (REP-103 base_link).
 */
export function computeDiffDriveKinematics(input: DiffDriveInput): DiffDriveResult {
  const r = Math.max(0.005, input.wheelRadiusM);
  const L = Math.max(0.02, input.trackWidthM);
  const maxRpm = Math.max(1, input.maxWheelRpm);

  const wheelCircumferenceM = 2 * Math.PI * r;
  const maxWheelRadS = (maxRpm * 2 * Math.PI) / 60;
  const maxLinearMs = maxWheelRadS * r;
  const maxAngularRadS = (2 * maxLinearMs) / L;
  const maxAngularDegS = maxAngularRadS * RAD_TO_DEG;

  const vLeftMs = input.targetLinearMs - 0.5 * input.targetAngularRadS * L;
  const vRightMs = input.targetLinearMs + 0.5 * input.targetAngularRadS * L;
  const leftWheelRpm = ((vLeftMs / r) * 60) / (2 * Math.PI);
  const rightWheelRpm = ((vRightMs / r) * 60) / (2 * Math.PI);
  const peakReqRpm = Math.max(Math.abs(leftWheelRpm), Math.abs(rightWheelRpm));
  const wheelSaturationPct = (peakReqRpm / maxRpm) * 100;

  const ros2ControllerYaml = [
    'diff_drive_base_controller:',
    '  ros__parameters:',
    `    wheel_radius: ${r.toFixed(4)}`,
    `    wheel_separation: ${L.toFixed(4)}`,
    '    publish_rate: 50.0',
    '    odom_frame_id: odom',
    '    base_frame_id: base_link',
    '    linear.x.max_velocity: ' + maxLinearMs.toFixed(3),
    '    angular.z.max_velocity: ' + maxAngularRadS.toFixed(3)
  ].join('\n');

  return {
    wheelCircumferenceM,
    maxWheelRadS,
    maxLinearMs,
    maxAngularRadS,
    maxAngularDegS,
    leftWheelRpm,
    rightWheelRpm,
    wheelSaturationPct,
    ros2ControllerYaml
  };
}

export interface UavFlightInput {
  auwKg: number;
  rotorCount: number;
  maxThrustPerRotorKg: number;
  batteryWh: number;
  hoverPowerW: number;
  avionicsW: number;
  usableFraction?: number;
}

export interface UavFlightResult {
  totalMaxThrustKg: number;
  thrustToWeight: number;
  estimatedHoverThrottlePct: number;
  maxAgilePayloadKg: number;
  totalHoverDrawW: number;
  usableEnergyWh: number;
  estimatedHoverMinutes: number;
  regime: 'underpowered' | 'endurance_cruise' | 'agile_autonomous' | 'acro_high_tw';
}

/**
 * Estimates multirotor Thrust-to-Weight margin, 2.0:1 agile payload headroom,
 * and usable battery hover endurance without exceeding safe LiPo DoD.
 */
export function estimateUavFlight(input: UavFlightInput): UavFlightResult {
  const mass = Math.max(0.05, input.auwKg);
  const rotors = Math.max(1, Math.round(input.rotorCount));
  const thrustEach = Math.max(0.05, input.maxThrustPerRotorKg);
  const wh = Math.max(1, input.batteryWh);
  const hoverDraw = Math.max(5, input.hoverPowerW) + Math.max(0, input.avionicsW);
  const usable = Math.min(0.95, Math.max(0.5, input.usableFraction ?? 0.8));

  const totalMaxThrustKg = rotors * thrustEach;
  const thrustToWeight = totalMaxThrustKg / mass;
  const estimatedHoverThrottlePct =
    thrustToWeight >= 1 ? Math.min(100, Math.sqrt(1 / thrustToWeight) * 100) : 100;
  const maxAgilePayloadKg = Math.max(0, totalMaxThrustKg / 2 - mass);
  const usableEnergyWh = wh * usable;
  const estimatedHoverMinutes = (usableEnergyWh / hoverDraw) * 60;

  let regime: UavFlightResult['regime'] = 'agile_autonomous';
  if (thrustToWeight < 1.6) regime = 'underpowered';
  else if (thrustToWeight < 2.2) regime = 'endurance_cruise';
  else if (thrustToWeight >= 3.2) regime = 'acro_high_tw';

  return {
    totalMaxThrustKg,
    thrustToWeight,
    estimatedHoverThrottlePct,
    maxAgilePayloadKg,
    totalHoverDrawW: hoverDraw,
    usableEnergyWh,
    estimatedHoverMinutes,
    regime
  };
}

export interface RoboticsCardYamlInput {
  owner: string;
  repo: string;
  title: string;
  domain: string;
  license: string;
  distros: string;
  simulators: string;
  sourceUrl: string;
}

export function generateWorkbenchCardYaml(input: RoboticsCardYamlInput): string {
  const escYaml = (v: string) => (v || '').replace(/"/g, '\\"').trim();
  const listBlock = (raw: string, fallback: string) => {
    const items = (raw || '')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    return (items.length > 0 ? items : [fallback]).map((v) => `  - "${escYaml(v)}"`).join('\n');
  };

  const owner = escYaml(input.owner) || 'upstream';
  const repo = escYaml(input.repo) || 'robotics-stack';

  return [
    '---',
    `hub_id: "${owner}/${repo}"`,
    `title: "${escYaml(input.title) || repo}"`,
    `primary_domain: "${escYaml(input.domain) || 'Robotics'}"`,
    `license_spdx: "${escYaml(input.license) || 'Not verified'}"`,
    'ros_distributions:',
    listBlock(input.distros, 'Humble'),
    'simulators:',
    listBlock(input.simulators, 'Gazebo'),
    `source_url: "${escYaml(input.sourceUrl)}"`,
    'schema: "sarisa-robotics-card/v1"',
    '---'
  ].join('\n');
}

export type TfTreePresetKey = 'mobile_amr' | 'aerial_px4' | 'manipulator_arm' | 'auv_bluerov2';

export interface TfTreeEdge {
  id: string;
  parent: string;
  child: string;
  relation: 'dynamic' | 'static';
  rateHz?: number;
  note: string;
}

export interface TfTreeResult {
  preset: TfTreePresetKey;
  title: string;
  convention: string;
  edges: TfTreeEdge[];
  staticTransformCli: string;
}

/**
 * Generates standard ROS 2 REP-103/105 TF2 transform hierarchies and ready-to-run
 * tf2_ros static_transform_publisher CLI commands for sensor extrinsics.
 */
export function generateTfTreePreset(
  preset: TfTreePresetKey,
  sensorChildFrame = 'laser_link',
  offsetX = 0.15,
  offsetZ = 0.22,
  yawDeg = 0
): TfTreeResult {
  const safeChild = (sensorChildFrame || 'sensor_link').replace(/[^a-zA-Z0-9_/-]/g, '') || 'sensor_link';
  const x = Number.isFinite(offsetX) ? offsetX : 0;
  const z = Number.isFinite(offsetZ) ? offsetZ : 0;
  const yawRad = ((Number.isFinite(yawDeg) ? yawDeg : 0) * Math.PI) / 180;

  if (preset === 'aerial_px4') {
    return {
      preset,
      title: 'PX4 uXRCE-DDS + Companion VIO Tree',
      convention: 'ROS 2 ENU (map/odom) <-> PX4 NED/FRD body bridge',
      edges: [
        { id: 'e1', parent: 'map', child: 'odom', relation: 'dynamic', rateHz: 10, note: 'VIO loop closure / GPS fusion offset' },
        { id: 'e2', parent: 'odom', child: 'base_link', relation: 'dynamic', rateHz: 100, note: 'PX4 EKF2 odometry aligned to FLU/ENU' },
        { id: 'e3', parent: 'base_link', child: 'imu_link', relation: 'static', note: 'Mounted Pixhawk IMU center' },
        { id: 'e4', parent: 'base_link', child: safeChild, relation: 'static', note: 'Stereo VIO / depth sensor extrinsic' }
      ],
      staticTransformCli: `ros2 run tf2_ros static_transform_publisher --x ${x.toFixed(3)} --y 0.000 --z ${z.toFixed(3)} --roll 0.000 --pitch 0.000 --yaw ${yawRad.toFixed(4)} --frame-id base_link --child-frame-id ${safeChild}`
    };
  }

  if (preset === 'manipulator_arm') {
    return {
      preset,
      title: '6-DOF MoveIt 2 & Eye-in-Hand Manipulator Tree',
      convention: 'REP-103 Right-Handed URDF Kinematic Chain',
      edges: [
        { id: 'e1', parent: 'world', child: 'base_link', relation: 'static', note: 'Fixed table / pedestal mount' },
        { id: 'e2', parent: 'base_link', child: 'link_1..6', relation: 'dynamic', rateHz: 250, note: 'robot_state_publisher from /joint_states' },
        { id: 'e3', parent: 'link_1..6', child: 'tool0', relation: 'static', note: 'End-effector TCP mounting flange' },
        { id: 'e4', parent: 'tool0', child: safeChild, relation: 'static', note: 'Wrist camera extrinsic calibration' }
      ],
      staticTransformCli: `ros2 run tf2_ros static_transform_publisher --x ${x.toFixed(3)} --y 0.000 --z ${z.toFixed(3)} --roll 0.000 --pitch 0.000 --yaw ${yawRad.toFixed(4)} --frame-id tool0 --child-frame-id ${safeChild}`
    };
  }

  if (preset === 'auv_bluerov2') {
    return {
      preset,
      title: 'Orca4 / BlueROV2 Marine AUV Tree',
      convention: 'REP-105 ENU Surface Frame + Subsea Barometer/IMU',
      edges: [
        { id: 'e1', parent: 'map', child: 'odom', relation: 'dynamic', rateHz: 10, note: 'Seafloor visual slam / USBL drift correction' },
        { id: 'e2', parent: 'odom', child: 'base_link', relation: 'dynamic', rateHz: 50, note: 'ArduSub EKF depth + IMU attitude' },
        { id: 'e3', parent: 'base_link', child: 'base_footprint', relation: 'static', note: 'Hydrodynamic planing projection' },
        { id: 'e4', parent: 'base_link', child: safeChild, relation: 'static', note: 'Down-facing camera or Ping360 sonar' }
      ],
      staticTransformCli: `ros2 run tf2_ros static_transform_publisher --x ${x.toFixed(3)} --y 0.000 --z ${z.toFixed(3)} --roll 0.000 --pitch 0.000 --yaw ${yawRad.toFixed(4)} --frame-id base_link --child-frame-id ${safeChild}`
    };
  }

  return {
    preset: 'mobile_amr',
    title: 'Nav2 Ground Mobile Robot Tree (REP-105)',
    convention: 'map -> odom -> base_link (X Forward, Y Left, Z Up ENU)',
    edges: [
      { id: 'e1', parent: 'map', child: 'odom', relation: 'dynamic', rateHz: 5, note: 'slam_toolbox / AMCL global correction (jumps allowed)' },
      { id: 'e2', parent: 'odom', child: 'base_link', relation: 'dynamic', rateHz: 50, note: 'EKF wheel + IMU continuous local odometry' },
      { id: 'e3', parent: 'base_link', child: 'base_footprint', relation: 'static', note: 'Z=0 floor contact projection for Nav2 costmaps' },
      { id: 'e4', parent: 'base_link', child: safeChild, relation: 'static', note: 'Rigid URDF LiDAR / RGB-D mount' }
    ],
    staticTransformCli: `ros2 run tf2_ros static_transform_publisher --x ${x.toFixed(3)} --y 0.000 --z ${z.toFixed(3)} --roll 0.000 --pitch 0.000 --yaw ${yawRad.toFixed(4)} --frame-id base_link --child-frame-id ${safeChild}`
  };
}

export interface Nav2CostmapInput {
  footprintMode: 'circular' | 'rectangular';
  robotRadiusM: number;
  lengthM: number;
  widthM: number;
  inflationRadiusM: number;
  costScalingFactor: number;
  resolutionM: number;
}

export interface Nav2CostmapResult {
  inscribedRadiusM: number;
  circumscribedRadiusM: number;
  paddingMarginM: number;
  cellsAcrossRobot: number;
  isInflationValid: boolean;
  midwayCost0to252: number;
  nav2Yaml: string;
}

/**
 * Computes Nav2 costmap inscribed/circumscribed radii, inflation clearance check,
 * exponential obstacle decay cost, and ready-to-paste nav2_params.yaml config.
 */
export function calculateNav2CostmapParams(input: Nav2CostmapInput): Nav2CostmapResult {
  const safeRes = Math.max(0.01, input.resolutionM || 0.05);
  const safeScale = Math.max(0.1, input.costScalingFactor || 3.0);
  const inflation = Math.max(0.05, input.inflationRadiusM || 0.55);

  const rawRadius = Math.max(0.05, input.robotRadiusM || 0.22);
  const safeL = Math.max(0.05, input.lengthM || 0.6);
  const safeW = Math.max(0.05, input.widthM || 0.45);

  const inscribedRadiusM =
    input.footprintMode === 'circular' ? rawRadius : Math.min(safeL, safeW) / 2;
  const circumscribedRadiusM =
    input.footprintMode === 'circular' ? rawRadius : Math.hypot(safeL / 2, safeW / 2);

  const paddingMarginM = inflation - inscribedRadiusM;
  const isInflationValid = inflation > circumscribedRadiusM + 0.05;
  const cellsAcrossRobot = (inscribedRadiusM * 2) / safeRes;

  const sampleDist = inscribedRadiusM + Math.max(0.02, paddingMarginM / 2);
  const midwayCost0to252 =
    sampleDist <= inflation
      ? Math.round(Math.exp(-1.0 * safeScale * Math.max(0, sampleDist - inscribedRadiusM)) * 252)
      : 0;

  const halfL = (safeL / 2).toFixed(3);
  const halfW = (safeW / 2).toFixed(3);
  const footprintLine =
    input.footprintMode === 'circular'
      ? `robot_radius: ${rawRadius.toFixed(3)}`
      : `footprint: "[[${halfL}, ${halfW}], [${halfL}, -${halfW}], [-${halfL}, -${halfW}], [-${halfL}, ${halfW}]]"`;

  const nav2Yaml = [
    'local_costmap:',
    '  local_costmap:',
    '    ros__parameters:',
    `      resolution: ${safeRes.toFixed(3)}`,
    `      ${footprintLine}`,
    '      plugins: ["voxel_layer", "inflation_layer"]',
    '      inflation_layer:',
    '        plugin: "nav2_costmap_2d::InflationLayer"',
    `        cost_scaling_factor: ${safeScale.toFixed(2)}`,
    `        inflation_radius: ${inflation.toFixed(3)}`
  ].join('\n');

  return {
    inscribedRadiusM,
    circumscribedRadiusM,
    paddingMarginM,
    cellsAcrossRobot,
    isInflationValid,
    midwayCost0to252,
    nav2Yaml
  };
}
