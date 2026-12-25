import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Circle, Clock3, Cpu, Laptop, Wrench } from 'lucide-react';
import type { LearningPath } from '../../types/robotics';

type NodeStatus = 'not_started' | 'in_progress' | 'done';
type PracticeMode = 'sim_only' | 'with_hardware';

interface RoadmapNodeSpec {
  id: string;
  step: string;
  title: string;
  concept: string;
  simTask: string;
  hardwareTask: string;
  cliSnippet: string;
  workbenchHref?: string;
  workbenchLabel?: string;
  resourceSlugs: string[];
}

interface TrackBlueprint {
  slug: string;
  shortName: string;
  tag: string;
  nodes: RoadmapNodeSpec[];
}

const STORAGE_KEY = 'sarisa_roadmap_nodes_v1';

const BLUEPRINTS: Record<string, TrackBlueprint> = {
  'getting-started-with-ros2': {
    slug: 'getting-started-with-ros2',
    shortName: 'Ground & ROS 2 Core',
    tag: 'Ubuntu 24.04 · Jazzy / Lyrical',
    nodes: [
      {
        id: 'ros2-os',
        step: '01',
        title: 'Pin OS & RMW Transport',
        concept: 'Lock Ubuntu + ROS 2 LTS EOL window and avoid default multicast Wi-Fi storms with CycloneDDS or rmw_zenoh_cpp.',
        simTask: 'Spin up a headless ros:jazzy-ros-base Docker container cleanly without polluting host apt sources.',
        hardwareTask: 'Flash Ubuntu 24.04 / JetPack 7 onto Jetson Orin or industrial IPC and apply net.core.rmem_max tuning.',
        cliSnippet: 'export RMW_IMPLEMENTATION=rmw_zenoh_cpp && ros2 run rmw_zenoh_cpp rmw_zenohd',
        workbenchHref: '/workbench/?tool=compat',
        workbenchLabel: 'Generate Dockerfile & Matrix',
        resourceSlugs: ['ros2', 'nav2']
      },
      {
        id: 'ros2-tf2',
        step: '02',
        title: 'REP-103 / REP-105 TF2 Tree',
        concept: 'Enforce right-handed ENU axes (X-forward, Y-left, Z-up) and separate smooth odom->base_link from global map->odom jumps.',
        simTask: 'Inspect static_transform_publisher extrinsics against Gazebo DiffDrive bridge frames using tf2_tools.',
        hardwareTask: 'Measure LiDAR-to-base_link optical center CAD offsets and stamp fixed transform joints inside Xacro.',
        cliSnippet: 'ros2 run tf2_tools view_frames',
        workbenchHref: '/workbench/?tool=tftree',
        workbenchLabel: 'Verify TF2 Chain',
        resourceSlugs: ['ros2', 'foxglove-studio']
      },
      {
        id: 'ros2-urdf',
        step: '03',
        title: 'URDF & Valid Inertia Tensors',
        concept: 'Prevent Gazebo contact explosions caused by zero mass, mm-scale SolidWorks STLs, or triangle-inequality inertia bugs.',
        simTask: 'Compile Xacro to plain URDF and validate zero blocking hazards before spawning in Gazebo Harmonic.',
        hardwareTask: 'Weigh chassis + LiDAR battery subassemblies on a bench scale and overwrite CAD density estimates.',
        cliSnippet: 'xacro robot.urdf.xacro > robot.urdf && check_urdf robot.urdf',
        workbenchHref: '/workbench/?tool=urdfcheck',
        workbenchLabel: 'Run URDF Sanity Validator',
        resourceSlugs: ['gazebo-sim', 'ros-gz']
      },
      {
        id: 'ros2-bag',
        step: '04',
        title: 'MCAP Recording & DDS QoS',
        concept: 'Keep PointCloud2 and camera streams on SensorDataQoS (BEST_EFFORT) and log compressed MCAP slices cleanly.',
        simTask: 'Record synthetic Gazebo scan + IMU + cmd_vel into MCAP and inspect dropouts inside PlotJuggler.',
        hardwareTask: 'Size NVMe ring-buffer bandwidth across Ethernet Livox LiDAR + RealSense D455 USB-3 buses.',
        cliSnippet: 'ros2 bag record -s mcap -o run_01 /scan /imu/data /odom',
        workbenchHref: '/workbench/?tool=dds',
        workbenchLabel: 'Configure DDS / Zenoh QoS',
        resourceSlugs: ['plotjuggler', 'foxglove-studio']
      }
    ]
  },
  'autonomous-mobile-robotics-with-nav2': {
    slug: 'autonomous-mobile-robotics-with-nav2',
    shortName: 'Nav2 Mobile AMR',
    tag: 'EKF · slam_toolbox · Costmaps',
    nodes: [
      {
        id: 'amr-drive',
        step: '01',
        title: 'Drive Torque & Slip Check',
        concept: 'Match continuous hill-climb + accel torque, gear ratio, and wheel tire traction margin before tuning PID loops.',
        simTask: 'Derive safe max velocity/accel bounds in Workbench and populate nav2 velocity_smoother limits.',
        hardwareTask: 'Wire BLDC / Servo wheel encoders into ros2_control DiffDriveController and run step-response tests.',
        cliSnippet: 'ros2 control list_controllers && ros2 topic echo /odom --once',
        workbenchHref: '/workbench/?tool=drivesizing',
        workbenchLabel: 'Size Drive Motor & Battery',
        resourceSlugs: ['nav2', 'linorobot2']
      },
      {
        id: 'amr-ekf',
        step: '02',
        title: 'EKF Odometry & IMU Sync',
        concept: 'Fuse differential wheel odometry with calibrated gyro rates using robot_localization at >= 50 Hz.',
        simTask: 'Inject realistic Gaussian IMU noise in Gazebo and check yaw drift over closed-loop figure-8 trajectories.',
        hardwareTask: 'Mount BMI088 / Xsens MTi-630 near CG and match IMU ENU sign convention against wheel angular velocity.',
        cliSnippet: 'ros2 run robot_localization ekf_node --ros-args --params-file ekf.yaml',
        workbenchHref: '/workbench/?tool=quaternion',
        workbenchLabel: 'Verify ENU Frame Math',
        resourceSlugs: ['robot-localization', 'kiss-icp']
      },
      {
        id: 'amr-costmap',
        step: '03',
        title: 'Costmap Footprint & Inflation',
        concept: 'Keep inflation_radius strictly above circumscribed corner radius to prevent narrow-doorway planner lockups.',
        simTask: 'Tune MPPI / Regulated Pure Pursuit controller params inside Gazebo warehouse world.',
        hardwareTask: 'Validate obstacle stop latency under worst-case floor friction and E-stop relay engagement.',
        cliSnippet: 'ros2 launch nav2_bringup navigation_launch.py use_sim_time:=False',
        workbenchHref: '/workbench/?tool=costmap',
        workbenchLabel: 'Check Nav2 Costmap Margins',
        resourceSlugs: ['nav2', 'slam-toolbox']
      }
    ]
  },
  'building-an-autonomous-uav-with-px4': {
    slug: 'building-an-autonomous-uav-with-px4',
    shortName: 'Aerial PX4 / MAVLink',
    tag: 'PX4 v1.15 · uXRCE-DDS · SITL',
    nodes: [
      {
        id: 'uav-tw',
        step: '01',
        title: 'Thrust-to-Weight & Endurance',
        concept: 'Target >= 2.2:1 T/W margin and subtract companion Orin + LiDAR watts from usable 85% DoD LiPo Wh.',
        simTask: 'Benchmark hover throttle % inside Gazebo PX4 x500 SITL model.',
        hardwareTask: 'Test bench thrust stand current spikes vs 4-in-1 ESC rated continuous amp limit.',
        cliSnippet: 'make px4_sitl gz_x500',
        workbenchHref: '/workbench/?tool=uav',
        workbenchLabel: 'Run UAV Sizing Estimator',
        resourceSlugs: ['px4-autopilot', 'ardupilot']
      },
      {
        id: 'uav-ned',
        step: '02',
        title: 'NED <-> ENU Frame Bridge',
        concept: 'PX4 operates internally in NED/FRD while ROS 2 expects ENU/FLU; uXRCE-DDS bridge handles quaternion parity.',
        simTask: 'Connect MicroXRCEAgent UDP port 8888 to SITL and verify /fmu/out/vehicle_odometry orientation.',
        hardwareTask: 'Wire Pixhawk 6X TELEM2 UART at 921600 baud (no flow-control mismatch) to Orin companion computer.',
        cliSnippet: 'MicroXRCEAgent udp4 -p 8888',
        workbenchHref: '/workbench/?tool=tftree',
        workbenchLabel: 'Inspect PX4 NED/ENU Tree',
        resourceSlugs: ['px4-autopilot', 'open-vins']
      },
      {
        id: 'uav-offboard',
        step: '03',
        title: 'Offboard Setpoints & Failsafes',
        concept: 'Stream /fmu/in/offboard_control_mode & trajectory_setpoint >= 2 Hz BEFORE requesting Offboard mode.',
        simTask: 'Kill companion publisher in SITL to prove automatic PX4 RTL/Hold fallback engages cleanly.',
        hardwareTask: 'Verify physical RC safety switch + geofence max altitude before outdoor tethered maiden flight.',
        cliSnippet: 'ros2 topic hz /fmu/in/trajectory_setpoint',
        workbenchHref: '/workbench/?tool=dds',
        workbenchLabel: 'Generate Radio / Bridge QoS',
        resourceSlugs: ['px4-autopilot', 'mavros']
      }
    ]
  },
  'embodied-ai-and-vla-policies': {
    slug: 'embodied-ai-and-vla-policies',
    shortName: 'Humanoids & Physical AI',
    tag: 'LeRobot · MuJoCo · OpenVLA',
    nodes: [
      {
        id: 'vla-sim',
        step: '01',
        title: 'Contact Sim & Action Chunks',
        concept: 'Ensure MuJoCo / Isaac Lab actuator PD gains and control frequency match real robot servo update rates.',
        simTask: 'Run 1,000-env GPU sim-to-real randomization in MuJoCo / Isaac Lab on synthetic tabletop pick-and-place.',
        hardwareTask: 'Assemble dual-arm follower/leader rig (e.g. SO-ARM100) and verify 1 Mbps Dynamixel sync_read latency.',
        cliSnippet: 'python lerobot/scripts/control_robot.py --robot.type=so100 --control.type=teleoperate',
        workbenchHref: '/workbench/?tool=bandwidth',
        workbenchLabel: 'Size Dual-Camera Telemetry',
        resourceSlugs: ['lerobot', 'mujoco']
      },
      {
        id: 'vla-data',
        step: '02',
        title: 'Synced Episode Datasets',
        concept: 'Verify camera timestamps and joint encoders skew < 10 ms across all LeRobot Parquet / MP4 episodes.',
        simTask: 'Download pusht / Open X-Embodiment slice and inspect action-observation alignment.',
        hardwareTask: 'Log 50 human teleop demonstrations under varying ambient lighting to prevent vision overfitting.',
        cliSnippet: 'python lerobot/scripts/visualize_dataset.py --repo-id lerobot/pusht --episode-index 0',
        resourceSlugs: ['lerobot', 'open-x-embodiment']
      },
      {
        id: 'vla-eval',
        step: '03',
        title: 'Fine-Tune ACT / π0 & Eval',
        concept: 'Check model weight vs inference code licenses before deploying checkpoints inside commercial workflows.',
        simTask: 'Evaluate policy chunk smoothness and out-of-distribution cube poses inside MuJoCo headless runner.',
        hardwareTask: 'Clamp joint velocity deltas and enforce e-stop torque ceiling during closed-loop real execution.',
        cliSnippet: 'python lerobot/scripts/train.py --policy.type=act --dataset.repo_id=lerobot/pusht',
        workbenchHref: '/compare/',
        workbenchLabel: 'Compare VLA Licenses',
        resourceSlugs: ['openvla', 'openpi', 'lerobot']
      }
    ]
  }
};

