import { describe, expect, it } from 'vitest';
import { VERIFIED_RESOURCES } from '../../src/content/catalog';
import { buildRoboticsCardYaml, buildUseSnippets, getHubBucket, getHubId } from '../../src/lib/hub';
import {
  computeDiffDriveKinematics,
  computeUrdfInertia,
  estimateSensorBandwidth,
  estimateUavFlight,
  eulerDegToQuaternion,
  quaternionToEuler
} from '../../src/lib/robotics-math';

describe('Hugging Face-style Robotics Hub helpers', () => {
  it('computes canonical namespace/repo hub IDs without fabricating repos', () => {
    const px4 = VERIFIED_RESOURCES.find((r) => r.slug === 'px4-autopilot')!;
    const pusht = VERIFIED_RESOURCES.find((r) => r.slug === 'lerobot-pusht')!;
    const kitti = VERIFIED_RESOURCES.find((r) => r.slug === 'kitti-vision-benchmark')!;

    expect(getHubId(px4)).toBe('PX4/PX4-Autopilot');
    expect(getHubId(pusht)).toBe('lerobot/pusht');
    expect(getHubId(kitti)).toBe('sarisarobotics/kitti-vision-benchmark');
  });

  it('classifies resources deterministically across Hub buckets', () => {
    const openvla = VERIFIED_RESOURCES.find((r) => r.slug === 'openvla')!;
    const genesis = VERIFIED_RESOURCES.find((r) => r.slug === 'genesis-world')!;
    const pusht = VERIFIED_RESOURCES.find((r) => r.slug === 'lerobot-pusht')!;
    const linorobot = VERIFIED_RESOURCES.find((r) => r.slug === 'linorobot2')!;

    expect(getHubBucket(openvla)).toBe('models');
    expect(getHubBucket(genesis)).toBe('simulators');
    expect(getHubBucket(pusht)).toBe('datasets');
    expect(getHubBucket(linorobot)).toBe('robots');
  });

  it('generates valid Use snippets and YAML Card metadata', () => {
    const openvla = VERIFIED_RESOURCES.find((r) => r.slug === 'openvla')!;
    const snippets = buildUseSnippets(openvla);
    const yaml = buildRoboticsCardYaml(openvla);

    expect(snippets.some((s) => s.id === 'hf')).toBe(true);
    expect(snippets.some((s) => s.code.includes('openvla/openvla-7b'))).toBe(true);
    expect(yaml).toContain('hub_id: "openvla/openvla"');
    expect(yaml).toContain('license_spdx: "MIT"');
  });
});

describe('Robotics Workbench deterministic math utilities', () => {
  it('round-trips Euler degrees <-> unit quaternion cleanly', () => {
    const q = eulerDegToQuaternion(15, -20, 90);
    const e = quaternionToEuler(q);
    expect(e.rollDeg).toBeCloseTo(15, 4);
    expect(e.pitchDeg).toBeCloseTo(-20, 4);
    expect(e.yawDeg).toBeCloseTo(90, 4);
  });

  it('computes exact solid box inertia tensor and valid URDF XML', () => {
    const res = computeUrdfInertia({ shape: 'box', massKg: 12, x: 1, y: 2, z: 3 });
    expect(res.ixx).toBeCloseTo(13, 6);
    expect(res.iyy).toBeCloseTo(10, 6);
    expect(res.izz).toBeCloseTo(5, 6);
    expect(res.urdfXml).toContain('<mass value="12.0000" />');
    expect(res.urdfXml).toContain('<inertia');
  });

  it('estimates camera and LiDAR throughput accurately', () => {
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

  it('computes differential-drive AMR velocity bounds and wheel RPMs', () => {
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
  });

  it('evaluates UAV thrust-to-weight margin and usable endurance', () => {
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
  });
});
