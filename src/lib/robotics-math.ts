/**
 * Pure deterministic client-side robotics kinematics, URDF inertia,
 * and sensor throughput calculations for the SARISA Robotics Workbench.
 */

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
  rotationMatrix: number[][];
}

const RAD_TO_DEG = 180 / Math.PI;
const DEG_TO_RAD = Math.PI / 180;

export function normalizeQuaternion(q: Quaternion): Quaternion {
  const norm = Math.hypot(q.x, q.y, q.z, q.w);
  if (!Number.isFinite(norm) || norm < 1e-12) {
    return { x: 0, y: 0, z: 0, w: 1 };
  }
  return {
    x: q.x / norm,
    y: q.y / norm,
    z: q.z / norm,
    w: q.w / norm
  };
}

/**
 * Converts a ROS REP-103 quaternion (x, y, z, w) to intrinsic ZYX (extrinsic XYZ) RPY angles.
 */
export function quaternionToEuler(input: Quaternion): EulerAngles {
  const { x, y, z, w } = normalizeQuaternion(input);

  const sinrCosp = 2 * (w * x + y * z);
  const cosrCosp = 1 - 2 * (x * x + y * y);
  const rollRad = Math.atan2(sinrCosp, cosrCosp);

  const sinp = Math.max(-1, Math.min(1, 2 * (w * y - z * x)));
  const pitchRad = Math.asin(sinp);

  const sinyCosp = 2 * (w * z + x * y);
  const cosyCosp = 1 - 2 * (y * y + z * z);
  const yawRad = Math.atan2(sinyCosp, cosyCosp);

  const rotationMatrix = [
    [1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)],
    [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)],
    [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]
  ];

  return {
    rollRad,
    pitchRad,
    yawRad,
    rollDeg: rollRad * RAD_TO_DEG,
    pitchDeg: pitchRad * RAD_TO_DEG,
    yawDeg: yawRad * RAD_TO_DEG,
    rotationMatrix
  };
}

/**
 * Converts extrinsic XYZ / ROS REP-103 Roll-Pitch-Yaw (degrees) into unit quaternion (x, y, z, w).
 */
export function eulerDegToQuaternion(rollDeg: number, pitchDeg: number, yawDeg: number): Quaternion {
  const cr = Math.cos((rollDeg * DEG_TO_RAD) * 0.5);
  const sr = Math.sin((rollDeg * DEG_TO_RAD) * 0.5);
  const cp = Math.cos((pitchDeg * DEG_TO_RAD) * 0.5);
  const sp = Math.sin((pitchDeg * DEG_TO_RAD) * 0.5);
  const cy = Math.cos((yawDeg * DEG_TO_RAD) * 0.5);
  const sy = Math.sin((yawDeg * DEG_TO_RAD) * 0.5);

  return normalizeQuaternion({
    w: cr * cp * cy + sr * sp * sy,
    x: sr * cp * cy - cr * sp * sy,
    y: cr * sp * cy + sr * cp * sy,
    z: cr * cp * sy - sr * sp * cy
  });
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
  const m = Math.max(0.001, Number.isFinite(input.massKg) ? input.massKg : 1);
  let ixx = 0;
  let iyy = 0;
  let izz = 0;

  if (input.shape === 'box') {
    const x = Math.max(0.001, input.x ?? 0.3);
    const y = Math.max(0.001, input.y ?? 0.2);
    const z = Math.max(0.001, input.z ?? 0.1);
    ixx = (m / 12) * (y * y + z * z);
    iyy = (m / 12) * (x * x + z * z);
    izz = (m / 12) * (x * x + y * y);
  } else if (input.shape === 'cylinder') {
    const r = Math.max(0.001, input.radius ?? 0.08);
    const h = Math.max(0.001, input.length ?? 0.12);
    ixx = (m / 12) * (3 * r * r + h * h);
    iyy = ixx;
    izz = 0.5 * m * r * r;
  } else {
    const r = Math.max(0.001, input.radius ?? 0.1);
    ixx = (2 / 5) * m * r * r;
    iyy = ixx;
    izz = ixx;
  }

  const fmt = (n: number) => n.toExponential(4);
  const urdfXml = [
    '<inertial>',
    '  <origin xyz="0 0 0" rpy="0 0 0" />',
    `  <mass value="${m.toFixed(4)}" />`,
    `  <inertia ixx="${fmt(ixx)}" ixy="0" ixz="0" iyy="${fmt(iyy)}" iyz="0" izz="${fmt(izz)}" />`,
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
  mibPerSec: number;
  gbPerMinute: number;
}

export function estimateSensorBandwidth(input: BandwidthInput): BandwidthResult {
  let bytesPerSec = 0;
  if (input.mode === 'camera') {
    const w = Math.max(1, input.width ?? 1280);
    const h = Math.max(1, input.height ?? 720);
    const fps = Math.max(1, input.fps ?? 30);
    const bpp = Math.max(1, input.bytesPerPixel ?? 3);
    bytesPerSec = w * h * fps * bpp;
  } else {
    const pps = Math.max(1000, input.lidarPointsPerSec ?? 1_310_720);
    const bpp = Math.max(4, input.bytesPerPoint ?? 32);
    bytesPerSec = pps * bpp;
  }

  return {
    bytesPerSec,
    megabitsPerSec: (bytesPerSec * 8) / 1_000_000,
    mibPerSec: bytesPerSec / (1024 * 1024),
    gbPerMinute: (bytesPerSec * 60) / 1_000_000_000
  };
}
