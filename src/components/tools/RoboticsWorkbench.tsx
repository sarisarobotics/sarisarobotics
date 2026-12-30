import { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Box,
  Check,
  Compass,
  Copy,
  Cpu,
  FileCode2,
  Gauge,
  Network,
  Orbit,
  Plane,
  RotateCcw,
  ShieldCheck,
  Wrench,
  GitBranch,
  Layers
} from 'lucide-react';
import {
  ROS_COMPAT_MATRIX,
  calculateNav2CostmapParams,
  computeDriveSizing,
  generateCompatDockerfile,
  generateDdsQosConfig,
  generateTfTreePreset,
  generateWorkbenchCardYaml,
  computeDiffDriveKinematics,
  computeUrdfInertia,
  estimateSensorBandwidth,
  estimateUavFlight,
  eulerDegToQuaternion,
  quaternionToEuler,
  validateUrdfXmlClientSide,
  type CompatGoal,
  type DdsRmwType,
  type DdsScenario,
  type InertiaShape,
  type TfTreePresetKey
} from '../../lib/robotics-math';

const LazyRobotics3DViewport = lazy(() => import('../ui/Robotics3DViewport'));

type ToolId =
  | 'compat'
  | 'urdfcheck'
  | 'dds'
  | 'drivesizing'
  | 'quaternion'
  | 'inertia'
  | 'bandwidth'
  | 'diffdrive'
  | 'uav'
  | 'tftree'
  | 'costmap'
  | 'yaml'
  | 'inspector';

