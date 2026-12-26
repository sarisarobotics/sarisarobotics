import type { APIRoute } from 'astro';
import { HARDWARE_SPEC_MATRIX } from '../content/hardware-specs';
import { PHYSICAL_DOMAINS } from '../content/domains';
import { ROS_COMPAT_MATRIX } from '../lib/robotics-math';
import { getPublishedResources } from '../services/catalog';

export const prerender = true;

export const GET: APIRoute = async () => {
  const resources = await getPublishedResources();
  const baseUrl = (import.meta.env.PUBLIC_SITE_URL || 'https://sarisarobotics.pages.dev').replace(/\/$/, '');

  const lines = [
    '# SARISA Robotics',
    '',
    '> Robotics Engineering Decision Hub & Browser-Local Workbench created by Sarisa Sai Dinesh.',
    '> Commercial aerial autonomy software, UAS_Engineering stacks, implementation blogs, and zero-upload browser flight tools by SARISA Robotics.',
    '',
    '## Key Platform Endpoints',
    `- Hub Index JSON: ${baseUrl}/hub-index.json`,
    `- Explore Catalogue (${resources.length} verified stacks): ${baseUrl}/explore/`,
    `- SARISA Aerial UAS Stacks: ${baseUrl}/aerial-robotics/`,
    `- Browser-Local Workbench (13 tools): ${baseUrl}/workbench/`,
    `- Stack & Hardware Spec Comparator (${HARDWARE_SPEC_MATRIX.length} sensors/compute): ${baseUrl}/compare/`,
    `- Interactive Visual Learning Paths: ${baseUrl}/paths/`,
    `- Verification Methodology & L1–L3 Tiers: ${baseUrl}/verification/`,
    `- Platform Changelog: ${baseUrl}/changelog/`,
    '',
    '## Aerial Autonomy Architecture (SARISA UAS Suite)',
    ...PHYSICAL_DOMAINS.map(
      (d) =>
        `- ${d.name} (${d.code}, ${d.depthTier === 'flagship_deep' ? 'Flagship Deep' : 'Reference Blueprint'}): ${baseUrl}/domains/${d.slug}/ — ${d.flagshipMiddleware}`
    ),
    '',
    '## Late-2026 ROS 2 / Ubuntu / Gazebo Compatibility Matrix',
    ...ROS_COMPAT_MATRIX.map(
      (r) => `- ${r.rosDistro} | ${r.ubuntu} | ${r.gazebo} | EOL: ${r.eolLabel} | Status: ${r.status}`
    ),
    '',
    '## Curated Verified Stack Profiles',
    ...resources.map(
      (r) =>
        `- [${r.title}](${baseUrl}/resources/${r.slug}/) (${r.license_spdx ?? r.license_verification_status}) — ${r.short_description}`
    )
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    }
  });
};
