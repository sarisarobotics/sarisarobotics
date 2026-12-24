# SARISA Robotics — Admin & Moderation Guide

## Accessing `/admin`
1. Ensure Supabase is configured and `001_initial_schema.sql` is applied.
2. Create an account via Supabase Auth.
3. Grant admin access in SQL:
   ```sql
   INSERT INTO public.admin_roles (user_id, role)
   VALUES ('<user-uuid>', 'super_admin');
   ```
   Supported roles: `super_admin`, `editor`, `moderator`.

## Moderation Workflow
1. Public users submit suggestions at `/submit`.
2. Submissions enter `public.submissions` with `review_status = 'pending'`. Public users cannot view or modify the queue.
3. In `/admin > Submissions`, moderators verify:
   - Official website and documentation URLs resolve accurately.
   - Technical compatibility (ROS distros, simulators, hardware, OS) is truthful.
   - Upstream license is explicitly verified.
4. Click **Approve & Create Draft** to move an approved suggestion into `resources` as a `draft`, enrich it via the **GitHub Importer**, and publish once verified.

## Freshness & Stale Resource Tracking
- The dashboard automatically flags **Unverified Licenses** and **Stale (>90d)** resources whose `last_verified_at` timestamp is older than 90 days or null.
- Use **Refresh GitHub Metadata** (`github-sync` Edge Function) to synchronize stars, forks, open issues, and latest push dates in batches without hitting API rate limits.
