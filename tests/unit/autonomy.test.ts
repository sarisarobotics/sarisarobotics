import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  AUTONOMY_MISSIONS,
  DOMAINS,
  getAllDomainsWithStatus,
  getDomainStatus,
  getFeaturedMissions,
  getMissionBySlug,
  SARISA_UAS_REFERENCE_STACKS
} from '../../src/content/autonomy';
import { CAREER_EXPERIENCE, FOUNDER_PROFILE, FREELANCE_PACKAGES } from '../../src/content/founder';

const UNVERIFIED_OR_REMOVED = [
  'sarisagpt',
  'workbench',
  'supabase',
  'px4',
  'jetson',
  'apriltag',
  'vins',
  'tensorrt',
  '24h reply sla',
  '4 idex',
  'hardware-tested',
  'design note'
];

describe('Autonomy domains & worked missions data integrity', () => {
  it('computes domain statuses strictly from real missions', () => {
    expect(DOMAINS.map((d) => d.slug)).toEqual(['uas', 'agv', 'space', 'humanoid', 'manipulator', 'diy']);
    expect(getDomainStatus('uas')).toBe('flight-demo');
    expect(getDomainStatus('agv')).toBe('simulation');
    expect(getDomainStatus('space')).toBe('not-started');
    expect(getDomainStatus('humanoid')).toBe('not-started');
    expect(getDomainStatus('manipulator')).toBe('not-started');
    expect(getDomainStatus('diy')).toBe('not-started');

    const domains = getAllDomainsWithStatus();
    expect(domains.find((d) => d.slug === 'space')?.unstartedCopy).toBe('Awaiting launch window.');
    expect(domains.find((d) => d.slug === 'humanoid')?.unstartedCopy).toBe('First step not yet taken.');
    expect(domains.find((d) => d.slug === 'manipulator')?.unstartedCopy).toBe('Nothing in the gripper yet.');
    expect(domains.find((d) => d.slug === 'diy')?.unstartedCopy).toBe('The bench is clear. For now.');
  });

  it('contains all 6 resume-verified missions with organization attribution and confidentiality notice', () => {
    expect(AUTONOMY_MISSIONS).toHaveLength(6);
    expect(getFeaturedMissions()).toHaveLength(3);

    const slugs = new Set(AUTONOMY_MISSIONS.map((m) => m.slug));
    expect(slugs.size).toBe(6);

    for (const mission of AUTONOMY_MISSIONS) {
      expect(mission.whatIDid.length).toBeGreaterThanOrEqual(2);
      expect(mission.techUsed.length).toBeGreaterThanOrEqual(4);
      expect(mission.affiliationLabel.length).toBeGreaterThan(10);
      expect(mission.confidentialityNote.length).toBeGreaterThan(20);
      expect(mission.pipeline.sense.length).toBeGreaterThan(0);
      expect(mission.pipeline.estimate.length).toBeGreaterThan(0);
      expect(mission.pipeline.plan.length).toBeGreaterThan(0);
      expect(mission.pipeline.act.length).toBeGreaterThan(0);
      expect(getMissionBySlug(mission.slug)).toBeDefined();
    }
  });

  it('marks all 5 SARISA UAS reference stack outlines as not-started', () => {
    expect(SARISA_UAS_REFERENCE_STACKS).toHaveLength(5);
    expect(SARISA_UAS_REFERENCE_STACKS.every((s) => s.status === 'not-started')).toBe(true);
  });

  it('keeps founder resume profile, experience, and 4 service packages verified and clean', () => {
    expect(FOUNDER_PROFILE.headline).toBe('Robotics & Autonomy Engineer');
    expect(FOUNDER_PROFILE.email).toBe('sarisasaidinesh2536@gmail.com');
    expect(CAREER_EXPERIENCE).toHaveLength(3);
    expect(FREELANCE_PACKAGES.map((p) => p.anchor)).toEqual([
      'audit',
      'sitl-sprint',
      'precision-landing',
      'perception-poc'
    ]);

    const corpus = JSON.stringify({
      AUTONOMY_MISSIONS,
      DOMAINS,
      SARISA_UAS_REFERENCE_STACKS,
      FOUNDER_PROFILE,
      CAREER_EXPERIENCE,
      FREELANCE_PACKAGES
    }).toLowerCase();

    for (const forbidden of UNVERIFIED_OR_REMOVED) {
      expect(corpus).not.toContain(forbidden);
    }
  });

  it('keeps Cloudflare _redirects free of redirect chains', () => {
    const raw = readFileSync(join(process.cwd(), 'public/_redirects'), 'utf8');
    const rules = raw
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line && !line.startsWith('#'))
      .map((line) => {
        const [from, to, code] = line.split(/\s+/);
        return { from, to, code };
      });

    const sourcePaths = new Set(rules.map((r) => r.from));
    for (const rule of rules) {
      expect(rule.code).toBe('301');
      const targetWithoutHash = rule.to.split('#')[0];
      expect(sourcePaths.has(targetWithoutHash)).toBe(false);
    }
  });
});
