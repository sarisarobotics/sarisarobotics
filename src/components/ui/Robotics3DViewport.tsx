import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { eulerDegToQuaternion } from '../../lib/robotics-math';

type RobotModelMode = 'uav' | 'arm' | 'rover';

const MODE_META: Record<
  RobotModelMode,
  {
    label: string;
    stack: string;
    href: string;
    toolHref: string;
    toolLabel: string;
    frameLabel: string;
    fallbackImg: string;
    fallbackAlt: string;
  }
> = {
  uav: {
    label: 'UAV Quadrotor',
    stack: 'PX4 · ArduPilot · MAVLink',
    href: '/resources/px4-autopilot',
    toolHref: '/workbench?tool=quaternion',
    toolLabel: 'Pose Math',
    frameLabel: 'TF: map → base_link (PX4 SITL)',
    fallbackImg: '/images/robotics/drone.jpg',
    fallbackAlt: 'Autonomous multi-rotor UAV 3D render'
  },
  arm: {
    label: '6-DOF Arm',
    stack: 'MoveIt 2 · ros2_control',
    href: '/resources/moveit-2',
    toolHref: '/workbench?tool=inertia',
    toolLabel: 'URDF Inertia',
    frameLabel: 'TF: world → tool0 (6-DOF IK)',
    fallbackImg: '/images/robotics/arm.jpg',
    fallbackAlt: 'Articulated 6-DOF collaborative robotic arm 3D render'
  },
  rover: {
    label: 'AMR Rover',
    stack: 'Nav2 · SLAM Toolbox',
    href: '/resources/nav2',
    toolHref: '/workbench?tool=diffdrive',
    toolLabel: 'Diff-Drive',
    frameLabel: 'TF: odom → lidar_link (360° Scan)',
    fallbackImg: '/images/robotics/rover.jpg',
    fallbackAlt: 'Autonomous mobile rover with LiDAR perception dome 3D render'
  }
};

