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

export type CompatGoal = 'nav2_amr' | 'px4_sitl' | 'isaac_perception' | 'base_dev';

export interface CompatMatrixRow {
  id: string;
  rosDistro: string;
  ubuntu: string;
  gazebo: string;
  eolLabel: string;
  status: 'recommended' | 'maintenance' | 'eol';
  notes: string;
  baseImage: string;
  rosCodename: string;
  gzPkg: string;
}

export const ROS_COMPAT_MATRIX: CompatMatrixRow[] = [
  {
    id: 'lyrical-2604',
    rosDistro: 'ROS 2 Lyrical Luth',
    ubuntu: 'Ubuntu 26.04 LTS',
    gazebo: 'Gazebo Jetty',
    eolLabel: 'May 2031 (LTS)',
    status: 'recommended',
    notes: 'Latest 5-year LTS; default rmw_zenoh_cpp binary packages available in ros-lyrical.',
    baseImage: 'ros:lyrical-ros-base',
    rosCodename: 'lyrical',
    gzPkg: 'ros-lyrical-ros-gz'
  },
  {
    id: 'jazzy-2404',
    rosDistro: 'ROS 2 Jazzy Jalisco',
    ubuntu: 'Ubuntu 24.04 Noble',
    gazebo: 'Gazebo Harmonic',
    eolLabel: 'May 2029 (LTS)',
    status: 'recommended',
    notes: 'Widest Nav2, MoveIt 2, PX4 uXRCE-DDS, and Isaac Lab binary wheel coverage in 2026.',
    baseImage: 'ros:jazzy-ros-base',
    rosCodename: 'jazzy',
    gzPkg: 'ros-jazzy-ros-gz'
  },
  {
    id: 'humble-2204',
    rosDistro: 'ROS 2 Humble Hawksbill',
    ubuntu: 'Ubuntu 22.04 Jammy',
    gazebo: 'Gazebo Fortress',
    eolLabel: 'May 2027 (LTS)',
    status: 'maintenance',
    notes: 'Approaching May 2027 EOL. Lock dependencies and plan Jazzy / Lyrical migration.',
    baseImage: 'ros:humble-ros-base',
    rosCodename: 'humble',
    gzPkg: 'ros-humble-ros-gz'
  },
  {
    id: 'jetpack7-jazzy',
    rosDistro: 'Jetson Orin · JetPack 7',
    ubuntu: 'Ubuntu 24.04 (L4T R38+)',
    gazebo: 'Gazebo Harmonic / Isaac',
    eolLabel: 'May 2029 (LTS)',
    status: 'recommended',
    notes: 'Current Orin NX/AGX production container target pairing CUDA 13 + ROS 2 Jazzy.',
    baseImage: 'nvcr.io/nvidia/isaac/ros:aarch64-ros2_jazzy_4.0',
    rosCodename: 'jazzy',
    gzPkg: 'ros-jazzy-ros-gz'
  },
  {
    id: 'jetpack6-humble',
    rosDistro: 'Jetson Orin · JetPack 6',
    ubuntu: 'Ubuntu 22.04 (L4T R36)',
    gazebo: 'Gazebo Fortress',
    eolLabel: 'May 2027 (Maintenance)',
    status: 'maintenance',
    notes: 'CUDA & TensorRT locked to L4T R36.x kernel ABI; never run blind apt upgrade on host.',
    baseImage: 'nvcr.io/nvidia/isaac/ros:aarch64-ros2_humble',
    rosCodename: 'humble',
    gzPkg: 'ros-humble-ros-gz'
  },
  {
    id: 'kilted-ionic',
    rosDistro: 'ROS 2 Kilted Kaiju',
    ubuntu: 'Ubuntu 24.04 Noble',
    gazebo: 'Gazebo Ionic',
    eolLabel: 'EOL Nov–Dec 2026',
    status: 'eol',
    notes: 'STS distro reached end-of-life late 2026; migrate workspaces to Jazzy or Lyrical.',
    baseImage: 'ros:kilted-ros-base',
    rosCodename: 'kilted',
    gzPkg: 'ros-kilted-ros-gz'
  },
  {
    id: 'noetic-classic',
    rosDistro: 'ROS 1 Noetic + Gazebo 11',
    ubuntu: 'Ubuntu 20.04 Focal',
    gazebo: 'Gazebo Classic 11',
    eolLabel: 'EOL May 2025 (Dead)',
    status: 'eol',
    notes: 'Security & apt support ended May 2025. Isolate strictly inside legacy containers.',
    baseImage: 'ros:noetic-ros-base',
    rosCodename: 'noetic',
    gzPkg: 'ros-noetic-gazebo-ros-pkgs'
  }
];

