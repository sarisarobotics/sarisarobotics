import { useEffect, useState } from 'react';
import { Check, Copy, Cpu, FileCode2, Gauge, Rotate3d } from 'lucide-react';
import {
  computeUrdfInertia,
  estimateSensorBandwidth,
  eulerDegToQuaternion,
  quaternionToEuler,
  type InertiaShape
} from '../../lib/robotics-math';

type WorkbenchTab = 'quaternion' | 'urdf' | 'bandwidth' | 'yaml';

const TAB_LIST: Array<{ id: WorkbenchTab; label: string; badge: string }> = [
  { id: 'quaternion', label: 'Quaternion ↔ Euler RPY', badge: 'TF2 / REP-103' },
  { id: 'urdf', label: 'URDF Inertia Tensor', badge: 'Xacro / Gazebo' },
  { id: 'bandwidth', label: 'Sensor & Rosbag Sizing', badge: 'LiDAR / RGB-D' },
  { id: 'yaml', label: 'Robotics Card YAML', badge: 'Hub Spec' }
];

function CopyButton({ text, label = 'Copy' }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-navy-950 hover:border-blue-500 hover:text-blue-600 transition-colors"
    >
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
      <span>{copied ? 'Copied' : label}</span>
    </button>
  );
}

export default function RoboticsWorkbench() {
  const [tab, setTab] = useState<WorkbenchTab>('quaternion');

  // Tool 1: Quaternion <-> Euler
  const [quat, setQuat] = useState({ x: 0, y: 0, z: 0.7071, w: 0.7071 });
  const euler = quaternionToEuler(quat);
  const [rpyInput, setRpyInput] = useState({ roll: 0, pitch: 0, yaw: 90 });

  // Tool 2: URDF Inertia
  const [shape, setShape] = useState<InertiaShape>('box');
  const [massKg, setMassKg] = useState(4.5);
  const [boxDims, setBoxDims] = useState({ x: 0.42, y: 0.3, z: 0.14 });
  const [cylDims, setCylDims] = useState({ radius: 0.08, length: 0.06 });
  const inertia = computeUrdfInertia({
    shape,
    massKg,
    x: boxDims.x,
    y: boxDims.y,
    z: boxDims.z,
    radius: cylDims.radius,
    length: cylDims.length
  });

  // Tool 3: Bandwidth
  const [sensorMode, setSensorMode] = useState<'camera' | 'lidar'>('camera');
  const [camSpec, setCamSpec] = useState({ width: 1280, height: 720, fps: 30, bytesPerPixel: 3 });
  const [lidarSpec, setLidarSpec] = useState({ pps: 1_310_720, bytesPerPoint: 32 });
  const bw = estimateSensorBandwidth(
    sensorMode === 'camera'
      ? { mode: 'camera', ...camSpec }
      : {
          mode: 'lidar',
          lidarPointsPerSec: lidarSpec.pps,
          bytesPerPoint: lidarSpec.bytesPerPoint
        }
  );

  // Tool 4: Robotics Card YAML Builder
  const [cardDraft, setCardDraft] = useState({
    hubId: 'sarisarobotics/amr-nav2-stack',
    title: 'AMR Nav2 Autonomy Stack',
    type: 'Project',
    domain: 'Mobile Robotics',
    frameworks: 'ROS 2, Nav2, SLAM Toolbox',
    ros: 'Humble, Jazzy',
    license: 'Apache-2.0',
    sourceUrl: 'https://github.com/sarisarobotics/example-amr'
  });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const param = new URLSearchParams(window.location.search).get('tool') as WorkbenchTab | null;
    if (param && TAB_LIST.some((t) => t.id === param)) {
      setTab(param);
    }
  }, []);

  const yamlOutput = [
    '---',
    `hub_id: "${cardDraft.hubId}"`,
    `title: "${cardDraft.title}"`,
    `resource_type: "${cardDraft.type}"`,
    `primary_domain: "${cardDraft.domain}"`,
    `license_spdx: "${cardDraft.license}"`,
    'frameworks:',
    ...cardDraft.frameworks
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => `  - "${s}"`),
    'ros_distributions:',
    ...cardDraft.ros
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => `  - "${s}"`),
    `source_url: "${cardDraft.sourceUrl}"`,
    '---'
  ].join('\n');

  const applyEuler = (roll: number, pitch: number, yaw: number) => {
    setRpyInput({ roll, pitch, yaw });
    const q = eulerDegToQuaternion(roll, pitch, yaw);
    setQuat({
      x: Number(q.x.toFixed(6)),
      y: Number(q.y.toFixed(6)),
      z: Number(q.z.toFixed(6)),
      w: Number(q.w.toFixed(6))
    });
  };

  return (
    <div className="space-y-6">
      {/* Tool Switcher Tabs */}
      <div
        role="tablist"
        aria-label="Client-side robotics engineering utilities"
        className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
        {TAB_LIST.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`flex flex-col items-start rounded-xl border p-4 text-left transition-all ${
                active
                  ? 'border-blue-600 bg-navy-950 text-white shadow-md'
                  : 'border-slate-200 bg-white text-navy-950 hover:border-blue-400'
              }`}
            >
              <span
                className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${
                  active ? 'text-blue-400' : 'text-blue-600'
                }`}
              >
                {item.badge}
              </span>
              <span className="mt-1 text-sm font-bold">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tool 1: Quaternion <-> Euler */}
      {tab === 'quaternion' && (
        <div className="sr-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-bold text-navy-950">
                <Rotate3d className="h-5 w-5 text-blue-600" />
                Quaternion ↔ Euler RPY Converter (ROS REP-103 ZYX)
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Runs 100% locally in your browser. Converts ROS unit quaternions (x, y, z, w) to Roll-Pitch-Yaw degrees/radians and rotation matrices.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => applyEuler(0, 0, 90)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 hover:border-blue-400"
              >
                +90° Yaw (ENU)
              </button>
              <button
                type="button"
                onClick={() => applyEuler(180, 0, 90)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 hover:border-blue-400"
              >
                NED ↔ ENU (PX4)
              </button>
              <button
                type="button"
                onClick={() => applyEuler(0, 0, 0)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 hover:border-blue-400"
              >
                Identity
              </button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                Quaternion Input (x, y, z, w)
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {(['x', 'y', 'z', 'w'] as const).map((axis) => (
                  <label key={axis} className="block">
                    <span className="font-mono text-xs font-semibold text-slate-600 uppercase">q.{axis}</span>
                    <input
                      type="number"
                      step="0.01"
                      value={quat[axis]}
                      onChange={(e) => {
                        const next = { ...quat, [axis]: Number(e.target.value) || 0 };
                        setQuat(next);
                        const res = quaternionToEuler(next);
                        setRpyInput({
                          roll: Number(res.rollDeg.toFixed(2)),
                          pitch: Number(res.pitchDeg.toFixed(2)),
                          yaw: Number(res.yawDeg.toFixed(2))
                        });
                      }}
                      className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-sm text-navy-950 focus:border-blue-500 focus:outline-none"
                    />
                  </label>
                ))}
              </div>

              <h3 className="pt-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                Euler Input (Degrees)
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {(['roll', 'pitch', 'yaw'] as const).map((axis) => (
                  <label key={axis} className="block">
                    <span className="font-mono text-xs font-semibold text-slate-600 capitalize">{axis} (°)</span>
                    <input
                      type="number"
                      step="1"
                      value={rpyInput[axis]}
                      onChange={(e) => {
                        const val = Number(e.target.value) || 0;
                        applyEuler(
                          axis === 'roll' ? val : rpyInput.roll,
                          axis === 'pitch' ? val : rpyInput.pitch,
                          axis === 'yaw' ? val : rpyInput.yaw
                        );
                      }}
                      className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-sm text-navy-950 focus:border-blue-500 focus:outline-none"
                    />
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
              <div className="flex items-center justify-between">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Computed TF Output
                </h3>
                <CopyButton
                  text={`quaternion: [${quat.x}, ${quat.y}, ${quat.z}, ${quat.w}] | rpy_rad: [${euler.rollRad.toFixed(5)}, ${euler.pitchRad.toFixed(5)}, ${euler.yawRad.toFixed(5)}]`}
                  label="Copy Values"
                />
              </div>
              <dl className="grid grid-cols-3 gap-3 font-mono text-xs">
                <div className="rounded-lg bg-white p-3 border border-slate-200">
                  <dt className="text-slate-500">Roll</dt>
                  <dd className="mt-1 text-sm font-bold text-navy-950">{euler.rollDeg.toFixed(2)}°</dd>
                  <dd className="text-slate-500">{euler.rollRad.toFixed(4)} rad</dd>
                </div>
                <div className="rounded-lg bg-white p-3 border border-slate-200">
                  <dt className="text-slate-500">Pitch</dt>
                  <dd className="mt-1 text-sm font-bold text-navy-950">{euler.pitchDeg.toFixed(2)}°</dd>
                  <dd className="text-slate-500">{euler.pitchRad.toFixed(4)} rad</dd>
                </div>
                <div className="rounded-lg bg-white p-3 border border-slate-200">
                  <dt className="text-slate-500">Yaw</dt>
                  <dd className="mt-1 text-sm font-bold text-navy-950">{euler.yawDeg.toFixed(2)}°</dd>
                  <dd className="text-slate-500">{euler.yawRad.toFixed(4)} rad</dd>
                </div>
              </dl>
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase text-slate-500">3×3 Rotation Matrix</p>
                <pre className="mt-1.5 overflow-x-auto rounded-lg bg-navy-950 p-3 font-mono text-xs text-blue-200">
                  {euler.rotationMatrix.map((row) => `[ ${row.map((n) => n.toFixed(4).padStart(7)).join('  ')} ]`).join('\n')}
                </pre>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tool 2: URDF Inertia */}
      {tab === 'urdf' && (
        <div className="sr-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-bold text-navy-950">
                <Cpu className="h-5 w-5 text-blue-600" />
                URDF / Xacro Solid Inertia Calculator
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Compute physically valid inertia matrices for Gazebo, MuJoCo, and Isaac Sim URDF links to avoid physics simulation jitter.
              </p>
            </div>
            <CopyButton text={inertia.urdfXml} label="Copy <inertial> XML" />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              <div className="flex gap-2">
                {(['box', 'cylinder', 'sphere'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setShape(s)}
                    className={`rounded-lg px-3.5 py-2 font-mono text-xs font-semibold capitalize ${
                      shape === s
                        ? 'bg-blue-600 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>

              <label className="block">
                <span className="font-mono text-xs font-semibold text-slate-600">Mass (kg)</span>
                <input
                  type="number"
                  step="0.1"
                  min="0.01"
                  value={massKg}
                  onChange={(e) => setMassKg(Math.max(0.01, Number(e.target.value) || 0.1))}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-sm"
                />
              </label>

              {shape === 'box' && (
                <div className="grid grid-cols-3 gap-3">
                  {(['x', 'y', 'z'] as const).map((dim) => (
                    <label key={dim} className="block">
                      <span className="font-mono text-xs font-semibold text-slate-600">{dim.toUpperCase()} (m)</span>
                      <input
                        type="number"
                        step="0.01"
                        min="0.005"
                        value={boxDims[dim]}
                        onChange={(e) => setBoxDims({ ...boxDims, [dim]: Math.max(0.005, Number(e.target.value) || 0.01) })}
                        className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-sm"
                      />
                    </label>
                  ))}
                </div>
              )}

              {shape !== 'box' && (
                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="font-mono text-xs font-semibold text-slate-600">Radius (m)</span>
                    <input
                      type="number"
                      step="0.01"
                      min="0.005"
                      value={cylDims.radius}
                      onChange={(e) => setCylDims({ ...cylDims, radius: Math.max(0.005, Number(e.target.value) || 0.01) })}
                      className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-sm"
                    />
                  </label>
                  {shape === 'cylinder' && (
                    <label className="block">
                      <span className="font-mono text-xs font-semibold text-slate-600">Length / Height (m)</span>
                      <input
                        type="number"
                        step="0.01"
                        min="0.005"
                        value={cylDims.length}
                        onChange={(e) => setCylDims({ ...cylDims, length: Math.max(0.005, Number(e.target.value) || 0.01) })}
                        className="mt-1 h-10 w-full rounded-lg border border-slate-300 bg-white px-3 font-mono text-sm"
                      />
                    </label>
                  )}
                </div>
              )}
            </div>

            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                Generated URDF Snippet
              </p>
              <pre className="mt-2 overflow-x-auto rounded-xl bg-navy-950 p-4 font-mono text-xs leading-relaxed text-emerald-300">
                {inertia.urdfXml}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* Tool 3: Bandwidth */}
      {tab === 'bandwidth' && (
        <div className="sr-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-bold text-navy-950">
                <Gauge className="h-5 w-5 text-blue-600" />
                Sensor Link &amp; rosbag2 Storage Estimator
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Estimate uncompressed USB 3.2 / GigE / Wi-Fi throughput and storage budget per minute before deploying perception pipelines.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setSensorMode('camera');
                  setCamSpec({ width: 1280, height: 720, fps: 30, bytesPerPixel: 3 });
                }}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold ${
                  sensorMode === 'camera' ? 'bg-blue-600 text-white' : 'border border-slate-200 bg-slate-50 text-slate-700'
                }`}
              >
                RGB-D Camera (720p30)
              </button>
              <button
                type="button"
                onClick={() => {
                  setSensorMode('lidar');
                  setLidarSpec({ pps: 1_310_720, bytesPerPoint: 32 });
                }}
                className={`rounded-lg px-3 py-1.5 font-mono text-xs font-semibold ${
                  sensorMode === 'lidar' ? 'bg-blue-600 text-white' : 'border border-slate-200 bg-slate-50 text-slate-700'
                }`}
              >
                3D LiDAR (PointCloud2)
              </button>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {sensorMode === 'camera' ? (
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="font-mono text-xs font-semibold text-slate-600">Width (px)</span>
                  <input
                    type="number"
                    value={camSpec.width}
                    onChange={(e) => setCamSpec({ ...camSpec, width: Math.max(1, Number(e.target.value) || 640) })}
                    className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-xs font-semibold text-slate-600">Height (px)</span>
                  <input
                    type="number"
                    value={camSpec.height}
                    onChange={(e) => setCamSpec({ ...camSpec, height: Math.max(1, Number(e.target.value) || 480) })}
                    className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-xs font-semibold text-slate-600">Framerate (FPS)</span>
                  <input
                    type="number"
                    value={camSpec.fps}
                    onChange={(e) => setCamSpec({ ...camSpec, fps: Math.max(1, Number(e.target.value) || 30) })}
                    className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-xs font-semibold text-slate-600">Bytes / Pixel</span>
                  <input
                    type="number"
                    value={camSpec.bytesPerPixel}
                    onChange={(e) => setCamSpec({ ...camSpec, bytesPerPixel: Math.max(1, Number(e.target.value) || 3) })}
                    className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm"
                  />
                </label>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="font-mono text-xs font-semibold text-slate-600">Points / Second</span>
                  <input
                    type="number"
                    step="10000"
                    value={lidarSpec.pps}
                    onChange={(e) => setLidarSpec({ ...lidarSpec, pps: Math.max(1000, Number(e.target.value) || 300000) })}
                    className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm"
                  />
                </label>
                <label className="block">
                  <span className="font-mono text-xs font-semibold text-slate-600">Bytes / Point (XYZIT)</span>
                  <input
                    type="number"
                    value={lidarSpec.bytesPerPoint}
                    onChange={(e) => setLidarSpec({ ...lidarSpec, bytesPerPoint: Math.max(4, Number(e.target.value) || 16) })}
                    className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm"
                  />
                </label>
              </div>
            )}

            <dl className="grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <dt className="font-mono text-[11px] uppercase text-slate-500">Wire Rate</dt>
                <dd className="mt-1 font-mono text-2xl font-bold text-navy-950">{bw.megabitsPerSec.toFixed(1)}</dd>
                <dd className="font-mono text-xs text-slate-600">Mbps</dd>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <dt className="font-mono text-[11px] uppercase text-slate-500">Stream Rate</dt>
                <dd className="mt-1 font-mono text-2xl font-bold text-navy-950">{bw.mibPerSec.toFixed(1)}</dd>
                <dd className="font-mono text-xs text-slate-600">MiB/s</dd>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <dt className="font-mono text-[11px] uppercase text-slate-500">rosbag2 / min</dt>
                <dd className="mt-1 font-mono text-2xl font-bold text-blue-600">{bw.gbPerMinute.toFixed(2)}</dd>
                <dd className="font-mono text-xs text-slate-600">GB/min raw</dd>
              </div>
            </dl>
          </div>
        </div>
      )}

      {/* Tool 4: Robotics Card YAML Generator */}
      {tab === 'yaml' && (
        <div className="sr-card p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h2 className="flex items-center gap-2 text-lg font-bold text-navy-950">
                <FileCode2 className="h-5 w-5 text-blue-600" />
                SARISA / Hugging Face Robotics Card YAML Builder
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Generate standardized machine-readable YAML frontmatter for open robotics repositories, VLA policies, or datasets.
              </p>
            </div>
            <CopyButton text={yamlOutput} label="Copy YAML Card" />
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block sm:col-span-2">
                <span className="font-mono text-xs font-semibold text-slate-600">Hub ID (namespace/repo)</span>
                <input
                  type="text"
                  value={cardDraft.hubId}
                  onChange={(e) => setCardDraft({ ...cardDraft, hubId: e.target.value })}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm"
                />
              </label>
              <label className="block">
                <span className="font-mono text-xs font-semibold text-slate-600">Resource Title</span>
                <input
                  type="text"
                  value={cardDraft.title}
                  onChange={(e) => setCardDraft({ ...cardDraft, title: e.target.value })}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm"
                />
              </label>
              <label className="block">
                <span className="font-mono text-xs font-semibold text-slate-600">SPDX License</span>
                <input
                  type="text"
                  value={cardDraft.license}
                  onChange={(e) => setCardDraft({ ...cardDraft, license: e.target.value })}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm"
                />
              </label>
              <label className="block">
                <span className="font-mono text-xs font-semibold text-slate-600">Frameworks (comma separated)</span>
                <input
                  type="text"
                  value={cardDraft.frameworks}
                  onChange={(e) => setCardDraft({ ...cardDraft, frameworks: e.target.value })}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm"
                />
              </label>
              <label className="block">
                <span className="font-mono text-xs font-semibold text-slate-600">ROS Distros (comma separated)</span>
                <input
                  type="text"
                  value={cardDraft.ros}
                  onChange={(e) => setCardDraft({ ...cardDraft, ros: e.target.value })}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 text-sm"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="font-mono text-xs font-semibold text-slate-600">Upstream URL</span>
                <input
                  type="url"
                  value={cardDraft.sourceUrl}
                  onChange={(e) => setCardDraft({ ...cardDraft, sourceUrl: e.target.value })}
                  className="mt-1 h-10 w-full rounded-lg border border-slate-300 px-3 font-mono text-sm"
                />
              </label>
            </div>

            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                README.md Frontmatter Output
              </p>
              <pre className="mt-2 overflow-x-auto rounded-xl bg-navy-950 p-4 font-mono text-xs leading-relaxed text-sky-200">
                {yamlOutput}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
