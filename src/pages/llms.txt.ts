import type { APIRoute } from 'astro';
import { getHubId } from '../lib/hub';
import { CATEGORIES } from '../content/taxonomy';
import { getCollections, getEngineeringGuides, getPublishedResources } from '../services/catalog';
import { DOMAIN_LABELS, RESOURCE_TYPE_LABELS } from '../types/robotics';

export const prerender = true;

export const GET: APIRoute = async () => {
  const [resources, collections, guides] = await Promise.all([
    getPublishedResources(),
    getCollections(),
    getEngineeringGuides()
  ]);

  const lines: string[] = [
    '# SARISA Robotics — The Open Robotics Engineering Hub',
    '',
    '> Founded and curated by Sarisa Sai Dinesh. Verification-first open robotics hub for VLA & perception models, open-source robot platforms, ROS 2 middleware, physics simulators, aerial UAS stacks, hardware drivers, datasets, and local browser engineering tools.',
    '',
    '- Website: https://sarisarobotics.pages.dev/',
    '- JSON Hub Index: https://sarisarobotics.pages.dev/hub-index.json',
    '- Organization GitHub: https://github.com/sarisarobotics',
    '',
    '## Core Sections',
    ...CATEGORIES.map((c) => `- [${c.name}](https://sarisarobotics.pages.dev/${c.slug}/): ${c.description}`),
    '- [Robotics Workbench (Browser Tools)](https://sarisarobotics.pages.dev/workbench/): Quaternion-RPY converter, URDF inertia calculator, rosbag bandwidth estimator, Hub YAML generator.',
    '- [Smart Discovery & Roadmaps](https://sarisarobotics.pages.dev/discover/): Natural-language stack matching and learning roadmaps.',
    '- [Compare Stacks](https://sarisarobotics.pages.dev/compare/): Side-by-side framework, ROS distro, license, and hardware matrix.',
    '',
    `## Verified Curated Catalogue (${resources.length} resources)`,
    ...resources.map(
      (r) =>
        `- [${r.title} (${getHubId(r)})](https://sarisarobotics.pages.dev/resources/${r.slug}/): [${RESOURCE_TYPE_LABELS[r.resource_type]} | ${DOMAIN_LABELS[r.primary_domain]} | ${r.license_spdx || 'No license verified'}] ${r.short_description}`
    ),
    '',
    `## Curated Collections (${collections.length})`,
    ...collections.map(
      (c) => `- [${c.title}](https://sarisarobotics.pages.dev/collections/${c.slug}/): ${c.subtitle}`
    ),
    '',
    `## Engineering Guides (${guides.length})`,
    ...guides.map(
      (g) => `- [${g.title}](https://sarisarobotics.pages.dev/guides/${g.slug}/): ${g.summary}`
    )
  ];

  return new Response(lines.join('\n') + '\n', {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    }
  });
};
