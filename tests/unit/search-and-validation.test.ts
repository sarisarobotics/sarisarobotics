import { describe, expect, it } from 'vitest';
import { VERIFIED_RESOURCES } from '../../src/content/catalog';
import {
  extractFacetOptions,
  filterAndSortResources,
  findSimilarResources
} from '../../src/lib/search';
import {
  isValidHttpUrl,
  parseGitHubRepoUrl,
  slugify,
  validateSubmissionInput
} from '../../src/lib/validation';

describe('Search & Multi-Filter Engine', () => {
  it('finds ROS2 navigation projects with combined query + ROS filter', () => {
    const results = filterAndSortResources(VERIFIED_RESOURCES, {
      query: 'navigation',
      rosDistro: 'Jazzy'
    });
    expect(results.length).toBeGreaterThan(0);
    expect(results.some((r) => r.slug === 'nav2')).toBe(true);
    expect(results.every((r) => r.supported_ros_distributions.includes('Jazzy'))).toBe(true);
  });

  it('finds SLAM implementations in C++', () => {
    const results = filterAndSortResources(VERIFIED_RESOURCES, {
      query: 'slam',
      language: 'C++'
    });
    expect(results.some((r) => r.slug === 'orb-slam3')).toBe(true);
    expect(results.some((r) => r.slug === 'slam-toolbox')).toBe(true);
  });

  it('finds PX4 projects compatible with Gazebo', () => {
    const results = filterAndSortResources(VERIFIED_RESOURCES, {
      query: 'PX4',
      simulator: 'Gazebo'
    });
    expect(results.some((r) => r.slug === 'px4-autopilot')).toBe(true);
  });

  it('combines multiple filters (aerial_robotics + verified_osi + beginner)', () => {
    const results = filterAndSortResources(VERIFIED_RESOURCES, {
      domain: 'aerial_robotics',
      licenseStatus: 'verified_osi',
      difficulty: 'beginner'
    });
    expect(results.length).toBeGreaterThan(0);
    for (const r of results) {
      expect(
        r.primary_domain === 'aerial_robotics' || r.secondary_domains.includes('aerial_robotics')
      ).toBe(true);
      expect(r.license_verification_status).toBe('verified_osi');
      expect(r.difficulty_level).toBe('beginner');
    }
  });

  it('sorts by most_stars and alphabetical accurately', () => {
    const byStars = filterAndSortResources(VERIFIED_RESOURCES, { sort: 'most_stars' });
    expect(byStars[0].slug).toBe('opencv');
    const alpha = filterAndSortResources(VERIFIED_RESOURCES, { sort: 'alphabetical' });
    expect(alpha[0].title.localeCompare(alpha[1].title)).toBeLessThanOrEqual(0);
  });

  it('returns empty array when impossible filter combo is given', () => {
    const none = filterAndSortResources(VERIFIED_RESOURCES, {
      query: 'xyzzy-nonexistent-robotics-tool-999'
    });
    expect(none).toEqual([]);
  });

  it('extracts authentic facets and finds similar resources', () => {
    const facets = extractFacetOptions(VERIFIED_RESOURCES);
    expect(facets.languages).toContain('C++');
    expect(facets.languages).toContain('Python');
    expect(facets.simulators).toContain('Gazebo');

    const px4 = VERIFIED_RESOURCES.find((r) => r.slug === 'px4-autopilot')!;
    const sims = findSimilarResources(px4, VERIFIED_RESOURCES, 4);
    expect(sims.length).toBe(4);
    expect(sims.every((s) => s.slug !== 'px4-autopilot')).toBe(true);
  });
});

describe('Validation & URL Parsing', () => {
  it('validates http/https URLs and rejects javascript/data protocols', () => {
    expect(isValidHttpUrl('https://docs.ros.org')).toBe(true);
    expect(isValidHttpUrl('http://modernrobotics.org')).toBe(true);
    expect(isValidHttpUrl('javascript:alert(1)')).toBe(false);
    expect(isValidHttpUrl('data:text/html,hi')).toBe(false);
    expect(isValidHttpUrl('')).toBe(false);
  });

  it('parses GitHub repository URLs and owner/repo shorthand', () => {
    expect(parseGitHubRepoUrl('https://github.com/PX4/PX4-Autopilot.git')).toEqual({
      owner: 'PX4',
      repo: 'PX4-Autopilot',
      fullName: 'PX4/PX4-Autopilot',
      canonicalUrl: 'https://github.com/PX4/PX4-Autopilot'
    });
    expect(parseGitHubRepoUrl('ros-navigation/navigation2')?.fullName).toBe('ros-navigation/navigation2');
    expect(parseGitHubRepoUrl('https://gitlab.com/foo/bar')).toBeNull();
  });

  it('slugifies titles cleanly', () => {
    expect(slugify('SO-ARM100 (Standard Open Arm)')).toBe('so-arm100-standard-open-arm');
  });

  it('validates community submission input strictly', () => {
    const invalid = validateSubmissionInput({
      resource_name: 'A',
      resource_url: 'not-a-url',
      github_url: 'https://gitlab.com/x/y',
      description: 'too short',
      submitter_name: 'X',
      submitter_email: 'bad-email'
    });
    expect(invalid.valid).toBe(false);
    expect(Object.keys(invalid.errors)).toEqual(
      expect.arrayContaining([
        'resource_name',
        'resource_url',
        'github_url',
        'description',
        'submitter_name',
        'submitter_email'
      ])
    );

    const valid = validateSubmissionInput({
      resource_name: 'FAST-LIO2',
      resource_url: 'https://github.com/hku-mars/FAST_LIO',
      github_url: 'https://github.com/hku-mars/FAST_LIO',
      resource_type: 'software',
      primary_domain: 'ai_perception',
      description: 'Computationally efficient and robust LiDAR-inertial odometry package for UAVs and UGVs.',
      submitter_name: 'Dinesh',
      submitter_email: 'engineer@example.org'
    });
    expect(valid.valid).toBe(true);
  });
});
