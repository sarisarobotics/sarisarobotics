# SARISA Robotics — Freelance UAV Autonomy & Aerial Engineering Platform

**Positioning:** Freelance UAV Autonomy Engineer (PX4, ArduPilot, ROS 2) & Commercial UAS Architecture Reference  
**Live Site:** `https://sarisarobotics.pages.dev`  
**Maintainer:** Sarisa Sai Dinesh (`sarisasaidinesh2536@gmail.com`)

SARISA Robotics combines the freelance UAV autonomy practice of **Sarisa Sai Dinesh** (3+ years across Arka Aerospace counter-UAS / Navy / swarm programs and Skye Air Mobility BVLOS delivery) with browser-local ROS 2 / PX4 engineering instruments, architectural case studies, and modular commercial UAS stack evaluation.

---

## Key Platform Routes

- **`/freelance/`**: Outreach-ready freelance UAV autonomy services landing page featuring fixed-scope entry packages (`#audit`, `#sitl-sprint`, `#precision-landing`, `#perception-poc`), buyer trust blocks (NDA/IP terms, engagement steps, response SLA), and structured project intake.
- **`/contact/`**: Interactive project & stack evaluation brief form (`ContactInquiryForm`) backed by Cloudflare Pages Functions (`/api/inquiry`) with spam protection, topic preselection (`?topic=srv-01..04`, `audit`, `sitl-sprint`), clickable `tel:` / `mailto:` links, and clipboard brief fallback.
- **`/workbench/`**: 13 zero-upload browser-local engineering calculators (UAV Thrust-to-Weight & Endurance Estimator, REP-103 NED↔ENU Quaternion Converter, ROS 2 / JetPack / Gazebo Dockerfile Builder, URDF Inertia & Sanity Validator, DDS/Zenoh QoS Generator, Interactive Three.js 3D TF Kinematics Viewer).
- **`/case-studies/`**: Mission case studies (`X-Terminator`, `Elastic Copter`, `Operation Sindoor / Fixed-Wing Swarm`, `Skye Air BVLOS Delivery`) and architecture design notes (`PX4 NED/ENU Frame Isolation`, `QuadPlane VTOL Back-Transition Recovery`).
- **`/aerial-robotics/` & `/explore/`**: Commercial UAS stack documentation (`UAS_Common_Core`, `UAS_Multi_Rotor_Autonomy_Stack`, `UAS_Fixed_Wing_Autonomy_Stack`, `UAS_Vtol_Autonomy_Stack`, `UAS_Custom_Frame_Autonomy_Stack`) paired with verified PX4, ArduPilot, ROS 2, MAVSDK, MAVROS, and Gazebo SITL integration prerequisites.
- **`/about/`**: Engineering CV, Arka Aerospace & Skye Air Mobility experience, and downloadable Resume PDF.

---

## Local Development

### Prerequisites
- **Node.js `>= 22.23.4`** (`.node-version` -> `22.24.0`)
- **npm `>= 10`**

### Quickstart

```bash
cp .env.example .env
npm ci
npm run verify:catalog
npm run dev
```

### Scripts

- `npm run dev` — Start Astro development server
- `npm run check` — Run `astro check` diagnostics
- `npm run typecheck` — Run `tsc --noEmit`
- `npm run build` — Run `astro check && astro build` into `dist/`
- `npm test` — Run Vitest unit and integration tests (`43` tests)
- `npm run test:e2e` — Run Playwright end-to-end tests against built `dist/`
- `npm run verify:catalog` — Validate integrity of `supabase/seed/verified_catalog.json`
- `npm run seed:sql` — Regenerate `supabase/seed/seed.sql` from verified JSON

---

## Cloudflare Pages Deployment & Environment Variables

1. Build static site (`npm run build`) -> `dist/`, accompanied by Cloudflare Pages Functions in `functions/api/`.
2. Optional server secrets in Cloudflare Pages dashboard:
   - `RESEND_API_KEY` (+ optional `INQUIRY_TO_EMAIL` / `INQUIRY_FROM_EMAIL`) or `FORMSPREE_ENDPOINT` / `INQUIRY_WEBHOOK_URL` for direct server-side email dispatch from `/api/inquiry`.
   - `PUBLIC_TURNSTILE_SITE_KEY` & `TURNSTILE_SECRET_KEY` for Cloudflare Turnstile verification.
   - `PUBLIC_CF_ANALYTICS_TOKEN` or `PUBLIC_PLAUSIBLE_DOMAIN` for privacy-friendly analytics.
   - `PUBLIC_SITE_URL` if deploying behind a verified custom domain (defaults to `https://sarisarobotics.pages.dev`).
