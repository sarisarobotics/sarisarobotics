# SARISA Robotics — Robotics & Autonomy Engineer Portfolio

Focused personal portfolio and fixed-scope freelance services site for **Sarisa Sai Dinesh**, built with Astro 7, React 19 (used only for the inquiry form on `/contact/` & `/freelance/`), Tailwind CSS v4, and Cloudflare Pages Functions (`/api/inquiry`).

## Routes

- `/` — Hero portrait dossier, Autonomy Domains overview, 3 featured worked company missions + career timeline, Services teaser, Contact
- `/autonomy/` & `/autonomy/<domain>/` — All 6 robotics domains (`uas`, `agv`, `space`, `humanoid`, `manipulator`, `diy`) with computed status and transparent `Mission not started` placeholders
- `/missions/` & `/missions/<slug>/` — Filterable archive of worked company and competition missions with `Sense -> Estimate -> Plan -> Act` SVG pipelines and organization attribution
- `/freelance/` — Fixed-scope freelance services (`PKG-01` through `PKG-04`)
- `/about/` — Full Resume & CV dossier + PDF download (`/Sarisa_Sai_Dinesh_Resume.pdf`)
- `/contact/` — Scoped brief intake form backed by `functions/api/inquiry.ts`

## Single Source of Truth

- `src/content/autonomy.ts` drives every domain status, mission card, pipeline diagram, and reference outline.
- `src/content/founder.ts` stores resume-verified contact details, work history, technical skills, education, and service packages.
- Unverified tech/claims removed during the rebuild are tracked in `TODO-from-Sai.md`.

## Scripts

```bash
npm ci
npm run typecheck
npm test
npm run build
npm run verify:links
npm run test:e2e
```
