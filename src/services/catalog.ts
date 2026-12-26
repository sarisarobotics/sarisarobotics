import { VERIFIED_RESOURCES } from '../content/catalog';
import { CURATED_COLLECTIONS } from '../content/collections';
import { ENGINEERING_GUIDES, LEARNING_PATHS } from '../content/learning';
import { CATEGORIES } from '../content/taxonomy';
import { getSupabaseClient } from '../lib/supabase';
import type {
  CategoryRecord,
  CuratedCollection,
  EngineeringGuide,
  LearningPath,
  RoboticsResource
} from '../types/robotics';

interface DbResourceRow extends Omit<RoboticsResource, 'categories' | 'tags'> {
  resource_categories?: Array<{ categories?: { slug?: string } | null }>;
  resource_tags?: Array<{ tags?: { slug?: string } | null }>;
}

const VERIFIED_BY_SLUG = new Map(VERIFIED_RESOURCES.map((r) => [r.slug, r]));
const CURATED_COLLECTION_BY_SLUG = new Map(CURATED_COLLECTIONS.map((c) => [c.slug, c]));
const CURATED_CATEGORY_SLUGS = new Set(CATEGORIES.map((c) => c.slug));

function mapDbResource(row: DbResourceRow): RoboticsResource {
  const categories = (row.resource_categories || [])
    .map((rc) => rc.categories?.slug)
    .filter((s): s is string => Boolean(s));
  const tags = (row.resource_tags || [])
    .map((rt) => rt.tags?.slug)
    .filter((s): s is string => Boolean(s));

  const curated = VERIFIED_BY_SLUG.get(row.slug);

  if (curated) {
    return {
      ...row,
      ...curated,
      categories: curated.categories.length > 0 ? curated.categories : categories,
      tags: curated.tags.length > 0 ? curated.tags : tags
    };
  }

  return {
    ...row,
    categories,
    tags,
    secondary_domains: row.secondary_domains || [],
    main_features: row.main_features || [],
    programming_languages: row.programming_languages || [],
    frameworks: row.frameworks || [],
    dependencies: row.dependencies || [],
    supported_ros_distributions: row.supported_ros_distributions || [],
    simulators: row.simulators || [],
    supported_platforms: row.supported_platforms || [],
    supported_operating_systems: row.supported_operating_systems || [],
    hardware_requirements: row.hardware_requirements || []
  };
}

export function filterResourcesByCategorySlug(
  resources: RoboticsResource[],
  categorySlug: string
): RoboticsResource[] {
  switch (categorySlug) {
    case 'projects':
      return resources.filter(
        (r) => r.resource_type === 'project' || r.categories.includes('projects')
      );
    case 'software':
      return resources.filter(
        (r) =>
          r.resource_type === 'software' ||
          r.resource_type === 'framework' ||
          r.resource_type === 'library' ||
          r.categories.includes('software')
      );
    case 'simulators':
      return resources.filter(
        (r) =>
          r.resource_type === 'simulator' ||
          r.primary_domain === 'simulation' ||
          r.categories.includes('simulators')
      );
    case 'ai-robotics':
      return resources.filter(
        (r) =>
          r.primary_domain === 'ai_perception' ||
          r.secondary_domains.includes('ai_perception') ||
          r.categories.includes('ai-robotics')
      );
    case 'aerial-robotics':
      return resources.filter(
        (r) =>
          r.primary_domain === 'aerial_robotics' ||
          r.secondary_domains.includes('aerial_robotics') ||
          r.categories.includes('aerial-robotics')
      );
    case 'hardware':
      return resources.filter(
        (r) =>
          r.resource_type === 'hardware' ||
          r.resource_type === 'sensor' ||
          r.primary_domain === 'hardware_sensors' ||
          r.categories.includes('hardware')
      );
    case 'datasets':
      return resources.filter(
        (r) => r.resource_type === 'dataset' || r.categories.includes('datasets')
      );
    case 'research':
      return resources.filter(
        (r) =>
          r.resource_type === 'research_paper' ||
          r.primary_domain === 'datasets_research' ||
          r.categories.includes('research')
      );
    case 'tutorials':
      return resources.filter(
        (r) =>
          r.resource_type === 'tutorial' ||
          r.resource_type === 'course' ||
          r.resource_type === 'documentation' ||
          r.primary_domain === 'learning_guides' ||
          r.categories.includes('tutorials')
      );
    default:
      return resources.filter((r) => r.categories.includes(categorySlug));
  }
}

let cachedPublishedResourcesPromise: Promise<RoboticsResource[]> | null = null;

