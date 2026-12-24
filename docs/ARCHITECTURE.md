# SARISA Robotics — System Architecture & Implementation Plan

**Brand:** SARISA Robotics — *The Open Robotics Engineering Ecosystem*  
**Tagline:** Discover. Learn. Build.  
**Target Deployment:** Cloudflare Pages (`sarisarobotics` -> `https://sarisarobotics.pages.dev`)  
**GitHub Organization:** `sarisarobotics` (Note: verified via GitHub API on 2026-12-23 that `orgs/sarisarobotics` and `users/sarisarobotics` currently return 404 and have not yet been created.)

---

## 1. Hosting & Rendering Architecture Decision

### Selected Approach: Static Astro (`output: 'static'`) on Cloudflare Pages + Supabase + Edge Functions

Per current official Cloudflare documentation:
- Cloudflare recommends **Workers (with Static Assets)** for new full-stack/SSR apps, while **Cloudflare Pages** remains supported for static builds and Git-integrated deployments.
- **Hostname implication:** Cloudflare Pages natively serves deployments on `*.pages.dev` (`sarisarobotics.pages.dev`), whereas Cloudflare Workers serves on `*.workers.dev` (unless mapped to a custom domain). Because the product specification targets `https://sarisarobotics.pages.dev` and explicitly prefers a static Astro build with crawlable resource pages, **Static Astro (`output: 'static'`) on Cloudflare Pages** (`dist/`) is the optimal choice.
- **No `@astrojs/cloudflare` SSR adapter** is needed for the public site; Astro compiles every directory, category, learning path, collection, guide, and individual `/resources/[slug]` profile into crawlable semantic HTML + sitemap + JSON-LD.

### Handling Dynamic Workflows on a Static Site
1. **Build-Time + Verified Seed Data Layer (`src/services/catalog.ts`):**
   - At build time, Astro queries Supabase (`resources` where `publication_status = 'published'`, `categories`, `tags`, `collections`, `guides`, `learning_paths`) when `PUBLIC_SUPABASE_URL` and `PUBLIC_SUPABASE_ANON_KEY` are provided.
   - When Supabase credentials are absent (e.g., offline dev or pre-provisioning CI), the build gracefully falls back to the verified starter catalogue (`src/content/catalog.ts`).
2. **Post-Publish Freshness:**
   - The `/explore` directory and `/resources/lookup` support optional live Supabase hydration for newly published items added between builds.
   - Publishing or approving a resource in `/admin` can invoke an optional Cloudflare Pages Deploy Hook (`CLOUDFLARE_DEPLOY_HOOK_URL` configured server-side) to trigger an automated rebuild of static SEO pages.
3. **Protected Server-Side Logic (`supabase/functions/` & optional `functions/api/`):**
   - Secrets (`GITHUB_TOKEN`, `SUPABASE_SERVICE_ROLE_KEY`, `TURNSTILE_SECRET_KEY`) never touch browser code.
   - GitHub metadata import, scheduled/on-demand metadata refresh, Turnstile verification, and IP-windowed submission rate limiting run inside **Supabase Edge Functions** (with matching optional Cloudflare Pages Functions under `functions/api/`).

---

## 2. Application Module Boundaries

```text
sarisarobotics/
├── src/
│   ├── components/         # Reusable Astro UI + focused React interactive islands
│   │   ├── admin/          # Protected Admin Dashboard, Resource Editor, GitHub Importer, Submission Review
│   │   ├── catalog/        # Search & multi-facet Explorer, SubmissionForm
│   │   └── ui/             # Header, Footer, ResourceCard, Badges, CategoryGrid
│   ├── content/            # Verified curated seed catalogue, collections, guides, learning paths
│   ├── layouts/            # BaseLayout (SEO, OG, JSON-LD, Nav) & DirectoryLayout
│   ├── lib/                # Supabase browser/build clients, search/filter engine, URL validator, Markdown sanitizer
│   ├── pages/              # Crawl-ready Astro routes + robots.txt + 404
│   ├── services/           # Data fetching (Supabase + fallback), GitHub REST importer, submission & admin services
│   ├── styles/             # Tailwind v4 CSS tokens (deep navy, robotics blue, neutral surfaces)
│   └── types/              # Strict TypeScript domain models & database schemas
├── supabase/
│   ├── migrations/         # Normalized PostgreSQL DDL, indexes, triggers, RLS policies
│   ├── seed/               # Reproducible SQL seed script generated from verified catalogue
│   └── functions/          # Deno Edge Functions: github-import, github-sync, submit-resource
├── functions/api/          # Optional Cloudflare Pages Functions for same-origin API proxies
├── scripts/                # Metadata verification & seed generation scripts
├── tests/                  # Vitest unit/integration tests & Playwright E2E tests
└── docs/                   # Architecture, deployment, GitHub integration, and admin docs
```

