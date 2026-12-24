import { getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';
import { isValidHttpUrl, slugify } from '../lib/validation';
import type {
  BookmarkEntry,
  DeveloperProfile,
  PersonalCollection,
  ResourceSubmission
} from '../types/robotics';

const LOCAL_BOOKMARKS_KEY = 'sarisa_local_bookmarks_v1';
const LOCAL_COLLECTIONS_KEY = 'sarisa_local_collections_v1';

function readLocalJson<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocalJson<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors
  }
}

export async function getCommunitySession(): Promise<{
  configured: boolean;
  userId: string | null;
  email: string | null;
}> {
  const configured = isSupabaseConfigured();
  const supabase = getSupabaseClient();
  if (!configured || !supabase) {
    return { configured: false, userId: null, email: null };
  }
  const { data } = await supabase.auth.getSession();
  const user = data.session?.user;
  return {
    configured: true,
    userId: user?.id ?? null,
    email: user?.email ?? null
  };
}

export async function signUpCommunityUser(
  email: string,
  password: string,
  displayName: string
): Promise<{ ok: boolean; message: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) return { ok: false, message: 'Supabase is not configured.' };
  const { error } = await supabase.auth.signUp({
    email: email.trim(),
    password,
    options: { data: { full_name: displayName.trim() } }
  });
  if (error) return { ok: false, message: error.message };
  return {
    ok: true,
    message: 'Account created! Check your email for confirmation if required by your Supabase Auth settings.'
  };
}

export async function signInCommunityUser(
  email: string,
  password: string
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) return { ok: false, error: 'Supabase is not configured.' };
  const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
  return error ? { ok: false, error: error.message } : { ok: true };
}

export async function signOutCommunityUser(): Promise<void> {
  const supabase = getSupabaseClient();
  if (supabase) await supabase.auth.signOut();
}

export async function loadBookmarks(userId: string | null): Promise<BookmarkEntry[]> {
  const supabase = getSupabaseClient();
  if (supabase && userId) {
    const { data, error } = await supabase
      .from('bookmarks')
      .select('resource_id, notes, created_at, resources(slug)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (!error && data) {
      return data
        .map((row: Record<string, unknown>): BookmarkEntry | null => {
          const slug = (row.resources as { slug?: string } | null)?.slug;
          if (!slug) return null;
          return {
            resourceSlug: slug,
            resourceId: row.resource_id as string,
            notes: (row.notes as string) || undefined,
            savedAt: row.created_at as string,
            storage: 'cloud'
          };
        })
        .filter((x): x is BookmarkEntry => x !== null);
    }
  }
  return readLocalJson<BookmarkEntry[]>(LOCAL_BOOKMARKS_KEY, []);
}

export async function toggleBookmark(
  resourceSlug: string,
  notes?: string
): Promise<{ bookmarked: boolean; storage: 'cloud' | 'local'; bookmarks: BookmarkEntry[] }> {
  const session = await getCommunitySession();
  const supabase = getSupabaseClient();

  if (supabase && session.userId) {
    const { data: resRow } = await supabase
      .from('resources')
      .select('id')
      .eq('slug', resourceSlug)
      .maybeSingle();

    if (resRow?.id) {
      const { data: existing } = await supabase
        .from('bookmarks')
        .select('resource_id')
        .eq('user_id', session.userId)
        .eq('resource_id', resRow.id)
        .maybeSingle();

      if (existing) {
        await supabase
          .from('bookmarks')
          .delete()
          .eq('user_id', session.userId)
          .eq('resource_id', resRow.id);
        return {
          bookmarked: false,
          storage: 'cloud',
          bookmarks: await loadBookmarks(session.userId)
        };
      }

      await supabase.from('bookmarks').insert({
        user_id: session.userId,
        resource_id: resRow.id,
        notes: notes?.trim() || null
      });
      return {
        bookmarked: true,
        storage: 'cloud',
        bookmarks: await loadBookmarks(session.userId)
      };
    }
  }

  // Honest browser-local bookmark storage when not signed into Supabase
  const current = readLocalJson<BookmarkEntry[]>(LOCAL_BOOKMARKS_KEY, []);
  const exists = current.some((b) => b.resourceSlug === resourceSlug);
  const next = exists
    ? current.filter((b) => b.resourceSlug !== resourceSlug)
    : [
        {
          resourceSlug,
          notes: notes?.trim() || undefined,
          savedAt: new Date().toISOString(),
          storage: 'local' as const
        },
        ...current
      ];
  writeLocalJson(LOCAL_BOOKMARKS_KEY, next);
  return { bookmarked: !exists, storage: 'local', bookmarks: next };
}

export async function loadPersonalCollections(userId: string | null): Promise<PersonalCollection[]> {
  const supabase = getSupabaseClient();
  if (supabase && userId) {
    const { data, error } = await supabase
      .from('user_collections')
      .select('*, user_collection_items(position, resources(slug))')
      .eq('user_id', userId)
      .order('updated_at', { ascending: false });

    if (!error && data) {
      return data.map((row: Record<string, unknown>) => ({
        id: row.id as string,
        slug: row.slug as string,
        title: row.title as string,
        description: (row.description as string) || '',
        is_public: Boolean(row.is_public),
        resource_slugs: (
          (row.user_collection_items as Array<{ position: number; resources?: { slug?: string } }>) || []
        )
          .sort((a, b) => a.position - b.position)
          .map((x) => x.resources?.slug)
          .filter((x): x is string => Boolean(x)),
        storage: 'cloud' as const,
        updated_at: row.updated_at as string
      }));
    }
  }
  return readLocalJson<PersonalCollection[]>(LOCAL_COLLECTIONS_KEY, []);
}

