import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';
import { slugify, validateResourceInput } from '../lib/validation';
import type {
  AdminRole,
  CategoryRecord,
  CuratedCollection,
  PublicationStatus,
  ResourceSubmission,
  RoboticsResource,
  SubmissionStatus,
  TagRecord
} from '../types/robotics';

export interface AdminSession {
  userId: string;
  email: string;
  role: AdminRole;
  accessToken: string;
}

export interface AdminDashboardStats {
  totalResources: number;
  publishedCount: number;
  draftCount: number;
  archivedCount: number;
  pendingSubmissions: number;
  unverifiedLicenses: number;
  staleVerifications: number;
  collectionsCount: number;
  categoriesCount: number;
}

export interface AdminDashboardPayload {
  stats: AdminDashboardStats;
  resources: RoboticsResource[];
  submissions: ResourceSubmission[];
  categories: CategoryRecord[];
  tags: TagRecord[];
  collections: CuratedCollection[];
}

export async function getCurrentAdminSession(): Promise<{
  session: AdminSession | null;
  configured: boolean;
  unauthorizedEmail?: string;
}> {
  const configured = isSupabaseConfigured();
  const supabase = getSupabaseClient();
  if (!configured || !supabase) {
    return { session: null, configured: false };
  }

  const { data: authData } = await supabase.auth.getSession();
  const current = authData.session;
  if (!current?.user) {
    return { session: null, configured: true };
  }

  const { data: roleRow, error } = await supabase
    .from('admin_roles')
    .select('role')
    .eq('user_id', current.user.id)
    .maybeSingle();

  if (error || !roleRow) {
    return {
      session: null,
      configured: true,
      unauthorizedEmail: current.user.email || 'signed-in user'
    };
  }

  return {
    configured: true,
    session: {
      userId: current.user.id,
      email: current.user.email || '',
      role: roleRow.role as AdminRole,
      accessToken: current.access_token
    }
  };
}

export async function signInAdmin(email: string, password: string): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: 'Supabase environment variables are not configured.' };
  }
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function sendAdminMagicLink(email: string): Promise<{ ok: boolean; message: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, message: 'Supabase environment variables are not configured.' };
  }
  const redirectTo =
    typeof window !== 'undefined' ? `${window.location.origin}/admin` : undefined;
  const { error } = await supabase.auth.signInWithOtp({
    email: email.trim(),
    options: { emailRedirectTo: redirectTo, shouldCreateUser: false }
  });
  return error
    ? { ok: false, message: error.message }
    : { ok: true, message: `Check ${email} for your one-click admin sign-in link.` };
}

export async function signOutAdmin(): Promise<void> {
  const supabase = getSupabaseClient();
  if (supabase) await supabase.auth.signOut();
}