export interface CompatRecipeResult {
  row: CompatMatrixRow;
  warnings: string[];
  aptSetup: string;
  dockerfile: string;
}

/**
 * Generates pinned ROS 2 / Jetson Ubuntu compatibility setup commands and Dockerfile.
 */
export function generateCompatDockerfile(targetId: string, goal: CompatGoal): CompatRecipeResult {
  const row = ROS_COMPAT_MATRIX.find((r) => r.id === targetId) ?? ROS_COMPAT_MATRIX[1];
  const warnings: string[] = [];

  if (row.status === 'eol') {
    warnings.push(`${row.rosDistro} is ${row.eolLabel}. Avoid new production deployments on this target.`);
  } else if (row.id.includes('humble')) {
    warnings.push('ROS 2 Humble reaches EOL in May 2027. Pin CI images and schedule Ubuntu 24.04/26.04 upgrade.');
  }
  if (row.id.includes('jetpack')) {
    warnings.push('Jetson kernel modules require --runtime=nvidia and matching L4T host driver ABI.');
  }

  let extraPkgs = ['ros-' + row.rosCodename + '-rmw-zenoh-cpp', 'ros-' + row.rosCodename + '-foxglove-bridge'];
  if (row.rosCodename === 'noetic') {
    extraPkgs = ['ros-noetic-navigation', 'ros-noetic-gazebo-ros-pkgs'];
  } else if (goal === 'nav2_amr') {
    extraPkgs = [
      `ros-${row.rosCodename}-navigation2`,
      `ros-${row.rosCodename}-nav2-bringup`,
      `ros-${row.rosCodename}-slam-toolbox`,
      `ros-${row.rosCodename}-robot-localization`,
      row.gzPkg
    ];
  } else if (goal === 'px4_sitl') {
    extraPkgs = [
      `ros-${row.rosCodename}-mavros`,
      `ros-${row.rosCodename}-mavros-extras`,
      row.gzPkg,
      `ros-${row.rosCodename}-tf2-tools`
    ];
  } else if (goal === 'isaac_perception') {
    extraPkgs = [
      `ros-${row.rosCodename}-vision-opencv`,
      `ros-${row.rosCodename}-image-transport`,
      `ros-${row.rosCodename}-rmw-cyclonedds-cpp`,
      'python3-colcon-common-extensions'
    ];
  }

  const pkgString = extraPkgs.join(' \\\n    ');
  const aptSetup = [
    `# Target: ${row.rosDistro} on ${row.ubuntu} (${row.eolLabel})`,
    'sudo apt-get update && sudo apt-get install -y \\',
    `    ${pkgString}`,
    `echo "source /opt/ros/${row.rosCodename}/setup.bash" >> ~/.bashrc`
  ].join('\n');

  const dockerfile = [
    `FROM ${row.baseImage}`,
    'ENV DEBIAN_FRONTEND=noninteractive',
    `ENV ROS_DISTRO=${row.rosCodename}`,
    '',
    'RUN apt-get update && apt-get install -y --no-install-recommends \\',
    '    python3-colcon-common-extensions \\',
    '    python3-rosdep \\',
    `    ${pkgString} \\`,
    '    && rm -rf /var/lib/apt/lists/*',
    '',
    'WORKDIR /ws',
    `ENTRYPOINT ["/bin/bash", "-lc", "source /opt/ros/${row.rosCodename}/setup.bash && exec bash"]`
  ].join('\n');

  return { row, warnings, aptSetup, dockerfile };
}

