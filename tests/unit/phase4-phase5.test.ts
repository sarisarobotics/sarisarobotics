import { describe, expect, it } from 'vitest';
import { VERIFIED_RESOURCES } from '../../src/content/catalog';
import { ENGINEERING_GUIDES } from '../../src/content/learning';
import { parseNaturalLanguageQuery, runNaturalLanguageSearch } from '../../src/lib/nl-search';
import { buildCompatibleStack, findComplementaryResources } from '../../src/lib/compatibility';
import { generateLearningRoadmap, synthesizeDeterministicBrief } from '../../src/lib/assistant';

describe('Phase 5: Natural-Language Search & Intent Parser', () => {
  it('extracts domain, ROS distro, simulator, and SARISA SaaS scope from plain English', () => {
    const parsed = parseNaturalLanguageQuery(
      'sarisa aerial drone flight stack with ROS2 Jazzy and Gazebo'
    );
    expect(parsed.extractedFilters.domain).toBe('aerial_robotics');
    expect(parsed.extractedFilters.rosDistro).toBe('Jazzy');
    expect(parsed.extractedFilters.simulator).toBe('Gazebo');
    expect(parsed.extractedFilters.tag).toBe('sarisa-uas-stack');
    expect(parsed.inferredReasons.length).toBeGreaterThanOrEqual(4);

    const outcome = runNaturalLanguageSearch(
      VERIFIED_RESOURCES,
      'sarisa aerial drone flight stack with ROS2 Jazzy and Gazebo'
    );
    expect(outcome.results.length).toBeGreaterThan(0);
    expect(
      outcome.results.some(
        (r) => r.slug === 'uas-common-core' || r.slug === 'uas-multirotor-autonomy-stack'
      )
    ).toBe(true);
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
  it('synthesizes a layered compatible UAV stack including SARISA SaaS and verified prereqs', () => {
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
    expect(
      allRecommended.every(
        (r) => r.license_verification_status === 'verified_osi' || r.license_spdx === 'Commercial SaaS'
      )
    ).toBe(true);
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
    expect(complements.some((c) => c.slug === 'gazebo-sim' || c.slug === 'ros2')).toBe(true);
  });
});

describe('Phase 5: Grounded AI-Assisted Briefs & Learning Roadmaps', () => {
  it('generates resource explanation strictly labeled separately from verified metadata', () => {
    const commonCore = VERIFIED_RESOURCES.find((r) => r.slug === 'uas-common-core')!;
    const brief = synthesizeDeterministicBrief(commonCore, VERIFIED_RESOURCES);
    expect(brief.sourceLabel).toContain('Generated Engineering Summary');
    expect(brief.bestFor.length).toBeGreaterThan(10);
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