export default function Robotics3DViewport() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<RobotModelMode>('uav');
  const [webglReady, setWebglReady] = useState(true);
  const [paused, setPaused] = useState(false);
  const [manualControl, setManualControl] = useState(false);
  const [paramA, setParamA] = useState(0); // UAV: pitch deg | Arm: J1 deg | Rover: speed x
  const [paramB, setParamB] = useState(55); // UAV: alt cm | Arm: J2 offset | Rover: scanHz
  const [simReadout, setSimReadout] = useState('SIM · ALT 0.55m · PITCH 0°');
  const [copiedTf, setCopiedTf] = useState(false);

  const modeRef = useRef<RobotModelMode>(mode);
  const pausedRef = useRef<boolean>(paused);
  const manualRef = useRef<boolean>(manualControl);
  const paramARef = useRef<number>(paramA);
  const paramBRef = useRef<number>(paramB);
  const resetCamRef = useRef<(() => void) | null>(null);
  const zoomCamRef = useRef<((delta: number) => void) | null>(null);

  modeRef.current = mode;
  pausedRef.current = paused;
  manualRef.current = manualControl;
  paramARef.current = paramA;
  paramBRef.current = paramB;

  const handleModeChange = (next: RobotModelMode) => {
    setMode(next);
    setManualControl(false);
    if (next === 'uav') {
      setParamA(0);
      setParamB(55);
    } else if (next === 'arm') {
      setParamA(0);
      setParamB(0);
    } else {
      setParamA(18);
      setParamB(24);
    }
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance'
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const width = container.clientWidth || 540;
    const height = container.clientHeight || 340;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(4.1, 2.9, 4.4);
    camera.lookAt(0, 0.45, 0);

    scene.add(new THREE.AmbientLight(0x93c5fd, 0.75));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.85);
    keyLight.position.set(5, 8, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x06b6d4, 1.35);
    rimLight.position.set(-5, 4, -4);
    scene.add(rimLight);

    const underGlow = new THREE.PointLight(0x0ea5e9, 1.15, 10);
    underGlow.position.set(0, -1, 0);
    scene.add(underGlow);

    const grid = new THREE.GridHelper(10, 20, 0x0284c7, 0x1e3a5f);
    grid.position.y = -0.55;
    scene.add(grid);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const frameMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.72, roughness: 0.25 });
    const shellMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.35, roughness: 0.32 });
    const blueMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.55, roughness: 0.22 });
    const cyanGlowMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x0891b2,
      emissiveIntensity: 0.85,
      metalness: 0.2,
      roughness: 0.15
    });

    // 1. UAV Quadrotor Twin
    const uavGroup = new THREE.Group();
    const uavBody = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.26, 1.2), frameMat);
    const uavTopPlate = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.16, 0.84), blueMat);
    uavTopPlate.position.y = 0.21;
    const uavPuck = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.26, 0.12, 24), cyanGlowMat);
    uavPuck.position.set(0, 0.35, 0.1);
    const uavCam = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.18, 0.14), cyanGlowMat);
    uavCam.position.set(0, -0.02, 0.65);
    uavGroup.add(uavBody, uavTopPlate, uavPuck, uavCam);

    const rotors: THREE.Group[] = [];
    const armAngles = [Math.PI / 4, (3 * Math.PI) / 4, (5 * Math.PI) / 4, (7 * Math.PI) / 4];
    for (const ang of armAngles) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.08, 0.12), frameMat);
      arm.rotation.y = ang;
      arm.position.set(Math.cos(ang) * 0.62, 0, Math.sin(ang) * 0.62);
      uavGroup.add(arm);

      const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.18, 20), shellMat);
      const mx = Math.cos(ang) * 1.4;
      const mz = Math.sin(ang) * 1.4;
      motor.position.set(mx, 0.06, mz);
      uavGroup.add(motor);

      const bladeGroup = new THREE.Group();
      bladeGroup.position.set(mx, 0.18, mz);
      const bladeA = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.02, 0.08), cyanGlowMat);
      const bladeB = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 0.95), cyanGlowMat);
      bladeGroup.add(bladeA, bladeB);
      rotors.push(bladeGroup);
      uavGroup.add(bladeGroup);
    }

    const uavPulseRing = new THREE.Mesh(
      new THREE.RingGeometry(0.75, 0.82, 48),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, side: THREE.DoubleSide, transparent: true, opacity: 0.55 })
    );
    uavPulseRing.rotation.x = -Math.PI / 2;
    uavPulseRing.position.y = -0.5;
    uavGroup.add(uavPulseRing);
    uavGroup.position.y = 0.55;

    // 2. 6-DOF Arm Twin
    const armGroup = new THREE.Group();
    const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.9, 0.28, 32), frameMat);
    pedestal.position.y = 0.14;
    armGroup.add(pedestal);

    const turret = new THREE.Group();
    turret.position.y = 0.28;
    const turretMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.58, 0.34, 28), blueMat);
    turretMesh.position.y = 0.17;
    turret.add(turretMesh);
    armGroup.add(turret);

    const shoulderPivot = new THREE.Group();
    shoulderPivot.position.y = 0.38;
    turret.add(shoulderPivot);

    const jointRing1 = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.42, 24), shellMat);
    jointRing1.rotation.z = Math.PI / 2;
    shoulderPivot.add(jointRing1);

    const lowerArm = new THREE.Mesh(new THREE.BoxGeometry(0.26, 1.35, 0.26), shellMat);
    lowerArm.position.y = 0.68;
    shoulderPivot.add(lowerArm);

    const elbowPivot = new THREE.Group();
    elbowPivot.position.y = 1.35;
    shoulderPivot.add(elbowPivot);

    const elbowJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.36, 20), blueMat);
    elbowJoint.rotation.x = Math.PI / 2;
    elbowPivot.add(elbowJoint);

    const upperArm = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.05, 0.2), shellMat);
    upperArm.position.y = 0.52;
    elbowPivot.add(upperArm);

    const wristPivot = new THREE.Group();
    wristPivot.position.y = 1.05;
    elbowPivot.add(wristPivot);

    const wristMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.22, 18), cyanGlowMat);
    wristMesh.position.y = 0.11;
    const gripperBase = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.08, 0.14), frameMat);
    gripperBase.position.y = 0.25;
    const jawLeft = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.24, 0.08), cyanGlowMat);
    jawLeft.position.set(-0.09, 0.39, 0);
    const jawRight = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.24, 0.08), cyanGlowMat);
    jawRight.position.set(0.09, 0.39, 0);
    wristPivot.add(wristMesh, gripperBase, jawLeft, jawRight);
    armGroup.position.y = -0.55;

    // 3. AMR Rover Twin
    const roverGroup = new THREE.Group();
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.32, 1.75), frameMat);
    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.12, 1.48), blueMat);
    deck.position.y = 0.22;
    roverGroup.add(chassis, deck);

    const wheelGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.22, 24);
    const wheelOffsets: Array<[number, number, number]> = [
      [-0.84, -0.1, -0.58],
      [0.84, -0.1, -0.58],
      [-0.84, -0.1, 0.58],
      [0.84, -0.1, 0.58]
    ];
    const roverWheels: THREE.Mesh[] = [];
    for (const [x, y, z] of wheelOffsets) {
      const wheel = new THREE.Mesh(wheelGeo, shellMat);
      wheel.rotation.z = Math.PI / 2;
      wheel.position.set(x, y, z);
      roverWheels.push(wheel);
      roverGroup.add(wheel);
    }

    const lidarMast = new THREE.Group();
    lidarMast.position.set(0, 0.45, 0.2);
    const mastPost = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.32, 16), frameMat);
    const lidarHead = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.2, 28), cyanGlowMat);
    lidarHead.position.y = 0.18;
    const scanSweep = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 2.35, 32, 1, 0, Math.PI / 3),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.26, side: THREE.DoubleSide })
    );
    scanSweep.rotation.x = -Math.PI / 2;
    scanSweep.position.y = -0.35;
    lidarMast.add(mastPost, lidarHead, scanSweep);
    roverGroup.add(lidarMast);

    const axesHelper = new THREE.AxesHelper(0.75);
    axesHelper.position.set(-2.2, -0.54, 2.2);
    scene.add(axesHelper);

    rootGroup.add(uavGroup, armGroup, roverGroup);

    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetYaw = 0.55;
    let targetPitch = 0.28;
    let currentYaw = 0.55;
    let currentPitch = 0.28;
    let userZoom = 0;

    resetCamRef.current = () => {
      targetYaw = 0.55;
      targetPitch = 0.28;
      userZoom = 0;
    };

    zoomCamRef.current = (delta: number) => {
      userZoom = Math.max(-1.4, Math.min(2.2, userZoom + delta));
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      targetYaw += dx * 0.008;
      targetPitch = Math.max(-0.2, Math.min(0.85, targetPitch + dy * 0.006));
    };
    const onPointerUp = () => {
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.style.cursor = 'grab';
    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 540;
      const h = container.clientHeight || 340;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    const startTimeMs = performance.now();
    let frameId = 0;
    let lastUiUpdate = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const isPaused = pausedRef.current || reducedMotion;
      const isManual = manualRef.current;
      const pA = paramARef.current;
      const pB = paramBRef.current;
      const t = isPaused ? 0 : (performance.now() - startTimeMs) / 1000;

      const active = modeRef.current;
      uavGroup.visible = active === 'uav';
      armGroup.visible = active === 'arm';
      roverGroup.visible = active === 'rover';

      if (!isDragging && !isPaused) {
        targetYaw += 0.003;
      }

      currentYaw += (targetYaw - currentYaw) * 0.08;
      currentPitch += (targetPitch - currentPitch) * 0.08;

      const baseRadius = active === 'arm' ? 6.4 : 5.6;
      const radius = Math.max(3.8, baseRadius + userZoom);
      const lookY = active === 'arm' ? 0.58 : 0.25;
      camera.position.x = Math.sin(currentYaw) * Math.cos(currentPitch) * radius;
      camera.position.y = Math.sin(currentPitch) * radius + (active === 'arm' ? 1.15 : 0.9);
      camera.position.z = Math.cos(currentYaw) * Math.cos(currentPitch) * radius;
      camera.lookAt(0, lookY, 0);

      if (active === 'uav') {
        if (isManual) {
          uavGroup.position.y = pB / 100;
          uavGroup.rotation.x = (pA * Math.PI) / 180;
          uavGroup.rotation.z = 0;
        } else {
          uavGroup.position.y = 0.52 + Math.sin(t * 2.1) * 0.08;
          uavGroup.rotation.z = Math.sin(t * 1.4) * 0.045;
          uavGroup.rotation.x = Math.cos(t * 1.1) * 0.04;
        }
        const scale = 1 + (Math.sin(t * 3) * 0.12 + 0.12);
        uavPulseRing.scale.set(scale, scale, 1);
        rotors.forEach((r, idx) => {
          r.rotation.y += idx % 2 === 0 ? 0.42 : -0.42;
        });
      } else if (active === 'arm') {
        if (isManual) {
          turret.rotation.y = (pA * Math.PI) / 180;
          shoulderPivot.rotation.z = -0.35 + (pB * Math.PI) / 180;
          elbowPivot.rotation.z = 0.85 - (pB * 0.45 * Math.PI) / 180;
        } else {
          turret.rotation.y = Math.sin(t * 0.75) * 0.85;
          shoulderPivot.rotation.z = -0.35 + Math.sin(t * 1.1) * 0.35;
          elbowPivot.rotation.z = 0.85 + Math.cos(t * 1.1) * 0.35;
          wristPivot.rotation.z = -0.45 + Math.sin(t * 1.6) * 0.25;
        }
        const grip = 0.065 + Math.sin(t * 2.2) * 0.03;
        jawLeft.position.x = -grip;
        jawRight.position.x = grip;
      } else if (active === 'rover') {
        const speedMul = isManual ? Math.max(0.1, pB / 15) : 1;
        const wheelRate = isManual ? pA / 10 : 1.8;
        lidarMast.rotation.y = t * 2.4 * speedMul;
        roverWheels.forEach((w) => {
          w.rotation.x = t * wheelRate;
        });
        roverGroup.position.y = -0.1 + Math.sin(t * 4) * 0.006;
      }

      if (t - lastUiUpdate > 0.2 || isManual) {
        lastUiUpdate = t;
        if (active === 'uav') {
          const alt = isManual ? pB / 100 : 0.52 + Math.sin(t * 2.1) * 0.08;
          const pitchDeg = isManual ? pA : Math.round((uavGroup.rotation.x * 180) / Math.PI);
          setSimReadout(`SIM · ALT ${alt.toFixed(2)}m · PITCH ${pitchDeg}°`);
        } else if (active === 'arm') {
          const j1 = Math.round((turret.rotation.y * 180) / Math.PI);
          const j2 = Math.round((shoulderPivot.rotation.z * 180) / Math.PI);
          setSimReadout(`SIM · J1 ${j1}° · J2 ${j2}°`);
        } else {
          const deg = Math.round(((lidarMast.rotation.y * 180) / Math.PI) % 360);
          setSimReadout(`SIM · LIDAR ${deg}° · ${isManual ? (pA / 10).toFixed(1) : '1.8'} rad/s`);
        }
      }

      renderer?.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      renderer?.dispose();
    };
  }, []);

  const currentMeta = MODE_META[mode];

  const liveQuat = useMemo(() => {
    if (mode === 'uav') return eulerDegToQuaternion(0, paramA, 0);
    if (mode === 'arm') return eulerDegToQuaternion(0, paramB, paramA);
    return eulerDegToQuaternion(0, 0, (paramA / 10) * 15);
  }, [mode, paramA, paramB]);

  const ros2TfCli = useMemo(() => {
    if (mode === 'uav') {
      const z = (paramB / 100).toFixed(2);
      const pRad = ((paramA * Math.PI) / 180).toFixed(3);
      return `ros2 run tf2_ros static_transform_publisher --z ${z} --pitch ${pRad} --frame-id map --child-frame-id base_link`;
    }
    if (mode === 'arm') {
      return `ros2 topic pub --once /joint_states sensor_msgs/msg/JointState "{name: ['joint_1','joint_2'], position: [${((paramA * Math.PI) / 180).toFixed(3)}, ${((-0.35 + (paramB * Math.PI) / 180)).toFixed(3)}]}"`;
    }
    return `ros2 topic pub -r 10 /cmd_vel geometry_msgs/msg/Twist "{linear: {x: ${(paramA / 10).toFixed(2)}}}"`;
  }, [mode, paramA, paramB]);

  const handleCopyTf = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(ros2TfCli);
      setCopiedTf(true);
      setTimeout(() => setCopiedTf(false), 1800);
    }
  };

  return (
    <div className="sr-reticle relative overflow-hidden rounded-[4px] border border-slate-800 bg-[#0b0f17] shadow-xl">
      {/* Top Viewport Toolbar with Tactile Switch Selector */}
      <div className="flex flex-col gap-2 border-b border-slate-800 bg-[#070a10] px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-orange-500 ring-4 ring-orange-500/20" aria-hidden="true"></span>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
            3D TF Telemetry Inspector
          </span>
        </div>

        <div
          className="inline-flex rounded-[4px] border border-slate-800 bg-[#111827] p-0.5"
          role="tablist"
          aria-label="Select 3D robotics model"
        >
          {(Object.keys(MODE_META) as RobotModelMode[]).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={mode === key}
              onClick={() => handleModeChange(key)}
              className={`rounded-[3px] px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                mode === key
                  ? 'bg-[#c2410c] text-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {MODE_META[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive 3D Canvas Area */}
      <div className="relative h-44 sm:h-64 w-full bg-[radial-gradient(circle_at_50%_40%,rgba(234,88,12,0.14),rgba(11,15,23,0.98)_74%)]">
        {webglReady ? (
          <div ref={mountRef} className="h-full w-full" aria-label={`${currentMeta.label} interactive 3D viewport`} />
        ) : (
          <img
            src={currentMeta.fallbackImg}
            alt={currentMeta.fallbackAlt}
            className="h-full w-full object-cover"
          />
        )}

        {/* Top Telemetry & Camera Control Row (non-overlapping at 375px mobile) */}
        <div className="pointer-events-none absolute inset-x-3 top-2.5 flex items-center justify-between gap-2">
          <div className="min-w-0 truncate rounded border border-slate-700/80 bg-navy-950/90 px-2 py-1 font-mono text-[10px] font-medium text-cyan-300">
            {currentMeta.frameLabel}
          </div>

          <div className="pointer-events-auto flex items-center gap-1 shrink-0">
            <button
              type="button"
              aria-label="Zoom in 3D view"
              onClick={() => zoomCamRef.current?.(-0.65)}
              className="rounded border border-slate-700 bg-navy-950/90 px-2 py-1 font-mono text-[10px] font-bold text-slate-200 hover:border-cyan-400 hover:text-white"
            >
              +
            </button>
            <button
              type="button"
              aria-label="Zoom out 3D view"
              onClick={() => zoomCamRef.current?.(0.65)}
              className="rounded border border-slate-700 bg-navy-950/90 px-2 py-1 font-mono text-[10px] font-bold text-slate-200 hover:border-cyan-400 hover:text-white"
            >
              −
            </button>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume 3D simulation motion' : 'Pause 3D simulation motion'}
              className="rounded border border-slate-700 bg-navy-950/90 px-2 py-1 font-mono text-[10px] font-semibold text-slate-200 hover:border-cyan-400 hover:text-white"
            >
              {paused ? 'Resume' : 'Pause'}
            </button>
            <button
              type="button"
              onClick={() => resetCamRef.current?.()}
              className="rounded border border-slate-700 bg-navy-950/90 px-2 py-1 font-mono text-[10px] font-semibold text-slate-200 hover:border-cyan-400 hover:text-white"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Live Telemetry & Orbit Affordance */}
        <div className="pointer-events-none absolute inset-x-3 bottom-2 flex items-center justify-between gap-2 text-[10px] font-mono">
          <span className="rounded border border-slate-800 bg-navy-950/85 px-2 py-0.5 text-cyan-200">
            {simReadout}
          </span>
          <span className="hidden sm:inline rounded border border-slate-800 bg-navy-950/75 px-2 py-0.5 text-slate-400">
            Drag to orbit · +/− zoom
          </span>
        </div>
      </div>

      {/* Live Quaternion / Joint State Readout & ROS2 CLI Copy Bar */}
      <div className="border-t border-slate-800 bg-[#070a10] px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10.5px]">
        <div className="text-slate-300 truncate">
          <span className="text-orange-400 font-semibold">q:</span> [{liveQuat.x.toFixed(3)}, {liveQuat.y.toFixed(3)}, {liveQuat.z.toFixed(3)}, {liveQuat.w.toFixed(3)}]
        </div>
        <button
          type="button"
          onClick={handleCopyTf}
          className="rounded-[3px] border border-slate-700 bg-[#111827] px-2 py-0.5 font-mono text-[10px] font-semibold text-teal-300 hover:border-orange-500 hover:text-white"
        >
          {copiedTf ? 'Copied ROS2 CLI ✓' : 'Copy ROS2 TF CLI'}
        </button>
      </div>

      {/* Interactive Parameter Control Bar (Real Joint / Attitude / Velocity Scrubbing) */}
      <div className="border-t border-slate-800 bg-[#0b0f17] px-3.5 py-2.5 text-[11px]">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-12 sm:items-center">
          <div className="sm:col-span-3 flex items-center gap-2">
            <button
              type="button"
              aria-pressed={manualControl}
              onClick={() => setManualControl((m) => !m)}
              className={`rounded px-2 py-1 font-mono text-[10px] font-semibold uppercase tracking-wide transition-colors ${
                manualControl
                  ? 'bg-amber-500 text-navy-950'
                  : 'border border-slate-700 bg-navy-900 text-slate-300 hover:border-cyan-400'
              }`}
            >
              {manualControl ? 'Manual Pose' : 'Auto Demo'}
            </button>
          </div>

          <div className="sm:col-span-9 grid grid-cols-2 gap-3">
            <label className="flex items-center gap-2 font-mono text-[10px] text-slate-300">
              <span className="shrink-0 text-slate-400">
                {mode === 'uav' ? 'Pitch' : mode === 'arm' ? 'J1 Yaw' : 'Wheel'}
              </span>
              <input
                type="range"
                aria-label={mode === 'uav' ? 'UAV Pitch Angle' : mode === 'arm' ? 'Joint 1 Base Yaw' : 'Rover Wheel Speed'}
                min={mode === 'rover' ? 0 : mode === 'arm' ? -90 : -25}
                max={mode === 'rover' ? 35 : mode === 'arm' ? 90 : 25}
                value={paramA}
                onChange={(e) => {
                  setManualControl(true);
                  setParamA(Number(e.target.value));
                }}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </label>

            <label className="flex items-center gap-2 font-mono text-[10px] text-slate-300">
              <span className="shrink-0 text-slate-400">
                {mode === 'uav' ? 'Alt' : mode === 'arm' ? 'J2 Shld' : 'Scan Hz'}
              </span>
              <input
                type="range"
                aria-label={mode === 'uav' ? 'UAV Altitude' : mode === 'arm' ? 'Joint 2 Shoulder' : 'LiDAR Scan Rate'}
                min={mode === 'uav' ? 15 : mode === 'arm' ? -45 : 5}
                max={mode === 'uav' ? 140 : mode === 'arm' ? 35 : 40}
                value={paramB}
                onChange={(e) => {
                  setManualControl(true);
                  setParamB(Number(e.target.value));
                }}
                className="w-full accent-cyan-400 cursor-pointer"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Bottom Viewport Telemetry Footer with Direct Stack + Workbench Links */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/90 bg-navy-950 px-3.5 py-2 text-xs">
        <span className="font-mono text-[11px] font-medium text-slate-300">{currentMeta.stack}</span>
        <div className="flex items-center gap-3 font-mono text-[11px]">
          <a href={currentMeta.toolHref} className="text-slate-400 hover:text-cyan-300 transition-colors">
            {currentMeta.toolLabel} &rarr;
          </a>
          <a href={currentMeta.href} className="font-semibold text-cyan-400 hover:text-cyan-300 transition-colors">
            View stack card &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}