export interface UrdfValidationIssue {
  severity: 'error' | 'warning' | 'info';
  element: string;
  message: string;
  fixHint: string;
}

export interface UrdfValidationResult {
  isValid: boolean;
  linkCount: number;
  jointCount: number;
  issues: UrdfValidationIssue[];
}

/**
 * Pure client-side URDF/Xacro XML static validator checking inertia, mass, mm-vs-m mesh scales, and joint links.
 */
export function validateUrdfXmlClientSide(xmlText: string): UrdfValidationResult {
  const xml = (xmlText || '').trim();
  const issues: UrdfValidationIssue[] = [];

  if (!xml) {
    return {
      isValid: false,
      linkCount: 0,
      jointCount: 0,
      issues: [
        {
          severity: 'error',
          element: '<robot>',
          message: 'Empty XML input.',
          fixHint: 'Paste a compiled URDF or raw Xacro XML snippet.'
        }
      ]
    };
  }

  if (/<xacro:|xmlns:xacro|\$\{[^}]+\}/.test(xml)) {
    issues.push({
      severity: 'warning',
      element: 'xacro',
      message: 'Uncompiled Xacro macros or ${...} substitutions detected.',
      fixHint: 'Run `xacro robot.urdf.xacro > robot.urdf` before launching Gazebo or MuJoCo directly.'
    });
  }

  const linkRegex = /<link\b([^>]*)>([\s\S]*?)<\/link>|<link\b([^>]*)\/>/gi;
  const definedLinks = new Set<string>();
  const duplicateLinks = new Set<string>();
  let linkCount = 0;

  let m: RegExpExecArray | null;
  while ((m = linkRegex.exec(xml)) !== null) {
    linkCount++;
    const attrs = m[1] || m[3] || '';
    const body = m[2] || '';
    const nameMatch = attrs.match(/name\s*=\s*["']([^"']+)["']/i);
    const linkName = nameMatch ? nameMatch[1] : `link_${linkCount}`;

    if (definedLinks.has(linkName)) {
      duplicateLinks.add(linkName);
    }
    definedLinks.add(linkName);

    const isVirtualRoot = /base_footprint|world/i.test(linkName) && body.trim() === '';
    const inertialMatch = body.match(/<inertial\b[\s\S]*?<\/inertial>/i);
    if (!inertialMatch && !isVirtualRoot) {
      issues.push({
        severity: 'error',
        element: `<link name="${linkName}">`,
        message: 'Missing <inertial> block — Gazebo/Bullet skips link or MuJoCo fails load.',
        fixHint: 'Add <inertial><mass value="..."/><inertia ixx="..." .../></inertial> or use the Inertia Tensor tab.'
      });
    } else if (inertialMatch) {
      const inertialBody = inertialMatch[0];
      const massMatch = inertialBody.match(/<mass\b[^>]*value\s*=\s*["']([^"']+)["']/i);
      const massVal = massMatch ? Number(massMatch[1]) : NaN;
      if (!massMatch || !Number.isFinite(massVal) || massVal <= 0) {
        issues.push({
          severity: 'error',
          element: `<link name="${linkName}">`,
          message: `Invalid or non-positive <mass value="${massMatch?.[1] ?? 'missing'}"> (causes NaN solver blowups).`,
          fixHint: 'Set positive <mass value="..."> in kilograms (e.g. > 0.01).'
        });
      }

      const inertiaTag = inertialBody.match(/<inertia\b([^>]*)/i)?.[1] ?? '';
      const ixx = Number(inertiaTag.match(/ixx\s*=\s*["']([^"']+)["']/i)?.[1] ?? NaN);
      const iyy = Number(inertiaTag.match(/iyy\s*=\s*["']([^"']+)["']/i)?.[1] ?? NaN);
      const izz = Number(inertiaTag.match(/izz\s*=\s*["']([^"']+)["']/i)?.[1] ?? NaN);
      if ([ixx, iyy, izz].some((v) => !Number.isFinite(v) || v <= 0)) {
        issues.push({
          severity: 'error',
          element: `<link name="${linkName}">`,
          message: 'Principal inertia diagonal terms (ixx, iyy, izz) must all be strictly > 0.',
          fixHint: 'Compute analytic box/cylinder diagonal tensors rather than zeroing small links.'
        });
      }
    }

    const meshMatches = body.matchAll(/<mesh\b([^>]*)/gi);
    for (const mesh of meshMatches) {
      const mattrs = mesh[1] || '';
      const fileAttr = mattrs.match(/filename\s*=\s*["']([^"']+)["']/i)?.[1] ?? '';
      const scaleAttr = mattrs.match(/scale\s*=\s*["']([^"']+)["']/i)?.[1];
      if (!scaleAttr && /\.stl$/i.test(fileAttr)) {
        issues.push({
          severity: 'warning',
          element: `<link name="${linkName}">`,
          message: `STL mesh "${fileAttr.split('/').pop()}" omits explicit scale="" (mm-vs-m trap).`,
          fixHint: 'SolidWorks/Fusion STL exports are often in millimeters (1000x oversize). Add scale="0.001 0.001 0.001" if exported in mm, or "1 1 1" if exported in meters.'
        });
      } else if (scaleAttr) {
        const nums = scaleAttr.trim().split(/\s+/).map(Number);
        if (nums.some((n) => Number.isFinite(n) && n > 10)) {
          issues.push({
            severity: 'warning',
            element: `<link name="${linkName}">`,
            message: `Unusually large mesh scale="${scaleAttr}". Verify SI meter units.`,
            fixHint: 'ROS 2 REP-103 expects all URDF visual & collision dimensions in meters.'
          });
        }
      }
    }
  }

  for (const dup of duplicateLinks) {
    issues.push({
      severity: 'error',
      element: `<link name="${dup}">`,
      message: 'Duplicate <link> name found in URDF.',
      fixHint: 'Ensure every URDF link name is globally unique.'
    });
  }

  const jointRegex = /<joint\b([^>]*)>([\s\S]*?)<\/joint>/gi;
  let jointCount = 0;
  let jm: RegExpExecArray | null;
  while ((jm = jointRegex.exec(xml)) !== null) {
    jointCount++;
    const jattrs = jm[1] || '';
    const jbody = jm[2] || '';
    const jname = jattrs.match(/name\s*=\s*["']([^"']+)["']/i)?.[1] ?? `joint_${jointCount}`;
    const parent = jbody.match(/<parent\b[^>]*link\s*=\s*["']([^"']+)["']/i)?.[1];
    const child = jbody.match(/<child\b[^>]*link\s*=\s*["']([^"']+)["']/i)?.[1];

    if (!parent || !child) {
      issues.push({
        severity: 'error',
        element: `<joint name="${jname}">`,
        message: 'Joint is missing <parent link="..."/> or <child link="..."/>.',
        fixHint: 'Every non-root joint must connect a valid parent link and child link.'
      });
    } else {
      if (parent === child) {
        issues.push({
          severity: 'error',
          element: `<joint name="${jname}">`,
          message: `Self-referential joint linking "${parent}" to itself.`,
          fixHint: 'Fix <child link="..."/> to point to a distinct downstream link.'
        });
      }
      if (!definedLinks.has(parent) && parent !== 'world') {
        issues.push({
          severity: 'error',
          element: `<joint name="${jname}">`,
          message: `Broken chain: parent link "${parent}" is not defined in this file.`,
          fixHint: `Add <link name="${parent}"> or fix typo.`
        });
      }
      if (!definedLinks.has(child)) {
        issues.push({
          severity: 'error',
          element: `<joint name="${jname}">`,
          message: `Broken chain: child link "${child}" is not defined in this file.`,
          fixHint: `Add <link name="${child}"> or fix typo.`
        });
      }
    }
  }

  if (linkCount === 0) {
    issues.push({
      severity: 'error',
      element: '<robot>',
      message: 'No <link> elements parsed in XML.',
      fixHint: 'Check closing tags and valid URDF <robot name="..."> wrapper.'
    });
  }

  const errorCount = issues.filter((i) => i.severity === 'error').length;
  return {
    isValid: errorCount === 0,
    linkCount,
    jointCount,
    issues
  };
}

