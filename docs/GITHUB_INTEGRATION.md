# GitHub Integration & License Verification Policy

## Architecture
- **Frontend (`src/services/github.ts`)** only sends `{ repository, forceRefresh }` along with the signed-in admin's Supabase JWT to `POST /functions/v1/github-import`.
- **Server (`supabase/functions/github-import/index.ts`)** verifies the JWT and `public.admin_roles` membership before calling `api.github.com` using the server-side `GITHUB_TOKEN` secret.
- **Caching (`public.github_cache`)** caches normalized drafts for 6 hours (with `ETag` storage) to minimize GitHub API usage and avoid rate limits.

## Strict License Verification Rules
Public repositories are **never** assumed to be open source:
1. Recognized OSI / CC-BY SPDX IDs (`Apache-2.0`, `MIT`, `BSD-2-Clause`, `BSD-3-Clause`, `GPL-*`, `LGPL-*`, `MPL-2.0`, `CC-BY-4.0`, etc.) map to `verified_osi`.
2. Missing licenses (`NONE` or `null`) map to `unverified_no_license` and display:
   > **"No license specified — not verified as open source."**
3. Ambiguous `NOASSERTION` responses (multi-license or custom license files) map to `unverified_pending` for explicit human inspection of the upstream `LICENSE` file.
4. Custom or non-commercial licenses (e.g., proprietary NVIDIA SDK terms or academic datasets) map to `verified_non_commercial_or_custom`.

## No Auto-Publishing
The GitHub importer always populates a **Draft** for review in `/admin`. Maintainers verify documentation URLs, ROS/simulator compatibility, hardware needs, and license terms before flipping `publication_status` to `published`.