export async function fetchAdminDashboardData(): Promise<AdminDashboardPayload> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    throw new Error('Supabase is not configured.');
  }

  const [resResult, subResult, catResult, tagResult, colResult] = await Promise.all([
    supabase
      .from('resources')
      .select('*, resource_categories(categories(slug)), resource_tags(tags(slug))')
      .order('updated_at', { ascending: false }),
    supabase.from('submissions').select('*').order('created_at', { ascending: false }),
    supabase.from('categories').select('*').order('sort_order', { ascending: true }),
    supabase.from('tags').select('*').order('name', { ascending: true }),
    supabase
      .from('collections')
      .select('*, collection_resources(position, resources(slug))')
      .order('updated_at', { ascending: false })
  ]);

  if (resResult.error) throw new Error(resResult.error.message);

  const resources: RoboticsResource[] = (resResult.data || []).map((row: Record<string, unknown>) => ({
    ...(row as unknown as RoboticsResource),
    categories: ((row.resource_categories as Array<{ categories?: { slug?: string } }>) || [])
      .map((x) => x.categories?.slug)
      .filter((x): x is string => Boolean(x)),
    tags: ((row.resource_tags as Array<{ tags?: { slug?: string } }>) || [])
      .map((x) => x.tags?.slug)
      .filter((x): x is string => Boolean(x))
  }));

  const submissions = (subResult.data || []) as ResourceSubmission[];
  const categories = (catResult.data || []) as CategoryRecord[];
  const tags = (tagResult.data || []) as TagRecord[];
  const collections: CuratedCollection[] = (colResult.data || []).map((row: Record<string, unknown>) => ({
    id: row.id as string,
    slug: row.slug as string,
    title: row.title as string,
    subtitle: row.subtitle as string,
    editorial_intro: row.editorial_intro as string,
    target_audience: row.target_audience as string,
    featured: Boolean(row.featured),
    publication_status: row.publication_status as PublicationStatus,
    resource_slugs: ((row.collection_resources as Array<{ position: number; resources?: { slug?: string } }>) || [])
      .sort((a, b) => a.position - b.position)
      .map((x) => x.resources?.slug)
      .filter((x): x is string => Boolean(x)),
    created_at: row.created_at as string,
    updated_at: row.updated_at as string
  }));

  const staleThresholdMs = Date.now() - 90 * 24 * 60 * 60 * 1000;

  const stats: AdminDashboardStats = {
    totalResources: resources.length,
    publishedCount: resources.filter((r) => r.publication_status === 'published').length,
    draftCount: resources.filter((r) => r.publication_status === 'draft' || r.publication_status === 'pending_review').length,
    archivedCount: resources.filter((r) => r.publication_status === 'archived').length,
    pendingSubmissions: submissions.filter((s) => s.review_status === 'pending').length,
    unverifiedLicenses: resources.filter(
      (r) =>
        r.license_verification_status === 'unverified_no_license' ||
        r.license_verification_status === 'unverified_pending'
    ).length,
    staleVerifications: resources.filter(
      (r) => !r.last_verified_at || new Date(r.last_verified_at).getTime() < staleThresholdMs
    ).length,
    collectionsCount: collections.length,
    categoriesCount: categories.length
  };

  return { stats, resources, submissions, categories, tags, collections };
}

