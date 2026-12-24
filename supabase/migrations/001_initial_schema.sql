-- ============================================================================
-- SARISA Robotics — Normalized PostgreSQL Schema & Row Level Security (RLS)
-- Migration: 001_initial_schema.sql
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ----------------------------------------------------------------------------
-- Enums
-- ----------------------------------------------------------------------------
DO $$ BEGIN
  CREATE TYPE public.resource_type_enum AS ENUM (
    'project',
    'software',
    'framework',
    'library',
    'simulator',
    'hardware',
    'sensor',
    'dataset',
    'research_paper',
    'tutorial',
    'course',
    'documentation',
    'engineering_tool'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.robotics_domain_enum AS ENUM (
    'mobile_robotics',
    'autonomous_ground_vehicles',
    'manipulators',
    'humanoids',
    'aerial_robotics',
    'swarm_robotics',
    'underwater_robotics',
    'agricultural_robotics',
    'industrial_robotics',
    'space_robotics',
    'simulation',
    'ai_perception',
    'hardware_sensors',
    'datasets_research',
    'learning_guides',
    'middleware'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.difficulty_level_enum AS ENUM (
    'beginner',
    'intermediate',
    'advanced',
    'research'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.publication_status_enum AS ENUM (
    'draft',
    'pending_review',
    'published',
    'archived'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.license_verification_enum AS ENUM (
    'verified_osi',
    'verified_non_commercial_or_custom',
    'unverified_no_license',
    'unverified_pending'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.maintenance_status_enum AS ENUM (
    'active',
    'maintained',
    'archived',
    'unknown'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.submission_status_enum AS ENUM (
    'pending',
    'approved',
    'rejected',
    'needs_info'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

DO $$ BEGIN
  CREATE TYPE public.admin_role_enum AS ENUM (
    'super_admin',
    'editor',
    'moderator'
  );
EXCEPTION WHEN duplicate_object THEN NULL; END $$;

-- ----------------------------------------------------------------------------
-- Utility trigger function for updated_at
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- ----------------------------------------------------------------------------
-- Profiles & Admin Roles
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  display_name TEXT,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.admin_roles (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.admin_role_enum NOT NULL DEFAULT 'editor',
  granted_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Automatically provision a profile on user signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, email, display_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data ->> 'full_name', split_part(COALESCE(NEW.email, ''), '@', 1))
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Role helpers
CREATE OR REPLACE FUNCTION public.is_admin(uid UUID DEFAULT auth.uid())
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_roles
    WHERE user_id = uid
  );
$$;

CREATE OR REPLACE FUNCTION public.is_super_admin(uid UUID DEFAULT auth.uid())
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.admin_roles
    WHERE user_id = uid AND role = 'super_admin'
  );
$$;

-- ----------------------------------------------------------------------------
-- Categories & Tags
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]+$'),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL DEFAULT 'cpu',
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]+$'),
  name TEXT NOT NULL UNIQUE,
  category_hint TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- Resources (Core Discovery Catalogue)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.resources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL CHECK (char_length(title) BETWEEN 2 AND 180),
  slug TEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]+$'),
  short_description TEXT NOT NULL CHECK (char_length(short_description) BETWEEN 10 AND 400),
  full_description TEXT NOT NULL,
  what_it_does TEXT,
  main_features TEXT[] NOT NULL DEFAULT '{}',
  resource_type public.resource_type_enum NOT NULL,
  primary_domain public.robotics_domain_enum NOT NULL,
  secondary_domains public.robotics_domain_enum[] NOT NULL DEFAULT '{}',
  source_url TEXT NOT NULL CHECK (source_url ~* '^https?://'),
  github_url TEXT CHECK (github_url IS NULL OR github_url ~* '^https://github\.com/'),
  github_owner TEXT,
  github_repo TEXT,
  documentation_url TEXT CHECK (documentation_url IS NULL OR documentation_url ~* '^https?://'),
  demo_url TEXT CHECK (demo_url IS NULL OR demo_url ~* '^https?://'),
  programming_languages TEXT[] NOT NULL DEFAULT '{}',
  frameworks TEXT[] NOT NULL DEFAULT '{}',
  dependencies TEXT[] NOT NULL DEFAULT '{}',
  supported_ros_distributions TEXT[] NOT NULL DEFAULT '{}',
  simulators TEXT[] NOT NULL DEFAULT '{}',
  supported_platforms TEXT[] NOT NULL DEFAULT '{}',
  supported_operating_systems TEXT[] NOT NULL DEFAULT '{}',
  hardware_requirements TEXT[] NOT NULL DEFAULT '{}',
  installation_notes TEXT,
  difficulty_level public.difficulty_level_enum NOT NULL DEFAULT 'intermediate',
  license_name TEXT,
  license_spdx TEXT,
  license_url TEXT CHECK (license_url IS NULL OR license_url ~* '^https?://'),
  license_verification_status public.license_verification_enum NOT NULL DEFAULT 'unverified_pending',
  license_notes TEXT,
  repository_stars INTEGER CHECK (repository_stars IS NULL OR repository_stars >= 0),
  repository_forks INTEGER CHECK (repository_forks IS NULL OR repository_forks >= 0),
  repository_open_issues INTEGER CHECK (repository_open_issues IS NULL OR repository_open_issues >= 0),
  latest_repository_update TIMESTAMPTZ,
  maintenance_status public.maintenance_status_enum NOT NULL DEFAULT 'unknown',
  metadata_checked_at TIMESTAMPTZ,
  last_verified_at TIMESTAMPTZ,
  publication_status public.publication_status_enum NOT NULL DEFAULT 'draft',
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  created_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  updated_by UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.resource_categories (
  resource_id UUID NOT NULL REFERENCES public.resources(id) ON DELETE CASCADE,
  category_id UUID NOT NULL REFERENCES public.categories(id) ON DELETE CASCADE,
  PRIMARY KEY (resource_id, category_id)
);

CREATE TABLE IF NOT EXISTS public.resource_tags (
  resource_id UUID NOT NULL REFERENCES public.resources(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES public.tags(id) ON DELETE CASCADE,
  PRIMARY KEY (resource_id, tag_id)
);

-- ----------------------------------------------------------------------------
-- Curated Collections
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.collections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]+$'),
  title TEXT NOT NULL,
  subtitle TEXT NOT NULL,
  editorial_intro TEXT NOT NULL,
  target_audience TEXT NOT NULL,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  publication_status public.publication_status_enum NOT NULL DEFAULT 'draft',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.collection_resources (
  collection_id UUID NOT NULL REFERENCES public.collections(id) ON DELETE CASCADE,
  resource_id UUID NOT NULL REFERENCES public.resources(id) ON DELETE CASCADE,
  position INTEGER NOT NULL DEFAULT 0,
  curator_note TEXT,
  PRIMARY KEY (collection_id, resource_id)
);

-- ----------------------------------------------------------------------------
-- Learning Paths & Engineering Guides
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.learning_paths (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]+$'),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  target_audience TEXT NOT NULL,
  difficulty_level public.difficulty_level_enum NOT NULL DEFAULT 'beginner',
  estimated_hours INTEGER NOT NULL DEFAULT 8 CHECK (estimated_hours > 0),
  outcomes TEXT[] NOT NULL DEFAULT '{}',
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  publication_status public.publication_status_enum NOT NULL DEFAULT 'draft',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.guides (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE CHECK (slug ~ '^[a-z0-9-]+$'),
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  content_markdown TEXT NOT NULL,
  domain public.robotics_domain_enum NOT NULL,
  difficulty_level public.difficulty_level_enum NOT NULL DEFAULT 'beginner',
  estimated_minutes INTEGER NOT NULL DEFAULT 20 CHECK (estimated_minutes > 0),
  learning_path_id UUID REFERENCES public.learning_paths(id) ON DELETE SET NULL,
  step_order INTEGER NOT NULL DEFAULT 0,
  prerequisites TEXT[] NOT NULL DEFAULT '{}',
  related_resource_slugs TEXT[] NOT NULL DEFAULT '{}',
  publication_status public.publication_status_enum NOT NULL DEFAULT 'draft',
  last_verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- Community Resource Submissions (Moderated Queue)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  resource_name TEXT NOT NULL CHECK (char_length(resource_name) BETWEEN 2 AND 180),
  resource_url TEXT NOT NULL CHECK (resource_url ~* '^https?://'),
  github_url TEXT CHECK (github_url IS NULL OR github_url ~* '^https://github\.com/'),
  resource_type public.resource_type_enum NOT NULL,
  primary_domain public.robotics_domain_enum NOT NULL,
  description TEXT NOT NULL CHECK (char_length(description) BETWEEN 20 AND 2000),
  documentation_url TEXT CHECK (documentation_url IS NULL OR documentation_url ~* '^https?://'),
  suggested_tags TEXT[] NOT NULL DEFAULT '{}',
  submitter_name TEXT NOT NULL CHECK (char_length(submitter_name) BETWEEN 2 AND 120),
  submitter_email TEXT NOT NULL CHECK (submitter_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  submitter_affiliation TEXT,
  submitter_notes TEXT,
  review_status public.submission_status_enum NOT NULL DEFAULT 'pending',
  reviewer_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  reviewer_notes TEXT,
  created_resource_id UUID REFERENCES public.resources(id) ON DELETE SET NULL,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- Server-Side GitHub Cache & Rate Limiting
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.github_cache (
  repo_full_name TEXT PRIMARY KEY,
  payload JSONB NOT NULL,
  etag TEXT,
  fetched_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL DEFAULT (NOW() + INTERVAL '6 hours')
);

CREATE TABLE IF NOT EXISTS public.submission_rate_limits (
  ip_hash TEXT NOT NULL,
  window_start TIMESTAMPTZ NOT NULL,
  request_count INTEGER NOT NULL DEFAULT 1,
  PRIMARY KEY (ip_hash, window_start)
);

-- ----------------------------------------------------------------------------
-- Indexes
-- ----------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_resources_publication_status ON public.resources (publication_status);
CREATE INDEX IF NOT EXISTS idx_resources_primary_domain ON public.resources (primary_domain);
CREATE INDEX IF NOT EXISTS idx_resources_resource_type ON public.resources (resource_type);
CREATE INDEX IF NOT EXISTS idx_resources_featured ON public.resources (featured) WHERE featured = TRUE;
CREATE INDEX IF NOT EXISTS idx_resources_stars ON public.resources (repository_stars DESC NULLS LAST);
CREATE INDEX IF NOT EXISTS idx_resources_updated ON public.resources (latest_repository_update DESC NULLS LAST);
CREATE INDEX IF NOT EXISTS idx_resources_verified ON public.resources (last_verified_at ASC NULLS FIRST);

CREATE INDEX IF NOT EXISTS idx_resources_languages_gin ON public.resources USING GIN (programming_languages);
CREATE INDEX IF NOT EXISTS idx_resources_frameworks_gin ON public.resources USING GIN (frameworks);
CREATE INDEX IF NOT EXISTS idx_resources_ros_gin ON public.resources USING GIN (supported_ros_distributions);
CREATE INDEX IF NOT EXISTS idx_resources_simulators_gin ON public.resources USING GIN (simulators);
CREATE INDEX IF NOT EXISTS idx_resources_os_gin ON public.resources USING GIN (supported_operating_systems);
CREATE INDEX IF NOT EXISTS idx_resources_hardware_gin ON public.resources USING GIN (hardware_requirements);

CREATE INDEX IF NOT EXISTS idx_submissions_review_status ON public.submissions (review_status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_collections_status ON public.collections (publication_status, featured);
CREATE INDEX IF NOT EXISTS idx_guides_status ON public.guides (publication_status, domain);

-- ----------------------------------------------------------------------------
-- Updated-At Triggers
-- ----------------------------------------------------------------------------
DROP TRIGGER IF EXISTS trg_profiles_updated_at ON public.profiles;
CREATE TRIGGER trg_profiles_updated_at BEFORE UPDATE ON public.profiles FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_categories_updated_at ON public.categories;
CREATE TRIGGER trg_categories_updated_at BEFORE UPDATE ON public.categories FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_resources_updated_at ON public.resources;
CREATE TRIGGER trg_resources_updated_at BEFORE UPDATE ON public.resources FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_collections_updated_at ON public.collections;
CREATE TRIGGER trg_collections_updated_at BEFORE UPDATE ON public.collections FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_learning_paths_updated_at ON public.learning_paths;
CREATE TRIGGER trg_learning_paths_updated_at BEFORE UPDATE ON public.learning_paths FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_guides_updated_at ON public.guides;
CREATE TRIGGER trg_guides_updated_at BEFORE UPDATE ON public.guides FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

DROP TRIGGER IF EXISTS trg_submissions_updated_at ON public.submissions;
CREATE TRIGGER trg_submissions_updated_at BEFORE UPDATE ON public.submissions FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- Row Level Security (RLS)
-- ----------------------------------------------------------------------------
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resource_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resource_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.collection_resources ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.learning_paths ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guides ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.github_cache ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.submission_rate_limits ENABLE ROW LEVEL SECURITY;

-- Profiles & Admin Roles
CREATE POLICY "Users read own profile or admin reads all"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id OR public.is_admin(auth.uid()));

CREATE POLICY "Users update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users read own admin role or super_admin reads all"
  ON public.admin_roles FOR SELECT
  USING (auth.uid() = user_id OR public.is_super_admin(auth.uid()));

CREATE POLICY "Only super_admin manages admin_roles"
  ON public.admin_roles FOR ALL
  USING (public.is_super_admin(auth.uid()))
  WITH CHECK (public.is_super_admin(auth.uid()));

-- Categories & Tags (Public read, Admin write)
CREATE POLICY "Public reads categories"
  ON public.categories FOR SELECT
  USING (TRUE);

CREATE POLICY "Admins manage categories"
  ON public.categories FOR ALL
  USING (public.is_admin(auth.uid()))
  WITH CHECK (public.is_admin(auth.uid()));

CREATE POLICY "Public reads tags"
  ON public.tags FOR SELECT
  USING (TRUE);

CREATE POLICY "Admins manage tags"
  ON public.tags FOR ALL
  USING (public.is_admin(auth.uid()))
  WITH CHECK (public.is_admin(auth.uid()));

-- Resources
CREATE POLICY "Public reads published resources"
  ON public.resources FOR SELECT
  USING (publication_status = 'published' OR public.is_admin(auth.uid()));

CREATE POLICY "Admins manage resources"
  ON public.resources FOR ALL
  USING (public.is_admin(auth.uid()))
  WITH CHECK (public.is_admin(auth.uid()));

CREATE POLICY "Public reads resource_categories of published resources"
  ON public.resource_categories FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.resources r
      WHERE r.id = resource_id AND (r.publication_status = 'published' OR public.is_admin(auth.uid()))
    )
  );

CREATE POLICY "Admins manage resource_categories"
  ON public.resource_categories FOR ALL
  USING (public.is_admin(auth.uid()))
  WITH CHECK (public.is_admin(auth.uid()));

CREATE POLICY "Public reads resource_tags of published resources"
  ON public.resource_tags FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.resources r
      WHERE r.id = resource_id AND (r.publication_status = 'published' OR public.is_admin(auth.uid()))
    )
  );

