import fs from 'node:fs';
import path from 'node:path';
import { CURATED_COLLECTIONS } from '../src/content/collections.ts';
import { ENGINEERING_GUIDES, LEARNING_PATHS } from '../src/content/learning.ts';

const root = path.resolve(import.meta.dirname, '..');
const catalogJsonPath = path.join(root, 'supabase', 'seed', 'verified_catalog.json');
const outPath = path.join(root, 'supabase', 'seed', 'seed.sql');

const resources = JSON.parse(fs.readFileSync(catalogJsonPath, 'utf8'));

function slugify(val) {
  return String(val)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function sqlStr(val) {
  if (val === null || val === undefined) return 'NULL';
  return `'${String(val).replace(/'/g, "''")}'`;
}

function sqlArr(arr, cast = 'TEXT[]') {
  if (!arr || arr.length === 0) return `'{}'::${cast}`;
  const inner = arr.map((item) => `"${String(item).replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`).join(',');
  return `'{${inner.replace(/'/g, "''")}}'::${cast}`;
}

const categories = [
  ['projects', 'Robotics Projects', 'Complete open-source robotic platforms spanning mobile robots, UGVs, manipulators, humanoids, UAVs, underwater, agricultural, and space rovers.', 'cpu', 1],
  ['software', 'Software & Frameworks', 'Core robotics middleware, navigation stacks, motion planning, flight control firmware, behavior trees, and hardware control frameworks.', 'layers', 2],
  ['simulators', 'Simulation & Digital Twins', 'Physics engines, sensor-realistic virtual worlds, hardware-in-the-loop UAV simulators, and photorealistic digital-twin platforms.', 'box', 3],
  ['ai-robotics', 'AI & Robotic Perception', 'Computer vision, SLAM, visual-inertial odometry, 3D point-cloud processing, object detection, reinforcement learning, and vision-language-action policies.', 'eye', 4],
  ['aerial-robotics', 'Aerial Robotics & UAS', 'Multirotor, fixed-wing, and VTOL autopilots, MAVLink SDKs, trajectory planners, swarm autonomy, GPS-denied navigation, and drone simulation.', 'plane', 5],
  ['hardware', 'Hardware & Components', 'LiDAR sensors, depth and stereo cameras, IMUs, flight controllers, actuators, and edge compute modules with documented ROS 2 drivers.', 'circuit-board', 6],
  ['datasets', 'Datasets & Benchmarks', 'Curated multimodal SLAM, autonomous driving, UAV visual-inertial, and robot manipulation datasets with attribution and licensing metadata.', 'database', 7],
  ['research', 'Research & Implementations', 'Peer-reviewed robotics algorithms, open research codebases, transformer robot policies, and benchmark frameworks.', 'flask-conical', 8],
  ['tutorials', 'Learning & Guides', 'Official documentation, hands-on engineering guides, robotics courses, and structured learning paths from fundamentals to field deployment.', 'book-open', 9]
];

const lines = [
  '-- ============================================================================',
  '-- SARISA Robotics — Complete Verified Catalogue Seed SQL',
  '-- Generated deterministically from verified TypeScript/JSON catalogue',
  '-- ============================================================================',
  '',
  'BEGIN;',
  '',
  '-- Categories'
];

for (const [slug, name, desc, icon, sort] of categories) {
  lines.push(
    `INSERT INTO public.categories (slug, name, description, icon, sort_order) VALUES (${sqlStr(slug)}, ${sqlStr(name)}, ${sqlStr(desc)}, ${sqlStr(icon)}, ${sort}) ON CONFLICT (slug) DO UPDATE SET name = EXCLUDED.name, description = EXCLUDED.description, icon = EXCLUDED.icon, sort_order = EXCLUDED.sort_order;`
  );
}

const tagMap = new Map();
for (const r of resources) {
  for (const t of r.tags || []) {
    const s = slugify(t);
    if (s && !tagMap.has(s)) tagMap.set(s, t);
  }
}

lines.push('', '-- Tags');
for (const [tagSlug, tagName] of [...tagMap.entries()].sort((a, b) => a[0].localeCompare(b[0]))) {
  lines.push(
    `INSERT INTO public.tags (slug, name) VALUES (${sqlStr(tagSlug)}, ${sqlStr(tagName)}) ON CONFLICT (slug) DO NOTHING;`
  );
}

lines.push('', '-- Resources');
for (const r of resources) {
  lines.push(`INSERT INTO public.resources (
  title, slug, short_description, full_description, what_it_does, main_features,
  resource_type, primary_domain, secondary_domains, source_url, github_url, github_owner, github_repo,
  publisher_name, publisher_url, documentation_url, demo_url, programming_languages, frameworks, dependencies,
  supported_ros_distributions, ros_support_tier, ros_evidence_url, simulators, supported_platforms, supported_operating_systems,
  hardware_requirements, installation_notes, difficulty_level, license_name, license_spdx,
  license_url, license_verification_status, license_scope, license_breakdown, license_notes,
  repository_stars, repository_forks, repository_open_issues, latest_repository_update,
  maintenance_status, metadata_checked_at, last_verified_at, verification_method, human_verified_at,
  publication_status, featured
) VALUES (
  ${sqlStr(r.title)}, ${sqlStr(r.slug)}, ${sqlStr(r.short_description)}, ${sqlStr(r.full_description)}, ${sqlStr(r.what_it_does)}, ${sqlArr(r.main_features)},
  ${sqlStr(r.resource_type)}::public.resource_type_enum, ${sqlStr(r.primary_domain)}::public.robotics_domain_enum, ${sqlArr(r.secondary_domains, 'public.robotics_domain_enum[]')},
  ${sqlStr(r.source_url)}, ${sqlStr(r.github_url)}, ${sqlStr(r.github_owner)}, ${sqlStr(r.github_repo)},
  ${sqlStr(r.publisher_name ?? null)}, ${sqlStr(r.publisher_url ?? null)},
  ${sqlStr(r.documentation_url)}, ${sqlStr(r.demo_url)}, ${sqlArr(r.programming_languages)}, ${sqlArr(r.frameworks)}, ${sqlArr(r.dependencies)},
  ${sqlArr(r.supported_ros_distributions)}, ${sqlStr(r.ros_support_tier ?? null)}, ${sqlStr(r.ros_evidence_url ?? null)},
  ${sqlArr(r.simulators)}, ${sqlArr(r.supported_platforms)}, ${sqlArr(r.supported_operating_systems)},
  ${sqlArr(r.hardware_requirements)}, ${sqlStr(r.installation_notes)}, ${sqlStr(r.difficulty_level)}::public.difficulty_level_enum,
  ${sqlStr(r.license_name)}, ${sqlStr(r.license_spdx)}, ${sqlStr(r.license_url)},
  ${sqlStr(r.license_verification_status)}::public.license_verification_enum, ${sqlStr(r.license_scope ?? 'single')},
  ${r.license_breakdown ? `${sqlStr(JSON.stringify(r.license_breakdown))}::jsonb` : 'NULL'}, ${sqlStr(r.license_notes)},
  ${r.repository_stars ?? 'NULL'}, ${r.repository_forks ?? 'NULL'}, ${r.repository_open_issues ?? 'NULL'},
  ${sqlStr(r.latest_repository_update)}, ${sqlStr(r.maintenance_status)}::public.maintenance_status_enum,
  ${sqlStr(r.metadata_checked_at)}, ${sqlStr(r.last_verified_at)},
  ${sqlStr(r.verification_method ?? 'automated_check')}, ${sqlStr(r.human_verified_at ?? null)},
  ${sqlStr(r.publication_status)}::public.publication_status_enum, ${r.featured ? 'TRUE' : 'FALSE'}
) ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  short_description = EXCLUDED.short_description,
  full_description = EXCLUDED.full_description,
  what_it_does = EXCLUDED.what_it_does,
  publisher_name = EXCLUDED.publisher_name,
  publisher_url = EXCLUDED.publisher_url,
  supported_ros_distributions = EXCLUDED.supported_ros_distributions,
  ros_support_tier = EXCLUDED.ros_support_tier,
  ros_evidence_url = EXCLUDED.ros_evidence_url,
  license_name = EXCLUDED.license_name,
  license_spdx = EXCLUDED.license_spdx,
  license_url = EXCLUDED.license_url,
  license_verification_status = EXCLUDED.license_verification_status,
  license_scope = EXCLUDED.license_scope,
  license_breakdown = EXCLUDED.license_breakdown,
  license_notes = EXCLUDED.license_notes,
  repository_stars = EXCLUDED.repository_stars,
  repository_forks = EXCLUDED.repository_forks,
  repository_open_issues = EXCLUDED.repository_open_issues,
  latest_repository_update = EXCLUDED.latest_repository_update,
  metadata_checked_at = EXCLUDED.metadata_checked_at,
  last_verified_at = EXCLUDED.last_verified_at,
  verification_method = EXCLUDED.verification_method,
  human_verified_at = EXCLUDED.human_verified_at;`);

  for (const catSlug of r.categories || []) {
    lines.push(
      `INSERT INTO public.resource_categories (resource_id, category_id) SELECT r.id, c.id FROM public.resources r, public.categories c WHERE r.slug = ${sqlStr(r.slug)} AND c.slug = ${sqlStr(catSlug)} ON CONFLICT DO NOTHING;`
    );
  }
  for (const tagName of r.tags || []) {
    const tagSlug = slugify(tagName);
    if (!tagSlug) continue;
    lines.push(
      `INSERT INTO public.resource_tags (resource_id, tag_id) SELECT r.id, t.id FROM public.resources r, public.tags t WHERE r.slug = ${sqlStr(r.slug)} AND t.slug = ${sqlStr(tagSlug)} ON CONFLICT DO NOTHING;`
    );
  }
}

lines.push('', '-- Curated Collections');
for (const col of CURATED_COLLECTIONS) {
  lines.push(
    `INSERT INTO public.collections (slug, title, subtitle, editorial_intro, target_audience, featured, publication_status) VALUES (${sqlStr(col.slug)}, ${sqlStr(col.title)}, ${sqlStr(col.subtitle)}, ${sqlStr(col.editorial_intro)}, ${sqlStr(col.target_audience)}, ${col.featured ? 'TRUE' : 'FALSE'}, ${sqlStr(col.publication_status)}::public.publication_status_enum) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, subtitle = EXCLUDED.subtitle, editorial_intro = EXCLUDED.editorial_intro, target_audience = EXCLUDED.target_audience, featured = EXCLUDED.featured;`
  );
  col.resource_slugs.forEach((rSlug, idx) => {
    const note = col.curator_notes?.[rSlug] ?? null;
    lines.push(
      `INSERT INTO public.collection_resources (collection_id, resource_id, position, curator_note) SELECT c.id, r.id, ${idx}, ${sqlStr(note)} FROM public.collections c, public.resources r WHERE c.slug = ${sqlStr(col.slug)} AND r.slug = ${sqlStr(rSlug)} ON CONFLICT (collection_id, resource_id) DO UPDATE SET position = EXCLUDED.position, curator_note = EXCLUDED.curator_note;`
    );
  });
}

lines.push('', '-- Learning Paths');
for (const lp of LEARNING_PATHS) {
  lines.push(
    `INSERT INTO public.learning_paths (slug, title, description, target_audience, difficulty_level, estimated_hours, outcomes, featured, publication_status) VALUES (${sqlStr(lp.slug)}, ${sqlStr(lp.title)}, ${sqlStr(lp.description)}, ${sqlStr(lp.target_audience)}, ${sqlStr(lp.difficulty_level)}::public.difficulty_level_enum, ${lp.estimated_hours}, ${sqlArr(lp.outcomes)}, ${lp.featured ? 'TRUE' : 'FALSE'}, ${sqlStr(lp.publication_status)}::public.publication_status_enum) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description;`
  );
}

lines.push('', '-- Engineering Guides');
for (const g of ENGINEERING_GUIDES) {
  lines.push(
    `INSERT INTO public.guides (slug, title, summary, content_markdown, domain, difficulty_level, estimated_minutes, learning_path_id, step_order, prerequisites, related_resource_slugs, publication_status, last_verified_at) VALUES (${sqlStr(g.slug)}, ${sqlStr(g.title)}, ${sqlStr(g.summary)}, ${sqlStr(g.content_markdown)}, ${sqlStr(g.domain)}::public.robotics_domain_enum, ${sqlStr(g.difficulty_level)}::public.difficulty_level_enum, ${g.estimated_minutes}, (SELECT id FROM public.learning_paths WHERE slug = ${sqlStr(g.learning_path_slug)}), ${g.step_order}, ${sqlArr(g.prerequisites)}, ${sqlArr(g.related_resource_slugs)}, ${sqlStr(g.publication_status)}::public.publication_status_enum, ${sqlStr(g.last_verified_at)}) ON CONFLICT (slug) DO UPDATE SET title = EXCLUDED.title, summary = EXCLUDED.summary, content_markdown = EXCLUDED.content_markdown;`
  );
}

lines.push('', 'COMMIT;', '');
fs.writeFileSync(outPath, lines.join('\n'));
console.log(
  `Generated ${outPath}: ${resources.length} resources, ${tagMap.size} tags, ${CURATED_COLLECTIONS.length} collections, ${LEARNING_PATHS.length} paths, ${ENGINEERING_GUIDES.length} guides.`
);