function buildFallbackBlueprint(path: LearningPath): TrackBlueprint {
  const nodes: RoadmapNodeSpec[] = path.outcomes.slice(0, 4).map((outcome, i) => ({
    id: `${path.slug}-n${i + 1}`,
    step: `0${i + 1}`,
    title: outcome.split(' ').slice(0, 4).join(' '),
    concept: outcome,
    simTask: `Practice inside Gazebo/MuJoCo simulation targeting ${path.recommended_resource_slugs.slice(0, 2).join(', ')}.`,
    hardwareTask: `Verify physical bench wiring and live sensor/actuator telemetry against ${path.title}.`,
    cliSnippet: path.recommended_resource_slugs[0] ? `ros2 pkg list | grep -i ${path.recommended_resource_slugs[0].split('-')[0]}` : 'ros2 doctor',
    resourceSlugs: path.recommended_resource_slugs.slice(0, 3)
  }));
  return {
    slug: path.slug,
    shortName: path.title.split(' ').slice(0, 3).join(' '),
    tag: `${path.difficulty_level.toUpperCase()} · ~${path.estimated_hours}h`,
    nodes
  };
}

interface InteractiveRoadmapHubProps {
  paths: LearningPath[];
}

export default function InteractiveRoadmapHub({ paths }: InteractiveRoadmapHubProps) {
  const tracks = useMemo(() => {
    return paths.map((p) => BLUEPRINTS[p.slug] ?? buildFallbackBlueprint(p));
  }, [paths]);

  const [activeTrackSlug, setActiveTrackSlug] = useState<string>(tracks[0]?.slug ?? 'getting-started-with-ros2');
  const [practiceMode, setPracticeMode] = useState<PracticeMode>('sim_only');
  const [statuses, setStatuses] = useState<Record<string, NodeStatus>>({});

  const activeTrack = useMemo(
    () => tracks.find((t) => t.slug === activeTrackSlug) ?? tracks[0],
    [tracks, activeTrackSlug]
  );
  const [selectedNodeId, setSelectedNodeId] = useState<string>(activeTrack?.nodes[0]?.id ?? '');

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') setStatuses(parsed);
      }
      const hashTrack = window.location.hash.replace(/^#/, '');
      const urlTrack = new URLSearchParams(window.location.search).get('track') || hashTrack;
      if (urlTrack && tracks.some((t) => t.slug === urlTrack)) {
        setActiveTrackSlug(urlTrack);
        const match = tracks.find((t) => t.slug === urlTrack);
        if (match?.nodes[0]) setSelectedNodeId(match.nodes[0].id);
      }
    } catch {
      // ignore storage errors
    }
  }, [tracks]);

  useEffect(() => {
    if (activeTrack && !activeTrack.nodes.some((n) => n.id === selectedNodeId)) {
      setSelectedNodeId(activeTrack.nodes[0]?.id ?? '');
    }
  }, [activeTrack, selectedNodeId]);

  function setNodeStatus(nodeId: string, next: NodeStatus) {
    setStatuses((prev) => {
      const updated = { ...prev, [nodeId]: next };
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // ignore quota errors
      }
      return updated;
    });
  }

  function cycleStatus(nodeId: string) {
    const cur = statuses[nodeId] ?? 'not_started';
    const next: NodeStatus =
      cur === 'not_started' ? 'in_progress' : cur === 'in_progress' ? 'done' : 'not_started';
    setNodeStatus(nodeId, next);
  }

  if (!activeTrack) return null;

  const activeNode = activeTrack.nodes.find((n) => n.id === selectedNodeId) ?? activeTrack.nodes[0];
  const activeMetaPath = paths.find((p) => p.slug === activeTrack.slug);
  const doneCount = activeTrack.nodes.filter((n) => statuses[n.id] === 'done').length;
  const inProgressCount = activeTrack.nodes.filter((n) => statuses[n.id] === 'in_progress').length;
  const pct = Math.round((doneCount / Math.max(1, activeTrack.nodes.length)) * 100);

  return (
    <div className="space-y-8">
      {/* Track Picker + Sim-Only vs Hardware Mode Toggle */}
      <div className="flex flex-col gap-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)] dark:border-stone-800 dark:bg-[#1C1917]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-outfit text-[20px] font-semibold tracking-tight text-[#292524] dark:text-[#F5F5F4]">
            {activeTrack.shortName} Curriculum
          </h2>
          <span className="font-mono text-[12px] text-[#57534E] dark:text-stone-400">
            {activeTrack.tag}
          </span>
        </div>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Select roadmap track">
            {tracks.map((tr) => {
              const selected = tr.slug === activeTrack.slug;
              return (
                <button
                  key={tr.slug}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setActiveTrackSlug(tr.slug);
                    setSelectedNodeId(tr.nodes[0]?.id ?? '');
                  }}
                  className={`min-h-[42px] rounded-[8px] px-3.5 text-[13px] font-semibold transition-colors ${
                    selected
                      ? 'bg-[#0F172A] text-white dark:bg-[#06B6D4] dark:text-[#042F2E]'
                      : 'border border-[#E2E8F0] bg-[#FFFFFF] text-[#0F172A] hover:border-[#0284C7] dark:border-[#1D2433] dark:bg-[#090B10] dark:text-[#F3F5F8]'
                  }`}
                >
                  {tr.shortName}
                </button>
              );
            })}
          </div>

          <div
            className="inline-flex shrink-0 items-center rounded-[8px] border border-[#E2E8F0] bg-[#FFFFFF] p-1 dark:border-[#1D2433] dark:bg-[#090B10]"
            role="group"
            aria-label="Practice environment toggle"
          >
            <button
              type="button"
              aria-pressed={practiceMode === 'sim_only'}
              onClick={() => setPracticeMode('sim_only')}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-[6px] px-3 font-mono text-[12px] font-semibold transition-colors ${
                practiceMode === 'sim_only'
                  ? 'bg-[#B91C1C] text-white dark:bg-[#ef233c] dark:text-black'
                  : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              <Laptop className="h-3.5 w-3.5" aria-hidden="true" />
              Sim-Only
            </button>
            <button
              type="button"
              aria-pressed={practiceMode === 'with_hardware'}
              onClick={() => setPracticeMode('with_hardware')}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-[6px] px-3 font-mono text-[12px] font-semibold transition-colors ${
                practiceMode === 'with_hardware'
                  ? 'bg-[#B91C1C] text-white dark:bg-[#ef233c] dark:text-black'
                  : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              With Hardware
            </button>
          </div>
        </div>

        {/* Live Track Progress Header */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-t border-[#E2E8F0] pt-3.5 dark:border-[#1D2433]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[12px] font-semibold text-[#B91C1C] dark:text-[#FF5A6E]">
              {activeTrack.tag}
            </span>
            <span className="font-mono text-[12px] text-[#475569] dark:text-[#94A3B8]">
              {doneCount}/{activeTrack.nodes.length} Done &middot; {inProgressCount} In Progress &middot; Saved locally
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="h-2 w-40 overflow-hidden rounded-full bg-[#E2E8F0] dark:bg-[#1D2433]">
              <div className="h-full bg-[#10B981] transition-all" style={{ width: `${pct}%` }} />
            </div>
            <span className="font-mono text-[12px] font-semibold text-[#0F172A] dark:text-[#F3F5F8]">{pct}%</span>
          </div>
        </div>
      </div>

      {/* Connected Node Graph + Side Inspector */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Node Graph Column */}
        <div className="space-y-3 lg:col-span-5">
          {activeTrack.nodes.map((node, idx) => {
            const st = statuses[node.id] ?? 'not_started';
            const selected = node.id === activeNode?.id;
            return (
              <div key={node.id} className="relative">
                {idx > 0 && (
                  <div className="ml-6 h-3 w-0.5 bg-[#CBD5E1] dark:bg-[#1D2433]" aria-hidden="true" />
                )}
                <div
                  className={`flex items-center justify-between gap-3 rounded-[10px] border p-4 transition-colors ${
                    selected
                      ? 'border-[#B91C1C] border-l-[4px] bg-red-50/70 dark:border-[#ef233c] dark:bg-zinc-900'
                      : 'border-zinc-200 bg-white hover:border-[#B91C1C]/50 dark:border-white/10 dark:bg-zinc-950'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedNodeId(node.id)}
                    className="min-w-0 flex-1 text-left"
                  >
                    <div className="flex items-center gap-2 font-mono text-[12px]">
                      <span className="text-[#B91C1C] dark:text-[#FF5A6E]">{node.step}</span>
                      <span
                        className={`rounded-[5px] px-2 py-0.5 font-semibold ${
                          st === 'done'
                            ? 'bg-[#10B981]/15 text-[#047857] dark:text-[#10B981]'
                            : st === 'in_progress'
                              ? 'bg-[#F59E0B]/15 text-[#B45309] dark:text-[#FCD34D]'
                              : 'bg-[#F1F5F9] text-[#475569] dark:bg-[#090B10] dark:text-[#94A3B8]'
                        }`}
                      >
                        {st === 'done' ? 'Done' : st === 'in_progress' ? 'In Progress' : 'Not Started'}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-[16px] font-semibold text-[#0F172A] dark:text-[#F3F5F8]">
                      {node.title}
                    </h3>
                  </button>

                  <button
                    type="button"
                    onClick={() => cycleStatus(node.id)}
                    title="Cycle completion state"
                    aria-label={`Toggle status for ${node.title}`}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] hover:border-[#0284C7] dark:border-[#1D2433] dark:bg-[#090B10] dark:text-[#F3F5F8]"
                  >
                    {st === 'done' ? (
                      <CheckCircle2 className="h-5 w-5 text-[#10B981]" />
                    ) : st === 'in_progress' ? (
                      <Clock3 className="h-5 w-5 text-[#F59E0B]" />
                    ) : (
                      <Circle className="h-5 w-5 text-[#94A3B8]" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Node Action Inspector */}
        {activeNode && (
          <div className="rounded-[10px] border border-[#E2E8F0] bg-[#FFFFFF] p-6 dark:border-[#1D2433] dark:bg-[#11151E] lg:col-span-7 space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E2E8F0] pb-4 dark:border-[#1D2433]">
              <div>
                <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.06em] text-[#B91C1C] dark:text-[#FF5A6E]">
                  Node {activeNode.step} &middot; {practiceMode === 'sim_only' ? 'Sim-Only Workflow' : 'Hardware Bench Workflow'}
                </p>
                <h2 className="mt-1 text-[24px] font-semibold text-[#0F172A] dark:text-[#F3F5F8]">
                  {activeNode.title}
                </h2>
              </div>

              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Set node progress">
                {([
                  { id: 'not_started', label: 'Not Started' },
                  { id: 'in_progress', label: 'In Progress' },
                  { id: 'done', label: 'Done' }
                ] as const).map((opt) => {
                  const isCurrent = (statuses[activeNode.id] ?? 'not_started') === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setNodeStatus(activeNode.id, opt.id)}
                      aria-pressed={isCurrent}
                      className={`min-h-[34px] rounded-[6px] px-3 font-mono text-[12px] font-semibold transition-colors ${
                        isCurrent
                          ? 'bg-[#B91C1C] text-white dark:bg-[#ef233c] dark:text-black'
                          : 'border border-zinc-200 bg-zinc-50 text-zinc-700 dark:border-white/10 dark:bg-black dark:text-zinc-400'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#475569] dark:text-[#94A3B8]">
                Why This Checkpoint Matters
              </h3>
              <p className="mt-1.5 text-[15px] leading-[1.55] text-[#0F172A] dark:text-[#F3F5F8]">
                {activeNode.concept}
              </p>
            </div>

            <div className="rounded-[8px] border border-[#E2E8F0] bg-[#F8FAFC] p-4 dark:border-[#1D2433] dark:bg-[#090B10]">
              <h3 className="font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#B91C1C] dark:text-[#FF5A6E]">
                {practiceMode === 'sim_only' ? 'Sim-Only Hands-On Task' : 'Hardware Bench Hands-On Task'}
              </h3>
              <p className="mt-1.5 text-[14px] leading-[1.55] text-[#0F172A] dark:text-[#F3F5F8]">
                {practiceMode === 'sim_only' ? activeNode.simTask : activeNode.hardwareTask}
              </p>
            </div>

            <div>
              <p className="mb-1.5 font-mono text-[12px] font-semibold uppercase tracking-[0.05em] text-[#475569] dark:text-[#94A3B8]">
                Verification Command
              </p>
              <pre className="overflow-x-auto rounded-[8px] border border-[#1D2433] bg-[#090B10] p-3.5 font-mono text-[12px] text-[#6EE7B7]">
                {activeNode.cliSnippet}
              </pre>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4 dark:border-[#1D2433]">
              <div className="flex flex-wrap gap-2">
                {activeNode.resourceSlugs.map((slug) => (
                  <a
                    key={slug}
                    href={`/resources/${slug}/`}
                    className="inline-flex min-h-[36px] items-center rounded-[6px] border border-[#E2E8F0] bg-[#F8FAFC] px-3 font-mono text-[12px] font-medium text-[#0F172A] hover:border-[#0284C7] dark:border-[#1D2433] dark:bg-[#090B10] dark:text-[#F3F5F8]"
                  >
                    Stack: {slug} &rarr;
                  </a>
                ))}
              </div>
              {activeNode.workbenchHref && (
                <a
                  href={activeNode.workbenchHref}
                  className="sr-btn-primary !min-h-[40px] !px-4 font-mono text-[12px]"
                >
                  <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                  {activeNode.workbenchLabel ?? 'Open in Workbench'}
                </a>
              )}
            </div>

            {activeMetaPath && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[8px] border border-zinc-200 bg-zinc-50 px-4 py-3 text-[13px] dark:border-white/10 dark:bg-black">
                <span className="text-zinc-600 dark:text-zinc-400">
                  Full syllabus &amp; capstone rubric available in track detail view (~{activeMetaPath.estimated_hours} hrs).
                </span>
                <a
                  href={`/learning-paths/${activeMetaPath.slug}/`}
                  className="font-mono text-[12px] font-semibold text-[#B91C1C] hover:underline dark:text-[#FF5A6E]"
                >
                  Open full track page &rarr;
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
