import {
  DOMAIN_LABELS,
  RESOURCE_TYPE_LABELS,
  type EngineeringGuide,
  type GeneratedExplanation,
  type GeneratedRoadmap,
  type RoboticsResource
} from '../types/robotics';
import { getEdgeFunctionsBaseUrl } from './supabase';
import { findComplementaryResources } from './compatibility';

export function synthesizeDeterministicBrief(
  resource: RoboticsResource,
  allResources: RoboticsResource[]
): GeneratedExplanation {
  const complements = findComplementaryResources(resource, allResources, 3);

  const rosSummary =
    resource.supported_ros_distributions.length > 0
      ? `supporting ${resource.supported_ros_distributions.join(', ')}`
      : 'usable without a ROS runtime dependency';

  const article = /^[aeiou]/i.test(resource.difficulty_level) ? 'an' : 'a';
  const bestFor = `${resource.title} is ${article} ${resource.difficulty_level}-level ${RESOURCE_TYPE_LABELS[resource.resource_type].toLowerCase()} in ${DOMAIN_LABELS[resource.primary_domain]}, ${rosSummary}. ${
    resource.what_it_does || resource.short_description
  }`;

  const pairingStack = complements.map(
    (c) => `${c.title} (${RESOURCE_TYPE_LABELS[c.resource_type]})`
  );

  const caveats: string[] = [];
  if (resource.license_verification_status === 'unverified_no_license') {
    caveats.push(
      'No explicit LICENSE file was verified upstream — confirm redistribution and commercial terms before adopting in production.'
    );
  } else if (resource.license_verification_status === 'verified_non_commercial_or_custom') {
    caveats.push(
      `Carries custom or non-commercial licensing (${resource.license_spdx || 'verify terms'}).`
    );
  }
  if (resource.maintenance_status === 'archived') {
    caveats.push('Upstream repository is marked archived; check active community forks.');
  }
  if (resource.hardware_requirements.length > 0) {
    caveats.push(`Hardware note: ${resource.hardware_requirements[0]}.`);
  }
  if (caveats.length === 0) {
    caveats.push(
      `Verify upstream compatibility across ${resource.supported_operating_systems.join(', ') || 'target OS'} before hardware deployment.`
    );
  }

  const firstStep =
    resource.installation_notes ||
    (resource.documentation_url
      ? `Review the official quickstart at ${resource.documentation_url}.`
      : `Inspect the source repository at ${resource.source_url}.`);

  return {
    sourceLabel: 'Generated Engineering Summary (derived from verified metadata)',
    mode: 'deterministic',
    bestFor,
    pairingStack,
    integrationCaveats: caveats,
    firstStep
  };
}

export async function requestAssistedResourceBrief(
  resource: RoboticsResource,
  allResources: RoboticsResource[]
): Promise<GeneratedExplanation> {
  const edgeBase = getEdgeFunctionsBaseUrl();
  if (edgeBase) {
    try {
      const resp = await fetch(`${edgeBase}/ai-discover`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'explain_resource',
          resource: {
            title: resource.title,
            domain: resource.primary_domain,
            type: resource.resource_type,
            short_description: resource.short_description,
            ros: resource.supported_ros_distributions,
            simulators: resource.simulators,
            hardware: resource.hardware_requirements,
            license_status: resource.license_verification_status,
            license_spdx: resource.license_spdx
          }
        })
      });
      if (resp.ok) {
        const data = (await resp.json()) as Partial<GeneratedExplanation>;
        if (data.bestFor) {
          return {
            sourceLabel: 'Generated Engineering Summary (derived from verified metadata)',
            mode: 'llm_edge',
            bestFor: data.bestFor,
            pairingStack: data.pairingStack || [],
            integrationCaveats: data.integrationCaveats || [],
            firstStep: data.firstStep || resource.installation_notes || ''
          };
        }
      }
    } catch {
      // Fallback cleanly to deterministic synthesis
    }
  }
  return synthesizeDeterministicBrief(resource, allResources);
}