export type DdsRmwType = 'cyclonedds' | 'fastdds' | 'zenoh';
export type DdsScenario = 'wifi_fleet' | 'high_rate_lidar' | 'single_host_shm';

export interface DdsConfigResult {
  filename: string;
  transportSummary: string;
  whyItBreaksWarning: string;
  launchEnvSnippet: string;
  configText: string;
}

/**
 * Generates CycloneDDS XML, FastDDS XML, or rmw_zenoh_cpp JSON5 QoS configs preventing Wi-Fi/sensor drops.
 */
export function generateDdsQosConfig(rmw: DdsRmwType, scenario: DdsScenario): DdsConfigResult {
  const whyItBreaksWarning =
    scenario === 'wifi_fleet'
      ? 'RELIABLE + KEEP_LAST(10) over UDP multicast triggers ACK retransmit storms over lossy Wi-Fi; SPDP discovery consumes airtime as robot counts scale. Use Zenoh router or unicast CycloneDDS peers, and set sensor subscriptions to BEST_EFFORT + KEEP_LAST(1).'
      : scenario === 'high_rate_lidar'
        ? 'Multi-megabyte PointCloud2 messages saturate default 212KB Linux rmem_max buffers and stall FastDDS/CycloneDDS fragment assembly. Expand kernel socket buffers + switch LiDAR consumers to SensorDataQoS (BEST_EFFORT).'
        : 'Default UDP loopback serialization wastes CPU on 1080p images and point clouds inside one Orin/IPC host. Enable shared-memory / iceoryx zero-copy transport for intra-host nodes.';

  if (rmw === 'zenoh') {
    const modeNote =
      scenario === 'wifi_fleet'
        ? 'TCP/QUIC routed Zenoh eliminates Wi-Fi UDP multicast SPDP storms across multi-robot fleets.'
        : 'Lightweight binary session routing with deterministic topic scoping.';
    const configText = JSON.stringify(
      {
        mode: scenario === 'wifi_fleet' ? 'client' : 'peer',
        connect: {
          endpoints: scenario === 'wifi_fleet' ? ['tcp/192.168.10.1:7447'] : []
        },
        scouting: {
          multicast: {
            enabled: scenario !== 'wifi_fleet'
          }
        },
        transport: {
          shared_memory: {
            enabled: scenario === 'single_host_shm'
          }
        }
      },
      null,
      2
    );
    return {
      filename: 'zenoh_session_config.json5',
      transportSummary: modeNote,
      whyItBreaksWarning,
      launchEnvSnippet: 'export RMW_IMPLEMENTATION=rmw_zenoh_cpp\nexport ZENOH_SESSION_CONFIG_URI=$PWD/zenoh_session_config.json5\n# On fleet server or robot router:\nros2 run rmw_zenoh_cpp rmw_zenohd',
      configText
    };
  }

  if (rmw === 'fastdds') {
    const useShmOnly = scenario === 'single_host_shm';
    const configText = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<profiles xmlns="http://www.eprosima.com/XMLSchemas/fastRTPS_Profiles">',
      '  <transport_descriptors>',
      ...(useShmOnly
        ? [
            '    <transport_descriptor>',
            '      <transport_id>shm_transport</transport_id>',
            '      <type>SHM</type>',
            '      <segment_size>33554432</segment_size>',
            '    </transport_descriptor>'
          ]
        : [
            '    <transport_descriptor>',
            '      <transport_id>udp_unicast</transport_id>',
            '      <type>UDPv4</type>',
            '      <sendBufferSize>8388608</sendBufferSize>',
            '      <receiveBufferSize>8388608</receiveBufferSize>',
            '    </transport_descriptor>'
          ]),
      '  </transport_descriptors>',
      '  <participant profile_name="sarisa_fastdds" is_default_profile="true">',
      '    <rtps>',
      '      <useBuiltinTransports>false</useBuiltinTransports>',
      '      <userTransports>',
      `        <transport_id>${useShmOnly ? 'shm_transport' : 'udp_unicast'}</transport_id>`,
      '      </userTransports>',
      ...(scenario === 'wifi_fleet'
        ? [
            '      <builtin>',
            '        <metatrafficUnicastLocatorList><locator><udpv4><address>127.0.0.1</address></udpv4></locator></metatrafficUnicastLocatorList>',
            '        <initialPeersList><locator><udpv4><address>192.168.10.20</address><port>7400</port></udpv4></locator></initialPeersList>',
            '      </builtin>'
          ]
        : []),
      '    </rtps>',
      '  </participant>',
      '</profiles>'
    ].join('\n');

    return {
      filename: 'fastdds_profile.xml',
      transportSummary: useShmOnly
        ? 'FastDDS 32MB SHM transport bypassing loopback UDP copy'
        : 'FastDDS 8MB socket buffers + explicit unicast discovery options',
      whyItBreaksWarning,
      launchEnvSnippet:
        'export RMW_IMPLEMENTATION=rmw_fastrtps_cpp\nexport FASTRTPS_DEFAULT_PROFILES_FILE=$PWD/fastdds_profile.xml\n# Ensure Linux kernel buffers:\nsudo sysctl -w net.core.rmem_max=2147483647 net.core.rmem_default=8388608',
      configText
    };
  }

  const peersBlock =
    scenario === 'wifi_fleet'
      ? [
          '    <Discovery>',
          '      <ParticipantIndex>auto</ParticipantIndex>',
          '      <Peers>',
          '        <Peer Address="127.0.0.1"/>',
          '        <Peer Address="192.168.10.20"/>',
          '      </Peers>',
          '    </Discovery>'
        ]
      : ['    <Discovery><ParticipantIndex>auto</ParticipantIndex></Discovery>'];

  const configText = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<CycloneDDS xmlns="https://cdds.io/config">',
    '  <Domain id="any">',
    '    <General>',
    `      <AllowMulticast>${scenario === 'wifi_fleet' ? 'false' : 'spdp'}</AllowMulticast>`,
    '      <MaxMessageSize>65500B</MaxMessageSize>',
    '    </General>',
    '    <Internal>',
    '      <SocketReceiveBufferSize min="10MB"/>',
    '      <Watermarks><WhcHigh>8MB</WhcHigh></Watermarks>',
    '    </Internal>',
    ...peersBlock,
    '  </Domain>',
    '</CycloneDDS>'
  ].join('\n');

  return {
    filename: 'cyclonedds.xml',
    transportSummary:
      scenario === 'wifi_fleet'
        ? 'CycloneDDS unicast peers (AllowMulticast=false) preventing Wi-Fi beacon flood'
        : 'CycloneDDS 10MB kernel socket ring for LiDAR/RGB-D bursts',
    whyItBreaksWarning,
    launchEnvSnippet:
      'export RMW_IMPLEMENTATION=rmw_cyclonedds_cpp\nexport CYCLONEDDS_URI=file://$PWD/cyclonedds.xml\nsudo sysctl -w net.core.rmem_max=26214400',
    configText
  };
}

