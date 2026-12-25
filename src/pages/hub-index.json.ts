import type { APIRoute } from 'astro';
import { REFERENCE_ARCHITECTURES } from '../content/architectures';
import { ENGINEERING_CASE_STUDIES } from '../content/case-studies';
import { CATEGORIES } from '../content/taxonomy';
import { getHubBucket, getHubId } from '../lib/hub';
import {
  getCollections,
  getEngineeringGuides,
  getLearningPaths,
  getPublishedResources
} from '../services/catalog';
import { DOMAIN_LABELS, RESOURCE_TYPE_LABELS } from '../types/robotics';

export const prerender = true;

export const GET: APIRoute = async () => {
  const [resources, collections, guides, paths] = await Promise.all([
    getPublishedResources(),
    getCollections(),
    getEngineeringGuides(),
    getLearningPaths()
  ]);

  const payload = {
    platform: 'SARISA Robotics Hub',
    founder: 'Sarisa Sai Dinesh',
    url: 'https://sarisarobotics.pages.dev/',
    counts: {
      resources: resources.length,
      collections: collections.length,
      guides: guides.length,
      learningPaths: paths.length,
      architectures: REFERENCE_ARCHITECTURES.length,
      caseStudies: ENGINEERING_CASE_STUDIES.length
    },
    resources: resources.map((r) => ({
      slug: r.slug,
      hubId: getHubId(r),
      hubBucket: getHubBucket(r),
      title: r.title,
      summary: r.short_description,
      type: RESOURCE_TYPE_LABELS[r.resource_type],
      domain: DOMAIN_LABELS[r.primary_domain],
      spdx: r.license_spdx,
      licenseStatus: r.license_verification_status,
      domainGroup: r.domain_group || 'core-stack',
      audienceMode: r.audience_mode || 'both',
      verificationTier: r.verification_tier || 'upstream_verified',
      maintenanceStatus: r.maintenance_status,
      lastCommit: r.latest_repository_update,
      simulators: r.simulators,
      stars: r.repository_stars,
      tags: r.tags.slice(0, 6),
      frameworks: r.frameworks.slice(0, 4),
      ros: r.supported_ros_distributions,
      href: `/resources/${r.slug}/`
    })),
    architectures: REFERENCE_ARCHITECTURES.map((a) => ({
      slug: a.slug,
      title: a.title,
      summary: a.summary,
      href: `/architectures/${a.slug}/`
    })),
    caseStudies: ENGINEERING_CASE_STUDIES.map((cs) => ({
      slug: cs.slug,
      title: cs.title,
      summary: cs.symptom,
      href: `/case-studies/${cs.slug}/`
    })),
    categories: CATEGORIES.map((c) => ({
      slug: c.slug,
      title: c.name,
      summary: c.description,
      href: `/${c.slug}/`
    })),
    collections: collections.map((c) => ({
      slug: c.slug,
      title: c.title,
      summary: c.subtitle,
      href: `/collections/${c.slug}/`
    })),
    guides: guides.map((g) => ({
      slug: g.slug,
      title: g.title,
      summary: g.summary,
      href: `/guides/${g.slug}/`
    })),
    workbench: [
      {
        title: 'Quaternion ↔ Euler RPY Converter',
        summary: 'Convert ROS REP-103 quaternions, Euler degrees/radians, and rotation matrices locally.',
        href: '/workbench/?tool=quaternion'
      },
      {
        title: 'URDF Inertia Tensor Calculator',
        summary: 'Compute solid box, cylinder, and sphere inertial tensors and export URDF XML.',
        href: '/workbench/?tool=inertia'
      },
      {
        title: 'Sensor & Rosbag Bandwidth Estimator',
        summary: 'Size camera and 3D LiDAR uncompressed Mbps and rosbag2 MCAP throughput.',
        href: '/workbench/?tool=bandwidth'
      },
      {
        title: 'Differential-Drive AMR Kinematics',
        summary: 'Compute wheel RPM limits, Twist saturation, and ros2_control diff_drive YAML.',
        href: '/workbench/?tool=diffdrive'
      },
      {
        title: 'UAV Thrust-to-Weight & Flight Sizer',
        summary: 'Evaluate multirotor thrust margin, agile payload headroom, and 80% hover endurance.',
        href: '/workbench/?tool=uav'
      },
      {
        title: 'Robotics Card YAML Generator',
        summary: 'Author compliant SARISA robotics YAML frontmatter.',
        href: '/workbench/?tool=yaml'
      }
    ]
  };

  return new Response(JSON.stringify(payload), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    }
  });
};