export async function savePersonalCollection(
  input: { id?: string; title: string; description: string; is_public: boolean; resource_slugs: string[] },
  userId: string | null
): Promise<{ ok: boolean; collections: PersonalCollection[]; error?: string }> {
  const cleanTitle = input.title.trim();
  if (cleanTitle.length < 2) {
    return { ok: false, collections: await loadPersonalCollections(userId), error: 'Collection title must be at least 2 characters.' };
  }
  const slug = slugify(cleanTitle);

  const supabase = getSupabaseClient();
  if (supabase && userId) {
    let colId = input.id;
    if (colId) {
      const { error } = await supabase
        .from('user_collections')
        .update({ title: cleanTitle, slug, description: input.description.trim(), is_public: input.is_public })
        .eq('id', colId)
        .eq('user_id', userId);
      if (error) return { ok: false, collections: await loadPersonalCollections(userId), error: error.message };
    } else {
      const { data, error } = await supabase
        .from('user_collections')
        .insert({
          user_id: userId,
          title: cleanTitle,
          slug: `${slug}-${Date.now().toString().slice(-4)}`,
          description: input.description.trim(),
          is_public: input.is_public
        })
        .select('id')
        .single();
      if (error || !data) {
        return { ok: false, collections: await loadPersonalCollections(userId), error: error?.message || 'Insert failed' };
      }
      colId = data.id;
    }

    if (colId) {
      await supabase.from('user_collection_items').delete().eq('collection_id', colId);
      if (input.resource_slugs.length > 0) {
        const { data: resRows } = await supabase
          .from('resources')
          .select('id, slug')
          .in('slug', input.resource_slugs);
        if (resRows && resRows.length > 0) {
          const slugToId = new Map(resRows.map((r) => [r.slug, r.id]));
          const items = input.resource_slugs
            .map((s, idx) => {
              const rid = slugToId.get(s);
              return rid ? { collection_id: colId, resource_id: rid, position: idx } : null;
            })
            .filter((x): x is { collection_id: string; resource_id: string; position: number } => x !== null);
          if (items.length > 0) await supabase.from('user_collection_items').insert(items);
        }
      }
    }

    return { ok: true, collections: await loadPersonalCollections(userId) };
  }

  // Local browser collection scratchpad
  const current = readLocalJson<PersonalCollection[]>(LOCAL_COLLECTIONS_KEY, []);
  const now = new Date().toISOString();
  const next: PersonalCollection[] = input.id
    ? current.map((c) =>
        c.id === input.id
          ? { ...c, title: cleanTitle, slug, description: input.description.trim(), is_public: false, resource_slugs: input.resource_slugs, updated_at: now }
          : c
      )
    : [
        {
          id: `local-${Date.now()}`,
          slug,
          title: cleanTitle,
          description: input.description.trim(),
          is_public: false,
          resource_slugs: input.resource_slugs,
          storage: 'local',
          updated_at: now
        },
        ...current
      ];
  writeLocalJson(LOCAL_COLLECTIONS_KEY, next);
  return { ok: true, collections: next };
}

export async function deletePersonalCollection(
  collectionId: string,
  userId: string | null
): Promise<PersonalCollection[]> {
  const supabase = getSupabaseClient();
  if (supabase && userId) {
    await supabase.from('user_collections').delete().eq('id', collectionId).eq('user_id', userId);
    return loadPersonalCollections(userId);
  }
  const current = readLocalJson<PersonalCollection[]>(LOCAL_COLLECTIONS_KEY, []);
  const next = current.filter((c) => c.id !== collectionId);
  writeLocalJson(LOCAL_COLLECTIONS_KEY, next);
  return next;
}

export async function loadMyProfile(userId: string): Promise<DeveloperProfile | null> {
  const supabase = getSupabaseClient();
  if (!supabase) return null;
  const { data } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle();
  return (data as DeveloperProfile) || null;
}

export async function saveMyProfile(
  userId: string,
  profile: Partial<DeveloperProfile>
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) return { ok: false, error: 'Supabase not configured.' };
  if (profile.username && !/^[a-z0-9-]{3,32}$/.test(profile.username)) {
    return { ok: false, error: 'Username must be 3–32 lowercase alphanumeric/hyphen characters.' };
  }
  if (profile.website_url && !isValidHttpUrl(profile.website_url)) {
    return { ok: false, error: 'Website URL must start with http:// or https://.' };
  }
  const { error } = await supabase
    .from('profiles')
    .update({
      username: profile.username?.trim() || null,
      display_name: profile.display_name?.trim() || null,
      headline: profile.headline?.trim() || null,
      bio: profile.bio?.trim() || null,
      robotics_focus: profile.robotics_focus || [],
      github_handle: profile.github_handle?.trim() || null,
      website_url: profile.website_url?.trim() || null,
      location: profile.location?.trim() || null,
      is_public: Boolean(profile.is_public)
    })
    .eq('id', userId);
  return error ? { ok: false, error: error.message } : { ok: true };
}

export async function loadMySubmissions(userId: string): Promise<ResourceSubmission[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return [];
  const { data } = await supabase
    .from('submissions')
    .select('*')
    .eq('submitter_user_id', userId)
    .order('created_at', { ascending: false });
  return (data as ResourceSubmission[]) || [];
}

export async function loadPublicCommunityProfiles(): Promise<DeveloperProfile[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return [];
  const { data } = await supabase
    .from('public_developer_profiles')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(24);
  return (data as DeveloperProfile[]) || [];
}