CREATE POLICY "Admins manage resource_tags"
  ON public.resource_tags FOR ALL
  USING (public.is_admin(auth.uid()))
  WITH CHECK (public.is_admin(auth.uid()));

-- Collections
CREATE POLICY "Public reads published collections"
  ON public.collections FOR SELECT
  USING (publication_status = 'published' OR public.is_admin(auth.uid()));

CREATE POLICY "Admins manage collections"
  ON public.collections FOR ALL
  USING (public.is_admin(auth.uid()))
  WITH CHECK (public.is_admin(auth.uid()));

CREATE POLICY "Public reads published collection_resources"
  ON public.collection_resources FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.collections c
      WHERE c.id = collection_id AND (c.publication_status = 'published' OR public.is_admin(auth.uid()))
    )
  );

CREATE POLICY "Admins manage collection_resources"
  ON public.collection_resources FOR ALL
  USING (public.is_admin(auth.uid()))
  WITH CHECK (public.is_admin(auth.uid()));

-- Learning Paths & Guides
CREATE POLICY "Public reads published learning_paths"
  ON public.learning_paths FOR SELECT
  USING (publication_status = 'published' OR public.is_admin(auth.uid()));

CREATE POLICY "Admins manage learning_paths"
  ON public.learning_paths FOR ALL
  USING (public.is_admin(auth.uid()))
  WITH CHECK (public.is_admin(auth.uid()));

