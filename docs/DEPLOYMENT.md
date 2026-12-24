# Cloudflare Pages & Supabase Deployment Guide

## 1. Account & Project Prerequisites (User Action Required)

Before deploying to production, ensure you have configured:
1. **GitHub Organization (`sarisarobotics`)**: Verified on 2026-12-23 via GitHub API that `sarisarobotics` does not yet exist on GitHub. Create the organization and repository when ready.
2. **Supabase Project**: Created with `001_initial_schema.sql` and `seed.sql` applied, plus an authenticated user in `admin_roles`.
3. **Cloudflare Account & Pages Project (`sarisarobotics`)**: Serving `https://sarisarobotics.pages.dev` (subject to Cloudflare Pages project slug availability).

---

## 2. Cloudflare Pages Build Configuration

Per official Cloudflare Pages documentation for static Astro sites:

- **Framework preset:** `Astro`
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Root directory:** `/` (or `sarisarobotics` if deploying from a multi-folder monorepo)
- **Node version:** Controlled automatically via `.node-version` (`22.24.0`) or set `NODE_VERSION=22.24.0` in Cloudflare Pages Environment Variables.

### Why Static Astro (`output: 'static'`) on Cloudflare Pages?
- Cloudflare Pages hosts static builds natively on `*.pages.dev` (`sarisarobotics.pages.dev`).
- Switching to Cloudflare Workers (`@astrojs/cloudflare` SSR or Workers Static Assets) moves default hosting to `*.workers.dev` unless mapped to a custom domain.
- Pre-rendered Astro HTML gives search engines full crawlable content on `/resources/[slug]`, `/explore`, and every category directory, while `wrangler.jsonc` targets `pages_build_output_dir: "./dist"`.

### Environment Variables in Cloudflare Pages Dashboard
Add these build-time / client-visible variables for Production and Preview:
- `PUBLIC_SITE_URL=https://sarisarobotics.pages.dev`
- `PUBLIC_SUPABASE_URL=https://<project-ref>.supabase.co`
- `PUBLIC_SUPABASE_ANON_KEY=<supabase-anon-key>`
- `PUBLIC_TURNSTILE_SITE_KEY=<optional-turnstile-site-key>`

> **Security Rule:** NEVER add `SUPABASE_SERVICE_ROLE_KEY` or `GITHUB_TOKEN` with a `PUBLIC_` prefix or expose them in Astro client components.

---

## 3. Deploying Supabase Edge Functions

```bash
supabase login
supabase link --project-ref <your-project-ref>
supabase secrets set GITHUB_TOKEN=<ghp_...> TURNSTILE_SECRET_KEY=<...> SUBMISSION_RATE_LIMIT_SALT=<random>
supabase functions deploy github-import
supabase functions deploy github-sync
supabase functions deploy submit-resource
```

---

## 4. Deploying via Wrangler CLI (Manual / CI)

```bash
npm ci
npm run verify:catalog
npm run build
npx wrangler pages deploy dist --project-name sarisarobotics
```

---

## 5. Refreshing Static Pages After Admin Edits
1. In Cloudflare Pages **Settings > Builds & deployments > Deploy hooks**, create a hook named `Admin Publish Rebuild`.
2. Trigger the deploy hook manually or via a Supabase Database Webhook whenever `resources` rows change `publication_status`.
3. Meanwhile, `/explore` hydrates live published records from Supabase in the browser so new additions appear immediately.
