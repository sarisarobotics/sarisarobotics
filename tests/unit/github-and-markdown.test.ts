import { describe, expect, it } from 'vitest';
import {
  classifyGitHubLicense,
  deriveMaintenanceStatus,
  mapGitHubApiToDraft
} from '../../src/lib/github';
import { renderSafeMarkdown, sanitizeHtml } from '../../src/lib/markdown';
import { getHubId } from '../../src/lib/hub';
import { VERIFIED_RESOURCES } from '../../src/content/catalog';

describe('GitHub License & Metadata Mapper', () => {
  it('flags missing license explicitly as unverified_no_license', () => {
    const res = classifyGitHubLicense(null, null);
    expect(res.status).toBe('unverified_no_license');
    expect(res.notes).toContain('No license specified — not verified as open source');
  });

  it('flags NOASSERTION as unverified_pending for manual review', () => {
    const res = classifyGitHubLicense('NOASSERTION', 'Other');
    expect(res.status).toBe('unverified_pending');
  });

  it('recognizes standard OSI SPDX licenses', () => {
    expect(classifyGitHubLicense('Apache-2.0', 'Apache License 2.0').status).toBe('verified_osi');
    expect(classifyGitHubLicense('MIT', 'MIT License').status).toBe('verified_osi');
    expect(classifyGitHubLicense('BSD-3-Clause', 'BSD 3-Clause').status).toBe('verified_osi');
  });

  it('classifies CC licenses separately as Open content (CC) rather than OSI software', () => {
    expect(classifyGitHubLicense('CC-BY-4.0', 'Creative Commons Attribution 4.0').status).toBe('verified_open_content');
    expect(classifyGitHubLicense('CC-BY-SA-3.0', 'Creative Commons Attribution Share Alike 3.0').status).toBe('verified_open_content');
  });

  it('derives accurate maintenance status from archived & pushed_at dates', () => {
    const now = new Date('2026-12-23T00:00:00Z').getTime();
    expect(deriveMaintenanceStatus(true, '2026-12-01T00:00:00Z', now)).toBe('archived');
    expect(deriveMaintenanceStatus(false, '2026-11-01T00:00:00Z', now)).toBe('active');
    expect(deriveMaintenanceStatus(false, '2025-12-01T00:00:00Z', now)).toBe('maintained');
    expect(deriveMaintenanceStatus(false, '2021-01-01T00:00:00Z', now)).toBe('unknown');
  });

  it('maps GitHub API payload to draft without auto-publishing', () => {
    const draft = mapGitHubApiToDraft(
      {
        name: 'gz-sim',
        full_name: 'gazebosim/gz-sim',
        description: 'Open source robotics simulator.',
        html_url: 'https://github.com/gazebosim/gz-sim',
        homepage: 'https://gazebosim.org',
        stargazers_count: 1636,
        forks_count: 564,
        open_issues_count: 725,
        pushed_at: '2026-12-23T18:00:00Z',
        archived: false,
        language: 'C++',
        topics: ['gazebo', 'robotics', 'simulation'],
        owner: { login: 'gazebosim' },
        license: { spdx_id: 'Apache-2.0', name: 'Apache License 2.0' }
      },
      { 'C++': 900000, CMake: 50000 }
    );
    expect(draft.slug).toBe('gz-sim');
    expect(draft.programming_languages).toEqual(['C++', 'CMake']);
    expect(draft.license_verification_status).toBe('verified_osi');
    expect(draft.repository_stars).toBe(1636);
  });
});

describe('Markdown Sanitizer & Curated Data Integrity', () => {
  it('strips scripts, event handlers, and javascript: links', () => {
    const dirty =
      '## Guide\n\nClick [here](javascript:alert(1)) <script>evil()</script><img src="x" onerror="alert(2)">';
    const rendered = renderSafeMarkdown(dirty);
    expect(rendered).not.toContain('<script');
    expect(rendered).not.toContain('onerror');
    expect(rendered).not.toContain('javascript:');
    expect(rendered).toContain('<h2>Guide</h2>');
  });

  it('preserves safe external links with rel=noopener noreferrer', () => {
    const safe = sanitizeHtml('<a href="https://docs.ros.org" onclick="bad()">ROS Docs</a>');
    expect(safe).toBe('<a href="https://docs.ros.org" target="_blank" rel="noopener noreferrer">ROS Docs</a>');
  });

  it('enforces catalog truth: SARISA SaaS stacks vs real external flight prereqs', () => {
    const slugs = new Set(VERIFIED_RESOURCES.map((r) => r.slug));
    expect(slugs.size).toBe(12);

    const commonCore = VERIFIED_RESOURCES.find((r) => r.slug === 'uas-common-core');
    expect(commonCore?.publisher_name).toContain('SARISA Robotics');
    expect(commonCore?.license_verification_status).toBe('verified_non_commercial_or_custom');
    expect(getHubId(commonCore!)).toBe('sarisarobotics/UAS_Common_Core');

    const px4 = VERIFIED_RESOURCES.find((r) => r.slug === 'px4-autopilot');
    expect(px4?.license_spdx).toBe('BSD-3-Clause');
    expect(px4?.license_verification_status).toBe('verified_osi');

    const ros2 = VERIFIED_RESOURCES.find((r) => r.slug === 'ros2');
    expect(ros2?.license_scope).toBe('per_package');

    for (const r of VERIFIED_RESOURCES) {
      if (r.tags.includes('sarisa-uas-stack')) {
        expect(getHubId(r).startsWith('sarisarobotics/')).toBe(true);
      } else {
        expect(getHubId(r).startsWith('sarisarobotics/')).toBe(false);
      }
      if (r.supported_ros_distributions.length > 0) {
        expect(r.ros_support_tier).toBeTruthy();
        expect(r.ros_evidence_url).toMatch(/^https?:\/\//);
      }
    }
  });
});