export async function saveResourceRecord(
  input: Partial<RoboticsResource>,
  userId: string
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) return { ok: false, error: 'Supabase not configured.' };

  const validation = validateResourceInput(input);
  if (!validation.valid) {
    return { ok: false, error: Object.values(validation.errors).join(' ') };
  }

  const cleanSlug = input.slug?.trim() || slugify(input.title || '');
  const dbRecord = {
    title: input.title!.trim(),
    slug: cleanSlug,
    short_description: input.short_description!.trim(),
    full_description: input.full_description!.trim(),
    what_it_does: input.what_it_does?.trim() || null,
    main_features: input.main_features || [],
    resource_type: input.resource_type,
    primary_domain: input.primary_domain,
    secondary_domains: input.secondary_domains || [],
    source_url: input.source_url!.trim(),
    github_url: input.github_url?.trim() || null,
    github_owner: input.github_owner?.trim() || null,
    github_repo: input.github_repo?.trim() || null,
    documentation_url: input.documentation_url?.trim() || null,
    demo_url: input.demo_url?.trim() || null,
    programming_languages: input.programming_languages || [],
    frameworks: input.frameworks || [],
    dependencies: input.dependencies || [],
    supported_ros_distributions: input.supported_ros_distributions || [],
    simulators: input.simulators || [],
    supported_platforms: input.supported_platforms || [],
    supported_operating_systems: input.supported_operating_systems || [],
    hardware_requirements: input.hardware_requirements || [],
    installation_notes: input.installation_notes?.trim() || null,
    difficulty_level: input.difficulty_level || 'intermediate',
    license_name: input.license_name?.trim() || null,
    license_spdx: input.license_spdx?.trim() || null,
    license_url: input.license_url?.trim() || null,
    license_verification_status: input.license_verification_status || 'unverified_pending',
    license_notes: input.license_notes?.trim() || null,
    repository_stars: input.repository_stars ?? null,
    repository_forks: input.repository_forks ?? null,
    repository_open_issues: input.repository_open_issues ?? null,
    latest_repository_update: input.latest_repository_update || null,
    maintenance_status: input.maintenance_status || 'unknown',
    metadata_checked_at: input.metadata_checked_at || new Date().toISOString(),
    last_verified_at: input.last_verified_at || new Date().toISOString(),
    publication_status: input.publication_status || 'draft',
    featured: Boolean(input.featured),
    updated_by: userId
  };

  let resourceId = input.id;
  if (resourceId) {
    const { error } = await supabase.from('resources').update(dbRecord).eq('id', resourceId);
    if (error) return { ok: false, error: error.message };
  } else {
    const { data, error } = await supabase
      .from('resources')
      .insert({ ...dbRecord, created_by: userId })
      .select('id')
      .single();
    if (error || !data) return { ok: false, error: error?.message || 'Insert failed.' };
    resourceId = data.id;
  }

  // Sync categories & tags if specified
  if (resourceId && input.categories) {
    await supabase.from('resource_categories').delete().eq('resource_id', resourceId);
    if (input.categories.length > 0) {
      const { data: catRows } = await supabase
        .from('categories')
        .select('id, slug')
        .in('slug', input.categories);
      if (catRows && catRows.length > 0) {
        await supabase.from('resource_categories').insert(
          catRows.map((c) => ({ resource_id: resourceId, category_id: c.id }))
        );
      }
    }
  }

  if (resourceId && input.tags) {
    await supabase.from('resource_tags').delete().eq('resource_id', resourceId);
    for (const tagName of input.tags) {
      const tagSlug = slugify(tagName);
      if (!tagSlug) continue;
      const { data: existingTag } = await supabase
        .from('tags')
        .select('id')
        .eq('slug', tagSlug)
        .maybeSingle();
      let tagId = existingTag?.id;
      if (!tagId) {
        const { data: newTag } = await supabase
          .from('tags')
          .insert({ slug: tagSlug, name: tagName.trim() })
          .select('id')
          .maybeSingle();
        tagId = newTag?.id;
      }
      if (tagId) {
        await supabase.from('resource_tags').insert({ resource_id: resourceId, tag_id: tagId });
      }
    }
  }

  return { ok: true };
}

export async function updateResourceStatus(
  id: string,
  publication_status: PublicationStatus
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) return { ok: false, error: 'Supabase not configured.' };
  const { error } = await supabase
    .from('resources')
    .update({ publication_status })
    .eq('id', id);
  return error ? { ok: false, error: error.message } : { ok: true };
}

export async function deleteResourceRecord(id: string): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) return { ok: false, error: 'Supabase not configured.' };
  const { error } = await supabase.from('resources').delete().eq('id', id);
  return error ? { ok: false, error: error.message } : { ok: true };
}

export async function moderateSubmissionRecord(
  submission: ResourceSubmission,
  review_status: SubmissionStatus,
  reviewerNotes: string,
  reviewerId: string,
  createDraft = false
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase || !submission.id) return { ok: false, error: 'Invalid submission.' };

  let createdResourceId: string | null = null;
  if (review_status === 'approved' && createDraft) {
    const slug = slugify(submission.resource_name);
    const { data, error: insertErr } = await supabase
      .from('resources')
      .insert({
        title: submission.resource_name,
        slug: `${slug}-${Date.now().toString().slice(-4)}`,
        short_description: submission.description.slice(0, 300),
        full_description: submission.description,
        resource_type: submission.resource_type,
        primary_domain: submission.primary_domain,
        source_url: submission.resource_url,
        github_url: submission.github_url,
        documentation_url: submission.documentation_url,
        publication_status: 'draft',
        license_verification_status: 'unverified_pending',
        created_by: reviewerId,
        updated_by: reviewerId
      })
      .select('id')
      .single();

    if (insertErr) return { ok: false, error: insertErr.message };
    createdResourceId = data?.id ?? null;
  }

  const { error } = await supabase
    .from('submissions')
    .update({
      review_status,
      reviewer_notes: reviewerNotes.trim() || null,
      reviewer_id: reviewerId,
      reviewed_at: new Date().toISOString(),
      created_resource_id: createdResourceId
    })
    .eq('id', submission.id);

  return error ? { ok: false, error: error.message } : { ok: true };
}

