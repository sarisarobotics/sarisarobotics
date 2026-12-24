import { useEffect, useMemo, useState } from 'react';
import {
  Activity,
  Box,
  Check,
  Compass,
  Copy,
  FileCode2,
  Gauge,
  Plane,
  RotateCcw,
  Terminal
} from 'lucide-react';
import {
  computeDiffDriveKinematics,
  computeUrdfInertia,
  estimateSensorBandwidth,
  estimateUavFlight,
  eulerDegToQuaternion,
  quaternionToEuler,
  type InertiaShape
} from '../../lib/robotics-math';

type ToolId = 'quaternion' | 'inertia' | 'bandwidth' | 'diffdrive' | 'uav' | 'yaml';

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
  const [cardDistros, setCardDistros] = useState('Humble, Jazzy');
  const [cardSimulators, setCardSimulators] = useState('Gazebo, Isaac Sim');
  const [cardSource, setCardSource] = useState('https://github.com/org-or-author/ros2-autonomous-stack');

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

  // Deep-link URL query parameters (`?tool=uav`, `?tool=diffdrive`, `?tool=quaternion&preset=ned-enu`)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const rawTool = params.get('tool');
    const t = (rawTool === 'urdf' ? 'inertia' : rawTool) as ToolId | null;
    if (t && ['quaternion', 'inertia', 'bandwidth', 'diffdrive', 'uav', 'yaml'].includes(t)) {
      setActiveTool(t);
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

  const generatedCardYaml = useMemo(() => {
    const clean = (s: string) =>
      s
        .split(',')
        .map((v) => v.trim())
        .filter(Boolean)
        .map((v) => `  - "${v}"`)
        .join('\n');

    return [
      '---',
      `hub_id: "${cardOwner}/${cardRepo}"`,
      `title: "${cardTitle}"`,
      `primary_domain: "${cardDomain}"`,
      `license_spdx: "${cardLicense}"`,
      'ros_distributions:',
      clean(cardDistros) || '  - "Humble"',
      'simulators:',
      clean(cardSimulators) || '  - "Gazebo"',
      `source_url: "${cardSource}"`,
      `schema: "sarisa-robotics-card/v1"`,
      '---'
    ].join('\n');
  }, [cardOwner, cardRepo, cardTitle, cardDomain, cardLicense, cardDistros, cardSimulators, cardSource]);

  function copy(key: string, text: string) {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2000);
  }

  const tools = [
    { id: 'quaternion', code: 'INST-01', label: 'Quaternion ↔ Euler RPY', icon: Compass },
    { id: 'inertia', code: 'INST-02', label: 'URDF Inertia Tensor', icon: Box },
    { id: 'bandwidth', code: 'INST-03', label: 'Sensor & Rosbag Sizing', icon: Activity },
    { id: 'diffdrive', code: 'INST-04', label: 'Diff-Drive Kinematics', icon: Gauge },
    { id: 'uav', code: 'INST-05', label: 'UAV Thrust & Flight', icon: Plane },
    { id: 'yaml', code: 'INST-06', label: 'Robotics Card YAML', icon: FileCode2 }
  ] as const;

  const activeToolMeta = tools.find((t) => t.id === activeTool)!;

  return (
    <div className="space-y-6">
      {/* Instrument selector rack */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => {
          const Icon = tool.icon;
          const active = activeTool === tool.id;
          return (
            <button
              key={tool.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTool(tool.id)}
              className={`flex items-center justify-between gap-3 rounded-[4px] border px-4 py-3 text-left transition ${
                active
                  ? 'border-[#c2410c] bg-[#0b0f17] text-white shadow-sm'
                  : 'border-stone-300 bg-white text-slate-700 hover:border-navy-950 hover:bg-stone-50'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Icon className={`h-4 w-4 ${active ? 'text-orange-400' : 'text-slate-500'}`} />
                <span className="text-xs font-bold sm:text-sm">{tool.label}</span>
              </span>
              <span
                className={`rounded-[3px] px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                  active ? 'bg-[#c2410c] text-white' : 'bg-[#f4f3ef] text-slate-600'
                }`}
              >
                {tool.code}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main CAD Instrument Bezel */}
      <div className="sr-reticle rounded-[6px] border border-slate-300 bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-5 py-3">
          <div className="flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-navy-950">
            <Terminal className="h-3.5 w-3.5 text-cyan-700" />
            <span>{activeToolMeta.code} · {activeToolMeta.label}</span>
          </div>
          <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-700">
            ● ZERO-UPLOAD LOCAL RUNTIME
          </span>
        </div>

        {/* TOOL 1: Quaternion <-> Euler */}
        {activeTool === 'quaternion' && (
          <div className="grid gap-6 p-6 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-6">
              <div>
                <h2 className="text-lg font-bold text-navy-950">ROS REP-103 Pose Frame Converter</h2>
                <p className="mt-1 text-xs text-slate-600">
                  Converts Hamilton quaternions (x, y, z, w) to intrinsic ZYX Roll-Pitch-Yaw matching{' '}
                  <code className="rounded bg-slate-100 px-1 py-0.5 font-mono">tf2::Matrix3x3::getRPY</code>.
                </p>
              </div>

              <div>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Quaternion Input (x, y, z, w)
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => applyQuatPreset(0, 0, 90)}
                      className="rounded-[4px] border border-slate-300 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 hover:bg-slate-100"
                    >
                      +90° Yaw
                    </button>
                    <button
                      type="button"
                      onClick={() => applyQuatPreset(180, 0, 90)}
                      className="rounded-[4px] border border-slate-300 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 hover:bg-slate-100"
                    >
                      NED ↔ ENU
                    </button>
                    <button
                      type="button"
                      onClick={() => applyQuatPreset(0, 0, 0)}
                      className="inline-flex items-center gap-1 rounded-[4px] border border-slate-300 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 hover:bg-slate-100"
                    >
                      <RotateCcw className="h-3 w-3" /> Identity
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    ['x', qx, setQx],
                    ['y', qy, setQy],
                    ['z', qz, setQz],
                    ['w', qw, setQw]
                  ].map(([lbl, val, setter]) => (
                    <label key={String(lbl)} className="block">
                      <span className="font-mono text-xs font-medium text-slate-600">q.{String(lbl)}</span>
                      <input
                        type="number"
                        step="0.001"
                        value={String(val)}
                        onChange={(e) => (setter as (v: string) => void)(e.target.value)}
                        className="mt-1 w-full rounded-[6px] border border-slate-300 px-2.5 py-2 font-mono text-xs tabular-nums focus:border-cyan-600 focus:outline-none"
                      />
                    </label>
                  ))}
                </div>
              </div>

              <div className="border-t border-slate-200 pt-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Euler Angles Input (Degrees)
                  </span>
                  <button
                    type="button"
                    onClick={applyEuler}
                    className="rounded-[4px] bg-navy-950 px-3 py-1 font-mono text-xs font-semibold text-white hover:bg-navy-800"
                  >
                    Euler → Quaternion
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    ['Roll (X°)', eRoll, setERoll],
                    ['Pitch (Y°)', ePitch, setEPitch],
                    ['Yaw (Z°)', eYaw, setEYaw]
                  ].map(([lbl, val, setter]) => (
                    <label key={String(lbl)} className="block">
                      <span className="font-mono text-xs font-medium text-slate-600">{String(lbl)}</span>
                      <input
                        type="number"
                        step="0.1"
                        value={String(val)}
                        onChange={(e) => (setter as (v: string) => void)(e.target.value)}
                        className="mt-1 w-full rounded-[6px] border border-slate-300 px-2.5 py-2 font-mono text-xs tabular-nums focus:border-cyan-600 focus:outline-none"
                      />
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4 rounded-[6px] border border-navy-800 bg-navy-950 p-5 text-white lg:col-span-6">
              <div className="flex items-center justify-between border-b border-navy-800 pb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                  Normalized RPY &amp; SO(3) Readout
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
                  className="inline-flex items-center gap-1 rounded-[4px] border border-navy-700 bg-navy-900 px-2.5 py-1 font-mono text-[11px] font-semibold hover:border-cyan-400"
                >
                  {copiedKey === 'rpy' ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                  {copiedKey === 'rpy' ? 'Copied' : 'Copy Values'}
                </button>
              </div>

              <div className="grid grid-cols-3 gap-3 text-center">
                {[
                  ['Roll (X)', eulerResult.rollDeg, eulerResult.rollRad],
                  ['Pitch (Y)', eulerResult.pitchDeg, eulerResult.pitchRad],
                  ['Yaw (Z)', eulerResult.yawDeg, eulerResult.yawRad]
                ].map(([name, deg, rad]) => (
                  <div key={String(name)} className="rounded-[6px] border border-navy-800 bg-navy-900/90 p-3">
                    <div className="font-mono text-[10px] uppercase text-slate-400">{String(name)}</div>
                    <div className="mt-1 font-mono text-lg font-bold tabular-nums text-white">
                      {(deg as number).toFixed(2)}°
                    </div>
                    <div className="font-mono text-[11px] tabular-nums text-cyan-300">
                      {(rad as number).toFixed(4)} rad
                    </div>
                  </div>
                ))}
              </div>

              <div>
              <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] text-slate-400">
                  <span>3×3 SO(3) Rotation Matrix</span>
                  <span className={Math.abs(eulerResult.norm - 1) > 0.02 ? 'text-amber-400 font-bold' : ''}>
                    ‖q‖ = {eulerResult.norm.toFixed(5)} {Math.abs(eulerResult.norm - 1) > 0.02 ? '(Auto-Normalized)' : ''}
                  </span>
                </div>
                <pre className="rounded-[6px] border border-navy-800 bg-slate-950 p-3 font-mono text-xs tabular-nums text-emerald-300">
                  {eulerResult.rotationMatrix
                    .map((row) => `[ ${row.map((n) => (n >= 0 ? ' ' : '') + n.toFixed(4)).join('  ')} ]`)
                    .join('\n')}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* TOOL 2: URDF Inertia */}
        {activeTool === 'inertia' && (
          <div className="grid gap-6 p-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div>
                <h2 className="text-lg font-bold text-navy-950">URDF Solid Body Inertia Tensor Generator</h2>
                <p className="mt-1 text-xs text-slate-600">
                  Generates physically valid diagonal <code className="rounded bg-slate-100 px-1 py-0.5 font-mono">&lt;inertial&gt;</code>{' '}
                  XML blocks preventing Gazebo / MuJoCo contact instability.
                </p>
              </div>

              <div className="flex gap-2">
                {(['box', 'cylinder', 'sphere'] as InertiaShape[]).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setShape(s)}
                    className={`rounded-[4px] border px-3 py-1.5 font-mono text-xs font-semibold capitalize ${
                      shape === s
                        ? 'border-cyan-600 bg-cyan-50 text-cyan-900'
                        : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <label className="block">
                  <span className="font-mono text-xs font-medium text-slate-600">Mass (kg)</span>
                  <input
                    type="number"
                    step="0.1"
                    min="0.01"
                    value={mass}
                    onChange={(e) => setMass(e.target.value)}
                    className="mt-1 w-full rounded-[6px] border border-slate-300 px-2.5 py-2 font-mono text-xs tabular-nums"
                  />
                </label>

                {shape === 'box' && (
                  <>
                    {[
                      ['Length X (m)', dimX, setDimX],
                      ['Width Y (m)', dimY, setDimY],
                      ['Height Z (m)', dimZ, setDimZ]
                    ].map(([lbl, val, setter]) => (
                      <label key={String(lbl)} className="block">
                        <span className="font-mono text-xs font-medium text-slate-600">{String(lbl)}</span>
                        <input
                          type="number"
                          step="0.01"
                          min="0.001"
                          value={String(val)}
                          onChange={(e) => (setter as (v: string) => void)(e.target.value)}
                          className="mt-1 w-full rounded-[6px] border border-slate-300 px-2.5 py-2 font-mono text-xs tabular-nums"
                        />
                      </label>
                    ))}
                  </>
                )}

                {shape !== 'box' && (
                  <label className="block">
                    <span className="font-mono text-xs font-medium text-slate-600">Radius r (m)</span>
                    <input
                      type="number"
                      step="0.01"
                      min="0.001"
                      value={radius}
                      onChange={(e) => setRadius(e.target.value)}
                      className="mt-1 w-full rounded-[6px] border border-slate-300 px-2.5 py-2 font-mono text-xs tabular-nums"
                    />
                  </label>
                )}

                {shape === 'cylinder' && (
                  <label className="block">
                    <span className="font-mono text-xs font-medium text-slate-600">Length Z (m)</span>
                    <input
                      type="number"
                      step="0.01"
                      min="0.001"
                      value={length}
                      onChange={(e) => setLength(e.target.value)}
                      className="mt-1 w-full rounded-[6px] border border-slate-300 px-2.5 py-2 font-mono text-xs tabular-nums"
                    />
                  </label>
                )}
              </div>
            </div>

            <div className="space-y-3 rounded-[6px] border border-navy-800 bg-navy-950 p-5 text-white lg:col-span-6">
              <div className="flex items-center justify-between border-b border-navy-800 pb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">URDF Inertial XML</span>
                <button
                  type="button"
                  onClick={() => copy('urdf', inertiaResult.urdfXml)}
                  className="inline-flex items-center gap-1 rounded-[4px] border border-navy-700 bg-navy-900 px-2.5 py-1 font-mono text-[11px] font-semibold hover:border-cyan-400"
                >
                  {copiedKey === 'urdf' ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                  {copiedKey === 'urdf' ? 'Copied' : 'Copy URDF XML'}
                </button>
              </div>
              <pre className="overflow-x-auto rounded-[6px] border border-navy-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-emerald-300">
                {inertiaResult.urdfXml}
              </pre>
            </div>
          </div>
        )}

        {/* TOOL 3: Sensor & Rosbag Bandwidth */}
        {activeTool === 'bandwidth' && (
          <div className="grid gap-6 p-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div>
                <h2 className="text-lg font-bold text-navy-950">Sensor Link &amp; Rosbag/MCAP Storage Planner</h2>
                <p className="mt-1 text-xs text-slate-600">
                  Size raw uncompressed camera or 3D LiDAR streams against USB-3, Gigabit Ethernet, and onboard NVMe capacity.
                </p>
              </div>

              <div className="flex gap-2">
                {[
                  ['camera', 'RGB / Depth Camera'],
                  ['lidar', '3D Spinning / Solid-State LiDAR']
                ].map(([m, lbl]) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setSensorMode(m as 'camera' | 'lidar')}
                    className={`rounded-[4px] border px-3 py-1.5 font-mono text-xs font-semibold ${
                      sensorMode === m
                        ? 'border-cyan-600 bg-cyan-50 text-cyan-900'
                        : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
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
                    ['Frame Rate (Hz)', camFps, setCamFps],
                    ['Bytes / px', camBpp, setCamBpp]
                  ].map(([lbl, val, setter]) => (
                    <label key={String(lbl)} className="block">
                      <span className="font-mono text-xs font-medium text-slate-600">{String(lbl)}</span>
                      <input
                        type="number"
                        value={String(val)}
                        onChange={(e) => (setter as (v: string) => void)(e.target.value)}
                        className="mt-1 w-full rounded-[6px] border border-slate-300 px-2.5 py-2 font-mono text-xs tabular-nums"
                      />
                    </label>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="font-mono text-xs font-medium text-slate-600">Points / Second</span>
                    <input
                      type="number"
                      value={lidarPts}
                      onChange={(e) => setLidarPts(e.target.value)}
                      className="mt-1 w-full rounded-[6px] border border-slate-300 px-2.5 py-2 font-mono text-xs tabular-nums"
                    />
                  </label>
                  <label className="block">
                    <span className="font-mono text-xs font-medium text-slate-600">Bytes / Point (XYZ+I=16)</span>
                    <input
                      type="number"
                      value={lidarBpp}
                      onChange={(e) => setLidarBpp(e.target.value)}
                      className="mt-1 w-full rounded-[6px] border border-slate-300 px-2.5 py-2 font-mono text-xs tabular-nums"
                    />
                  </label>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-[6px] border border-navy-800 bg-navy-950 p-5 text-white lg:col-span-6">
              {[
                ['Wire Bitrate', `${bandwidthResult.megabitsPerSec.toFixed(1)} Mbps`],
                ['Disk Write Speed', `${bandwidthResult.megabytesPerSec.toFixed(1)} MB/s`],
                ['MCAP / Minute', `${bandwidthResult.gbPerMinute.toFixed(2)} GB/min`],
                ['Uncompressed / Hour', `${bandwidthResult.gbPerHour.toFixed(1)} GB/hr`]
              ].map(([lbl, val]) => (
                <div key={String(lbl)} className="rounded-[6px] border border-navy-800 bg-navy-900 p-4">
                  <div className="font-mono text-[10px] uppercase text-slate-400">{String(lbl)}</div>
                  <div className="mt-1 font-mono text-xl font-bold tabular-nums text-cyan-300">{String(val)}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TOOL 4: Diff-Drive Kinematics */}
        {activeTool === 'diffdrive' && (
          <div className="grid gap-6 p-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div>
                <h2 className="text-lg font-bold text-navy-950">Differential-Drive AMR Kinematics &amp; Nav2 Config</h2>
                <p className="mt-1 text-xs text-slate-600">
                  Compute peak linear/angular bounds and inverse <code className="rounded bg-slate-100 px-1 py-0.5 font-mono">Twist</code>-to-wheel RPM saturation for <code className="rounded bg-slate-100 px-1 py-0.5 font-mono">ros2_control</code> diff_drive_controller.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  ['Wheel Radius (m)', wheelR, setWheelR, '0.0025'],
                  ['Track Width L (m)', trackW, setTrackW, '0.01'],
                  ['Max Motor RPM', maxRpm, setMaxRpm, '5'],
                  ['Target Vx (m/s)', cmdVelX, setCmdVelX, '0.05'],
                  ['Target Wz (rad/s)', cmdVelW, setCmdVelW, '0.05']
                ].map(([lbl, val, setter, step]) => (
                  <label key={String(lbl)} className="block">
                    <span className="font-mono text-xs font-medium text-slate-600">{String(lbl)}</span>
                    <input
                      type="number"
                      step={String(step)}
                      value={String(val)}
                      onChange={(e) => (setter as (v: string) => void)(e.target.value)}
                      className="mt-1 w-full rounded-[6px] border border-slate-300 px-2.5 py-2 font-mono text-xs tabular-nums focus:border-cyan-600 focus:outline-none"
                    />
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-4 rounded-[6px] border border-navy-800 bg-navy-950 p-5 text-white lg:col-span-6">
              <div className="flex items-center justify-between border-b border-navy-800 pb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                  Kinematics &amp; Wheel Saturation
                </span>
                <button
                  type="button"
                  onClick={() => copy('diffyaml', diffDriveResult.ros2ControllerYaml)}
                  className="inline-flex items-center gap-1 rounded-[4px] border border-navy-700 bg-navy-900 px-2.5 py-1 font-mono text-[11px] font-semibold hover:border-cyan-400"
                >
                  {copiedKey === 'diffyaml' ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                  {copiedKey === 'diffyaml' ? 'Copied' : 'Copy YAML'}
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-[6px] border border-navy-800 bg-navy-900 p-3">
                  <div className="font-mono text-[10px] uppercase text-slate-400">Max Linear</div>
                  <div className="mt-1 font-mono text-sm font-bold tabular-nums text-white">
                    {diffDriveResult.maxLinearMs.toFixed(2)} m/s
                  </div>
                </div>
                <div className="rounded-[6px] border border-navy-800 bg-navy-900 p-3">
                  <div className="font-mono text-[10px] uppercase text-slate-400">Max Angular</div>
                  <div className="mt-1 font-mono text-sm font-bold tabular-nums text-cyan-300">
                    {diffDriveResult.maxAngularRadS.toFixed(2)} rad/s
                  </div>
                </div>
                <div className="rounded-[6px] border border-navy-800 bg-navy-900 p-3">
                  <div className="font-mono text-[10px] uppercase text-slate-400">L / R RPM</div>
                  <div className="mt-1 font-mono text-xs font-bold tabular-nums text-slate-100">
                    {diffDriveResult.leftWheelRpm.toFixed(0)} / {diffDriveResult.rightWheelRpm.toFixed(0)}
                  </div>
                </div>
                <div className="rounded-[6px] border border-navy-800 bg-navy-900 p-3">
                  <div className="font-mono text-[10px] uppercase text-slate-400">Saturation</div>
                  <div
                    className={`mt-1 font-mono text-sm font-bold tabular-nums ${
                      diffDriveResult.wheelSaturationPct > 100 ? 'text-amber-400' : 'text-emerald-300'
                    }`}
                  >
                    {diffDriveResult.wheelSaturationPct.toFixed(0)}%
                  </div>
                </div>
              </div>
              <pre className="overflow-x-auto rounded-[6px] border border-navy-800 bg-slate-950 p-3.5 font-mono text-xs text-emerald-300">
                {diffDriveResult.ros2ControllerYaml}
              </pre>
              {diffDriveResult.wheelSaturationPct > 100 && (
                <p className="rounded-[4px] border border-amber-500/40 bg-amber-950/50 px-3 py-2 font-mono text-[11px] text-amber-300">
                  ! Motor saturation ({diffDriveResult.wheelSaturationPct.toFixed(0)}%) exceeds max wheel RPM — lower Vx/Wz targets to preserve turning authority.
                </p>
              )}
            </div>
          </div>
        )}

        {/* TOOL 5: UAV Thrust-to-Weight & Endurance */}
        {activeTool === 'uav' && (
          <div className="grid gap-6 p-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div>
                <h2 className="text-lg font-bold text-navy-950">UAV Thrust-to-Weight &amp; Flight Endurance Estimator</h2>
                <p className="mt-1 text-xs text-slate-600">
                  Evaluate multirotor agile control authority (<code className="rounded bg-slate-100 px-1 py-0.5 font-mono">≥ 2.0:1 T:W</code>), max payload headroom, and 80% DoD usable hover endurance before bench testing.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {[
                  ['All-Up Weight (kg)', uavMass, setUavMass, '0.05'],
                  ['Rotor Count', uavRotors, setUavRotors, '2'],
                  ['Max Thrust/Rotor (kg)', uavThrustEach, setUavThrustEach, '0.05'],
                  ['Battery Energy (Wh)', uavBatteryWh, setUavBatteryWh, '1'],
                  ['Hover Propulsion (W)', uavHoverW, setUavHoverW, '5'],
                  ['Companion + Sensor (W)', uavAvionicsW, setUavAvionicsW, '1']
                ].map(([lbl, val, setter, step]) => (
                  <label key={String(lbl)} className="block">
                    <span className="font-mono text-xs font-medium text-slate-600">{String(lbl)}</span>
                    <input
                      type="number"
                      step={String(step)}
                      value={String(val)}
                      onChange={(e) => (setter as (v: string) => void)(e.target.value)}
                      className="mt-1 w-full rounded-[6px] border border-slate-300 px-2.5 py-2 font-mono text-xs tabular-nums focus:border-cyan-600 focus:outline-none"
                    />
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 rounded-[6px] border border-navy-800 bg-navy-950 p-5 text-white lg:col-span-6">
              <div className="rounded-[6px] border border-navy-800 bg-navy-900 p-4">
                <div className="font-mono text-[10px] uppercase text-slate-400">Thrust-to-Weight Ratio</div>
                <div
                  className={`mt-1 font-mono text-2xl font-bold tabular-nums ${
                    uavResult.thrustToWeight >= 2 ? 'text-emerald-300' : 'text-amber-400'
                  }`}
                >
                  {uavResult.thrustToWeight.toFixed(2)} : 1
                </div>
                <div className="mt-0.5 font-mono text-[10px] uppercase text-slate-400">
                  Regime: {uavResult.regime.replace(/_/g, ' ')}
                </div>
              </div>
              <div className="rounded-[6px] border border-navy-800 bg-navy-900 p-4">
                <div className="font-mono text-[10px] uppercase text-slate-400">Usable Hover Time (80%)</div>
                <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-cyan-300">
                  {uavResult.estimatedHoverMinutes.toFixed(1)} min
                </div>
                <div className="mt-0.5 font-mono text-[10px] text-slate-400">
                  {uavResult.usableEnergyWh.toFixed(1)} Wh / {uavResult.totalHoverDrawW.toFixed(0)} W
                </div>
              </div>
              <div className="rounded-[6px] border border-navy-800 bg-navy-900 p-4">
                <div className="font-mono text-[10px] uppercase text-slate-400">Est. Hover Throttle</div>
                <div className="mt-1 font-mono text-xl font-bold tabular-nums text-white">
                  {uavResult.estimatedHoverThrottlePct.toFixed(1)}%
                </div>
              </div>
              <div className="rounded-[6px] border border-navy-800 bg-navy-900 p-4">
                <div className="font-mono text-[10px] uppercase text-slate-400">Agile Payload Headroom</div>
                <div className="mt-1 font-mono text-xl font-bold tabular-nums text-emerald-300">
                  +{uavResult.maxAgilePayloadKg.toFixed(2)} kg
                </div>
                <div className="mt-0.5 font-mono text-[10px] text-slate-400">At 2.0:1 T:W margin</div>
              </div>
              {uavResult.thrustToWeight < 2 && (
                <div className="col-span-2 rounded-[4px] border border-amber-500/40 bg-amber-950/50 px-3 py-2 font-mono text-[11px] text-amber-300">
                  ! Low T:W ({uavResult.thrustToWeight.toFixed(2)}:1) — autonomous multirotors require ≥ 2.0:1 margin for gusts and offboard tracking.
                </div>
              )}
            </div>
          </div>
        )}

        {/* TOOL 6: Robotics Card YAML */}
        {activeTool === 'yaml' && (
          <div className="grid gap-6 p-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <div>
                <h2 className="text-lg font-bold text-navy-950">SARISA Robotics Hub Card YAML Builder</h2>
                <p className="mt-1 text-xs text-slate-600">
                  Draft standard Hugging Face-style robotics card metadata (<code className="rounded bg-slate-100 px-1 py-0.5 font-mono">sarisa-robotics-card/v1</code>) for README headers and resource submissions.
                </p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  ['GitHub / Hub Namespace', cardOwner, setCardOwner],
                  ['Repository / Stack Slug', cardRepo, setCardRepo],
                  ['Human Title', cardTitle, setCardTitle],
                  ['Primary Domain', cardDomain, setCardDomain],
                  ['Verified SPDX License', cardLicense, setCardLicense],
                  ['ROS Distributions', cardDistros, setCardDistros],
                  ['Simulators', cardSimulators, setCardSimulators],
                  ['Source URL', cardSource, setCardSource]
                ].map(([lbl, val, setter]) => (
                  <label key={String(lbl)} className="block">
                    <span className="font-mono text-xs font-medium text-slate-600">{String(lbl)}</span>
                    <input
                      type="text"
                      value={String(val)}
                      onChange={(e) => (setter as (v: string) => void)(e.target.value)}
                      className="mt-1 w-full rounded-[6px] border border-slate-300 px-2.5 py-2 text-xs focus:border-cyan-600 focus:outline-none"
                    />
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-3 rounded-[6px] border border-navy-800 bg-navy-950 p-5 text-white lg:col-span-6">
              <div className="flex items-center justify-between border-b border-navy-800 pb-3">
                <span className="font-mono text-xs uppercase tracking-wider text-cyan-300">
                  README Frontmatter YAML
                </span>
                <button
                  type="button"
                  onClick={() => copy('yaml', generatedCardYaml)}
                  className="inline-flex items-center gap-1 rounded-[4px] border border-navy-700 bg-navy-900 px-2.5 py-1 font-mono text-[11px] font-semibold hover:border-cyan-400"
                >
                  {copiedKey === 'yaml' ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                  {copiedKey === 'yaml' ? 'Copied' : 'Copy YAML'}
                </button>
              </div>
              <pre className="overflow-x-auto rounded-[6px] border border-navy-800 bg-slate-950 p-4 font-mono text-xs leading-relaxed text-cyan-200">
                {generatedCardYaml}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
