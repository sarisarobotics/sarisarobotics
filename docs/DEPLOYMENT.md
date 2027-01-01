# Cloudflare Pages Deployment Guide

- **Framework:** Astro static output (`dist/`) + Cloudflare Pages Functions (`functions/api/`)
- **Node version:** Controlled by `.node-version` (`22.24.0`)
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Legacy URL preservation:** Clean single-hop 301 redirects live in `public/_redirects` for prior paths (`/services/`, `/portfolio/`, `/resume/`, `/aerial-robotics/*`, `/case-studies/<slug>/`, `/explore/*`, `/workbench/*`, `/sarisagpt/*`).

## Preview Deployment

```bash
npm run build
npx wrangler pages deploy dist --project-name sarisarobotics --branch rebuild-autonomy
```