CREATE POLICY "Public reads published guides"
  ON public.guides FOR SELECT
  USING (publication_status = 'published' OR public.is_admin(auth.uid()));

CREATE POLICY "Admins manage guides"
  ON public.guides FOR ALL
  USING (public.is_admin(auth.uid()))
  WITH CHECK (public.is_admin(auth.uid()));

-- Submissions (Public insert into pending queue ONLY; only Admins can read/moderate)
CREATE POLICY "Public submits new pending resources"
  ON public.submissions FOR INSERT
  WITH CHECK (
    review_status = 'pending'
    AND reviewer_id IS NULL
    AND reviewer_notes IS NULL
    AND created_resource_id IS NULL
    AND reviewed_at IS NULL
  );

CREATE POLICY "Admins read and moderate submissions"
  ON public.submissions FOR SELECT
  USING (public.is_admin(auth.uid()));

CREATE POLICY "Admins update submissions"
  ON public.submissions FOR UPDATE
  USING (public.is_admin(auth.uid()))
  WITH CHECK (public.is_admin(auth.uid()));

CREATE POLICY "Admins delete submissions"
  ON public.submissions FOR DELETE
  USING (public.is_admin(auth.uid()));

-- Cache & Rate Limits (Service-role or Admin only; no public reads)
CREATE POLICY "Admins read github_cache"
  ON public.github_cache FOR SELECT
  USING (public.is_admin(auth.uid()));

CREATE POLICY "Admins manage github_cache"
  ON public.github_cache FOR ALL
  USING (public.is_admin(auth.uid()))
  WITH CHECK (public.is_admin(auth.uid()));
