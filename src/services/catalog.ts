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

function mapDbResource(row: DbResourceRow): RoboticsResource {
  const categories = (row.resource_categories || [])
    .map((rc) => rc.categories?.slug)
    .filter((s): s is string => Boolean(s));
  const tags = (row.resource_tags || [])
    .map((rt) => rt.tags?.slug)
    .filter((s): s is string => Boolean(s));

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

export async function getPublishedResources(): Promise<RoboticsResource[]> {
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

    return (data as DbResourceRow[]).map(mapDbResource);
  } catch {
    return VERIFIED_RESOURCES.filter((r) => r.publication_status === 'published');
  }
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
    return data as CategoryRecord[];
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

    return data.map((row: Record<string, unknown>) => {
      const items = ((row.collection_resources as Array<{
        position: number;
        curator_note?: string | null;
        resources?: { slug?: string } | null;
      }>) || []).sort((a, b) => a.position - b.position);

      const curator_notes: Record<string, string> = {};
      const resource_slugs: string[] = [];
      for (const item of items) {
        const s = item.resources?.slug;
        if (s) {
          resource_slugs.push(s);
          if (item.curator_note) curator_notes[s] = item.curator_note;
        }
      }

      return {
        id: row.id as string,
        slug: row.slug as string,
        title: row.title as string,
        subtitle: row.subtitle as string,
        editorial_intro: row.editorial_intro as string,
        target_audience: row.target_audience as string,
        featured: Boolean(row.featured),
        publication_status: row.publication_status as CuratedCollection['publication_status'],
        resource_slugs,
        curator_notes,
        created_at: row.created_at as string,
        updated_at: row.updated_at as string
      };
    });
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
  return {
    totalResources: resources.length,
    verifiedOpenSourceCount: resources.filter(
      (r) => r.license_verification_status === 'verified_osi'
    ).length,
    categoriesCount: categories.length,
    collectionsCount: collections.length,
    guidesCount: guides.length,
    learningPathsCount: learningPaths.length
  };
}
