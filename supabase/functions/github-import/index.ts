import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
};

const OSI_SPDX = new Set([
  'MIT', 'Apache-2.0', 'BSD-2-Clause', 'BSD-3-Clause', 'GPL-2.0', 'GPL-3.0',
  'LGPL-2.1', 'LGPL-3.0', 'MPL-2.0', 'ISC', 'CC-BY-4.0', 'Unlicense'
]);

function parseRepo(input: string): { owner: string; repo: string; fullName: string } | null {
  const trimmed = input.trim();
  const short = trimmed.match(/^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)$/);
  if (short) {
    const repo = short[2].replace(/\.git$/i, '');
    return { owner: short[1], repo, fullName: `${short[1]}/${repo}` };
  }
  try {
    const u = new URL(trimmed);
    if (u.hostname !== 'github.com' && u.hostname !== 'www.github.com') return null;
    const parts = u.pathname.split('/').filter(Boolean);
    if (parts.length < 2) return null;
    const repo = parts[1].replace(/\.git$/i, '');
    return { owner: parts[0], repo, fullName: `${parts[0]}/${repo}` };
  } catch {
    return null;
  }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
  const githubToken = Deno.env.get('GITHUB_TOKEN') ?? '';

  const authHeader = req.headers.get('Authorization') ?? '';
  const jwt = authHeader.replace(/^Bearer\s+/i, '').trim();
  if (!jwt) {
    return new Response(JSON.stringify({ error: 'Authentication required.' }), {
      status: 401,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }

  const adminClient = createClient(supabaseUrl, serviceRoleKey);
  const { data: userRes, error: authErr } = await adminClient.auth.getUser(jwt);
  if (authErr || !userRes.user) {
    return new Response(JSON.stringify({ error: 'Invalid session token.' }), {
      status: 401,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }

  const { data: roleRow } = await adminClient
    .from('admin_roles')
    .select('role')
    .eq('user_id', userRes.user.id)
    .maybeSingle();

  if (!roleRow) {
    return new Response(JSON.stringify({ error: 'Admin privileges required.' }), {
      status: 403,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }

  const body = await req.json().catch(() => ({}));
  const parsed = parseRepo(String(body.repository || ''));
  if (!parsed) {
    return new Response(JSON.stringify({ error: 'Invalid GitHub repository URL.' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }

  const forceRefresh = Boolean(body.forceRefresh);
  if (!forceRefresh) {
    const { data: cached } = await adminClient
      .from('github_cache')
      .select('payload, expires_at')
      .eq('repo_full_name', parsed.fullName)
      .maybeSingle();

    if (cached && new Date(cached.expires_at).getTime() > Date.now()) {
      return new Response(JSON.stringify({ draft: { ...cached.payload, cached: true } }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }
  }

  const ghHeaders: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'SARISA-Robotics-Platform/1.0',
    'X-GitHub-Api-Version': '2022-11-28'
  };
  if (githubToken) {
    ghHeaders.Authorization = `Bearer ${githubToken}`;
  }

  const repoResp = await fetch(`https://api.github.com/repos/${parsed.fullName}`, { headers: ghHeaders });
  if (repoResp.status === 403 || repoResp.status === 429) {
    return new Response(
      JSON.stringify({ error: 'GitHub API rate limit reached. Try again later or configure GITHUB_TOKEN.' }),
      { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
  if (!repoResp.ok) {
    return new Response(JSON.stringify({ error: `GitHub repository lookup failed (${repoResp.status}).` }), {
      status: repoResp.status,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }

  const repoData = await repoResp.json();
  const langResp = await fetch(`https://api.github.com/repos/${parsed.fullName}/languages`, { headers: ghHeaders });
  const langJson = langResp.ok ? await langResp.json() : {};

  const spdx = repoData.license?.spdx_id || null;
  let licenseStatus = 'unverified_pending';
  let licenseNotes = 'License review pending.';
  if (!spdx || spdx === 'NONE') {
    licenseStatus = 'unverified_no_license';
    licenseNotes = 'No license specified — not verified as open source.';
  } else if (spdx === 'NOASSERTION') {
    licenseStatus = 'unverified_pending';
    licenseNotes = 'Custom or multi-license detected (NOASSERTION) — verify LICENSE text manually before publishing.';
  } else if (OSI_SPDX.has(spdx)) {
    licenseStatus = 'verified_osi';
    licenseNotes = `Verified standard license (${spdx}).`;
  } else {
    licenseStatus = 'verified_non_commercial_or_custom';
    licenseNotes = `Custom license (${spdx}) — inspect terms before publishing.`;
  }

  const docsUrl = repoData.homepage && /^https?:\/\//i.test(repoData.homepage) ? repoData.homepage : null;
  const nowIso = new Date().toISOString();
  const pushedAt = repoData.pushed_at || nowIso;
  const ageDays = (Date.now() - new Date(pushedAt).getTime()) / (1000 * 60 * 60 * 24);
  const maintenanceStatus = repoData.archived
    ? 'archived'
    : ageDays <= 180
      ? 'active'
      : ageDays <= 540
        ? 'maintained'
        : 'unknown';

  const draft = {
    full_name: repoData.full_name,
    owner: repoData.owner.login,
    repo: repoData.name,
    title: repoData.name,
    slug: repoData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
    short_description: repoData.description || `Repository ${repoData.full_name} (manual description needed).`,
    source_url: docsUrl || repoData.html_url,
    github_url: repoData.html_url,
    documentation_url: docsUrl,
    programming_languages: Object.keys(langJson).slice(0, 5),
    tags: (repoData.topics || []).slice(0, 8),
    license_name: repoData.license?.name || null,
    license_spdx: spdx === 'NONE' ? null : spdx,
    license_url: spdx && spdx !== 'NONE' ? `${repoData.html_url}#readme` : null,
    license_verification_status: licenseStatus,
    license_notes: licenseNotes,
    repository_stars: repoData.stargazers_count ?? 0,
    repository_forks: repoData.forks_count ?? 0,
    repository_open_issues: repoData.open_issues_count ?? 0,
    latest_repository_update: pushedAt,
    maintenance_status: maintenanceStatus,
    metadata_checked_at: nowIso,
    cached: false
  };

  await adminClient.from('github_cache').upsert({
    repo_full_name: parsed.fullName,
    payload: draft,
    etag: repoResp.headers.get('etag'),
    fetched_at: nowIso,
    expires_at: new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString()
  });

  return new Response(JSON.stringify({ draft }), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' }
  });
});