export default function RoboticsWorkbench() {
  const [activeTool, setActiveTool] = useState<ToolId>('quaternion');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // 1. Quaternion <-> Euler state (ROS REP-103 ZYX)
  const [qx, setQx] = useState('0');
  const [qy, setQy] = useState('0');
  const [qz, setQz] = useState('0.707107');
  const [qw, setQw] = useState('0.707107');
  const [eRoll, setERoll] = useState('0');
  const [ePitch, setEPitch] = useState('0');
  const [eYaw, setEYaw] = useState('90');

  // 2. URDF Inertia state
  const [shape, setShape] = useState<InertiaShape>('box');
  const [mass, setMass] = useState('4.5');
  const [dimX, setDimX] = useState('0.42');
  const [dimY, setDimY] = useState('0.32');
  const [dimZ, setDimZ] = useState('0.14');
  const [radius, setRadius] = useState('0.08');
  const [length, setLength] = useState('0.22');

  // 3. Sensor bandwidth state
  const [sensorMode, setSensorMode] = useState<'camera' | 'lidar'>('camera');
  const [camW, setCamW] = useState('1280');
  const [camH, setCamH] = useState('720');
  const [camFps, setCamFps] = useState('30');
  const [camBpp, setCamBpp] = useState('3');
  const [lidarPts, setLidarPts] = useState('1310720');
  const [lidarBpp, setLidarBpp] = useState('16');

  // 4. Differential-drive AMR kinematics
  const [wheelR, setWheelR] = useState('0.0825');
  const [trackW, setTrackW] = useState('0.36');
  const [maxRpm, setMaxRpm] = useState('180');
  const [cmdVelX, setCmdVelX] = useState('0.80');
  const [cmdVelW, setCmdVelW] = useState('1.20');

  // 5. UAV Thrust & Endurance estimator
  const [uavMass, setUavMass] = useState('1.85');
  const [uavRotors, setUavRotors] = useState('4');
  const [uavThrustEach, setUavThrustEach] = useState('1.35');
  const [uavBatteryWh, setUavBatteryWh] = useState('99.9');
  const [uavHoverW, setUavHoverW] = useState('245');
  const [uavAvionicsW, setUavAvionicsW] = useState('18');

  // 6. Robotics Card YAML Generator
  const [cardOwner, setCardOwner] = useState('org-or-author');
  const [cardRepo, setCardRepo] = useState('ros2-autonomous-stack');
  const [cardTitle, setCardTitle] = useState('ROS 2 Autonomous Mobile Stack');
  const [cardDomain, setCardDomain] = useState('Mobile Robotics');
  const [cardLicense, setCardLicense] = useState('Apache-2.0');
  const [cardDistros, setCardDistros] = useState('Humble, Jazzy, Lyrical');
  const [cardSimulators, setCardSimulators] = useState('Gazebo, Isaac Sim');
  const [cardSource, setCardSource] = useState('https://github.com/org-or-author/ros2-autonomous-stack');

  // 7. TF2 Tree Inspector
  const [tfPreset, setTfPreset] = useState<TfTreePresetKey>('mobile_amr');
  const [tfSensorChild, setTfSensorChild] = useState('laser_link');
  const [tfOffsetX, setTfOffsetX] = useState('0.18');
  const [tfOffsetZ, setTfOffsetZ] = useState('0.24');
  const [tfYawDeg, setTfYawDeg] = useState('0');

  // 8. Nav2 Costmap Parameter Helper
  const [cmMode, setCmMode] = useState<'circular' | 'rectangular'>('rectangular');
  const [cmRadius, setCmRadius] = useState('0.22');
  const [cmLen, setCmLen] = useState('0.62');
  const [cmWidth, setCmWidth] = useState('0.46');
  const [cmInflation, setCmInflation] = useState('0.65');
  const [cmScaling, setCmScaling] = useState('3.0');
  const [cmResolution, setCmResolution] = useState('0.05');

  // 10. 2026 ROS 2 / Ubuntu / Gazebo / Jetson Compat Matrix & Dockerfile Generator
  const [compatTarget, setCompatTarget] = useState<string>('jazzy-2404');
  const [compatGoal, setCompatGoal] = useState<CompatGoal>('nav2_amr');

  // 11. Client-Side URDF / Xacro Sanity Validator
  const [urdfSampleXml, setUrdfSampleXml] = useState<string>(
    `<robot name="amr_base">\n  <link name="base_footprint"/>\n  <link name="chassis_link">\n    <inertial>\n      <mass value="12.5"/>\n      <inertia ixx="0.21" ixy="0" ixz="0" iyy="0.34" iyz="0" izz="0.41"/>\n    </inertial>\n    <visual>\n      <geometry><mesh filename="package://amr_desc/meshes/body.stl"/></geometry>\n    </visual>\n  </link>\n  <joint name="base_to_chassis" type="fixed">\n    <parent link="base_footprint"/>\n    <child link="chassis_link"/>\n  </joint>\n</robot>`
  );

  // 12. DDS / rmw_zenoh_cpp QoS Config Generator
  const [ddsRmw, setDdsRmw] = useState<DdsRmwType>('zenoh');
  const [ddsScenario, setDdsScenario] = useState<DdsScenario>('wifi_fleet');

  // 13. Drive Motor, Gearbox & Battery Sizing (SI + Imperial UI toggle)
  const [driveUnits, setDriveUnits] = useState<'metric' | 'imperial'>('metric');
  const [driveMass, setDriveMass] = useState('28');
  const [driveWheels, setDriveWheels] = useState('2');
  const [driveRadius, setDriveRadius] = useState('0.10');
  const [driveGradeDeg, setDriveGradeDeg] = useState('12');
  const [driveSpeed, setDriveSpeed] = useState('1.4');
  const [driveAccel, setDriveAccel] = useState('0.8');
  const [driveMuRoll, setDriveMuRoll] = useState('0.025');
  const [driveMuStatic, setDriveMuStatic] = useState('0.65');
  const [driveGear, setDriveGear] = useState('16');
  const [driveEta, setDriveEta] = useState('0.82');
  const [driveVolts, setDriveVolts] = useState('24');
  const [driveWh, setDriveWh] = useState('576');

  function applyQuatPreset(rollDeg: number, pitchDeg: number, yawDeg: number) {
    const q = eulerDegToQuaternion(rollDeg, pitchDeg, yawDeg);
    setQx(q.x.toFixed(6));
    setQy(q.y.toFixed(6));
    setQz(q.z.toFixed(6));
    setQw(q.w.toFixed(6));
    setERoll(String(rollDeg));
    setEPitch(String(pitchDeg));
    setEYaw(String(yawDeg));
  }

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const rawTool = params.get('tool');
    const t = (rawTool === 'urdf' ? 'inertia' : rawTool) as ToolId | null;
    if (
      t &&
      [
        'compat',
        'urdfcheck',
        'dds',
        'drivesizing',
        'quaternion',
        'inertia',
        'bandwidth',
        'diffdrive',
        'uav',
        'tftree',
        'costmap',
        'yaml',
        'inspector'
      ].includes(t)
    ) {
      setActiveTool(t);
    }
    const targetParam = params.get('target');
    if (targetParam && ROS_COMPAT_MATRIX.some((r) => r.id === targetParam)) {
      setCompatTarget(targetParam);
    }
    const goalParam = params.get('goal') as CompatGoal | null;
    if (goalParam && ['nav2_amr', 'px4_sitl', 'isaac_perception', 'base_dev'].includes(goalParam)) {
      setCompatGoal(goalParam);
    }
    const preset = params.get('preset');
    if (preset === 'ned-enu') {
      applyQuatPreset(180, 0, 90);
    } else if (preset === 'identity') {
      applyQuatPreset(0, 0, 0);
    }
    const hub = params.get('hub');
    if (hub && hub.includes('/')) {
      const [owner, repo] = hub.split('/');
      if (owner && repo) {
        setCardOwner(owner);
        setCardRepo(repo);
        setCardSource(`https://github.com/${owner}/${repo}`);
      }
    }
  }, []);

  const eulerResult = useMemo(() => {
    return quaternionToEuler({
      x: Number(qx) || 0,
      y: Number(qy) || 0,
      z: Number(qz) || 0,
      w: Number(qw) || 0
    });
  }, [qx, qy, qz, qw]);

  function applyEuler() {
    applyQuatPreset(Number(eRoll) || 0, Number(ePitch) || 0, Number(eYaw) || 0);
  }

  const inertiaResult = useMemo(() => {
    return computeUrdfInertia({
      shape,
      massKg: Number(mass) || 0,
      x: Number(dimX) || 0,
      y: Number(dimY) || 0,
      z: Number(dimZ) || 0,
      radius: Number(radius) || 0,
      length: Number(length) || 0
    });
  }, [shape, mass, dimX, dimY, dimZ, radius, length]);

  const bandwidthResult = useMemo(() => {
    return estimateSensorBandwidth({
      mode: sensorMode,
      width: Number(camW) || 0,
      height: Number(camH) || 0,
      fps: Number(camFps) || 0,
      bytesPerPixel: Number(camBpp) || 1,
      lidarPointsPerSec: Number(lidarPts) || 0,
      bytesPerPoint: Number(lidarBpp) || 4
    });
  }, [sensorMode, camW, camH, camFps, camBpp, lidarPts, lidarBpp]);

  const diffDriveResult = useMemo(() => {
    return computeDiffDriveKinematics({
      wheelRadiusM: Number(wheelR) || 0.0825,
      trackWidthM: Number(trackW) || 0.36,
      maxWheelRpm: Number(maxRpm) || 180,
      targetLinearMs: Number(cmdVelX) || 0,
      targetAngularRadS: Number(cmdVelW) || 0
    });
  }, [wheelR, trackW, maxRpm, cmdVelX, cmdVelW]);

  const uavResult = useMemo(() => {
    return estimateUavFlight({
      auwKg: Number(uavMass) || 1.85,
      rotorCount: Number(uavRotors) || 4,
      maxThrustPerRotorKg: Number(uavThrustEach) || 1.35,
      batteryWh: Number(uavBatteryWh) || 99.9,
      hoverPowerW: Number(uavHoverW) || 245,
      avionicsW: Number(uavAvionicsW) || 18
    });
  }, [uavMass, uavRotors, uavThrustEach, uavBatteryWh, uavHoverW, uavAvionicsW]);

  const generatedCardYaml = useMemo(
    () =>
      generateWorkbenchCardYaml({
        owner: cardOwner,
        repo: cardRepo,
        title: cardTitle,
        domain: cardDomain,
        license: cardLicense,
        distros: cardDistros,
        simulators: cardSimulators,
        sourceUrl: cardSource
      }),
    [cardOwner, cardRepo, cardTitle, cardDomain, cardLicense, cardDistros, cardSimulators, cardSource]
  );

  const tfTreeResult = useMemo(
    () =>
      generateTfTreePreset(
        tfPreset,
        tfSensorChild,
        Number(tfOffsetX) || 0,
        Number(tfOffsetZ) || 0,
        Number(tfYawDeg) || 0
      ),
    [tfPreset, tfSensorChild, tfOffsetX, tfOffsetZ, tfYawDeg]
  );

  const costmapResult = useMemo(
    () =>
      calculateNav2CostmapParams({
        footprintMode: cmMode,
        robotRadiusM: Number(cmRadius) || 0.22,
        lengthM: Number(cmLen) || 0.62,
        widthM: Number(cmWidth) || 0.46,
        inflationRadiusM: Number(cmInflation) || 0.65,
        costScalingFactor: Number(cmScaling) || 3.0,
        resolutionM: Number(cmResolution) || 0.05
      }),
    [cmMode, cmRadius, cmLen, cmWidth, cmInflation, cmScaling, cmResolution]
  );

  const compatResult = useMemo(
    () => generateCompatDockerfile(compatTarget, compatGoal),
    [compatTarget, compatGoal]
  );

  const urdfValidationResult = useMemo(
    () => validateUrdfXmlClientSide(urdfSampleXml),
    [urdfSampleXml]
  );

  const ddsConfigResult = useMemo(
    () => generateDdsQosConfig(ddsRmw, ddsScenario),
    [ddsRmw, ddsScenario]
  );

  const driveSizingResult = useMemo(() => {
    const rawMass = Number(driveMass) || 28;
    const rawRadius = Number(driveRadius) || (driveUnits === 'imperial' ? 4 : 0.1);
    const rawSpeed = Number(driveSpeed) || (driveUnits === 'imperial' ? 4.5 : 1.4);
    const rawAccel = Number(driveAccel) || (driveUnits === 'imperial' ? 2.6 : 0.8);
    return computeDriveSizing({
      robotMassKg: driveUnits === 'imperial' ? rawMass * 0.453592 : rawMass,
      drivenWheels: Number(driveWheels) || 2,
      wheelRadiusM: driveUnits === 'imperial' ? rawRadius * 0.0254 : rawRadius,
      maxGradeDeg: Number(driveGradeDeg) || 0,
      targetSpeedMs: driveUnits === 'imperial' ? rawSpeed * 0.3048 : rawSpeed,
      accelMs2: driveUnits === 'imperial' ? rawAccel * 0.3048 : rawAccel,
      rollingMu: Number(driveMuRoll) || 0.025,
      staticFrictionMu: Number(driveMuStatic) || 0.65,
      gearRatio: Number(driveGear) || 16,
      drivetrainEfficiency: Number(driveEta) || 0.82,
      packVoltageV: Number(driveVolts) || 24,
      packWh: Number(driveWh) || 576
    });
  }, [
    driveUnits,
    driveMass,
    driveWheels,
    driveRadius,
    driveGradeDeg,
    driveSpeed,
    driveAccel,
    driveMuRoll,
    driveMuStatic,
    driveGear,
    driveEta,
    driveVolts,
    driveWh
  ]);

  function selectTool(id: ToolId) {
    setActiveTool(id);
    if (typeof window !== 'undefined') {
      const next = new URL(window.location.href);
      next.searchParams.set('tool', id);
      window.history.replaceState(null, '', next.toString());
    }
  }

  function toggleDriveUnits(next: 'metric' | 'imperial') {
    if (next === driveUnits) return;
    const m = Number(driveMass) || 0;
    const r = Number(driveRadius) || 0;
    const v = Number(driveSpeed) || 0;
    const a = Number(driveAccel) || 0;
    if (next === 'imperial') {
      setDriveMass((m / 0.453592).toFixed(1));
      setDriveRadius((r / 0.0254).toFixed(2));
      setDriveSpeed((v / 0.3048).toFixed(2));
      setDriveAccel((a / 0.3048).toFixed(2));
    } else {
      setDriveMass((m * 0.453592).toFixed(1));
      setDriveRadius((r * 0.0254).toFixed(3));
      setDriveSpeed((v * 0.3048).toFixed(2));
      setDriveAccel((a * 0.3048).toFixed(2));
    }
    setDriveUnits(next);
  }

  function copy(key: string, text: string) {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
  }

  const tools = [
    {
      id: 'compat',
      tag: '2026 MATRIX',
      label: 'Compat Matrix & Dockerfile',
      benefit: 'Pair Lyrical/Jazzy/Humble/JetPack with pinned Gazebo + Dockerfile.',
      whenToUse: 'Use before creating any ROS 2 workspace or Orin image so Ubuntu, Gazebo, and EOL windows match.',
      icon: Cpu
    },
    {
      id: 'urdfcheck',
      tag: 'ZERO-UPLOAD',
      label: 'URDF Sanity Validator',
      benefit: 'Catch missing inertia, zero mass, mm-vs-m mesh traps & orphan joints.',
      whenToUse: 'Paste proprietary URDF or Xacro XML locally to catch contact physics bombs before Gazebo or MuJoCo launches.',
      icon: ShieldCheck
    },
    {
      id: 'dds',
      tag: 'DDS / ZENOH',
      label: 'DDS & Zenoh QoS Config',
      benefit: 'Generate Wi-Fi unicast CycloneDDS, FastDDS, or Zenoh router configs.',
      whenToUse: 'Eliminate SPDP multicast storms and dropped PointCloud2 frames across robot fleets or LiDAR buses.',
      icon: Network
    },
    {
      id: 'drivesizing',
      tag: 'TORQUE / BATT',
      label: 'Drive Motor & Battery Sizing',
      benefit: 'Size motor torque, slip traction ceiling & 85% DoD runtime with equations.',
      whenToUse: 'Use during CAD & actuator selection to verify hill-climb torque, slip margin, and usable Wh runtime.',
      icon: Wrench
    },
    {
      id: 'quaternion',
      tag: 'TF / REP-103',
      label: 'Quaternion ↔ Euler',
      benefit: 'Convert TF2 quaternions, RPY angles, and SO(3) matrices.',
      whenToUse: 'Use when translating sensor frames (e.g., PX4 NED to ROS 2 ENU) or checking URDF joint rotations.',
      icon: Compass
    },
    {
      id: 'inertia',
      tag: 'URDF',
      label: 'Inertia Tensor',
      benefit: 'Compute box, cylinder, or sphere <inertial> XML blocks.',
      whenToUse: 'Use before launching Gazebo or MuJoCo links so contact physics stay numerically stable.',
      icon: Box
    },
    {
      id: 'bandwidth',
      tag: 'MCAP / Bus',
      label: 'Sensor Sizing',
      benefit: 'Size raw LiDAR/camera bitrate and rosbag disk storage.',
      whenToUse: 'Use before field tests to verify USB/Ethernet link headroom and NVMe storage duration.',
      icon: Activity
    },
    {
      id: 'diffdrive',
      tag: 'Nav2',
      label: 'Diff-Drive Limits',
      benefit: 'Check wheel saturation and minimum turning radius.',
      whenToUse: 'Use when tuning Nav2 velocity limits against physical robot track width and motor RPM.',
      icon: Gauge
    },
    {
      id: 'uav',
      tag: 'PX4 / UAV',
      label: 'UAV Thrust & Hover',
      benefit: 'Estimate multirotor thrust-to-weight ratio and flight time.',
      whenToUse: 'Use when validating airframe weight budgets before outdoor autonomous PX4 flights.',
      icon: Plane
    },
    {
      id: 'yaml',
      tag: 'Metadata',
      label: 'Card YAML',
      benefit: 'Scaffold structured SARISA Hub metadata YAML.',
      whenToUse: 'Use when preparing a verified robotics stack submission for pull requests or reviews.',
      icon: FileCode2
    },
    {
      id: 'tftree',
      tag: 'ROS 2 TF2',
      label: 'TF2 Tree Inspector',
      benefit: 'Verify map->odom->base_link chains & static TF CLI.',
      whenToUse: 'Use when debugging dropped laser scans, Nav2 costmap transforms, or URDF sensor mounts.',
      icon: GitBranch
    },
    {
      id: 'costmap',
      tag: 'Nav2',
      label: 'Nav2 Costmap Helper',
      benefit: 'Validate robot footprint vs inflation clearance & YAML.',
      whenToUse: 'Use when tuning inflation_radius and cost_scaling_factor so planners do not clip corners.',
      icon: Layers
    },
    {
      id: 'inspector',
      tag: 'WebGL',
      label: '3D Frame Viewer',
      benefit: 'Inspect live 3D TF coordinate transforms on demand.',
      whenToUse: 'Use to visually confirm roll, pitch, yaw, and altitude axes across vehicle frames.',
      icon: Orbit
    }
  ] as const;

  useEffect(() => {
    const raw = sessionStorage.getItem('workbench-load');
    if (!raw) return;
    sessionStorage.removeItem('workbench-load');
    const data = JSON.parse(raw);
    const setters: Record<string, (v: string) => void> = {qx: setQx,qy: setQy,qz: setQz,qw: setQw,eRoll: setERoll,ePitch: setEPitch,eYaw: setEYaw,mass: setMass,dimX: setDimX,dimY: setDimY,dimZ: setDimZ,radius: setRadius,length: setLength,camW: setCamW,camH: setCamH,camFps: setCamFps,camBpp: setCamBpp,lidarPts: setLidarPts,lidarBpp: setLidarBpp,wheelR: setWheelR,trackW: setTrackW,maxRpm: setMaxRpm,cmdVelX: setCmdVelX,cmdVelW: setCmdVelW,uavMass: setUavMass,uavRotors: setUavRotors,uavThrustEach: setUavThrustEach,uavBatteryWh: setUavBatteryWh,uavHoverW: setUavHoverW,uavAvionicsW: setUavAvionicsW};
    for (const [key, set] of Object.entries(setters)) {
      if (typeof data?.[key] === 'string' && data[key].length < 64 && Number.isFinite(Number(data[key]))) set(data[key]);
    }
  }, []);
  const activeToolMeta = tools.find((t) => t.id === activeTool)!;
  const inputCls =
    'mt-1.5 w-full min-h-[44px] rounded-[8px] border border-[#E4E4E7] bg-white px-3.5 font-mono text-[14px] tabular-nums text-[#09090B] focus:border-[#2563EB] focus:outline-none dark:border-[#27272A] dark:bg-[#0A0A0B] dark:text-[#FAFAFA] dark:focus:border-[#3B82F6]';

  return (
    <div className="space-y-8">
      <button type="button" className="text-sm font-semibold text-[#22D3EE]" onClick={() => {
        sessionStorage.setItem('workbench-draft', JSON.stringify({qx, qy, qz, qw, eRoll, ePitch, eYaw, mass, dimX, dimY, dimZ, radius, length, camW, camH, camFps, camBpp, lidarPts, lidarBpp, wheelR, trackW, maxRpm, cmdVelX, cmdVelW, uavMass, uavRotors, uavThrustEach, uavBatteryWh, uavHoverW, uavAvionicsW}));
        window.location.assign('/cloud.html');
      }}>Save or load numeric presets · Cloud ↗</button>
      {/* Symmetrical Instrument Selector */}
      <div
        role="tablist"
        aria-label="Workbench engineering tools"
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {tools.map((tool) => {
          const Icon = tool.icon;
          const active = activeTool === tool.id;
          return (
            <button
              key={tool.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => selectTool(tool.id)}
              className={`flex min-h-[92px] flex-col justify-between rounded-[12px] border p-4 text-left transition-all duration-150 ${
                active
                  ? 'border-[#007AFF] bg-[#007AFF]/10 text-[#1D1D1F] shadow-sm dark:border-[#0A84FF] dark:bg-[#0A84FF]/15 dark:text-[#F5F5F7]'
                  : 'border-black/[0.08] bg-white/60 text-[#1D1D1F] hover:border-[#007AFF]/45 dark:border-white/15 dark:bg-white/[0.05] dark:text-[#F5F5F7] dark:hover:border-[#0A84FF]/50 dark:hover:bg-white/10'
              }`}
            >
              <div className="flex w-full items-center justify-between gap-2">
                <span className={`inline-flex items-center gap-2 text-[14px] font-semibold ${active ? 'text-[#005BBF] dark:text-[#5CB0FF]' : ''}`}>
                  <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{tool.label}</span>
                </span>
                <span className="font-mono text-[12px] font-medium text-zinc-600 dark:text-zinc-400">{tool.tag}</span>
              </div>
              <p className="mt-2 text-[13px] leading-[1.45] text-zinc-600 dark:text-zinc-400">
                {tool.benefit}
              </p>
            </button>
          );
        })}
      </div>

      {/* Main Active Instrument Readout Panel */}
      <div className="mac-glass sr-card min-w-0 max-w-full overflow-hidden p-5 sm:p-8 space-y-6" role="tabpanel" aria-label={activeToolMeta.label}>
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[8px] border border-zinc-200 bg-zinc-50 px-4 py-3 text-[13px] text-zinc-600 dark:border-white/10 dark:bg-black dark:text-zinc-400">
          <span>
            <strong className="font-semibold text-zinc-950 dark:text-white">Instrument scope: </strong>
            {activeToolMeta.whenToUse}
          </span>
          <span className="font-mono text-[12px] text-[#005BBF] dark:text-[#5CB0FF]">LOCAL // 0 UPLOADS</span>
        </div>
        {/* TOOL 10: 2026 ROS 2 / Ubuntu / Gazebo / Jetson Compat Matrix + Dockerfile Generator */}
        {activeTool === 'compat' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-[21px] font-semibold text-[#0F172A] dark:text-[#F3F5F8]">
                  Late-2026 ROS 2, Ubuntu, Gazebo &amp; JetPack Compatibility Matrix
                </h2>
                <p className="mt-1 text-[14px] text-[#475569] dark:text-[#94A3B8]">
                  Select your target OS / hardware and mission stack to output safe EOL-verified package pairs and ready-to-build Dockerfiles.
                </p>
              </div>
              <button
                type="button"
                onClick={() => copy('compat-df', compatResult.dockerfile)}
                className="sr-btn-primary !min-h-[40px] !px-4 text-[13px]"
              >
                {copiedKey === 'compat-df' ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                {copiedKey === 'compat-df' ? 'Copied Dockerfile' : 'Copy Dockerfile'}
              </button>
            </div>

            <div className="overflow-x-auto rounded-[10px] border border-[#E2E8F0] dark:border-[#1D2433]">
              <table className="w-full min-w-[680px] border-collapse text-left text-[13px]">
                <thead>
                  <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC] font-mono text-[12px] text-[#475569] dark:border-[#1D2433] dark:bg-[#090B10] dark:text-[#94A3B8]">
                    <th className="px-3.5 py-2.5 font-medium">Select Target</th>
                    <th className="px-3.5 py-2.5 font-medium">Base OS / L4T</th>
                    <th className="px-3.5 py-2.5 font-medium">Gazebo</th>
                    <th className="px-3.5 py-2.5 font-medium">Support EOL</th>
                    <th className="px-3.5 py-2.5 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1D2433]">
                  {ROS_COMPAT_MATRIX.map((r) => {
                    const selected = r.id === compatTarget;
                    return (
                      <tr
                        key={r.id}
                        className={selected ? 'bg-red-50/70 dark:bg-zinc-900' : 'hover:bg-zinc-50 dark:hover:bg-zinc-900/50'}
                      >
                        <td className="px-3.5 py-2.5">
                          <button
                            type="button"
                            onClick={() => setCompatTarget(r.id)}
                            className="font-semibold text-left text-[#1D1D1F] hover:text-[#005BBF] dark:text-[#F5F5F7] dark:hover:text-[#5CB0FF]"
                          >
                            {selected ? '● ' : '○ '}
                            {r.rosDistro}
                          </button>
                        </td>
                        <td className="px-3.5 py-2.5 font-mono text-[12px] text-[#475569] dark:text-[#94A3B8]">{r.ubuntu}</td>
                        <td className="px-3.5 py-2.5 font-mono text-[12px] text-[#475569] dark:text-[#94A3B8]">{r.gazebo}</td>
                        <td className="px-3.5 py-2.5 font-mono text-[12px] text-[#0F172A] dark:text-[#F3F5F8]">{r.eolLabel}</td>
                        <td className="px-3.5 py-2.5">
                          <span
                            className={`rounded-[5px] px-2 py-0.5 font-mono text-[12px] font-semibold uppercase ${
                              r.status === 'recommended'
                                ? 'bg-[#10B981]/15 text-[#047857] dark:text-[#10B981]'
                                : r.status === 'maintenance'
                                  ? 'bg-[#F59E0B]/15 text-[#B45309] dark:text-[#FCD34D]'
                                  : 'bg-[#EF4444]/15 text-[#B91C1C] dark:text-[#FCA5A5]'
                            }`}
                          >
                            {r.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {([
                { id: 'nav2_amr', label: 'Nav2 Ground AMR' },
                { id: 'px4_sitl', label: 'PX4 / MAVROS Aerial' },
                { id: 'isaac_perception', label: 'CUDA / Perception' },
                { id: 'base_dev', label: 'Zenoh + Foxglove Dev' }
              ] as const).map((g) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setCompatGoal(g.id)}
                  className={`min-h-[44px] rounded-full border px-3.5 text-[13px] font-semibold transition-colors ${
                    compatGoal === g.id
                      ? 'border-[#0066D6] bg-[#0066D6] text-white dark:border-[#006AE0] dark:bg-[#006AE0] dark:text-white'
                      : 'border-zinc-200 bg-zinc-50 text-zinc-900 dark:border-white/10 dark:bg-black dark:text-white'
                  }`}
                >
                  Goal: {g.label}
                </button>
              ))}
            </div>

            {compatResult.warnings.length > 0 && (
              <div className="rounded-[8px] border border-[#F59E0B]/50 bg-[#FFFBEB] p-4 text-[13px] text-[#92400E] dark:bg-[#1C1408] dark:text-[#FCD34D]">
                <strong className="font-semibold">Compatibility alert: </strong>
                {compatResult.warnings.join(' ')}
              </div>
            )}

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-[10px] border border-zinc-800 bg-zinc-950 p-4 text-zinc-100">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-[12px] font-semibold text-zinc-400">Dockerfile ({compatResult.row.baseImage})</span>
                  <button
                    type="button"
                    onClick={() => copy('compat-df', compatResult.dockerfile)}
                    className="font-mono text-[12px] text-[#5CB0FF] hover:underline"
                  >
                    {copiedKey === 'compat-df' ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <pre className="overflow-x-auto font-mono text-[12px] leading-relaxed text-[#6EE7B7]">{compatResult.dockerfile}</pre>
              </div>
              <div className="rounded-[10px] border border-zinc-800 bg-zinc-950 p-4 text-zinc-100">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-[12px] font-semibold text-zinc-400">Native Host apt Snippet</span>
                  <button
                    type="button"
                    onClick={() => copy('compat-apt', compatResult.aptSetup)}
                    className="font-mono text-[12px] text-[#5CB0FF] hover:underline"
                  >
                    {copiedKey === 'compat-apt' ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <pre className="overflow-x-auto font-mono text-[12px] leading-relaxed text-zinc-200">{compatResult.aptSetup}</pre>
              </div>
            </div>
          </div>
        )}

        {/* TOOL 11: Client-Side URDF / Xacro Sanity Validator */}
        {activeTool === 'urdfcheck' && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-[21px] font-semibold text-[#0F172A] dark:text-[#F3F5F8]">
                    URDF / Xacro Sanity Validator
                  </h2>
                  <p className="mt-1 text-[13px] text-[#475569] dark:text-[#94A3B8]">
                    Runs locally on pasted XML — never leaves your browser tab.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setUrdfSampleXml(
                      `<robot xmlns:xacro="http://www.ros.org/wiki/xacro" name="broken_arm">\n  <link name="base_link"/>\n  <link name="wrist_link">\n    <inertial><mass value="0"/><inertia ixx="0" ixy="0" ixz="0" iyy="0" iyz="0" izz="0"/></inertial>\n    <visual><geometry><mesh filename="package://arm/wrist.stl"/></geometry></visual>\n  </link>\n  <joint name="j1" type="revolute">\n    <parent link="missing_parent"/>\n    <child link="wrist_link"/>\n  </joint>\n</robot>`
                    )
                  }
                  className="sr-btn-secondary min-h-[38px] text-[12px]"
                >
                  Load Buggy Sample
                </button>
              </div>

              <label className="block">
                <span className="sr-only">Paste URDF or Xacro XML</span>
                <textarea
                  value={urdfSampleXml}
                  onChange={(e) => setUrdfSampleXml(e.target.value)}
                  rows={14}
                  className="w-full rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] p-3 font-mono text-[12px] text-[#0F172A] focus:border-[#0284C7] focus:outline-none dark:border-[#1D2433] dark:bg-[#090B10] dark:text-[#F3F5F8]"
                />
              </label>
            </div>

            <div className="space-y-4 rounded-[10px] border border-[#1D2433] bg-[#090B10] p-5 text-[#F3F5F8] lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#1D2433] pb-3">
                <div>
                  <span className="font-mono text-[12px] text-[#94A3B8]">
                    Parsed: {urdfValidationResult.linkCount} links &middot; {urdfValidationResult.jointCount} joints
                  </span>
                </div>
                <span
                  className={`rounded-[5px] px-2.5 py-1 font-mono text-[12px] font-semibold ${
                    urdfValidationResult.isValid
                      ? 'bg-[#10B981] text-[#022C22]'
                      : 'bg-[#EF4444]/20 text-[#FCA5A5]'
                  }`}
                >
                  {urdfValidationResult.isValid ? 'PASS (No Blocking Errors)' : 'FAIL (Solver Hazards Found)'}
                </span>
              </div>

              {urdfValidationResult.issues.length === 0 ? (
                <p className="rounded-[8px] border border-[#10B981]/40 bg-[#10B981]/10 p-4 text-[14px] text-[#6EE7B7]">
                  All parsed links contain positive mass and diagonal inertia, and all joint chains resolve cleanly.
                </p>
              ) : (
                <ul className="space-y-3">
                  {urdfValidationResult.issues.map((issue, i) => (
                    <li
                      key={`${issue.element}-${i}`}
                      className={`rounded-[8px] border p-3.5 ${
                        issue.severity === 'error'
                          ? 'border-[#EF4444]/40 bg-[#EF4444]/10'
                          : 'border-[#F59E0B]/40 bg-[#F59E0B]/10'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-[12px]">
                        <span className="font-semibold text-[#F3F5F8]">{issue.element}</span>
                        <span className={issue.severity === 'error' ? 'text-[#FCA5A5]' : 'text-[#FCD34D]'}>
                          {issue.severity.toUpperCase()}
                        </span>
                      </div>
                      <p className="mt-1 text-[13px] text-[#F3F5F8]">{issue.message}</p>
                      <p className="mt-1.5 text-[12px] text-zinc-400">
                        <strong className="text-[#5CB0FF]">Fix:</strong> {issue.fixHint}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* TOOL 12: DDS / rmw_zenoh_cpp QoS Config Generator */}
        {activeTool === 'dds' && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-2 font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#475569] dark:text-[#94A3B8]">
                  Middleware RMW Implementation
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {([
                    { id: 'zenoh', label: 'rmw_zenoh' },
                    { id: 'cyclonedds', label: 'CycloneDDS' },
                    { id: 'fastdds', label: 'FastDDS' }
                  ] as const).map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setDdsRmw(r.id)}
                      className={`min-h-[44px] rounded-full border px-2 font-mono text-[12px] font-semibold ${
                        ddsRmw === r.id
                          ? 'border-[#0066D6] bg-[#0066D6] text-white dark:border-[#006AE0] dark:bg-[#006AE0] dark:text-white'
                          : 'border-zinc-200 bg-zinc-50 text-zinc-900 dark:border-white/10 dark:bg-black dark:text-white'
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#475569] dark:text-[#94A3B8]">
                  Operating Scenario
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {([
                    { id: 'wifi_fleet', label: 'Wi-Fi / Fleet' },
                    { id: 'high_rate_lidar', label: '3D LiDAR Bus' },
                    { id: 'single_host_shm', label: 'Single Host SHM' }
                  ] as const).map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setDdsScenario(s.id)}
                      className={`min-h-[44px] rounded-full border px-2 font-mono text-[12px] font-semibold ${
                        ddsScenario === s.id
                          ? 'border-[#0066D6] bg-[#0066D6] text-white dark:border-[#006AE0] dark:bg-[#006AE0] dark:text-white'
                          : 'border-zinc-200 bg-zinc-50 text-zinc-900 dark:border-white/10 dark:bg-black dark:text-white'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-[8px] border border-[#F59E0B]/50 bg-[#FFFBEB] p-4 text-[13px] leading-[1.5] text-[#92400E] dark:bg-[#1C1408] dark:text-[#FCD34D]">
              <strong className="font-semibold">Why default RELIABLE + KEEP_LAST(10) fails here: </strong>
              {ddsConfigResult.whyItBreaksWarning}
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-[10px] border border-zinc-800 bg-zinc-950 p-4 text-zinc-100">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-[12px] font-semibold text-zinc-400">{ddsConfigResult.filename}</span>
                  <button
                    type="button"
                    onClick={() => copy('dds-cfg', ddsConfigResult.configText)}
                    className="font-mono text-[12px] text-[#5CB0FF] hover:underline"
                  >
                    {copiedKey === 'dds-cfg' ? 'Copied' : 'Copy Config'}
                  </button>
                </div>
                <pre className="overflow-x-auto font-mono text-[12px] leading-relaxed text-[#6EE7B7]">{ddsConfigResult.configText}</pre>
              </div>
              <div className="rounded-[10px] border border-zinc-800 bg-zinc-950 p-4 text-zinc-100">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-[12px] font-semibold text-zinc-400">Launch Environment Exports</span>
                  <button
                    type="button"
                    onClick={() => copy('dds-env', ddsConfigResult.launchEnvSnippet)}
                    className="font-mono text-[12px] text-[#5CB0FF] hover:underline"
                  >
                    {copiedKey === 'dds-env' ? 'Copied' : 'Copy Exports'}
                  </button>
                </div>
                <pre className="overflow-x-auto font-mono text-[12px] leading-relaxed text-zinc-200">{ddsConfigResult.launchEnvSnippet}</pre>
              </div>
            </div>
          </div>
        )}

        {/* TOOL 13: Drive Motor, Gearbox & Battery Sizing Calculator */}
        {activeTool === 'drivesizing' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-[21px] font-semibold text-[#0F172A] dark:text-[#F3F5F8]">
                  Drive Motor &amp; Battery Sizer
                </h2>
                <div className="inline-flex rounded-full border border-zinc-200 p-0.5 dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => toggleDriveUnits('metric')}
                    className={`rounded-full px-3 py-1 font-mono text-[12px] font-semibold ${
                      driveUnits === 'metric'
                        ? 'bg-[#0066D6] text-white dark:bg-[#006AE0] dark:text-white'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    SI (kg, m, N·m)
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleDriveUnits('imperial')}
                    className={`rounded-full px-3 py-1 font-mono text-[12px] font-semibold ${
                      driveUnits === 'imperial'
                        ? 'bg-[#0066D6] text-white dark:bg-[#006AE0] dark:text-white'
                        : 'text-zinc-600 dark:text-zinc-400'
                    }`}
                  >
                    Imperial (lb, in, lb-in)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <label className="block">
                  <span className="text-[12px] font-medium text-[#475569] dark:text-[#94A3B8]">
                    Mass ({driveUnits === 'metric' ? 'kg' : 'lb'})
                  </span>
                  <input type="number" step="0.5" value={driveMass} onChange={(e) => setDriveMass(e.target.value)} className={inputCls} />
                </label>
                <label className="block">
                  <span className="text-[12px] font-medium text-[#475569] dark:text-[#94A3B8]">Driven Wheels / Actuators</span>
                  <input type="number" min="1" max="12" value={driveWheels} onChange={(e) => setDriveWheels(e.target.value)} className={inputCls} />
                </label>
                <label className="block">
                  <span className="text-[12px] font-medium text-[#475569] dark:text-[#94A3B8]">
                    Wheel Radius ({driveUnits === 'metric' ? 'm' : 'in'})
                  </span>
                  <input type="number" step="0.01" value={driveRadius} onChange={(e) => setDriveRadius(e.target.value)} className={inputCls} />
                </label>
                <label className="block">
                  <span className="text-[12px] font-medium text-[#475569] dark:text-[#94A3B8]">Max Slope (deg)</span>
                  <input type="number" step="1" value={driveGradeDeg} onChange={(e) => setDriveGradeDeg(e.target.value)} className={inputCls} />
                </label>
                <label className="block">
                  <span className="text-[12px] font-medium text-[#475569] dark:text-[#94A3B8]">
                    Target Speed ({driveUnits === 'metric' ? 'm/s' : 'ft/s'})
                  </span>
                  <input type="number" step="0.1" value={driveSpeed} onChange={(e) => setDriveSpeed(e.target.value)} className={inputCls} />
                </label>
                <label className="block">
                  <span className="text-[12px] font-medium text-[#475569] dark:text-[#94A3B8]">
                    Accel ({driveUnits === 'metric' ? 'm/s²' : 'ft/s²'})
                  </span>
                  <input type="number" step="0.1" value={driveAccel} onChange={(e) => setDriveAccel(e.target.value)} className={inputCls} />
                </label>
                <label className="block">
                  <span className="text-[12px] font-medium text-[#475569] dark:text-[#94A3B8]">Gear Ratio (G:1)</span>
                  <input type="number" step="1" value={driveGear} onChange={(e) => setDriveGear(e.target.value)} className={inputCls} />
                </label>
                <label className="block">
                  <span className="text-[12px] font-medium text-[#475569] dark:text-[#94A3B8]">Efficiency (eta)</span>
                  <input type="number" step="0.02" min="0.25" max="0.99" value={driveEta} onChange={(e) => setDriveEta(e.target.value)} className={inputCls} />
                </label>
                <label className="block">
                  <span className="text-[12px] font-medium text-[#475569] dark:text-[#94A3B8]">Pack Voltage (V)</span>
                  <input type="number" step="1" value={driveVolts} onChange={(e) => setDriveVolts(e.target.value)} className={inputCls} />
                </label>
                <label className="block">
                  <span className="text-[12px] font-medium text-[#475569] dark:text-[#94A3B8]">Battery Energy (Wh)</span>
                  <input type="number" step="10" value={driveWh} onChange={(e) => setDriveWh(e.target.value)} className={inputCls} />
                </label>
                <label className="block">
                  <span className="text-[12px] font-medium text-[#475569] dark:text-[#94A3B8]">Rolling Coeff (mu_r)</span>
                  <input type="number" step="0.005" value={driveMuRoll} onChange={(e) => setDriveMuRoll(e.target.value)} className={inputCls} />
                </label>
                <label className="block">
                  <span className="text-[12px] font-medium text-[#475569] dark:text-[#94A3B8]">Static Traction (mu_s)</span>
                  <input type="number" step="0.05" value={driveMuStatic} onChange={(e) => setDriveMuStatic(e.target.value)} className={inputCls} />
                </label>
              </div>
            </div>

            <div className="space-y-4 rounded-[10px] border border-zinc-800 bg-zinc-950 p-5 text-zinc-100 lg:col-span-6">
              <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
                <span className="font-mono text-[12px] font-semibold text-zinc-400">Torque, Slip &amp; 85% DoD Runtime</span>
                <button
                  type="button"
                  onClick={() => copy('drive-eq', driveSizingResult.equationsSummary)}
                  className="font-mono text-[12px] text-[#5CB0FF] hover:underline"
                >
                  {copiedKey === 'drive-eq' ? 'Copied' : 'Copy Equations'}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                <div className="rounded-[8px] bg-zinc-900 p-3">
                  <div className="text-[11px] text-zinc-400">Per-Wheel Torque</div>
                  <div className="mt-1 font-mono text-[16px] font-semibold text-[#5CB0FF] tabular-nums">
                    {driveUnits === 'metric'
                      ? `${driveSizingResult.wheelTorqueNm.toFixed(2)} N·m`
                      : `${(driveSizingResult.wheelTorqueNm * 8.85075).toFixed(1)} lb-in`}
                  </div>
                </div>
                <div className="rounded-[8px] bg-[#11151E] p-3">
                  <div className="text-[11px] text-[#94A3B8]">Motor Shaft Torque</div>
                  <div className="mt-1 font-mono text-[16px] font-semibold text-[#F3F5F8] tabular-nums">
                    {driveUnits === 'metric'
                      ? `${driveSizingResult.motorTorqueNm.toFixed(3)} N·m`
                      : `${(driveSizingResult.motorTorqueNm * 8.85075).toFixed(2)} lb-in`}
                  </div>
                </div>
                <div className="rounded-[8px] bg-[#11151E] p-3">
                  <div className="text-[11px] text-[#94A3B8]">Motor Speed</div>
                  <div className="mt-1 font-mono text-[16px] font-semibold text-[#F3F5F8] tabular-nums">
                    {driveSizingResult.motorRpm.toFixed(0)} RPM
                  </div>
                </div>
                <div className="rounded-[8px] bg-[#11151E] p-3">
                  <div className="text-[11px] text-[#94A3B8]">Peak Bus Draw</div>
                  <div className="mt-1 font-mono text-[16px] font-semibold text-[#F3F5F8] tabular-nums">
                    {driveSizingResult.elecPowerW.toFixed(0)} W ({driveSizingResult.peakCurrentA.toFixed(1)} A)
                  </div>
                </div>
                <div className="rounded-[8px] bg-[#11151E] p-3">
                  <div className="text-[11px] text-[#94A3B8]">Est. Slope Runtime</div>
                  <div className="mt-1 font-mono text-[16px] font-semibold text-[#10B981] tabular-nums">
                    {driveSizingResult.continuousRuntimeMin.toFixed(1)} min
                  </div>
                </div>
                <div className="rounded-[8px] bg-[#11151E] p-3">
                  <div className="text-[11px] text-[#94A3B8]">Tire Traction Check</div>
                  <div className={`mt-1 text-[14px] font-semibold ${driveSizingResult.isTractionLimited ? 'text-[#FCA5A5]' : 'text-[#10B981]'}`}>
                    {driveSizingResult.isTractionLimited ? 'Slip Risk!' : 'Within Grip'}
                  </div>
                </div>
              </div>

              <pre className="overflow-x-auto rounded-[8px] bg-[#11151E] p-3.5 font-mono text-[12px] leading-relaxed text-[#6EE7B7]">
                {driveSizingResult.equationsSummary}
              </pre>
            </div>
          </div>
        )}

        {/* TOOL 1: Quaternion <-> Euler */}
        {activeTool === 'quaternion' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-6">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-[21px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    ROS REP-103 Pose Frame Converter
                  </h2>
                  <p className="mt-1.5 text-[14px] leading-[1.45] text-[#6E6E73] dark:text-[#A1A1A6]">
                    Converts Hamilton quaternions (x, y, z, w) to intrinsic ZYX Roll-Pitch-Yaw matching{' '}
                    <code>tf2::Matrix3x3::getRPY</code>.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => applyQuatPreset(180, 0, 90)}
                  className="sr-btn-secondary shrink-0 text-[13px]"
                >
                  Load worked example (NED&harr;ENU)
                </button>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[14px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Quaternion input (dimensionless unit components)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => applyQuatPreset(0, 0, 90)}
                      className="min-h-[36px] rounded-full bg-[#F5F5F7] px-3 text-[12px] font-medium text-[#1D1D1F] hover:text-[#0066CC] dark:bg-black dark:text-[#F5F5F7] dark:hover:text-[#2997FF]"
                    >
                      +90&deg; Yaw
                    </button>
                    <button
                      type="button"
                      onClick={() => applyQuatPreset(0, 0, 0)}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-full bg-[#F5F5F7] px-3 text-[12px] font-medium text-[#1D1D1F] hover:text-[#0066CC] dark:bg-black dark:text-[#F5F5F7] dark:hover:text-[#2997FF]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" /> Identity
                    </button>
                  </div>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    ['q.x', qx, setQx],
                    ['q.y', qy, setQy],
                    ['q.z', qz, setQz],
                    ['q.w', qw, setQw]
                  ].map(([lbl, val, setter]) => (
                    <label key={String(lbl)} className="block">
                      <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">{String(lbl)}</span>
                      <input
                        type="number"
                        step="0.001"
                        value={String(val)}
                        onChange={(e) => (setter as (v: string) => void)(e.target.value)}
                        className={inputCls}
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="border-t border-black/[0.08] pt-5 dark:border-white/[0.1]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[14px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Euler ZYX angles (degrees)
                  </span>
                  <button
                    type="button"
                    onClick={applyEuler}
                    className="min-h-[38px] rounded-full bg-[#1D1D1F] px-4 text-[13px] font-medium text-white hover:opacity-90 dark:bg-[#F5F5F7] dark:text-[#000000]"
                  >
                    Euler &rarr; Quaternion
                  </button>
                </div>
                <div className="mt-2 grid grid-cols-3 gap-3">
                  {[
                    ['Roll X (deg)', eRoll, setERoll],
                    ['Pitch Y (deg)', ePitch, setEPitch],
                    ['Yaw Z (deg)', eYaw, setEYaw]
                  ].map(([lbl, val, setter]) => (
                    <label key={String(lbl)} className="block">
                      <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">{String(lbl)}</span>
                      <input
                        type="number"
                        step="0.1"
                        value={String(val)}
                        onChange={(e) => (setter as (v: string) => void)(e.target.value)}
                        className={inputCls}
                      />
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="min-w-0 space-y-4 rounded-[18px] bg-[#000000] p-5 sm:p-6 text-[#F5F5F7] lg:col-span-6">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/[0.14]">
                <span className="text-[13px] font-semibold text-[#A1A1A6]">
                  Normalized ZYX Readout &amp; SO(3) Matrix
                </span>
                <button
                  type="button"
                  onClick={() =>
                    copy(
                      'rpy',
                      `roll=${eulerResult.rollDeg.toFixed(4)}deg pitch=${eulerResult.pitchDeg.toFixed(
                        4
                      )}deg yaw=${eulerResult.yawDeg.toFixed(4)}deg | q=[${eulerResult.normalized.x.toFixed(
                        6
                      )}, ${eulerResult.normalized.y.toFixed(6)}, ${eulerResult.normalized.z.toFixed(
                        6
                      )}, ${eulerResult.normalized.w.toFixed(6)}]`
                    )
                  }
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#1D1D1F] px-3.5 text-[12px] font-medium text-[#F5F5F7] hover:text-[#2997FF]"
                >
                  {copiedKey === 'rpy' ? <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                  {copiedKey === 'rpy' ? 'Copied' : 'Copy Values'}
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  ['Roll (X)', eulerResult.rollDeg, eulerResult.rollRad],
                  ['Pitch (Y)', eulerResult.pitchDeg, eulerResult.pitchRad],
                  ['Yaw (Z)', eulerResult.yawDeg, eulerResult.yawRad]
                ].map(([name, deg, rad]) => (
                  <div key={String(name)} className="rounded-xl bg-[#1D1D1F] p-3">
                    <div className="text-[12px] text-[#A1A1A6]">{String(name)}</div>
                    <div className="mt-1 font-mono text-[17px] font-semibold tabular-nums text-[#F5F5F7]">
                      {Number(deg).toFixed(2)}&deg;
                    </div>
                    <div className="mt-0.5 font-mono text-[12px] tabular-nums text-[#2997FF]">
                      {Number(rad).toFixed(4)} rad
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-[#1D1D1F] p-4">
                <div className="mb-2 flex items-center justify-between text-[12px] text-[#A1A1A6]">
                  <span>3&times;3 Rotation Matrix R</span>
                  <span className="font-mono">||q|| = {eulerResult.norm.toFixed(4)}</span>
                </div>
                <pre className="overflow-x-auto font-mono text-[13px] leading-relaxed text-[#6EE7B7]">
{eulerResult.rotationMatrix
  .map((row) => `[ ${row.map((v) => v.toFixed(5).padStart(8, ' ')).join('  ')} ]`)
  .join('\n')}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* TOOL 2: URDF Inertia */}
        {activeTool === 'inertia' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-6">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-[21px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    URDF / Xacro Inertia Tensor Generator
                  </h2>
                  <p className="mt-1.5 text-[14px] leading-[1.45] text-[#6E6E73] dark:text-[#A1A1A6]">
                    Exact principal moments (<code>Ixx, Iyy, Izz</code> in kg&middot;m&sup2;) for rigid-body Gazebo, MuJoCo, and Pinocchio simulation.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShape('cylinder');
                    setMass('1.2');
                    setRadius('0.085');
                    setLength('0.05');
                  }}
                  className="sr-btn-secondary shrink-0 text-[13px]"
                >
                  Load worked example (AMR Wheel)
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {(['box', 'cylinder', 'sphere'] as InertiaShape[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setShape(s)}
                    className={`min-h-[44px] rounded-full px-4 text-[14px] font-medium capitalize transition-colors ${
                      shape === s
                        ? 'bg-[#0066CC] text-white dark:bg-[#2997FF] dark:text-[#000000] dark:font-semibold'
                        : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED] dark:bg-black dark:text-[#F5F5F7]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">Mass m (kg)</span>
                  <input type="number" step="0.1" min="0.001" value={mass} onChange={(e) => setMass(e.target.value)} className={inputCls} />
                </label>

                {shape === 'box' && (
                  <>
                    <label className="block">
                      <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">Length X (m)</span>
                      <input type="number" step="0.01" min="0.001" value={dimX} onChange={(e) => setDimX(e.target.value)} className={inputCls} />
                    </label>
                    <label className="block">
                      <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">Width Y (m)</span>
                      <input type="number" step="0.01" min="0.001" value={dimY} onChange={(e) => setDimY(e.target.value)} className={inputCls} />
                    </label>
                    <label className="block">
                      <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">Height Z (m)</span>
                      <input type="number" step="0.01" min="0.001" value={dimZ} onChange={(e) => setDimZ(e.target.value)} className={inputCls} />
                    </label>
                  </>
                )}

                {(shape === 'cylinder' || shape === 'sphere') && (
                  <label className="block">
                    <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">Radius r (m)</span>
                    <input type="number" step="0.01" min="0.001" value={radius} onChange={(e) => setRadius(e.target.value)} className={inputCls} />
                  </label>
                )}

                {shape === 'cylinder' && (
                  <label className="block">
                    <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">Length Z (m)</span>
                    <input type="number" step="0.01" min="0.001" value={length} onChange={(e) => setLength(e.target.value)} className={inputCls} />
                  </label>
                )}
              </div>
            </div>

            <div className="min-w-0 space-y-4 rounded-[18px] bg-[#000000] p-5 sm:p-6 text-[#F5F5F7] lg:col-span-6">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/[0.14]">
                <span className="text-[13px] font-semibold text-[#A1A1A6]">URDF &lt;inertial&gt; XML (kg&middot;m&sup2;)</span>
                <button
                  type="button"
                  onClick={() => copy('urdf', inertiaResult.urdfXml)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#1D1D1F] px-3.5 text-[12px] font-medium text-[#F5F5F7] hover:text-[#2997FF]"
                >
                  {copiedKey === 'urdf' ? <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                  {copiedKey === 'urdf' ? 'Copied' : 'Copy URDF XML'}
                </button>
              </div>
              <pre className="overflow-x-auto rounded-xl bg-[#1D1D1F] p-4 font-mono text-[13px] leading-relaxed text-[#6EE7B7]">
                {inertiaResult.urdfXml}
              </pre>
            </div>
          </div>
        )}

        {/* TOOL 3: Sensor & Rosbag Bandwidth */}
        {activeTool === 'bandwidth' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-6">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-[21px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Sensor Link &amp; MCAP Storage Planner
                  </h2>
                  <p className="mt-1.5 text-[14px] leading-[1.45] text-[#6E6E73] dark:text-[#A1A1A6]">
                    Size raw camera frames or 3D LiDAR point clouds against Ethernet, USB-3, and NVMe budgets.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSensorMode('lidar');
                    setLidarPts('1310720');
                    setLidarBpp('16');
                  }}
                  className="sr-btn-secondary shrink-0 text-[13px]"
                >
                  Load worked example (OS1-64 LiDAR)
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  ['camera', 'RGB / Depth Camera'],
                  ['lidar', '3D LiDAR Point Cloud']
                ].map(([m, lbl]) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setSensorMode(m as 'camera' | 'lidar')}
                    className={`min-h-[44px] rounded-full px-4 text-[14px] font-medium transition-colors ${
                      sensorMode === m
                        ? 'bg-[#0066CC] text-white dark:bg-[#2997FF] dark:text-[#000000] dark:font-semibold'
                        : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED] dark:bg-black dark:text-[#F5F5F7]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>

              {sensorMode === 'camera' ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    ['Width (px)', camW, setCamW],
                    ['Height (px)', camH, setCamH],
                    ['Rate (Hz)', camFps, setCamFps],
                    ['Bytes / px', camBpp, setCamBpp]
                  ].map(([lbl, val, setter]) => (
                    <label key={String(lbl)} className="block">
                      <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">{String(lbl)}</span>
                      <input type="number" value={String(val)} onChange={(e) => (setter as (v: string) => void)(e.target.value)} className={inputCls} />
                    </label>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">Points / second (pts/s)</span>
                    <input type="number" value={lidarPts} onChange={(e) => setLidarPts(e.target.value)} className={inputCls} />
                  </label>
                  <label className="block">
                    <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">Bytes / point (B)</span>
                    <input type="number" value={lidarBpp} onChange={(e) => setLidarBpp(e.target.value)} className={inputCls} />
                  </label>
                </div>
              )}
            </div>

            <div className="min-w-0 space-y-4 rounded-[18px] bg-[#000000] p-5 sm:p-6 text-[#F5F5F7] lg:col-span-6">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/[0.14]">
                <span className="text-[13px] font-semibold text-[#A1A1A6]">Estimated Stream &amp; Disk Footprint</span>
                <button
                  type="button"
                  onClick={() =>
                    copy(
                      'bw',
                      `wire=${bandwidthResult.megabitsPerSec.toFixed(1)}Mbps, disk=${bandwidthResult.megabytesPerSec.toFixed(1)}MB/s, hour=${bandwidthResult.gbPerHour.toFixed(1)}GB/hr`
                    )
                  }
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#1D1D1F] px-3.5 text-[12px] font-medium text-[#F5F5F7] hover:text-[#2997FF]"
                >
                  {copiedKey === 'bw' ? <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                  {copiedKey === 'bw' ? 'Copied' : 'Copy Budget'}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ['Wire Bitrate', `${bandwidthResult.megabitsPerSec.toFixed(1)} Mbps`],
                  ['Disk Write Speed', `${bandwidthResult.megabytesPerSec.toFixed(1)} MB/s`],
                  ['MCAP / Minute', `${bandwidthResult.gbPerMinute.toFixed(2)} GB/min`],
                  ['Raw / Hour', `${bandwidthResult.gbPerHour.toFixed(1)} GB/hr`]
                ].map(([lbl, val]) => (
                  <div key={String(lbl)} className="rounded-xl bg-[#1D1D1F] p-4">
                    <div className="text-[12px] text-[#A1A1A6]">{String(lbl)}</div>
                    <div className="mt-1 font-mono text-[21px] font-semibold tabular-nums text-[#2997FF]">{String(val)}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TOOL 4: Diff-Drive Kinematics */}
        {activeTool === 'diffdrive' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-6">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-[21px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Diff-Drive Kinematics &amp; Nav2 Limits
                  </h2>
                  <p className="mt-1.5 text-[14px] leading-[1.45] text-[#6E6E73] dark:text-[#A1A1A6]">
                    Compute velocity bounds and wheel RPM saturation for <code>diff_drive_controller</code>.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setWheelR('0.0825');
                    setTrackW('0.36');
                    setMaxRpm('180');
                    setCmdVelX('1.0');
                    setCmdVelW('1.5');
                  }}
                  className="sr-btn-secondary shrink-0 text-[13px]"
                >
                  Load worked example (AMR)
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  ['Wheel Radius r (m)', wheelR, setWheelR, '0.0025'],
                  ['Track Width L (m)', trackW, setTrackW, '0.01'],
                  ['Max Motor Speed (RPM)', maxRpm, setMaxRpm, '5'],
                  ['Target Vx (m/s)', cmdVelX, setCmdVelX, '0.05'],
                  ['Target Wz (rad/s)', cmdVelW, setCmdVelW, '0.05']
                ].map(([lbl, val, setter, step]) => (
                  <label key={String(lbl)} className="block">
                    <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">{String(lbl)}</span>
                    <input
                      type="number"
                      step={String(step)}
                      value={String(val)}
                      onChange={(e) => (setter as (v: string) => void)(e.target.value)}
                      className={inputCls}
                    />
                  </label>
                ))}
              </div>
            </div>

            <div className="min-w-0 space-y-4 rounded-[18px] bg-[#000000] p-5 sm:p-6 text-[#F5F5F7] lg:col-span-6">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/[0.14]">
                <span className="text-[13px] font-semibold text-[#A1A1A6]">Inverse Wheel Output &amp; YAML</span>
                <button
                  type="button"
                  onClick={() => copy('diff', diffDriveResult.ros2ControllerYaml)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#1D1D1F] px-3.5 text-[12px] font-medium text-[#F5F5F7] hover:text-[#2997FF]"
                >
                  {copiedKey === 'diff' ? <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                  {copiedKey === 'diff' ? 'Copied' : 'Copy YAML'}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#1D1D1F] p-3">
                  <div className="text-[12px] text-[#A1A1A6]">Max Linear Velocity</div>
                  <div className="mt-1 font-mono text-[17px] font-semibold tabular-nums text-[#2997FF]">
                    {diffDriveResult.maxLinearMs.toFixed(2)} m/s
                  </div>
                </div>
                <div className="rounded-xl bg-[#1D1D1F] p-3">
                  <div className="text-[12px] text-[#A1A1A6]">Max Yaw Rate</div>
                  <div className="mt-1 font-mono text-[17px] font-semibold tabular-nums text-[#2997FF]">
                    {diffDriveResult.maxAngularRadS.toFixed(2)} rad/s
                  </div>
                </div>
                <div className="rounded-xl bg-[#1D1D1F] p-3">
                  <div className="text-[12px] text-[#A1A1A6]">Left / Right Demand</div>
                  <div className="mt-1 font-mono text-[14px] font-semibold tabular-nums text-[#F5F5F7]">
                    {diffDriveResult.leftWheelRpm.toFixed(0)} / {diffDriveResult.rightWheelRpm.toFixed(0)} RPM
                  </div>
                </div>
                <div className="rounded-xl bg-[#1D1D1F] p-3">
                  <div className="text-[12px] text-[#A1A1A6]">Motor Saturation</div>
                  <div className={`mt-1 font-mono text-[17px] font-semibold tabular-nums ${diffDriveResult.wheelSaturationPct > 100 ? 'text-amber-300' : 'text-[#6EE7B7]'}`}>
                    {diffDriveResult.wheelSaturationPct.toFixed(0)}%
                  </div>
                </div>
              </div>
              <pre className="overflow-x-auto rounded-xl bg-[#1D1D1F] p-4 font-mono text-[12px] text-[#6EE7B7]">
                {diffDriveResult.ros2ControllerYaml}
              </pre>
            </div>
          </div>
        )}

        {/* TOOL 5: UAV Thrust & Endurance */}
        {activeTool === 'uav' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-6">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-[21px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    UAV Thrust-to-Weight &amp; Hover Estimator
                  </h2>
                  <p className="mt-1.5 text-[14px] leading-[1.45] text-[#6E6E73] dark:text-[#A1A1A6]">
                    Check agile thrust margin (&ge; 2.0:1), payload headroom, and 80% usable hover time before bench testing.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setUavMass('2.4');
                    setUavRotors('4');
                    setUavThrustEach('1.6');
                    setUavBatteryWh('133.2');
                    setUavHoverW('310');
                    setUavAvionicsW('22');
                  }}
                  className="sr-btn-secondary shrink-0 text-[13px]"
                >
                  Load worked example (X500 UAV)
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  ['All-Up Weight (kg)', uavMass, setUavMass, '0.05'],
                  ['Rotor Count', uavRotors, setUavRotors, '2'],
                  ['Max Thrust / Rotor (kg)', uavThrustEach, setUavThrustEach, '0.05'],
                  ['Battery Energy (Wh)', uavBatteryWh, setUavBatteryWh, '1'],
                  ['Hover Propulsion (W)', uavHoverW, setUavHoverW, '5'],
                  ['Avionics + Compute (W)', uavAvionicsW, setUavAvionicsW, '1']
                ].map(([lbl, val, setter, step]) => (
                  <label key={String(lbl)} className="block">
                    <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">{String(lbl)}</span>
                    <input
                      type="number"
                      step={String(step)}
                      value={String(val)}
                      onChange={(e) => (setter as (v: string) => void)(e.target.value)}
                      className={inputCls}
                    />
                  </label>
                ))}
              </div>
            </div>

            <div className="min-w-0 space-y-4 rounded-[18px] bg-[#000000] p-5 sm:p-6 text-[#F5F5F7] lg:col-span-6">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/[0.14]">
                <span className="text-[13px] font-semibold text-[#A1A1A6]">Propulsion &amp; Endurance Budget</span>
                <button
                  type="button"
                  onClick={() =>
                    copy(
                      'uav',
                      `T:W=${uavResult.thrustToWeight.toFixed(2)}:1 (${uavResult.regime}), hover=${uavResult.estimatedHoverMinutes.toFixed(1)}min, throttle=${uavResult.estimatedHoverThrottlePct.toFixed(1)}%`
                    )
                  }
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#1D1D1F] px-3.5 text-[12px] font-medium text-[#F5F5F7] hover:text-[#2997FF]"
                >
                  {copiedKey === 'uav' ? <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                  {copiedKey === 'uav' ? 'Copied' : 'Copy Estimate'}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#1D1D1F] p-4">
                  <div className="text-[12px] text-[#A1A1A6]">Thrust-to-Weight Ratio</div>
                  <div className={`mt-1 font-mono text-[21px] font-semibold tabular-nums ${uavResult.thrustToWeight >= 2 ? 'text-[#6EE7B7]' : 'text-amber-300'}`}>
                    {uavResult.thrustToWeight.toFixed(2)} : 1
                  </div>
                  <div className="mt-1 text-[12px] capitalize text-[#A1A1A6]">{uavResult.regime.replace(/_/g, ' ')}</div>
                </div>
                <div className="rounded-xl bg-[#1D1D1F] p-4">
                  <div className="text-[12px] text-[#A1A1A6]">Usable Hover Time (80%)</div>
                  <div className="mt-1 font-mono text-[21px] font-semibold tabular-nums text-[#2997FF]">
                    {uavResult.estimatedHoverMinutes.toFixed(1)} min
                  </div>
                  <div className="mt-1 font-mono text-[12px] text-[#A1A1A6]">
                    {uavResult.usableEnergyWh.toFixed(1)} Wh / {uavResult.totalHoverDrawW.toFixed(0)} W
                  </div>
                </div>
                <div className="rounded-xl bg-[#1D1D1F] p-4">
                  <div className="text-[12px] text-[#A1A1A6]">Hover Throttle</div>
                  <div className="mt-1 font-mono text-[21px] font-semibold tabular-nums text-[#F5F5F7]">
                    {uavResult.estimatedHoverThrottlePct.toFixed(1)}%
                  </div>
                </div>
                <div className="rounded-xl bg-[#1D1D1F] p-4">
                  <div className="text-[12px] text-[#A1A1A6]">Agile Payload Margin</div>
                  <div className="mt-1 font-mono text-[21px] font-semibold tabular-nums text-[#6EE7B7]">
                    +{uavResult.maxAgilePayloadKg.toFixed(2)} kg
                  </div>
                  <div className="mt-1 text-[12px] text-[#A1A1A6]">At 2.0:1 T:W margin</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TOOL 6: Robotics Card YAML */}
        {activeTool === 'yaml' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-6">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-[21px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Robotics Card YAML Builder
                  </h2>
                  <p className="mt-1.5 text-[14px] leading-[1.45] text-[#6E6E73] dark:text-[#A1A1A6]">
                    Generate structured frontmatter metadata (<code>sarisa-robotics-card/v1</code>) for README headers.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCardOwner('PX4');
                    setCardRepo('PX4-Autopilot');
                    setCardTitle('PX4 Autopilot');
                    setCardDomain('Aerial Robotics');
                    setCardLicense('BSD-3-Clause');
                    setCardDistros('Humble, Jazzy');
                    setCardSimulators('Gazebo');
                    setCardSource('https://github.com/PX4/PX4-Autopilot');
                  }}
                  className="sr-btn-secondary shrink-0 text-[13px]"
                >
                  Load worked example (PX4)
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ['GitHub Namespace', cardOwner, setCardOwner],
                  ['Repository Slug', cardRepo, setCardRepo],
                  ['Project Title', cardTitle, setCardTitle],
                  ['Primary Domain', cardDomain, setCardDomain],
                  ['SPDX License', cardLicense, setCardLicense],
                  ['ROS Distributions', cardDistros, setCardDistros],
                  ['Simulators', cardSimulators, setCardSimulators],
                  ['Source URL', cardSource, setCardSource]
                ].map(([lbl, val, setter]) => (
                  <label key={String(lbl)} className="block">
                    <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">{String(lbl)}</span>
                    <input
                      type="text"
                      value={String(val)}
                      onChange={(e) => (setter as (v: string) => void)(e.target.value)}
                      className={inputCls}
                    />
                  </label>
                ))}
              </div>
            </div>

            <div className="min-w-0 space-y-4 rounded-[18px] bg-[#000000] p-5 sm:p-6 text-[#F5F5F7] lg:col-span-6">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/[0.14]">
                <span className="text-[13px] font-semibold text-[#A1A1A6]">README Frontmatter YAML</span>
                <button
                  type="button"
                  onClick={() => copy('yaml', generatedCardYaml)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#1D1D1F] px-3.5 text-[12px] font-medium text-[#F5F5F7] hover:text-[#2997FF]"
                >
                  {copiedKey === 'yaml' ? <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                  {copiedKey === 'yaml' ? 'Copied' : 'Copy YAML'}
                </button>
              </div>
              <pre className="overflow-x-auto rounded-xl bg-[#1D1D1F] p-4 font-mono text-[13px] leading-relaxed text-[#6EE7B7]">
                {generatedCardYaml}
              </pre>
            </div>
          </div>
        )}

        {/* TOOL 7: ROS 2 TF2 Tree Inspector */}
        {activeTool === 'tftree' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-5">
              <div>
                <h2 className="text-[21px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  ROS 2 TF2 Coordinate Tree Inspector
                </h2>
                <p className="mt-1.5 text-[14px] leading-[1.45] text-[#6E6E73] dark:text-[#A1A1A6]">
                  Check REP-105 parent-child relationships and generate <code>static_transform_publisher</code> sensor mounts.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ['mobile_amr', 'Mobile AMR'],
                    ['aerial_px4', 'PX4 Drone'],
                    ['manipulator_arm', '6-DOF Arm'],
                    ['auv_bluerov2', 'BlueROV2 AUV']
                  ] as const
                ).map(([k, label]) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setTfPreset(k)}
                    className={`min-h-[38px] rounded-full px-3.5 text-[12px] font-medium transition-colors ${
                      tfPreset === k
                        ? 'bg-[#0066CC] text-white dark:bg-[#2997FF] dark:text-[#000000] dark:font-semibold'
                        : 'bg-[#F5F5F7] text-[#1D1D1F] dark:bg-black dark:text-[#F5F5F7]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <label className="block col-span-2">
                  <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">Sensor Child Frame ID</span>
                  <input type="text" value={tfSensorChild} onChange={(e) => setTfSensorChild(e.target.value)} className={inputCls} />
                </label>
                <label className="block">
                  <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">X Offset (m)</span>
                  <input type="number" step="0.01" value={tfOffsetX} onChange={(e) => setTfOffsetX(e.target.value)} className={inputCls} />
                </label>
                <label className="block">
                  <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">Z Offset (m)</span>
                  <input type="number" step="0.01" value={tfOffsetZ} onChange={(e) => setTfOffsetZ(e.target.value)} className={inputCls} />
                </label>
                <label className="block col-span-2">
                  <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">Yaw Rotation (deg)</span>
                  <input type="number" step="1" value={tfYawDeg} onChange={(e) => setTfYawDeg(e.target.value)} className={inputCls} />
                </label>
              </div>
            </div>

            <div className="min-w-0 space-y-4 rounded-[18px] bg-[#000000] p-5 sm:p-6 text-[#F5F5F7] lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.14]">
                <div>
                  <span className="text-[14px] font-semibold text-[#F5F5F7]">{tfTreeResult.title}</span>
                  <p className="text-[12px] text-[#A1A1A6]">{tfTreeResult.convention}</p>
                </div>
                <button
                  type="button"
                  onClick={() => copy('tftree', tfTreeResult.staticTransformCli)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#1D1D1F] px-3.5 text-[12px] font-medium text-[#F5F5F7] hover:text-[#2997FF]"
                >
                  {copiedKey === 'tftree' ? <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                  {copiedKey === 'tftree' ? 'Copied CLI' : 'Copy TF2 CLI'}
                </button>
              </div>

              <div className="space-y-2.5">
                {tfTreeResult.edges.map((edge, idx) => (
                  <div key={edge.id} className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#1D1D1F] px-4 py-3 text-[13px]">
                    <div className="flex items-center gap-2 font-mono">
                      <span className="text-[#A1A1A6]">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="text-[#F5F5F7] font-semibold">{edge.parent}</span>
                      <span className="text-[#2997FF]">&rarr;</span>
                      <span className="text-[#6EE7B7] font-semibold">{edge.child}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[12px]">
                      <span className={`rounded-full px-2.5 py-0.5 font-medium ${edge.relation === 'static' ? 'bg-black text-[#A1A1A6]' : 'bg-[#0A2540] text-[#7DD3FC]'}`}>
                        {edge.relation}{edge.rateHz ? ` (${edge.rateHz} Hz)` : ''}
                      </span>
                      <span className="text-[#A1A1A6] hidden sm:inline">{edge.note}</span>
                    </div>
                  </div>
                ))}
              </div>

              <pre className="overflow-x-auto rounded-xl bg-[#1D1D1F] p-4 font-mono text-[12px] leading-relaxed text-[#7DD3FC]">
                {tfTreeResult.staticTransformCli}
              </pre>
            </div>
          </div>
        )}

        {/* TOOL 8: Nav2 Costmap & Footprint Helper */}
        {activeTool === 'costmap' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="min-w-0 space-y-5 lg:col-span-5">
              <div>
                <h2 className="text-[21px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  Nav2 Costmap &amp; Footprint Helper
                </h2>
                <p className="mt-1.5 text-[14px] leading-[1.45] text-[#6E6E73] dark:text-[#A1A1A6]">
                  Verify inscribed vs circumscribed robot radii and export <code>inflation_layer</code> YAML parameters.
                </p>
              </div>
              <div className="flex gap-2">
                {(['rectangular', 'circular'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setCmMode(m)}
                    className={`min-h-[38px] rounded-full px-4 text-[12px] font-medium capitalize transition-colors ${
                      cmMode === m
                        ? 'bg-[#0066CC] text-white dark:bg-[#2997FF] dark:text-[#000000] dark:font-semibold'
                        : 'bg-[#F5F5F7] text-[#1D1D1F] dark:bg-black dark:text-[#F5F5F7]'
                    }`}
                  >
                    {m} base
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                {cmMode === 'circular' ? (
                  <label className="block col-span-2">
                    <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">Robot Radius (m)</span>
                    <input type="number" step="0.01" value={cmRadius} onChange={(e) => setCmRadius(e.target.value)} className={inputCls} />
                  </label>
                ) : (
                  <>
                    <label className="block">
                      <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">Length X (m)</span>
                      <input type="number" step="0.01" value={cmLen} onChange={(e) => setCmLen(e.target.value)} className={inputCls} />
                    </label>
                    <label className="block">
                      <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">Width Y (m)</span>
                      <input type="number" step="0.01" value={cmWidth} onChange={(e) => setCmWidth(e.target.value)} className={inputCls} />
                    </label>
                  </>
                )}
                <label className="block">
                  <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">Inflation Radius (m)</span>
                  <input type="number" step="0.01" value={cmInflation} onChange={(e) => setCmInflation(e.target.value)} className={inputCls} />
                </label>
                <label className="block">
                  <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">Cost Scaling Factor</span>
                  <input type="number" step="0.1" value={cmScaling} onChange={(e) => setCmScaling(e.target.value)} className={inputCls} />
                </label>
                <label className="block col-span-2">
                  <span className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6]">Grid Resolution (m/cell)</span>
                  <input type="number" step="0.01" value={cmResolution} onChange={(e) => setCmResolution(e.target.value)} className={inputCls} />
                </label>
              </div>
            </div>

            <div className="min-w-0 space-y-4 rounded-[18px] bg-[#000000] p-5 sm:p-6 text-[#F5F5F7] lg:col-span-7">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/[0.14]">
                <span className="text-[13px] font-semibold text-[#A1A1A6]">Nav2 Costmap Parameters</span>
                <button
                  type="button"
                  onClick={() => copy('costmap', costmapResult.nav2Yaml)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#1D1D1F] px-3.5 text-[12px] font-medium text-[#F5F5F7] hover:text-[#2997FF]"
                >
                  {copiedKey === 'costmap' ? <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
                  {copiedKey === 'costmap' ? 'Copied YAML' : 'Copy Nav2 YAML'}
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-[#1D1D1F] p-3.5">
                  <div className="text-[11px] text-[#A1A1A6]">Inscribed / Circumscribed</div>
                  <div className="mt-1 font-mono text-[16px] font-semibold text-[#F5F5F7] tabular-nums">
                    {costmapResult.inscribedRadiusM.toFixed(2)}m / {costmapResult.circumscribedRadiusM.toFixed(2)}m
                  </div>
                </div>
                <div className="rounded-xl bg-[#1D1D1F] p-3.5">
                  <div className="text-[11px] text-[#A1A1A6]">Grid Density</div>
                  <div className="mt-1 font-mono text-[16px] font-semibold text-[#2997FF] tabular-nums">
                    {costmapResult.cellsAcrossRobot.toFixed(1)} cells
                  </div>
                </div>
                <div className="rounded-xl bg-[#1D1D1F] p-3.5">
                  <div className="text-[11px] text-[#A1A1A6]">Safety Check</div>
                  <div className={`mt-1 text-[14px] font-semibold ${costmapResult.isInflationValid ? 'text-[#6EE7B7]' : 'text-amber-300'}`}>
                    {costmapResult.isInflationValid ? 'Valid Clearance' : 'Too Small'}
                  </div>
                </div>
              </div>

              <pre className="overflow-x-auto rounded-xl bg-[#1D1D1F] p-4 font-mono text-[12px] leading-relaxed text-[#6EE7B7]">
                {costmapResult.nav2Yaml}
              </pre>
            </div>
          </div>
        )}

        {/* TOOL 9: On-Demand 3D TF Frame Viewer */}
        {activeTool === 'inspector' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-[21px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                Interactive 3D Kinematics &amp; TF Frame Viewer
              </h2>
              <p className="mt-1 text-[14px] text-[#6E6E73] dark:text-[#A1A1A6]">
                Inspect UAV body attitude, 6-DOF manipulator joint frames, and AMR wheel odometry in real time. WebGL loads only inside this view.
              </p>
            </div>
            <Suspense
              fallback={
                <div className="rounded-2xl bg-[#F5F5F7] p-8 text-center text-[14px] text-[#6E6E73] dark:bg-black dark:text-[#A1A1A6]">
                  Loading 3D TF Engine...
                </div>
              }
            >
              <LazyRobotics3DViewport />
            </Suspense>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-[14px]">
        <a href="/compare/" className="font-medium text-[#0066CC] hover:underline dark:text-[#2997FF]">
          Open Stack Comparator &rarr;
        </a>
        <a href="/architectures/" className="font-medium text-[#0066CC] hover:underline dark:text-[#2997FF]">
          Explore Reference Architectures &rarr;
        </a>
      </div>
    </div>
  );
}
