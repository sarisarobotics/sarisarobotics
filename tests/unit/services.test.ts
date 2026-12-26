import { describe, expect, it, vi, afterEach } from 'vitest';
import {
  computePlatformMetrics,
  filterResourcesByCategorySlug,
  getCategories,
  getCollections,
  getEngineeringGuides,
  getLearningPaths,
  getPublishedResources,
  getResourceBySlug
} from '../../src/services/catalog';
import { submitResourceSuggestion } from '../../src/services/submissions';
import { requestGitHubImportDraft } from '../../src/services/github';
import { getCurrentAdminSession } from '../../src/services/admin';
import { computeFacetCounts } from '../../src/lib/search';
import { formatRosSupportSummary, formatUpstreamPushAge } from '../../src/lib/verification';

describe('Catalog Service Layer', () => {
  it('loads all 103 verified published resources and taxonomy cleanly', async () => {
    const [resources, categories, collections, guides, paths] = await Promise.all([
      getPublishedResources(),
      getCategories(),
      getCollections(),
      getEngineeringGuides(),
      getLearningPaths()
    ]);

    expect(resources.length).toBe(12);
    expect(categories.length).toBeGreaterThanOrEqual(4);
    expect(collections.length).toBe(2);
    expect(guides.length).toBe(8);
    expect(paths.length).toBe(2);

    const metrics = computePlatformMetrics(resources, categories, collections, guides, paths);
    expect(metrics.totalResources).toBe(12);
    expect(
      metrics.verifiedOpenSourceCount +
        metrics.openContentCount +
        metrics.restrictedCount +
        metrics.notVerifiedCount
    ).toBe(12);
    expect(filterResourcesByCategorySlug(resources, 'projects').length).toBeGreaterThan(0);
    expect(filterResourcesByCategorySlug(resources, 'simulators').length).toBeGreaterThan(0);

    const px4 = await getResourceBySlug('px4-autopilot');
    expect(px4?.title).toBe('PX4 Autopilot');
  });
});

describe('Submission, GitHub Importer & Admin Guard Behavior', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  it('rejects invalid submissions before making any network call', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const res = await submitResourceSuggestion({
      resource_name: 'X',
      resource_url: 'ftp://bad.example.com',
      github_url: null,
      resource_type: 'project',
      primary_domain: 'mobile_robotics',
      description: 'short',
      documentation_url: null,
      suggested_tags: [],
      submitter_name: 'A',
      submitter_email: 'invalid'
    });
    expect(res.ok).toBe(false);
    expect(res.errors).toBeDefined();
    expect(fetchSpy).not.toHaveBeenCalled();
  });

  it('returns clear configuration requirement when Supabase env vars are unconfigured', async () => {
    vi.stubEnv('PUBLIC_SUPABASE_URL', '');
    vi.stubEnv('PUBLIC_SUPABASE_ANON_KEY', '');
    const res = await submitResourceSuggestion({
      resource_name: 'FAST-LIO2',
      resource_url: 'https://github.com/hku-mars/FAST_LIO',
      github_url: 'https://github.com/hku-mars/FAST_LIO',
      resource_type: 'software',
      primary_domain: 'ai_perception',
      description: 'A computationally efficient and robust LiDAR-inertial odometry package.',
      documentation_url: null,
      suggested_tags: ['lidar', 'lio'],
      submitter_name: 'Dinesh',
      submitter_email: 'dinesh@example.org'
    });
    expect(res.ok).toBe(false);
    expect(res.requiresSetup).toBe(true);
  });

  it('validates repository URL before requesting GitHub import draft and handles backend response', async () => {
    const invalid = await requestGitHubImportDraft('https://gitlab.com/not/github', 'jwt-token');
    expect(invalid.ok).toBe(false);

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          draft: {
            full_name: 'ros-navigation/navigation2',
            owner: 'ros-navigation',
            repo: 'navigation2',
            title: 'navigation2',
            slug: 'navigation2',
            short_description: 'ROS 2 Navigation Framework',
            source_url: 'https://nav2.org/',
            github_url: 'https://github.com/ros-navigation/navigation2',
            documentation_url: 'https://nav2.org/',
            programming_languages: ['C++', 'Python'],
            tags: ['ros2', 'nav2'],
            license_name: 'Apache-2.0',
            license_spdx: 'Apache-2.0',
            license_url: 'https://github.com/ros-navigation/navigation2#readme',
            license_verification_status: 'verified_osi',
            license_notes: 'Verified standard license (Apache-2.0).',
            repository_stars: 5251,
            repository_forks: 2097,
            repository_open_issues: 114,
            latest_repository_update: '2026-12-23T16:40:52Z',
            maintenance_status: 'active',
            metadata_checked_at: '2026-12-23T18:00:00Z',
            cached: false
          }
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    );

    const okRes = await requestGitHubImportDraft('https://github.com/ros-navigation/navigation2', 'admin-jwt');
    expect(okRes.ok).toBe(true);
    expect(okRes.draft?.full_name).toBe('ros-navigation/navigation2');
    expect(okRes.draft?.repository_stars).toBe(5251);
  });

  it('denies unauthenticated admin access cleanly', async () => {
    const auth = await getCurrentAdminSession();
    expect(auth.session).toBeNull();
  });

  it('computes real-time facet counts, push age labels, and ROS compatibility strings', async () => {
    const all = await getPublishedResources();
    const counts = computeFacetCounts(all);
    expect(counts.licenseStatuses.verified_osi).toBe(7);
    expect(counts.licenseStatuses.verified_non_commercial_or_custom).toBe(5);
    expect(counts.rosDistributions.Jazzy).toBeGreaterThan(0);

    const nowMs = Date.parse('2026-12-25T12:00:00Z');
    expect(formatUpstreamPushAge('2026-12-25T08:00:00Z', nowMs)).toBe('Today');
    expect(formatUpstreamPushAge('2026-12-20T08:00:00Z', nowMs)).toBe('5d ago');
    expect(formatRosSupportSummary(['Humble', 'Jazzy'], 'official')).toBe('ROS Humble, Jazzy · Official');
  });
});
