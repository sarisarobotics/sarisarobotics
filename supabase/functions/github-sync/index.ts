import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), { status: 405, headers: corsHeaders });
  }

  const supabaseUrl = Deno.env.get('SUPABASE_URL') ?? '';
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '';
  const githubToken = Deno.env.get('GITHUB_TOKEN') ?? '';
  const jwt = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '').trim();

  const adminClient = createClient(supabaseUrl, serviceRoleKey);
  const { data: userRes } = await adminClient.auth.getUser(jwt);
  if (!userRes.user) {
    return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: corsHeaders });
  }

  const { data: roleRow } = await adminClient
    .from('admin_roles')
    .select('role')
    .eq('user_id', userRes.user.id)
    .maybeSingle();

  if (!roleRow) {
    return new Response(JSON.stringify({ error: 'Forbidden' }), { status: 403, headers: corsHeaders });
  }

  const { data: staleResources } = await adminClient
    .from('resources')
    .select('id, github_owner, github_repo')
    .not('github_owner', 'is', null)
    .not('github_repo', 'is', null)
    .order('metadata_checked_at', { ascending: true, nullsFirst: true })
    .limit(15);

  const ghHeaders: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'SARISA-Robotics-Metadata-Sync/1.0'
  };
  if (githubToken) ghHeaders.Authorization = `Bearer ${githubToken}`;

  let updatedCount = 0;
  for (const r of staleResources || []) {
    const resp = await fetch(`https://api.github.com/repos/${r.github_owner}/${r.github_repo}`, {
      headers: ghHeaders
    });
    if (resp.status === 403 || resp.status === 429) break;
    if (!resp.ok) continue;
    const d = await resp.json();
    await adminClient
      .from('resources')
      .update({
        repository_stars: d.stargazers_count ?? null,
        repository_forks: d.forks_count ?? null,
        repository_open_issues: d.open_issues_count ?? null,
        latest_repository_update: d.pushed_at ?? null,
        metadata_checked_at: new Date().toISOString()
      })
      .eq('id', r.id);
    updatedCount += 1;
  }

  return new Response(JSON.stringify({ updatedCount }), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' }
  });
});