export interface RoadmapBuilderInput {
  persona: 'student_beginner' | 'software_engineer' | 'researcher' | 'hardware_maker';
  goal: 'mobile_amr' | 'autonomous_uav' | 'manipulation_ai' | 'slam_perception' | 'simulation';
  weeklyHours: number;
}

export function generateLearningRoadmap(
  input: RoadmapBuilderInput,
  resources: RoboticsResource[],
  guides: EngineeringGuide[]
): GeneratedRoadmap {
  const resBySlug = new Map(resources.map((r) => [r.slug, r]));
  const guideBySlug = new Map(guides.map((g) => [g.slug, g]));

  const pickRes = (slugs: string[]) =>
    slugs.map((s) => resBySlug.get(s)).filter((x): x is RoboticsResource => Boolean(x));
  const pickGuides = (slugs: string[]) =>
    slugs.map((s) => guideBySlug.get(s)).filter((x): x is EngineeringGuide => Boolean(x));

  const scale = input.weeklyHours <= 5 ? 1.5 : input.weeklyHours >= 15 ? 0.75 : 1;
  const wk = (base: number) => Math.max(1, Math.round(base * scale));

  const blueprints: Record<
    RoadmapBuilderInput['goal'],
    Array<{ title: string; baseWeeks: number; milestone: string; guides: string[]; resources: string[] }>
  > = {
    mobile_amr: [
      {
        title: 'Foundations: ROS 2 Middleware & Coordinate Frames',
        baseWeeks: 2,
        milestone: 'Run a differential-drive URDF with verified map -> odom -> base_link tf2 transforms.',
        guides: ['ros2-architecture-and-tf2-frames', 'urdf-and-ros2-control-basics'],
        resources: ['ros2', 'ros2-documentation', 'ros2-control', 'articulated-robotics']
      },
      {
        title: 'Simulation & Mapping in Gazebo',
        baseWeeks: 2,
        milestone: 'Generate a clean 2D occupancy grid map using SLAM Toolbox and simulated LiDAR.',
        guides: ['choosing-a-robotics-simulator'],
        resources: ['gazebo-sim', 'slam-toolbox', 'turtlebot-4', 'sllidar-ros2']
      },
      {
        title: 'Autonomous Navigation with Nav2',
        baseWeeks: 2,
        milestone: 'Execute autonomous waypoint missions with BehaviorTree.CPP recoveries and collision checks.',
        guides: ['nav2-costmaps-and-behavior-trees'],
        resources: ['nav2', 'behaviortree-cpp', 'nav2-documentation']
      }
    ],
    autonomous_uav: [
      {
        title: 'Autopilot Architecture & SITL Simulation',
        baseWeeks: 2,
        milestone: 'Fly autonomous takeoff, survey waypoints, and RTL safely in PX4 Gazebo SITL.',
        guides: ['px4-offboard-ros2-architecture'],
        resources: ['px4-autopilot', 'px4-documentation', 'gazebo-sim']
      },
      {
        title: 'Companion Offboard Control (ROS 2 / MAVSDK)',
        baseWeeks: 2,
        milestone: 'Send ENU-to-NED verified offboard trajectory setpoints with RC override failsafes.',
        guides: ['px4-offboard-ros2-architecture'],
        resources: ['mavsdk', 'mavros', 'ros2']
      },
      {
        title: 'GPS-Denied VIO & Obstacle Avoidance',
        baseWeeks: 3,
        milestone: 'Benchmark OpenVINS on EuRoC MAV and test local replanning with EGO-Planner-v2.',
        guides: ['uav-gps-denied-vio-workflow', 'vio-and-slam-calibration-checklist'],
        resources: ['open-vins', 'ego-planner-v2', 'euroc-mav-dataset', 'livox-ros-driver2']
      }
    ],
    manipulation_ai: [
      {
        title: 'Kinematics, URDF & Motion Planning',
        baseWeeks: 2,
        milestone: 'Plan collision-free joint trajectories for a 6-DOF manipulator in simulation.',
        guides: ['urdf-and-ros2-control-basics'],
        resources: ['modern-robotics-textbook', 'moveit-2', 'ros2-control']
      },
      {
        title: '3D Perception & Dexterous Simulation',
        baseWeeks: 2,
        milestone: 'Segment workspace objects from RGB-D clouds and validate contact physics in MuJoCo.',
        guides: ['3d-point-cloud-perception-pipeline', 'choosing-a-robotics-simulator'],
        resources: ['open3d', 'mujoco', 'realsense-ros']
      },
      {
        title: 'Imitation Learning & Open Hardware',
        baseWeeks: 3,
        milestone: 'Collect teleoperation episodes on SO-ARM100 and fine-tune visuomotor policies via LeRobot.',
        guides: [],
        resources: ['so-arm100', 'lerobot', 'open-x-embodiment', 'octo-robot-policy']
      }
    ],
    slam_perception: [
      {
        title: 'Camera Calibration & 2D/3D Vision Primitives',
        baseWeeks: 2,
        milestone: 'Calibrate camera intrinsics, camera-IMU extrinsics, and downsample 3D clouds.',
        guides: ['vio-and-slam-calibration-checklist', '3d-point-cloud-perception-pipeline'],
        resources: ['opencv', 'open3d', 'point-cloud-library']
      },
      {
        title: 'Visual-Inertial & Multi-Map SLAM',
        baseWeeks: 3,
        milestone: 'Evaluate OpenVINS, ORB-SLAM3, and VINS-Fusion drift on EuRoC and TUM RGB-D.',
        guides: ['vio-and-slam-calibration-checklist'],
        resources: ['open-vins', 'orb-slam3', 'vins-fusion', 'euroc-mav-dataset', 'tum-rgbd-dataset']
      },
      {
        title: 'Edge Deployment & Hardware Drivers',
        baseWeeks: 2,
        milestone: 'Stream hardware-synced RealSense/ZED/Livox data on Jetson Orin containers.',
        guides: ['3d-point-cloud-perception-pipeline'],
        resources: ['realsense-ros', 'zed-ros2-wrapper', 'jetson-containers']
      }
    ],
    simulation: [
      {
        title: 'Simulator Selection & Scene Modeling',
        baseWeeks: 2,
        milestone: 'Author accurate inertial URDF/SDFormat models without numerical instability.',
        guides: ['choosing-a-robotics-simulator', 'urdf-and-ros2-control-basics'],
        resources: ['gazebo-sim', 'webots', 'mujoco']
      },
      {
        title: 'GPU Photorealistic Perception & Optimal Control',
        baseWeeks: 2,
        milestone: 'Connect ROS 2 sensor bridges to synthetic camera/LiDAR worlds or pydrake controllers.',
        guides: ['choosing-a-robotics-simulator'],
        resources: ['nvidia-isaac-sim', 'cosys-airsim', 'drake']
      }
    ]
  };

  const chosen = blueprints[input.goal];
  let cumulative = 0;
  const phases = chosen.map((p, idx) => {
    const duration = wk(p.baseWeeks);
    const start = cumulative + 1;
    const end = cumulative + duration;
    cumulative = end;
    return {
      phaseNumber: idx + 1,
      title: p.title,
      weeksLabel: start === end ? `Week ${start}` : `Weeks ${start}–${end}`,
      milestone: p.milestone,
      guides: pickGuides(p.guides),
      resources: pickRes(p.resources)
    };
  });

  const personaLabels: Record<RoadmapBuilderInput['persona'], string> = {
    student_beginner: 'Robotics Student / Beginner',
    software_engineer: 'Software Engineer Transitioning to Robotics',
    researcher: 'Robotics Researcher',
    hardware_maker: 'Hardware Developer & Maker'
  };

  return {
    sourceLabel: 'Generated Learning Roadmap (combining verified SARISA guides & upstream resources)',
    persona: personaLabels[input.persona],
    goal: input.goal,
    weeklyHours: input.weeklyHours,
    totalEstimatedWeeks: cumulative,
    phases
  };
}
