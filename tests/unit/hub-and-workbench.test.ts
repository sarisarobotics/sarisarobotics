import { describe, expect, it } from 'vitest';
import { VERIFIED_RESOURCES } from '../../src/content/catalog';
import { buildRoboticsCardYaml, buildUseSnippets, getHubBucket, getHubId } from '../../src/lib/hub';
import {
  ROS_COMPAT_MATRIX,
  calculateNav2CostmapParams,
  computeDiffDriveKinematics,
  computeDriveSizing,
  computeUrdfInertia,
  estimateSensorBandwidth,
  estimateUavFlight,
  eulerDegToQuaternion,
  generateCompatDockerfile,
  generateDdsQosConfig,
  generateTfTreePreset,
  generateWorkbenchCardYaml,
  quaternionToEuler,
  validateUrdfXmlClientSide
} from '../../src/lib/robotics-math';
import { formatVerificationBadgeLabel, getVerificationEvidence } from '../../src/lib/verification';

describe('SARISA Aerial Hub helpers', () => {
  it('computes canonical namespace/repo hub IDs for SARISA stacks and prereqs', () => {
    const px4 = VERIFIED_RESOURCES.find((r) => r.slug === 'px4-autopilot')!;
    const commonCore = VERIFIED_RESOURCES.find((r) => r.slug === 'uas-common-core')!;
    const gazebo = VERIFIED_RESOURCES.find((r) => r.slug === 'gazebo-sim')!;

    expect(getHubId(px4)).toBe('PX4/PX4-Autopilot');
    expect(getHubId(commonCore)).toBe('sarisarobotics/UAS_Common_Core');
    expect(getHubId(gazebo)).toBe('gazebosim/gz-sim');
  });

  it('classifies resources deterministically across Hub buckets', () => {
    const uasCore = VERIFIED_RESOURCES.find((r) => r.slug === 'uas-common-core')!;
    const uasVtol = VERIFIED_RESOURCES.find((r) => r.slug === 'uas-vtol-autonomy-stack')!;
    const gazebo = VERIFIED_RESOURCES.find((r) => r.slug === 'gazebo-sim')!;
    const ros2 = VERIFIED_RESOURCES.find((r) => r.slug === 'ros2')!;

    expect(getHubBucket(uasCore)).toBe('robots');
    expect(getHubBucket(uasVtol)).toBe('robots');
    expect(getHubBucket(gazebo)).toBe('simulators');
    expect(getHubBucket(ros2)).toBe('packages');
  });

  it('generates valid Use snippets, YAML Card metadata, and consistent verification evidence', () => {
    const uasCore = VERIFIED_RESOURCES.find((r) => r.slug === 'uas-common-core')!;
    const snippets = buildUseSnippets(uasCore);
    const yaml = buildRoboticsCardYaml(uasCore);
    const evidence = getVerificationEvidence(uasCore);

    expect(snippets.some((s) => s.id === 'ros2-sarisa')).toBe(true);
    expect(snippets.some((s) => s.code.includes('sarisarobotics/UAS_Common_Core'))).toBe(true);
    expect(yaml).toContain('hub_id: "sarisarobotics/UAS_Common_Core"');
    expect(yaml).toContain('access_tier: "Commercial SaaS"');
    expect(formatVerificationBadgeLabel('verified_non_commercial_or_custom', 'Commercial SaaS', true)).toBe('Commercial SaaS');
    expect(formatVerificationBadgeLabel('verified_osi', 'BSD-3-Clause', true)).toBe('Runtime Prereq · BSD-3-Clause');
    expect(evidence.sourceMethod).toBe('GitHub API + Upstream LICENSE');
    expect(evidence.checkedDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});

describe('Robotics Workbench all 6 deterministic instruments', () => {
  it('INST-01: round-trips Euler degrees <-> unit quaternion cleanly & handles zero norm', () => {
    const q = eulerDegToQuaternion(15, -20, 90);
    const e = quaternionToEuler(q);
    expect(e.rollDeg).toBeCloseTo(15, 4);
    expect(e.pitchDeg).toBeCloseTo(-20, 4);
    expect(e.yawDeg).toBeCloseTo(90, 4);

    const zero = quaternionToEuler({ x: 0, y: 0, z: 0, w: 0 });
    expect(zero.norm).toBe(0);
    expect(zero.normalized.w).toBe(1);
  });

  it('INST-02: computes exact solid box and cylinder inertia tensors and valid URDF XML', () => {
    const box = computeUrdfInertia({ shape: 'box', massKg: 12, x: 1, y: 2, z: 3 });
    expect(box.ixx).toBeCloseTo(13, 6);
    expect(box.iyy).toBeCloseTo(10, 6);
    expect(box.izz).toBeCloseTo(5, 6);
    expect(box.urdfXml).toContain('<mass value="12.0000" />');

    const cyl = computeUrdfInertia({ shape: 'cylinder', massKg: 4, radius: 0.1, length: 0.5 });
    expect(cyl.izz).toBeCloseTo(0.02, 5);
    expect(cyl.urdfXml).toContain('<inertia');
  });

  it('INST-03: estimates camera and LiDAR throughput accurately', () => {
    const cam = estimateSensorBandwidth({
      mode: 'camera',
      width: 1000,
      height: 1000,
      fps: 10,
      bytesPerPixel: 3
    });
    expect(cam.megabitsPerSec).toBeCloseTo(240, 6);
    expect(cam.gbPerMinute).toBeCloseTo(1.8, 6);

    const lidar = estimateSensorBandwidth({
      mode: 'lidar',
      lidarPointsPerSec: 1_000_000,
      bytesPerPoint: 16
    });
    expect(lidar.megabitsPerSec).toBeCloseTo(128, 6);
  });

  it('INST-04: computes differential-drive velocity limits and flags motor saturation', () => {
    const res = computeDiffDriveKinematics({
      wheelRadiusM: 0.1,
      trackWidthM: 0.4,
      maxWheelRpm: 120,
      targetLinearMs: 0.5,
      targetAngularRadS: 1.0
    });
    expect(res.maxLinearMs).toBeCloseTo(0.1 * Math.PI * 4, 4);
    expect(res.rightWheelRpm).toBeGreaterThan(res.leftWheelRpm);
    expect(res.ros2ControllerYaml).toContain('wheel_separation: 0.4000');

    const saturated = computeDiffDriveKinematics({
      wheelRadiusM: 0.08,
      trackWidthM: 0.4,
      maxWheelRpm: 100,
      targetLinearMs: 2.0,
      targetAngularRadS: 2.0
    });
    expect(saturated.wheelSaturationPct).toBeGreaterThan(100);
  });

  it('INST-05: evaluates UAV thrust-to-weight margin, endurance, and underpowered regimes', () => {
    const res = estimateUavFlight({
      auwKg: 2.0,
      rotorCount: 4,
      maxThrustPerRotorKg: 1.5,
      batteryWh: 100,
      hoverPowerW: 220,
      avionicsW: 20,
      usableFraction: 0.8
    });
    expect(res.thrustToWeight).toBeCloseTo(3.0, 5);
    expect(res.maxAgilePayloadKg).toBeCloseTo(1.0, 5);
    expect(res.estimatedHoverMinutes).toBeCloseTo(20.0, 4);
    expect(res.regime).toBe('agile_autonomous');

    const weak = estimateUavFlight({
      auwKg: 3.0,
      rotorCount: 4,
      maxThrustPerRotorKg: 1.0,
      batteryWh: 80,
      hoverPowerW: 300,
      avionicsW: 20
    });
    expect(weak.regime).toBe('underpowered');
    expect(weak.maxAgilePayloadKg).toBe(0);
  });

  it('EDGE CASES: handles zero, negative, huge inputs, gimbal lock, non-normalized quaternions, sphere & YAML across all 6 Workbench tools', () => {
    const zeroQuat = quaternionToEuler({ x: 0, y: 0, z: 0, w: 0 });
    expect(zeroQuat.norm).toBe(0);
    expect(zeroQuat.normalized).toEqual({ x: 0, y: 0, z: 0, w: 1 });
    expect(zeroQuat.rollDeg).toBe(0);

    const unnorm = quaternionToEuler({ x: 0, y: 0, z: 5, w: 5 });
    expect(unnorm.norm).toBeCloseTo(Math.hypot(5, 5), 5);
    expect(unnorm.yawDeg).toBeCloseTo(90, 4);
    expect(unnorm.normalized.w).toBeCloseTo(Math.SQRT1_2, 6);

    const qPlus90 = eulerDegToQuaternion(0, 90, 35);
    const ePlus90 = quaternionToEuler(qPlus90);
    expect(ePlus90.pitchDeg).toBeCloseTo(90, 4);
    expect(Number.isFinite(ePlus90.rollDeg)).toBe(true);
    expect(Number.isFinite(ePlus90.yawDeg)).toBe(true);

    const qMinus90 = eulerDegToQuaternion(15, -90, 45);
    const eMinus90 = quaternionToEuler(qMinus90);
    expect(eMinus90.pitchDeg).toBeCloseTo(-90, 4);
    expect(Number.isFinite(eMinus90.rollDeg)).toBe(true);

    const sphere = computeUrdfInertia({ shape: 'sphere', massKg: 10, radius: 0.5 });
    expect(sphere.ixx).toBeCloseTo(1.0, 6);
    expect(sphere.iyy).toBeCloseTo(1.0, 6);
    expect(sphere.izz).toBeCloseTo(1.0, 6);

    const negBox = computeUrdfInertia({ shape: 'box', massKg: -5, x: -1, y: 0, z: 2 });
    expect(negBox.ixx).toBe(0);
    expect(negBox.urdfXml).toContain('<mass value="0.0000" />');

    const hugeBox = computeUrdfInertia({ shape: 'box', massKg: 10_000, x: 100, y: 100, z: 100 });
    expect(Number.isFinite(hugeBox.ixx)).toBe(true);
    expect(hugeBox.ixx).toBeGreaterThan(1e7);

    const zeroCam = estimateSensorBandwidth({ mode: 'camera', width: 0, height: -100, fps: -5, bytesPerPixel: 0 });
    expect(zeroCam.bytesPerSec).toBe(0);
    expect(zeroCam.megabitsPerSec).toBe(0);

    const hugeLidar = estimateSensorBandwidth({ mode: 'lidar', lidarPointsPerSec: 1e8, bytesPerPoint: 32 });
    expect(hugeLidar.megabytesPerSec).toBeCloseTo(3200, 4);

    const zeroDiff = computeDiffDriveKinematics({
      wheelRadiusM: -1,
      trackWidthM: 0,
      maxWheelRpm: -10,
      targetLinearMs: 0,
      targetAngularRadS: 0
    });
    expect(zeroDiff.maxLinearMs).toBeGreaterThan(0);
    expect(zeroDiff.wheelSaturationPct).toBe(0);

    const reverseDiff = computeDiffDriveKinematics({
      wheelRadiusM: 0.1,
      trackWidthM: 0.5,
      maxWheelRpm: 5000,
      targetLinearMs: -2.0,
      targetAngularRadS: 0
    });
    expect(reverseDiff.leftWheelRpm).toBeLessThan(0);
    expect(reverseDiff.rightWheelRpm).toBeLessThan(0);

    const zeroUav = estimateUavFlight({
      auwKg: -2,
      rotorCount: 0,
      maxThrustPerRotorKg: -1,
      batteryWh: 0,
      hoverPowerW: -10,
      avionicsW: -5
    });
    expect(zeroUav.thrustToWeight).toBeCloseTo(1, 5);
    expect(zeroUav.estimatedHoverMinutes).toBeCloseTo(9.6, 4);

    const heavyLifters = estimateUavFlight({
      auwKg: 100,
      rotorCount: 8,
      maxThrustPerRotorKg: 50,
      batteryWh: 10_000,
      hoverPowerW: 4500,
      avionicsW: 500
    });
    expect(heavyLifters.thrustToWeight).toBeCloseTo(4.0, 5);
    expect(heavyLifters.regime).toBe('acro_high_tw');

    const yaml = generateWorkbenchCardYaml({
      owner: 'PX4',
      repo: 'PX4-Autopilot',
      title: 'PX4 "Autopilot"',
      domain: 'Aerial Robotics',
      license: 'BSD-3-Clause',
      distros: 'Humble, Jazzy',
      simulators: 'Gazebo',
      sourceUrl: 'https://github.com/PX4/PX4-Autopilot'
    });
    expect(yaml).toContain('hub_id: "PX4/PX4-Autopilot"');
    expect(yaml).toContain('license_spdx: "BSD-3-Clause"');
    expect(yaml).toContain('  - "Jazzy"');
    expect(yaml).toContain('schema: "sarisa-robotics-card/v1"');

    const emptyYaml = generateWorkbenchCardYaml({
      owner: '',
      repo: '',
      title: '',
      domain: '',
      license: '',
      distros: '',
      simulators: '',
      sourceUrl: ''
    });
    expect(emptyYaml).toContain('hub_id: "upstream/robotics-stack"');
    expect(emptyYaml).toContain('license_spdx: "Not verified"');

    const mobileTf = generateTfTreePreset('mobile_amr', 'lidar_top', 0.12, 0.35, 90);
    expect(mobileTf.edges[0].parent).toBe('map');
    expect(mobileTf.edges[0].child).toBe('odom');
    expect(mobileTf.staticTransformCli).toContain('--child-frame-id lidar_top');
    expect(mobileTf.staticTransformCli).toContain('--yaw 1.5708');

    const px4Tf = generateTfTreePreset('aerial_px4', 'stereo_cam', -0.05, 0.08, 0);
    expect(px4Tf.convention).toContain('NED');
    expect(px4Tf.staticTransformCli).toContain('--frame-id base_link');

    const validCm = calculateNav2CostmapParams({
      footprintMode: 'rectangular',
      robotRadiusM: 0.25,
      lengthM: 0.6,
      widthM: 0.4,
      inflationRadiusM: 0.65,
      costScalingFactor: 3.0,
      resolutionM: 0.05
    });
    expect(validCm.inscribedRadiusM).toBeCloseTo(0.2, 5);
    expect(validCm.circumscribedRadiusM).toBeCloseTo(Math.hypot(0.3, 0.2), 5);
    expect(validCm.isInflationValid).toBe(true);
    expect(validCm.nav2Yaml).toContain('footprint:');

    const smallCm = calculateNav2CostmapParams({
      footprintMode: 'circular',
      robotRadiusM: 0.35,
      lengthM: 0,
      widthM: 0,
      inflationRadiusM: 0.25,
      costScalingFactor: 5.0,
      resolutionM: 0.05
    });
    expect(smallCm.isInflationValid).toBe(false);
    expect(smallCm.nav2Yaml).toContain('robot_radius: 0.350');
  });

  it('INST-10..13: generates 2026 ROS compat Dockerfiles, validates URDF XML, builds DDS configs & sizes drive torque', () => {
    expect(ROS_COMPAT_MATRIX.some((r) => r.rosDistro.includes('Lyrical Luth'))).toBe(true);
    const lyrical = generateCompatDockerfile('lyrical-2604', 'nav2_amr');
    expect(lyrical.dockerfile).toContain('FROM ros:lyrical-ros-base');
    expect(lyrical.aptSetup).toContain('ros-lyrical-navigation2');
    const noetic = generateCompatDockerfile('noetic-classic', 'base_dev');
    expect(noetic.warnings.some((w) => w.includes('EOL'))).toBe(true);

    const brokenUrdf = validateUrdfXmlClientSide(
      `<robot xmlns:xacro="http://www.ros.org/wiki/xacro" name="bad"><link name="a"/><joint name="j" type="fixed"><parent link="missing"/><child link="a"/></joint></robot>`
    );
    expect(brokenUrdf.isValid).toBe(false);
    expect(brokenUrdf.issues.some((i) => i.message.includes('Missing <inertial>'))).toBe(true);
    expect(brokenUrdf.issues.some((i) => i.message.includes('Broken chain'))).toBe(true);

    const zenoh = generateDdsQosConfig('zenoh', 'wifi_fleet');
    expect(zenoh.filename).toBe('zenoh_session_config.json5');
    expect(zenoh.whyItBreaksWarning).toContain('RELIABLE');

    const drive = computeDriveSizing({
      robotMassKg: 30,
      drivenWheels: 2,
      wheelRadiusM: 0.1,
      maxGradeDeg: 10,
      targetSpeedMs: 1.5,
      accelMs2: 0.5,
      rollingMu: 0.02,
      staticFrictionMu: 0.7,
      gearRatio: 15,
      drivetrainEfficiency: 0.85,
      packVoltageV: 24,
      packWh: 500
    });
    expect(drive.wheelTorqueNm).toBeGreaterThan(3);
    expect(drive.isTractionLimited).toBe(false);
    expect(drive.continuousRuntimeMin).toBeGreaterThan(60);
  });
});
