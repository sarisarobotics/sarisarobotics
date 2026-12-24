import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

type RobotModelMode = 'uav' | 'arm' | 'rover';

const MODE_META: Record<
  RobotModelMode,
  {
    label: string;
    stack: string;
    href: string;
    frameLabel: string;
    fallbackImg: string;
    fallbackAlt: string;
  }
> = {
  uav: {
    label: 'UAV Quadrotor',
    stack: 'PX4 · ArduPilot · MAVLink',
    href: '/resources/px4-autopilot',
    frameLabel: 'TF: map → base_link (PX4 SITL)',
    fallbackImg: '/images/robotics/drone.jpg',
    fallbackAlt: 'Autonomous multi-rotor UAV 3D render'
  },
  arm: {
    label: '6-DOF Arm',
    stack: 'MoveIt 2 · ros2_control',
    href: '/resources/moveit-2',
    frameLabel: 'TF: world → tool0 (6-DOF IK)',
    fallbackImg: '/images/robotics/arm.jpg',
    fallbackAlt: 'Articulated 6-DOF collaborative robotic arm 3D render'
  },
  rover: {
    label: 'AMR Rover',
    stack: 'Nav2 · SLAM Toolbox',
    href: '/resources/nav2',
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
  const [simReadout, setSimReadout] = useState('SIM ACTIVE · DRAG TO ORBIT');
  const modeRef = useRef<RobotModelMode>(mode);
  const pausedRef = useRef<boolean>(paused);
  const resetCamRef = useRef<(() => void) | null>(null);
  modeRef.current = mode;
  pausedRef.current = paused;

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
    const height = container.clientHeight || 360;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(4.1, 2.9, 4.4);
    camera.lookAt(0, 0.45, 0);

    // Lighting tailored for dark aerospace robotics studio look
    scene.add(new THREE.AmbientLight(0x93c5fd, 0.75));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(5, 8, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x3b82f6, 1.35);
    rimLight.position.set(-5, 4, -4);
    scene.add(rimLight);

    const underGlow = new THREE.PointLight(0x0ea5e9, 1.2, 10);
    underGlow.position.set(0, -1, 0);
    scene.add(underGlow);

    // Ground Cartesian grid & coordinate TF axes triad
    const grid = new THREE.GridHelper(10, 20, 0x2563eb, 0x1e3a5f);
    grid.position.y = -0.55;
    (grid.material as THREE.Material).transparent = true;
    (grid.material as THREE.Material).opacity = 0.45;
    scene.add(grid);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Shared materials
    const darkCarbonMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.65,
      roughness: 0.35
    });
    const alloyMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.75,
      roughness: 0.25
    });
    const cobaltMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      emissive: 0x1d4ed8,
      emissiveIntensity: 0.45,
      metalness: 0.5,
      roughness: 0.3
    });
    const cyanGlowMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.85
    });
    const rotorHaloMat = new THREE.MeshBasicMaterial({
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide
    });

    // --- 1. UAV QUADROTOR ASSEMBLY ---
    const uavGroup = new THREE.Group();
    const uavBody = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.22, 1.25), darkCarbonMat);
    uavGroup.add(uavBody);

    const uavCanopy = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.14, 0.85), cobaltMat);
    uavCanopy.position.y = 0.16;
    uavGroup.add(uavCanopy);

    const lidarPuck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.14, 24), alloyMat);
    lidarPuck.position.set(0, 0.28, 0.05);
    uavGroup.add(lidarPuck);

    const uavCamBar = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.11, 0.12), cyanGlowMat);
    uavCamBar.position.set(0, -0.02, 0.65);
    uavGroup.add(uavCamBar);

    const rotors: THREE.Group[] = [];
    const armCoords: Array<[number, number]> = [
      [-0.95, -0.95],
      [0.95, -0.95],
      [-0.95, 0.95],
      [0.95, 0.95]
    ];

    for (const [ax, az] of armCoords) {
      const armLen = Math.hypot(ax, az);
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, armLen, 12), darkCarbonMat);
      arm.position.set(ax * 0.5, 0.02, az * 0.5);
      arm.rotation.z = Math.PI / 2;
      arm.rotation.y = -Math.atan2(az, ax);
      uavGroup.add(arm);

      const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.18, 18), alloyMat);
      motor.position.set(ax, 0.1, az);
      uavGroup.add(motor);

      const rotorGroup = new THREE.Group();
      rotorGroup.position.set(ax, 0.22, az);
      const blade1 = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.015, 0.075), alloyMat);
      const blade2 = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.015, 0.92), alloyMat);
      const disc = new THREE.Mesh(new THREE.RingGeometry(0.18, 0.48, 32), rotorHaloMat);
      disc.rotation.x = -Math.PI / 2;
      rotorGroup.add(blade1, blade2, disc);
      uavGroup.add(rotorGroup);
      rotors.push(rotorGroup);
    }

    const uavPulseRing = new THREE.Mesh(
      new THREE.RingGeometry(0.85, 0.9, 48),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.4, side: THREE.DoubleSide })
    );
    uavPulseRing.rotation.x = -Math.PI / 2;
    uavPulseRing.position.y = -0.5;
    uavGroup.add(uavPulseRing);
    uavGroup.position.y = 0.55;

    // --- 2. 6-DOF ROBOTIC ARM ASSEMBLY ---
    const armGroup = new THREE.Group();
    armGroup.position.y = -0.55;

    const armPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 0.28, 28), darkCarbonMat);
    armPedestal.position.y = 0.14;
    armGroup.add(armPedestal);

    const turret = new THREE.Group();
    turret.position.y = 0.28;
    armGroup.add(turret);

    const turretMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 0.34, 24), cobaltMat);
    turretMesh.position.y = 0.17;
    turret.add(turretMesh);

    const shoulderPivot = new THREE.Group();
    shoulderPivot.position.y = 0.38;
    turret.add(shoulderPivot);

    const shoulderJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.42, 20), alloyMat);
    shoulderJoint.rotation.z = Math.PI / 2;
    shoulderPivot.add(shoulderJoint);

    const lowerLink = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.05, 0.22), alloyMat);
    lowerLink.position.y = 0.52;
    shoulderPivot.add(lowerLink);

    const elbowPivot = new THREE.Group();
    elbowPivot.position.y = 1.05;
    shoulderPivot.add(elbowPivot);

    const elbowJoint = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.36, 20), cobaltMat);
    elbowJoint.rotation.z = Math.PI / 2;
    elbowPivot.add(elbowJoint);

    const upperLink = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.88, 0.16), alloyMat);
    upperLink.position.y = 0.44;
    elbowPivot.add(upperLink);

    const wristPivot = new THREE.Group();
    wristPivot.position.y = 0.88;
    elbowPivot.add(wristPivot);

    const wristHub = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.24, 16), darkCarbonMat);
    wristHub.position.y = 0.12;
    wristPivot.add(wristHub);

    const jawLeft = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.22, 0.08), cyanGlowMat);
    jawLeft.position.set(-0.08, 0.3, 0);
    const jawRight = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.22, 0.08), cyanGlowMat);
    jawRight.position.set(0.08, 0.3, 0);
    wristPivot.add(jawLeft, jawRight);

    // --- 3. AUTONOMOUS MOBILE ROVER (AMR + LiDAR) ASSEMBLY ---
    const roverGroup = new THREE.Group();
    roverGroup.position.y = -0.1;

    const roverChassis = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.32, 1.75), darkCarbonMat);
    roverGroup.add(roverChassis);

    const roverDeck = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.12, 1.4), cobaltMat);
    roverDeck.position.y = 0.22;
    roverGroup.add(roverDeck);

    const wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.2, 24);
    wheelGeo.rotateZ(Math.PI / 2);
    const roverWheels: THREE.Mesh[] = [];
    for (const [wx, wz] of [
      [-0.75, -0.58],
      [0.75, -0.58],
      [-0.75, 0.58],
      [0.75, 0.58]
    ]) {
      const w = new THREE.Mesh(wheelGeo, alloyMat);
      w.position.set(wx, -0.13, wz);
      roverGroup.add(w);
      roverWheels.push(w);
    }

    const lidarMast = new THREE.Group();
    lidarMast.position.set(0, 0.44, 0.15);
    const mastPost = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.24, 16), darkCarbonMat);
    const lidarHead = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.18, 24), alloyMat);
    lidarHead.position.y = 0.16;
    const scanSweep = new THREE.Mesh(
      new THREE.RingGeometry(0.45, 2.35, 32, 1, 0, Math.PI / 3),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.25, side: THREE.DoubleSide })
    );
    scanSweep.rotation.x = -Math.PI / 2;
    scanSweep.position.y = -0.35;
    lidarMast.add(mastPost, lidarHead, scanSweep);
    roverGroup.add(lidarMast);

    // Coordinate TF triad in origin corner
    const axesHelper = new THREE.AxesHelper(0.75);
    axesHelper.position.set(-2.2, -0.54, 2.2);
    scene.add(axesHelper);

    rootGroup.add(uavGroup, armGroup, roverGroup);

    // Pointer orbit interaction
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let targetYaw = 0.55;
    let targetPitch = 0.28;
    let currentYaw = 0.55;
    let currentPitch = 0.28;

    resetCamRef.current = () => {
      targetYaw = 0.55;
      targetPitch = 0.28;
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
      const h = container.clientHeight || 360;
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
      const t = isPaused ? 0 : (performance.now() - startTimeMs) / 1000;

      const active = modeRef.current;
      uavGroup.visible = active === 'uav';
      armGroup.visible = active === 'arm';
      roverGroup.visible = active === 'rover';

      if (!isDragging && !isPaused) {
        targetYaw += 0.0032;
      }

      currentYaw += (targetYaw - currentYaw) * 0.08;
      currentPitch += (targetPitch - currentPitch) * 0.08;

      const radius = active === 'arm' ? 6.4 : 5.6;
      const lookY = active === 'arm' ? 0.58 : 0.25;
      camera.position.x = Math.sin(currentYaw) * Math.cos(currentPitch) * radius;
      camera.position.y = Math.sin(currentPitch) * radius + (active === 'arm' ? 1.15 : 0.9);
      camera.position.z = Math.cos(currentYaw) * Math.cos(currentPitch) * radius;
      camera.lookAt(0, lookY, 0);

      if (active === 'uav') {
        uavGroup.position.y = 0.52 + Math.sin(t * 2.1) * 0.08;
        uavGroup.rotation.z = Math.sin(t * 1.4) * 0.045;
        uavGroup.rotation.x = Math.cos(t * 1.1) * 0.04;
        const scale = 1 + (Math.sin(t * 3) * 0.12 + 0.12);
        uavPulseRing.scale.set(scale, scale, 1);
        rotors.forEach((r, idx) => {
          r.rotation.y += idx % 2 === 0 ? 0.42 : -0.42;
        });
      } else if (active === 'arm') {
        turret.rotation.y = Math.sin(t * 0.75) * 0.85;
        shoulderPivot.rotation.z = -0.35 + Math.sin(t * 1.1) * 0.35;
        elbowPivot.rotation.z = 0.85 + Math.cos(t * 1.1) * 0.35;
        wristPivot.rotation.z = -0.45 + Math.sin(t * 1.6) * 0.25;
        const grip = 0.065 + Math.sin(t * 2.2) * 0.03;
        jawLeft.position.x = -grip;
        jawRight.position.x = grip;
      } else if (active === 'rover') {
        lidarMast.rotation.y = t * 2.4;
        roverWheels.forEach((w) => {
          w.rotation.x = t * 1.8;
        });
        roverGroup.position.y = -0.1 + Math.sin(t * 4) * 0.008;
      }

      if (t - lastUiUpdate > 0.25) {
        lastUiUpdate = t;
        if (active === 'uav') {
          setSimReadout(`SIM · ALT ${(0.52 + Math.sin(t * 2.1) * 0.08).toFixed(2)}m · DRAG TO ORBIT`);
        } else if (active === 'arm') {
          const j1 = Math.round((turret.rotation.y * 180) / Math.PI);
          const j2 = Math.round((shoulderPivot.rotation.z * 180) / Math.PI);
          setSimReadout(`SIM · J1 ${j1}° · J2 ${j2}° · DRAG TO ORBIT`);
        } else {
          const deg = Math.round(((lidarMast.rotation.y * 180) / Math.PI) % 360);
          setSimReadout(`SIM · LIDAR ${deg}° · DRAG TO ORBIT`);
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

  return (
    <div className="sr-reticle relative overflow-hidden rounded-2xl border border-slate-700/80 bg-navy-900 shadow-2xl">
      {/* Top Viewport Toolbar with Prominent Segmented Twin Selector */}
      <div className="flex flex-col gap-2.5 border-b border-slate-800/90 bg-navy-950/95 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-emerald-400 ring-4 ring-emerald-400/20" aria-hidden="true"></span>
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-white">
            3D Kinematics Lab
          </span>
        </div>

        <div
          className="inline-flex rounded-lg border border-slate-800 bg-navy-900 p-0.5"
          role="tablist"
          aria-label="Select 3D robotics model"
        >
          {(Object.keys(MODE_META) as RobotModelMode[]).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={mode === key}
              onClick={() => setMode(key)}
              className={`rounded-md px-2.5 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                mode === key
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {MODE_META[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive 3D Canvas Area */}
      <div className="relative h-60 sm:h-80 w-full bg-[radial-gradient(circle_at_50%_40%,rgba(37,99,235,0.22),rgba(10,22,40,0.97)_72%)]">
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
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-center justify-between gap-2">
          <div className="min-w-0 truncate rounded-md border border-slate-700/80 bg-navy-950/85 px-2.5 py-1 font-mono text-[10px] sm:text-[10.5px] font-medium text-blue-300 backdrop-blur-xs">
            {currentMeta.frameLabel}
          </div>

          <div className="pointer-events-auto flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume 3D simulation motion' : 'Pause 3D simulation motion'}
              className="rounded-md border border-slate-700 bg-navy-950/85 px-2 py-1 font-mono text-[10px] sm:text-[10.5px] font-semibold text-slate-200 hover:border-blue-400 hover:text-white transition-colors"
            >
              {paused ? 'Resume' : 'Pause'}
            </button>
            <button
              type="button"
              onClick={() => resetCamRef.current?.()}
              className="rounded-md border border-slate-700 bg-navy-950/85 px-2 py-1 font-mono text-[10px] sm:text-[10.5px] font-semibold text-slate-200 hover:border-blue-400 hover:text-white transition-colors"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-2.5 left-3 rounded border border-slate-800/80 bg-navy-950/75 px-2 py-0.5 font-mono text-[10px] text-slate-300">
          {simReadout}
        </div>
      </div>

      {/* Bottom Viewport Telemetry Footer with Direct Stack Link */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/90 bg-navy-950/95 px-4 py-2.5 text-xs">
        <span className="font-mono text-[11.5px] font-medium text-slate-200">{currentMeta.stack}</span>
        <a
          href={currentMeta.href}
          className="font-mono text-[11px] font-semibold text-blue-400 hover:text-blue-300 transition-colors"
        >
          View stack card &rarr;
        </a>
      </div>
    </div>
  );
}
