-- ============================================================================
-- SARISA Robotics — Phase 4 Community Accounts, Bookmarks, Personal Collections
-- Migration: 002_community_and_discovery.sql
-- ============================================================================

-- Extend profiles with developer profile metadata
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS username TEXT UNIQUE CHECK (username IS NULL OR username ~ '^[a-z0-9-]{3,32}$'),
  ADD COLUMN IF NOT EXISTS headline TEXT CHECK (headline IS NULL OR char_length(headline) <= 140),
  ADD COLUMN IF NOT EXISTS bio TEXT CHECK (bio IS NULL OR char_length(bio) <= 1000),
  ADD COLUMN IF NOT EXISTS robotics_focus TEXT[] NOT NULL DEFAULT '{}',
  ADD COLUMN IF NOT EXISTS github_handle TEXT CHECK (github_handle IS NULL OR github_handle ~ '^[A-Za-z0-9-]{1,39}$'),
  ADD COLUMN IF NOT EXISTS website_url TEXT CHECK (website_url IS NULL OR website_url ~* '^https?://'),
  ADD COLUMN IF NOT EXISTS location TEXT,
  ADD COLUMN IF NOT EXISTS is_public BOOLEAN NOT NULL DEFAULT FALSE;

-- Public developer directory view (excludes email!)
CREATE OR REPLACE VIEW public.public_developer_profiles AS
SELECT
  p.id,
  p.username,
  p.display_name,
  p.avatar_url,
  p.headline,
  p.bio,
  p.robotics_focus,
  p.github_handle,
  p.website_url,
  p.location,
  p.created_at
FROM public.profiles p
WHERE p.is_public = TRUE AND p.username IS NOT NULL;

GRANT SELECT ON public.public_developer_profiles TO anon, authenticated;

-- Allow public reads on profiles only when is_public = TRUE (view preferred on client)
CREATE POLICY "Public reads opted-in developer profiles"
  ON public.profiles FOR SELECT
  USING (is_public = TRUE);

-- ----------------------------------------------------------------------------
-- Bookmarks (Personal Saved Resources)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.bookmarks (
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  resource_id UUID NOT NULL REFERENCES public.resources(id) ON DELETE CASCADE,
  notes TEXT CHECK (notes IS NULL OR char_length(notes) <= 500),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, resource_id)
);

CREATE INDEX IF NOT EXISTS idx_bookmarks_user ON public.bookmarks (user_id, created_at DESC);

ALTER TABLE public.bookmarks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users read own bookmarks"
  ON public.bookmarks FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users insert own bookmarks"
  ON public.bookmarks FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users update own bookmarks"
  ON public.bookmarks FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users delete own bookmarks"
  ON public.bookmarks FOR DELETE
  USING (auth.uid() = user_id);

-- ----------------------------------------------------------------------------
-- Personal Resource Collections
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.user_collections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  slug TEXT NOT NULL CHECK (slug ~ '^[a-z0-9-]+$'),
  title TEXT NOT NULL CHECK (char_length(title) BETWEEN 2 AND 120),
  description TEXT CHECK (description IS NULL OR char_length(description) <= 600),
  is_public BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, slug)
);

CREATE TABLE IF NOT EXISTS public.user_collection_items (
  collection_id UUID NOT NULL REFERENCES public.user_collections(id) ON DELETE CASCADE,
  resource_id UUID NOT NULL REFERENCES public.resources(id) ON DELETE CASCADE,
  position INTEGER NOT NULL DEFAULT 0,
  note TEXT CHECK (note IS NULL OR char_length(note) <= 300),
  PRIMARY KEY (collection_id, resource_id)
);

DROP TRIGGER IF EXISTS trg_user_collections_updated_at ON public.user_collections;
CREATE TRIGGER trg_user_collections_updated_at
  BEFORE UPDATE ON public.user_collections
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

ALTER TABLE public.user_collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_collection_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Owners or public read user_collections"
  ON public.user_collections FOR SELECT
  USING (auth.uid() = user_id OR is_public = TRUE);

CREATE POLICY "Owners insert user_collections"
  ON public.user_collections FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Owners update user_collections"
  ON public.user_collections FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Owners delete user_collections"
  ON public.user_collections FOR DELETE
  USING (auth.uid() = user_id);

CREATE POLICY "Read items of visible user_collections"
  ON public.user_collection_items FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.user_collections uc
      WHERE uc.id = collection_id AND (uc.user_id = auth.uid() OR uc.is_public = TRUE)
    )
  );

CREATE POLICY "Owners manage user_collection_items"
  ON public.user_collection_items FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.user_collections uc
      WHERE uc.id = collection_id AND uc.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.user_collections uc
      WHERE uc.id = collection_id AND uc.user_id = auth.uid()
    )
  );

-- ----------------------------------------------------------------------------
-- Track Authenticated Community Contributions
-- ----------------------------------------------------------------------------
ALTER TABLE public.submissions
  ADD COLUMN IF NOT EXISTS submitter_user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS idx_submissions_submitter_user ON public.submissions (submitter_user_id, created_at DESC);

CREATE POLICY "Authenticated users read own submissions"
  ON public.submissions FOR SELECT
  USING (auth.uid() IS NOT NULL AND auth.uid() = submitter_user_id);
