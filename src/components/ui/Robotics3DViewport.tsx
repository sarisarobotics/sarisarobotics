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
    label: 'Multi-Rotor',
    stack: 'UAS_Multi_Rotor · PX4 · uXRCE-DDS',
    href: '/resources/uas-multirotor-autonomy-stack/',
    toolHref: '/workbench/?tool=quaternion&preset=ned-enu',
    toolLabel: 'NED/ENU Math',
    frameLabel: 'PX4 NED → ENU',
    fallbackImg: '/images/robotics/drone.jpg',
    fallbackAlt: 'Autonomous multi-rotor UAV 3D render'
  },
  arm: {
    label: 'Common Core',
    stack: 'UAS_Common_Core · Safety & Missions',
    href: '/resources/uas-common-core/',
    toolHref: '/workbench/?tool=inertia',
    toolLabel: 'URDF Inertia',
    frameLabel: 'TF: map → odom → base_link (Flight Bridge)',
    fallbackImg: '/images/robotics/arm.jpg',
    fallbackAlt: 'SARISA UAS flight control architecture 3D render'
  },
  rover: {
    label: 'VTOL / Custom',
    stack: 'UAS_Vtol · UAS_Custom_Frame',
    href: '/resources/uas-vtol-autonomy-stack/',
    toolHref: '/workbench/?tool=uav',
    toolLabel: 'UAV Sizing',
    frameLabel: 'TF: odom → propulsion_mixer (Hover / Cruise)',
    fallbackImg: '/images/robotics/rover.jpg',
    fallbackAlt: 'Hybrid VTOL & custom UAV frame kinematics render'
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
  const [animAngles, setAnimAngles] = useState({ roll: 0, pitch: 0, yaw: 0 });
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
          const pitchDeg = isManual ? pA : (uavGroup.rotation.x * 180) / Math.PI;
          const rollDeg = isManual ? 0 : (uavGroup.rotation.z * 180) / Math.PI;
          setSimReadout(`SIM · ALT ${alt.toFixed(2)}m · PITCH ${Math.round(pitchDeg)}°`);
          setAnimAngles({ roll: rollDeg, pitch: pitchDeg, yaw: 0 });
        } else if (active === 'arm') {
          const j1 = (turret.rotation.y * 180) / Math.PI;
          const j2 = (shoulderPivot.rotation.z * 180) / Math.PI;
          setSimReadout(`SIM · J1 ${Math.round(j1)}° · J2 ${Math.round(j2)}°`);
          setAnimAngles({ roll: 0, pitch: j2, yaw: j1 });
        } else {
          const deg = ((lidarMast.rotation.y * 180) / Math.PI) % 360;
          setSimReadout(`SIM · LIDAR ${Math.round(deg)}° · ${isManual ? (pA / 10).toFixed(1) : '1.8'} rad/s`);
          setAnimAngles({ roll: 0, pitch: 0, yaw: deg });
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
    if (manualControl) {
      if (mode === 'uav') return eulerDegToQuaternion(0, paramA, 0);
      if (mode === 'arm') return eulerDegToQuaternion(0, paramB, paramA);
      return eulerDegToQuaternion(0, 0, (paramA / 10) * 15);
    }
    return eulerDegToQuaternion(animAngles.roll, animAngles.pitch, animAngles.yaw);
  }, [manualControl, mode, paramA, paramB, animAngles]);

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
    <div className="sr-reticle relative overflow-hidden rounded-[12px] border border-[rgba(241,236,228,0.16)] bg-[#070B11] shadow-xl">
      <div className="flex flex-col gap-2 border-b border-[rgba(241,236,228,0.12)] bg-[#0E1520] px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#22D3EE]" aria-hidden="true"></span>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F1ECE4]">
            3D TF Kinematics Viewer
          </span>
        </div>

        <div
          className="inline-flex flex-wrap rounded-full border border-[rgba(241,236,228,0.14)] bg-[#070B11] p-1"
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
              className={`min-h-[32px] whitespace-nowrap rounded-full px-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.06em] transition-colors ${
                mode === key
                  ? 'bg-[#22D3EE] text-[#070B11]'
                  : 'text-[#A8B3C2] hover:text-[#F1ECE4]'
              }`}
            >
              {MODE_META[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive 3D Canvas Area */}
      <div className="relative h-56 sm:h-72 w-full bg-[#070B11]">
        {webglReady ? (
          <div
            ref={mountRef}
            role="img"
            className="h-full w-full"
            aria-label={`${currentMeta.label} 3D model displaying ${currentMeta.frameLabel} with quaternion [${liveQuat.x.toFixed(3)}, ${liveQuat.y.toFixed(3)}, ${liveQuat.z.toFixed(3)}, ${liveQuat.w.toFixed(3)}] and readout ${simReadout}`}
          />
        ) : (
          <img
            src={currentMeta.fallbackImg}
            alt={currentMeta.fallbackAlt}
            className="h-full w-full object-cover"
          />
        )}

        {/* Top Telemetry & Camera Control Row */}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <div className="min-w-0 truncate rounded-full border border-[rgba(34,211,238,0.3)] bg-[#0E1520]/90 px-3 py-1 font-mono text-[11px] font-medium text-[#22D3EE]">
            {currentMeta.frameLabel}
          </div>

          <div className="pointer-events-auto flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              aria-label="Zoom in 3D view"
              onClick={() => zoomCamRef.current?.(-0.65)}
              className="min-h-[34px] min-w-[34px] rounded-full border border-[rgba(241,236,228,0.18)] bg-[#0E1520]/90 px-2.5 text-[12px] font-bold text-[#F1ECE4] hover:border-[#22D3EE] hover:text-[#22D3EE]"
            >
              +
            </button>
            <button
              type="button"
              aria-label="Zoom out 3D view"
              onClick={() => zoomCamRef.current?.(0.65)}
              className="min-h-[34px] min-w-[34px] rounded-full border border-[rgba(241,236,228,0.18)] bg-[#0E1520]/90 px-2.5 text-[12px] font-bold text-[#F1ECE4] hover:border-[#22D3EE] hover:text-[#22D3EE]"
            >
              −
            </button>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume 3D motion' : 'Pause 3D motion'}
              className="min-h-[34px] rounded-full border border-[rgba(241,236,228,0.18)] bg-[#0E1520]/90 px-3 font-mono text-[11px] font-semibold text-[#F1ECE4] hover:border-[#22D3EE] hover:text-[#22D3EE]"
            >
              {paused ? 'Resume' : 'Pause'}
            </button>
            <button
              type="button"
              onClick={() => resetCamRef.current?.()}
              className="min-h-[34px] rounded-full border border-[rgba(241,236,228,0.18)] bg-[#0E1520]/90 px-3 font-mono text-[11px] font-semibold text-[#F1ECE4] hover:border-[#E8913C] hover:text-[#E8913C]"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Live Readout */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 text-[11px] font-mono">
          <span className="rounded-full border border-[rgba(241,236,228,0.16)] bg-[#0E1520]/90 px-3 py-1 text-[#F1ECE4]">
            {simReadout}
          </span>
          <span className="hidden sm:inline rounded-full border border-[rgba(241,236,228,0.12)] bg-[#0E1520]/85 px-3 py-1 text-[#A8B3C2]">
            Drag to orbit &middot; +/- zoom
          </span>
        </div>
      </div>

      {/* Text Alternative & Quaternion Readout (WCAG 2.2 AA Accessible Equivalent) */}
      <div className="border-t border-[rgba(241,236,228,0.12)] bg-[#0E1520] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-[11.5px]">
        <div className="font-mono text-[#F1ECE4]">
          <span className="text-[#22D3EE] font-semibold">State ({currentMeta.frameLabel}):</span> q = [{liveQuat.x.toFixed(3)}, {liveQuat.y.toFixed(3)}, {liveQuat.z.toFixed(3)}, {liveQuat.w.toFixed(3)}] &middot; {simReadout}
        </div>
        <button
          type="button"
          onClick={handleCopyTf}
          className="min-h-[34px] rounded-full border border-[rgba(34,211,238,0.3)] bg-[#070B11] px-3.5 font-mono text-[11px] font-semibold text-[#22D3EE] hover:border-[#E8913C] hover:text-[#E8913C]"
        >
          {copiedTf ? 'Copied ROS2 CLI ✓' : 'Copy ROS2 TF CLI'}
        </button>
      </div>

      {/* Interactive Parameter Control Bar */}
      <div className="border-t border-[rgba(241,236,228,0.12)] bg-[#070B11] px-4 py-3 text-[11.5px]">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-center">
          <div className="sm:col-span-3 flex items-center gap-2">
            <button
              type="button"
              aria-pressed={manualControl}
              onClick={() => setManualControl((m) => !m)}
              className={`min-h-[34px] rounded-full px-3.5 font-mono text-[11px] font-semibold transition-colors ${
                manualControl
                  ? 'bg-[#22D3EE] text-[#070B11]'
                  : 'border border-[rgba(241,236,228,0.2)] bg-[#0E1520] text-[#F1ECE4] hover:border-[#22D3EE]'
              }`}
            >
              {manualControl ? 'Manual Pose' : 'Auto Demo'}
            </button>
          </div>

          <div className="sm:col-span-9 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="flex items-center gap-2 font-mono text-[11.5px] text-[#F1ECE4]">
              <span className="shrink-0 text-[#A8B3C2]">
                {mode === 'uav' ? 'Pitch (deg)' : mode === 'arm' ? 'J1 Yaw (deg)' : 'Wheel'}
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
                className="w-full accent-[#22D3EE] cursor-pointer"
              />
            </label>

            <label className="flex items-center gap-2 font-mono text-[11.5px] text-[#F1ECE4]">
              <span className="shrink-0 text-[#A8B3C2]">
                {mode === 'uav' ? 'Alt (m)' : mode === 'arm' ? 'J2 Shoulder' : 'Scan Hz'}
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
                className="w-full accent-[#E8913C] cursor-pointer"
              />
            </label>
          </div>
        </div>
      </div>

      {/* Bottom Telemetry Links */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(241,236,228,0.12)] bg-[#0E1520] px-4 py-3 font-mono text-[11.5px]">
        <span className="font-medium text-[#F1ECE4]">{currentMeta.stack}</span>
        <div className="flex items-center gap-4">
          <a href={currentMeta.toolHref} className="text-[#A8B3C2] hover:text-[#22D3EE] transition-colors">
            {currentMeta.toolLabel} &rarr;
          </a>
          <a href={currentMeta.href} className="font-semibold text-[#E8913C] hover:underline">
            View stack card &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}