---

## 3. Normalized Database Schema & Security Model

Implemented in `supabase/migrations/001_initial_schema.sql`:
- Core tables: `resources`, `categories`, `tags`, `resource_categories`, `resource_tags`, `submissions`, `collections`, `collection_resources`, `learning_paths`, `guides`, `profiles`, `admin_roles`, `github_cache`, `submission_rate_limits`.
- **Verification & Publication Separation:**
  - `publication_status`: `'draft' | 'pending_review' | 'published' | 'archived'`
  - `license_verification_status`: `'verified_osi' | 'verified_custom_or_non_osi' | 'unverified_no_license' | 'unverified_pending'`
  - `maintenance_status`: `'active' | 'maintained' | 'archived' | 'unknown'`
- **Row Level Security (RLS):**
  - Public `SELECT` restricted to `publication_status = 'published'`.
  - Public `INSERT` on `submissions` forced to `review_status = 'pending'`, `reviewer_id IS NULL`, and `https://` URL validation.
  - All mutations on `resources`, `categories`, `tags`, `collections`, `guides`, `learning_paths`, and `submissions` moderation require `public.is_admin(auth.uid())`.
  - `service_role` keys are never exposed in client bundles.

---

## 4. Search, Filtering & Discovery Engine

- Multi-facet pure TypeScript engine (`src/lib/search.ts`) shared across build-time filters, client interactive explorer (`/explore`), category directories, and unit tests.
- Supports combining: full-text query (title, description, tags, frameworks, languages, domains), `resource_type`, `primary_domain`, `language`, `framework`, `ros_distribution`, `simulator`, `hardware`, `operating_system`, `difficulty_level`, `license_verification_status`, `maintenance_status`, and `updated_after`.
- Supports 5 sorting modes (`relevant`, `recently_added`, `recently_updated`, `most_stars`, `alphabetical`), balancing text relevance, verification status, and metadata quality alongside GitHub stars.

---

## 5. GitHub Integration & Verification Rules

- Parses owner/repo safely from GitHub URLs.
- Queries `GET /repos/{owner}/{repo}`, `/languages`, and `/license` using server-side `GITHUB_TOKEN`.
- Caches responses in `github_cache` (respecting `ETag` and `X-RateLimit-Remaining`).
- **Strict License Rule:** If `license` is missing or `NOASSERTION` without verified SPDX license text, labels the draft `"No license specified — not verified as open source"` (`unverified_no_license`) and never auto-publishes without human admin review.

---

## 6. Phased Delivery Status

- **Implemented Complete (Phases 1–5):**
  - **Phase 1–3:** Static Astro + Tailwind v4 + React + TypeScript platform; 53 verified robotics resources; universal explorer + all domain directories; SEO resource profiles; 7 curated collections; 6 learning paths & 8 engineering guides; moderated `/submit` queue; protected `/admin` console with CRUD & GitHub REST importer; Supabase migrations & Edge Functions.
  - **Phase 4 (Community):** Extended Supabase schema (`002_community_and_discovery.sql`) for developer profiles, bookmarks, personal collections, and authenticated contribution tracking (`/account`, `/community`, `BookmarkButton` with Supabase cloud sync + honest local browser fallback when signed out).
  - **Phase 5 (Intelligent Discovery):** Natural-language query parser (`/explore` & `/discover`), multi-layer Technology Compatibility Finder (`/discover`), AI-Assisted Learning Roadmap Builder (`/discover`), Side-by-Side Project Comparator (`/compare`), Complementary Stack Recommendations, and clearly labeled AI-assisted resource briefs (`supabase/functions/ai-discover` optional Edge Function + deterministic grounded synthesis).

