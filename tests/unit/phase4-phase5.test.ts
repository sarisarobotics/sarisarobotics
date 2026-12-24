import { describe, expect, it } from 'vitest';
import { VERIFIED_RESOURCES } from '../../src/content/catalog';
import { ENGINEERING_GUIDES } from '../../src/content/learning';
import { parseNaturalLanguageQuery, runNaturalLanguageSearch } from '../../src/lib/nl-search';
import { buildCompatibleStack, findComplementaryResources } from '../../src/lib/compatibility';
import { generateLearningRoadmap, synthesizeDeterministicBrief } from '../../src/lib/assistant';

describe('Phase 5: Natural-Language Search & Intent Parser', () => {
  it('extracts domain, ROS distro, simulator, and OSI license constraints from plain English', () => {
    const parsed = parseNaturalLanguageQuery(
      'open source indoor mobile robot with ROS2 Jazzy, LiDAR and Gazebo'
    );
    expect(parsed.extractedFilters.domain).toBe('mobile_robotics');
    expect(parsed.extractedFilters.rosDistro).toBe('Jazzy');
    expect(parsed.extractedFilters.simulator).toBe('Gazebo');
    expect(parsed.extractedFilters.licenseStatus).toBe('verified_osi');
    expect(parsed.inferredReasons.length).toBeGreaterThanOrEqual(4);

    const outcome = runNaturalLanguageSearch(
      VERIFIED_RESOURCES,
      'open source indoor mobile robot with ROS2 Jazzy, LiDAR and Gazebo'
    );
    expect(outcome.results.length).toBeGreaterThan(0);
    expect(outcome.results.some((r) => r.slug === 'nav2' || r.slug === 'slam-toolbox' || r.slug === 'turtlebot-4')).toBe(true);
  });

  it('gracefully relaxes over-constrained queries so users still receive relevant matches', () => {
    const outcome = runNaturalLanguageSearch(
      VERIFIED_RESOURCES,
      'beginner drone flight stack for PX4 simulation in Python'
    );
    expect(outcome.results.length).toBeGreaterThan(0);
    expect(outcome.results.some((r) => r.slug === 'px4-autopilot' || r.slug === 'mavsdk')).toBe(true);
  });
});

describe('Phase 5: Technology Compatibility & Complementary Stacks', () => {
  it('synthesizes a layered compatible UAV stack and respects OSI-only filter', () => {
    const plan = buildCompatibleStack(VERIFIED_RESOURCES, {
      targetSystem: 'autonomous_uav',
      rosDistro: 'Jazzy',
      simulator: 'Gazebo',
      computeTarget: 'jetson_orin',
      requireOsiLicense: true
    });

    expect(plan.globalCaveats.some((c) => c.includes('NED/FRD'))).toBe(true);
    const allRecommended = plan.layers.flatMap((l) => l.recommendations.map((x) => x.resource));
    expect(allRecommended.some((r) => r.slug === 'px4-autopilot')).toBe(true);
    expect(allRecommended.every((r) => r.license_verification_status === 'verified_osi')).toBe(true);
  });

  it('flags Raspberry Pi + NVIDIA Isaac Sim hardware mismatch explicitly', () => {
    const plan = buildCompatibleStack(VERIFIED_RESOURCES, {
      targetSystem: 'mobile_amr',
      rosDistro: 'Jazzy',
      simulator: 'NVIDIA Isaac Sim',
      computeTarget: 'raspberry_pi',
      requireOsiLicense: false
    });
    expect(plan.globalCaveats.some((c) => c.includes('NVIDIA RTX GPU'))).toBe(true);
  });

  it('discovers complementary stack pairings across different architectural layers', () => {
    const px4 = VERIFIED_RESOURCES.find((r) => r.slug === 'px4-autopilot')!;
    const complements = findComplementaryResources(px4, VERIFIED_RESOURCES, 4);
    expect(complements.length).toBeGreaterThan(0);
    expect(complements.some((c) => c.slug === 'gazebo-sim' || c.slug === 'open-vins' || c.slug === 'euroc-mav-dataset')).toBe(true);
  });
});

describe('Phase 5: Grounded AI-Assisted Briefs & Learning Roadmaps', () => {
  it('generates resource explanation strictly labeled separately from verified metadata', () => {
    const unverified = VERIFIED_RESOURCES.find((r) => r.slug === 'articulated-robotics')!;
    const brief = synthesizeDeterministicBrief(unverified, VERIFIED_RESOURCES);
    expect(brief.sourceLabel).toContain('Generated Engineering Summary');
    expect(brief.integrationCaveats.some((c) => c.includes('No explicit LICENSE'))).toBe(true);
  });

  it('builds a paced multi-phase learning roadmap linking verified guides and resources', () => {
    const roadmap = generateLearningRoadmap(
      { persona: 'software_engineer', goal: 'autonomous_uav', weeklyHours: 10 },
      VERIFIED_RESOURCES,
      ENGINEERING_GUIDES
    );
    expect(roadmap.sourceLabel).toContain('Generated Learning Roadmap');
    expect(roadmap.phases.length).toBe(3);
    expect(roadmap.totalEstimatedWeeks).toBeGreaterThanOrEqual(5);
    expect(roadmap.phases[0].resources.some((r) => r.slug === 'px4-autopilot')).toBe(true);
  });
});