export interface DriveSizingInput {
  robotMassKg: number;
  drivenWheels: number;
  wheelRadiusM: number;
  maxGradeDeg: number;
  targetSpeedMs: number;
  accelMs2: number;
  rollingMu: number;
  staticFrictionMu: number;
  gearRatio: number;
  drivetrainEfficiency: number;
  packVoltageV: number;
  packWh: number;
}

export interface DriveSizingResult {
  gradeForceN: number;
  rollingForceN: number;
  accelForceN: number;
  totalForceN: number;
  tractionCeilingN: number;
  isTractionLimited: boolean;
  wheelTorqueNm: number;
  motorTorqueNm: number;
  wheelRpm: number;
  motorRpm: number;
  mechPowerW: number;
  elecPowerW: number;
  peakCurrentA: number;
  continuousRuntimeMin: number;
  equationsSummary: string;
}

/**
 * First-principles mobile/joint drive motor, gearbox torque & battery sizing calculator.
 */
export function computeDriveSizing(input: DriveSizingInput): DriveSizingResult {
  const g = 9.80665;
  const mass = Math.max(0.5, input.robotMassKg || 25);
  const wheels = Math.max(1, Math.round(input.drivenWheels || 2));
  const radius = Math.max(0.02, input.wheelRadiusM || 0.1);
  const thetaRad = (Math.max(0, Math.min(60, input.maxGradeDeg || 0)) * Math.PI) / 180;
  const v = Math.max(0.05, input.targetSpeedMs || 1.2);
  const a = Math.max(0, input.accelMs2 || 0.8);
  const muR = Math.max(0.002, input.rollingMu || 0.02);
  const muS = Math.max(0.05, input.staticFrictionMu || 0.65);
  const ratio = Math.max(1, input.gearRatio || 15);
  const eta = Math.max(0.25, Math.min(0.99, input.drivetrainEfficiency || 0.82));
  const volts = Math.max(6, input.packVoltageV || 24);
  const packWh = Math.max(10, input.packWh || 480);

  const gradeForceN = mass * g * Math.sin(thetaRad);
  const rollingForceN = muR * mass * g * Math.cos(thetaRad);
  const accelForceN = mass * a;
  const totalForceN = gradeForceN + rollingForceN + accelForceN;
  const tractionCeilingN = muS * mass * g * Math.cos(thetaRad);
  const isTractionLimited = totalForceN > tractionCeilingN;

  const totalAxleTorqueNm = totalForceN * radius;
  const wheelTorqueNm = totalAxleTorqueNm / wheels;
  const motorTorqueNm = wheelTorqueNm / (ratio * eta);
  const wheelRpm = (v / (2 * Math.PI * radius)) * 60;
  const motorRpm = wheelRpm * ratio;

  const mechPowerW = totalForceN * v;
  const avionicsDrawW = 25;
  const elecPowerW = mechPowerW / eta + avionicsDrawW;
  const peakCurrentA = elecPowerW / volts;
  const usableWh = packWh * 0.85;
  const continuousRuntimeMin = (usableWh / elecPowerW) * 60;

  const equationsSummary = [
    `F_total = m*g*(sin(theta) + mu_r*cos(theta)) + m*a = ${gradeForceN.toFixed(1)} + ${rollingForceN.toFixed(1)} + ${accelForceN.toFixed(1)} = ${totalForceN.toFixed(1)} N`,
    `T_wheel = (F_total * r) / N = ${wheelTorqueNm.toFixed(2)} N·m  |  T_motor = T_wheel / (G * eta) = ${motorTorqueNm.toFixed(3)} N·m`,
    `RPM_motor = (v / (2*pi*r)) * 60 * G = ${motorRpm.toFixed(0)} RPM  |  P_elec = P_mech/eta + 25W = ${elecPowerW.toFixed(0)} W`,
    `Runtime (85% DoD) = (0.85 * ${packWh.toFixed(0)} Wh / ${elecPowerW.toFixed(0)} W) * 60 = ${continuousRuntimeMin.toFixed(1)} min`
  ].join('\n');

  return {
    gradeForceN,
    rollingForceN,
    accelForceN,
    totalForceN,
    tractionCeilingN,
    isTractionLimited,
    wheelTorqueNm,
    motorTorqueNm,
    wheelRpm,
    motorRpm,
    mechPowerW,
    elecPowerW,
    peakCurrentA,
    continuousRuntimeMin,
    equationsSummary
  };
}