export async function getPublishedResources(): Promise<RoboticsResource[]> {
  const isTest = typeof process !== 'undefined' && Boolean(process.env.VITEST);
  if (!isTest && cachedPublishedResourcesPromise) {
    return cachedPublishedResourcesPromise;
  }

  const load = async (): Promise<RoboticsResource[]> => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      return VERIFIED_RESOURCES.filter((r) => r.publication_status === 'published');
    }

    try {
      const { data, error } = await supabase
        .from('resources')
        .select(
          `
        *,
        resource_categories(categories(slug)),
        resource_tags(tags(slug))
      `
        )
        .eq('publication_status', 'published')
        .order('featured', { ascending: false })
        .order('created_at', { ascending: false });

      if (error || !data || data.length === 0) {
        return VERIFIED_RESOURCES.filter((r) => r.publication_status === 'published');
      }

      // Enforce purified Aerial UAS SaaS + Core Prereq scope even if Supabase holds legacy rows
      const mapped = (data as DbResourceRow[])
        .filter((row) => VERIFIED_BY_SLUG.has(row.slug))
        .map(mapDbResource);
      const seen = new Set(mapped.map((r) => r.slug));
      for (const curated of VERIFIED_RESOURCES) {
        if (curated.publication_status === 'published' && !seen.has(curated.slug)) {
          mapped.push(curated);
        }
      }
      return mapped;
    } catch {
      return VERIFIED_RESOURCES.filter((r) => r.publication_status === 'published');
    }
  };

  if (isTest) return load();
  cachedPublishedResourcesPromise = load();
  return cachedPublishedResourcesPromise;
}

export async function getResourceBySlug(slug: string): Promise<RoboticsResource | null> {
  const all = await getPublishedResources();
  return all.find((r) => r.slug === slug) ?? null;
}

export async function getCategories(): Promise<CategoryRecord[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return CATEGORIES;

  try {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error || !data || data.length === 0) return CATEGORIES;
    const filtered = (data as CategoryRecord[]).filter((c) => CURATED_CATEGORY_SLUGS.has(c.slug));
    return filtered.length > 0 ? filtered : CATEGORIES;
  } catch {
    return CATEGORIES;
  }
}

export async function getCollections(): Promise<CuratedCollection[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return CURATED_COLLECTIONS;

  try {
    const { data, error } = await supabase
      .from('collections')
      .select(
        `
        *,
        collection_resources(position, curator_note, resources(slug))
      `
      )
      .eq('publication_status', 'published')
      .order('featured', { ascending: false });

    if (error || !data || data.length === 0) return CURATED_COLLECTIONS;

    const mapped: CuratedCollection[] = data
      .filter((row: Record<string, unknown>) =>
        CURATED_COLLECTION_BY_SLUG.has(String(row.slug || ''))
      )
      .map((row: Record<string, unknown>) => {
        const slug = String(row.slug || '');
        const curated = CURATED_COLLECTION_BY_SLUG.get(slug);
        if (curated) return curated;
        return row as unknown as CuratedCollection;
      });

    const seen = new Set(mapped.map((c) => c.slug));
    for (const curated of CURATED_COLLECTIONS) {
      if (curated.publication_status === 'published' && !seen.has(curated.slug)) {
        mapped.push(curated);
      }
    }
    return mapped;
  } catch {
    return CURATED_COLLECTIONS;
  }
}

export async function getLearningPaths(): Promise<LearningPath[]> {
  return LEARNING_PATHS.filter((lp) => lp.publication_status === 'published');
}

export async function getEngineeringGuides(): Promise<EngineeringGuide[]> {
  return ENGINEERING_GUIDES.filter((g) => g.publication_status === 'published');
}

export interface PlatformMetrics {
  totalResources: number;
  verifiedOpenSourceCount: number;
  openContentCount: number;
  restrictedCount: number;
  notVerifiedCount: number;
  categoriesCount: number;
  collectionsCount: number;
  guidesCount: number;
  learningPathsCount: number;
}

export function computePlatformMetrics(
  resources: RoboticsResource[],
  categories: CategoryRecord[],
  collections: CuratedCollection[],
  guides: EngineeringGuide[],
  learningPaths: LearningPath[]
): PlatformMetrics {
  const verifiedOpenSourceCount = resources.filter(
    (r) => r.license_verification_status === 'verified_osi'
  ).length;
  const openContentCount = resources.filter(
    (r) => r.license_verification_status === 'verified_open_content'
  ).length;
  const restrictedCount = resources.filter(
    (r) => r.license_verification_status === 'verified_non_commercial_or_custom'
  ).length;
  const notVerifiedCount = resources.filter(
    (r) =>
      r.license_verification_status === 'unverified_no_license' ||
      r.license_verification_status === 'unverified_pending'
  ).length;

  return {
    totalResources: resources.length,
    verifiedOpenSourceCount,
    openContentCount,
    restrictedCount,
    notVerifiedCount,
    categoriesCount: categories.length,
    collectionsCount: collections.length,
    guidesCount: guides.length,
    learningPathsCount: learningPaths.length
  };
}
