import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dataPath = path.join(root, 'supabase', 'seed', 'verified_catalog.json');
const collectionsPath = path.join(root, 'src', 'content', 'collections.ts');
const rosPath = path.join(root, 'src', 'content', 'ros.ts');

const resources = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

if (!Array.isArray(resources) || resources.length < 10) {
  console.error('Expected at least 10 verified aerial resources in verified_catalog.json');
  process.exit(1);
}

const VALID_ROS_DISTROS = new Set([
  'Humble',
  'Jazzy',
  'Kilted',
  'Lyrical',
  'Rolling',
  'Iron',
  'Foxy'
]);

const VALID_ROS_TIERS = new Set([
  'official',
  'community_port',
  'ros1_only',
  'bridge',
  'not_applicable'
]);

const ALLOWED_NON_SARISA_SLUGS = new Set([
  'px4-autopilot',
  'ardupilot',
  'ros2',
  'px4-ros-com',
  'mavsdk',
  'mavros',
  'gazebo-sim'
]);

const seenSlugs = new Set();
const issues = [];
let saasCount = 0;
let prereqCount = 0;

for (const r of resources) {
  if (!r.slug || !r.title) {
    issues.push(`Missing slug or title: ${JSON.stringify(r)}`);
    continue;
  }
  if (seenSlugs.has(r.slug)) {
    issues.push(`Duplicate slug: ${r.slug}`);
  }
  seenSlugs.add(r.slug);

  if (!r.source_url || !/^https?:\/\//.test(r.source_url)) {
    issues.push(`${r.slug}: invalid source_url "${r.source_url}"`);
  }

  if (r.primary_domain !== 'aerial_robotics') {
    issues.push(`${r.slug}: must have primary_domain "aerial_robotics" (got "${r.primary_domain}")`);
  }

  const isSarisaStack = Array.isArray(r.tags) && r.tags.includes('sarisa-uas-stack');
  if (isSarisaStack) {
    saasCount += 1;
    if (r.license_spdx !== 'Commercial SaaS') {
      issues.push(`${r.slug}: SARISA stack must carry Commercial SaaS license designation`);
    }
    if (!String(r.publisher_name || '').includes('SARISA')) {
      issues.push(`${r.slug}: SARISA stack missing SARISA publisher attribution`);
    }
  } else {
    prereqCount += 1;
    if (!ALLOWED_NON_SARISA_SLUGS.has(r.slug)) {
      issues.push(`${r.slug}: unexpected non-aerial/non-prerequisite catalog entry`);
    }
    if (String(r.publisher_name || '').toLowerCase().includes('sarisa')) {
      issues.push(`${r.slug}: integration prerequisite must retain upstream publisher attribution`);
    }
  }

  if (!r.what_it_does || String(r.what_it_does).trim().length < 20) {
    issues.push(`${r.slug}: missing clear what_it_does explanation`);
  }

  if (Array.isArray(r.supported_ros_distributions) && r.supported_ros_distributions.length > 0) {
    if (!r.ros_support_tier || !VALID_ROS_TIERS.has(r.ros_support_tier)) {
      issues.push(`${r.slug}: missing or invalid ros_support_tier (${r.ros_support_tier})`);
    }
    if (!r.ros_evidence_url || !/^https?:\/\//.test(r.ros_evidence_url)) {
      issues.push(`${r.slug}: missing ros_evidence_url`);
    }
    for (const d of r.supported_ros_distributions) {
      if (!VALID_ROS_DISTROS.has(d)) {
        issues.push(`${r.slug}: unrecognized ROS distribution "${d}"`);
      }
    }
  }

  if (!Array.isArray(r.main_features) || r.main_features.length < 3) {
    issues.push(`${r.slug}: expected at least 3 main_features`);
  }
}

if (!fs.existsSync(rosPath)) {
  issues.push('Missing src/content/ros.ts');
}
if (!fs.existsSync(collectionsPath)) {
  issues.push('Missing src/content/collections.ts');
}

if (issues.length > 0) {
  console.error('Catalog verification FAILED with integrity issues:');
  for (const issue of issues) console.error(' -', issue);
  process.exit(1);
}

console.log(
  `Verified ${resources.length} aerial resources: 0 issues (SARISA_SaaS_Stacks=${saasCount}, Integration_Prereqs=${prereqCount}).`
);