export async function saveCategoryRecord(
  cat: Partial<CategoryRecord>
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) return { ok: false, error: 'Supabase not configured.' };
  if (!cat.name || !cat.description) return { ok: false, error: 'Name and description required.' };
  const slug = cat.slug?.trim() || slugify(cat.name);
  if (cat.id) {
    const { error } = await supabase
      .from('categories')
      .update({ name: cat.name, slug, description: cat.description, icon: cat.icon || 'cpu', sort_order: cat.sort_order ?? 0 })
      .eq('id', cat.id);
    return error ? { ok: false, error: error.message } : { ok: true };
  }
  const { error } = await supabase
    .from('categories')
    .insert({ name: cat.name, slug, description: cat.description, icon: cat.icon || 'cpu', sort_order: cat.sort_order ?? 0 });
  return error ? { ok: false, error: error.message } : { ok: true };
}

export async function saveTagRecord(name: string): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) return { ok: false, error: 'Supabase not configured.' };
  const slug = slugify(name);
  if (!slug) return { ok: false, error: 'Tag name required.' };
  const { error } = await supabase.from('tags').upsert({ slug, name: name.trim() }, { onConflict: 'slug' });
  return error ? { ok: false, error: error.message } : { ok: true };
}

export async function deleteTagRecord(id: string): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) return { ok: false, error: 'Supabase not configured.' };
  const { error } = await supabase.from('tags').delete().eq('id', id);
  return error ? { ok: false, error: error.message } : { ok: true };
}

export async function saveCollectionRecord(
  col: Partial<CuratedCollection>
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) return { ok: false, error: 'Supabase not configured.' };
  if (!col.title || !col.editorial_intro) {
    return { ok: false, error: 'Title and editorial introduction are required.' };
  }
  const slug = col.slug?.trim() || slugify(col.title);
  const payload = {
    title: col.title.trim(),
    slug,
    subtitle: col.subtitle?.trim() || col.title.trim(),
    editorial_intro: col.editorial_intro.trim(),
    target_audience: col.target_audience?.trim() || 'Robotics engineers and students',
    featured: Boolean(col.featured),
    publication_status: col.publication_status || 'draft'
  };

  let collectionId = col.id;
  if (collectionId) {
    const { error } = await supabase.from('collections').update(payload).eq('id', collectionId);
    if (error) return { ok: false, error: error.message };
  } else {
    const { data, error } = await supabase.from('collections').insert(payload).select('id').single();
    if (error || !data) return { ok: false, error: error?.message || 'Insert failed.' };
    collectionId = data.id;
  }

  if (collectionId && col.resource_slugs) {
    await supabase.from('collection_resources').delete().eq('collection_id', collectionId);
    if (col.resource_slugs.length > 0) {
      const { data: resRows } = await supabase
        .from('resources')
        .select('id, slug')
        .in('slug', col.resource_slugs);
      if (resRows && resRows.length > 0) {
        const slugToId = new Map(resRows.map((r) => [r.slug, r.id]));
        const links = col.resource_slugs
          .map((s, idx) => {
            const rid = slugToId.get(s);
            return rid ? { collection_id: collectionId, resource_id: rid, position: idx } : null;
          })
          .filter((x): x is { collection_id: string; resource_id: string; position: number } => x !== null);
        if (links.length > 0) {
          await supabase.from('collection_resources').insert(links);
        }
      }
    }
  }

  return { ok: true };
}
