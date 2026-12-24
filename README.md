# SARISA Robotics — The Open Robotics Engineering Ecosystem

**Tagline:** Discover. Learn. Build.  
**Target Site:** `https://sarisarobotics.pages.dev`  
**GitHub Organization Target:** `sarisarobotics`

SARISA Robotics is a curated, searchable open-source robotics discovery and engineering knowledge platform for robotics students, software engineers, researchers, and hardware builders.

---

## Core Features Implemented

- **Universal Search & Multi-Facet Explorer (`/explore`)**: Combines full-text search with filters for resource type, domain, programming language, framework, ROS distribution, simulator, hardware requirement, operating system, difficulty, license verification status, maintenance status, and update window — plus 5 sorting modes (`relevant`, `recently_updated`, `recently_added`, `most_stars`, `alphabetical`).
- **Dedicated Category Directories**:
  - `/projects` (Mobile, UGVs, Manipulators, Legged/Humanoids, UAVs, Underwater, Agriculture, Space)
  - `/software` (ROS 2, Nav2, MoveIt 2, PX4, ArduPilot, MAVSDK, MAVROS, Micro-ROS, OpenCV, PCL, Open3D, SLAM Toolbox, BehaviorTree.CPP, ros2_control)
  - `/simulators` (Gazebo, MuJoCo, Webots, NVIDIA Isaac Sim, Cosys-AirSim, Drake, CoppeliaSim)
  - `/ai-robotics` (Perception, SLAM, VIO, 3D detection, embodied AI)
  - `/aerial-robotics` (Signature UAV/UAS specialization hub)
  - `/hardware` (LiDARs, depth/stereo cameras, Pixhawk hardware, open-source actuators, Jetson containers)
  - `/datasets` & `/research` (EuRoC MAV, KITTI, TUM RGB-D, nuScenes, Open X-Embodiment, Octo)
  - `/tutorials` & `/learning-paths` (Practical engineering guides and structured tracks)
- **SEO-Ready Resource Profile Pages (`/resources/[slug]`)**: Displays technical metadata, compatibility, hardware needs, installation notes, verified repository stats (or explicit unavailable/non-applicable status), license verification badges, similar resources, and JSON-LD structured data.
- **Curated Editorial Collections (`/collections` & `/collections/[slug]`)**: Goal-oriented engineering collections with editorial introductions and curator notes.
- **Moderated Community Submissions (`/submit`)**: Validated public submission portal queuing into `submissions` (`pending` status) with optional Cloudflare Turnstile and server-side rate limiting.
- **Protected Admin Dashboard (`/admin`)**: Supabase Auth + RLS role-verified (`admin_roles`) console for resource CRUD, publication workflows, submission moderation, categories/tags, curated collections, and server-side GitHub repository importing & metadata sync.
- **Community Accounts, Bookmarks & Personal Collections (`/account`, `/community`)**: Supabase Auth user registration/sign-in, opted-in developer profiles, personal resource collections, contribution status tracking, and bookmark toggles on every resource (syncing via Supabase RLS when signed in, or local browser storage when previewing offline).
- **Intelligent Discovery & Project Comparison (`/discover`, `/compare`)**: Natural-language search intent extraction, side-by-side comparison of up to 4 verified resources, multi-layer technology compatibility synthesis, complementary stack recommendations, and AI-assisted learning roadmaps and engineering briefs clearly labeled separately from verified upstream facts.

---

## Local Development

### Prerequisites
- **Node.js `>= 22.23.4`** (see `.node-version` -> `22.24.0`).
- **npm `>= 10`**.
- Optional for live database/auth/Edge Functions: **Supabase** project & **Supabase CLI**.

### Quickstart

```bash
cp .env.example .env
npm install
npm run verify:catalog
npm run dev
```

Open `http://localhost:4321`.

> Without Supabase credentials, the public discovery platform renders cleanly from the verified starter catalogue (`src/content/catalog.ts`), while `/admin` and `/submit` display setup guidance rather than simulating unauthenticated admin access or fake database writes.

### Scripts

- `npm run dev` — Start Astro development server
- `npm run typecheck` — Run `tsc --noEmit`
- `npm run build` — Run `astro check && astro build` into `dist/`
- `npm test` — Run Vitest unit and integration tests
- `npm run test:e2e` — Run Playwright end-to-end tests against production preview
- `npm run verify:catalog` — Validate integrity of `supabase/seed/verified_catalog.json`
- `npm run seed:sql` — Regenerate `supabase/seed/seed.sql` from verified JSON

---

## Database & Edge Functions Setup

1. Create a Supabase project and open the SQL Editor.
2. Execute `supabase/migrations/001_initial_schema.sql` followed by `supabase/migrations/002_community_and_discovery.sql`.
3. Execute `supabase/seed/seed.sql`.
4. Create an admin user in **Authentication > Users**, copy their UUID, and insert into `public.admin_roles`:
   ```sql
   INSERT INTO public.admin_roles (user_id, role)
   VALUES ('<your-auth-user-uuid>', 'super_admin');
   ```
5. Deploy Supabase Edge Functions (`github-import`, `github-sync`, `submit-resource`, and optional `ai-discover`) and set server secrets (`GITHUB_TOKEN`, `TURNSTILE_SECRET_KEY`, `SUBMISSION_RATE_LIMIT_SALT`, optional `GEMINI_API_KEY`).

See `docs/DEPLOYMENT.md`, `docs/GITHUB_INTEGRATION.md`, `docs/ADMIN_GUIDE.md`, and `docs/ARCHITECTURE.md` for full details.
