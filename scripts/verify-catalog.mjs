import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const catalogPath = path.join(root, 'supabase', 'seed', 'verified_catalog.json');
const resources = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));

const CANONICAL_ROS = new Set([
  'Humble',
  'Jazzy',
  'Iron',
  'Foxy',
  'Rolling',
  'Kilted',
  'Community ROS 2 Port'
]);

const CANONICAL_SIMS = new Set([
  'Gazebo',
  'NVIDIA Isaac Sim',
  'Isaac Gym',
  'MuJoCo',
  'MuJoCo MJX',
  'Webots',
  'CoppeliaSim',
  'Cosys-AirSim',
  'Drake',
  'Genesis',
  'Brax',
  'PyBullet',
  'PX4 SITL',
  'CARLA',
  'MetaDrive',
  'FlightGear',
  'Turtlesim',
  'AWSIM',
  'Autoware Planning Simulator',
  'Gym-Aloha',
  'Gym-PushT',
  'Libero',
  'SimplerEnv',
  'jMAVSim',
  'Renode',
  'OpenVINS Simulator',
  'Built-in Swarm Simulator',
  'Built-in SITL Simulator'
]);

const seenSlugs = new Set();
const issues = [];

for (const r of resources) {
  if (seenSlugs.has(r.slug)) issues.push(`Duplicate slug: ${r.slug}`);
  seenSlugs.add(r.slug);

  if (!/^https?:\/\//.test(r.source_url || '')) {
    issues.push(`Invalid source_url on ${r.slug}`);
  }
  if (r.github_url && !/^https:\/\/github\.com\/[^/]+\/[^/]+$/.test(r.github_url)) {
    issues.push(`Invalid github_url on ${r.slug}: ${r.github_url}`);
  }
  if (r.github_url && (r.repository_stars === null || r.metadata_checked_at === null)) {
    issues.push(`Missing verified GitHub snapshot fields on ${r.slug}`);
  }
  if (!r.github_url && r.repository_stars !== null) {
    issues.push(`Non-GitHub resource ${r.slug} must not invent repository_stars`);
  }
  if (!r.license_spdx && r.license_verification_status !== 'unverified_no_license') {
    issues.push(`Missing license_spdx must be labeled unverified_no_license on ${r.slug}`);
  }
  if (!r.last_verified_at || !r.metadata_checked_at) {
    issues.push(`Missing verification provenance timestamps on ${r.slug}`);
  }
  if (!Array.isArray(r.main_features) || r.main_features.length < 3) {
    issues.push(`Sparse main_features (<3) on ${r.slug}`);
  }
  if (!Array.isArray(r.dependencies) || r.dependencies.length === 0) {
    issues.push(`Empty dependencies array on ${r.slug}`);
  }
  for (const d of r.supported_ros_distributions || []) {
    if (!CANONICAL_ROS.has(d)) issues.push(`Non-canonical ROS distro "${d}" on ${r.slug}`);
  }
  for (const s of r.simulators || []) {
    if (!CANONICAL_SIMS.has(s)) issues.push(`Non-canonical simulator "${s}" on ${r.slug}`);
  }
}

if (issues.length > 0) {
  console.error('Catalogue verification failed:\n' + issues.join('\n'));
  process.exit(1);
}

console.log(`Verified ${resources.length} curated robotics resources: 0 integrity issues.`);
