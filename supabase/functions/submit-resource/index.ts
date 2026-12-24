import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
};

async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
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
  const turnstileSecret = Deno.env.get('TURNSTILE_SECRET_KEY') ?? '';
  const salt = Deno.env.get('SUBMISSION_RATE_LIMIT_SALT') ?? 'sarisa-default-salt';

  const body = await req.json().catch(() => null);
  if (!body || !body.resource_name || !body.resource_url || !body.description || !body.submitter_email) {
    return new Response(JSON.stringify({ error: 'Missing required submission fields.' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }

  if (turnstileSecret) {
    if (!body.turnstile_token) {
      return new Response(JSON.stringify({ error: 'Verification challenge token is required.' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }
    const verifyResp = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret: turnstileSecret,
        response: String(body.turnstile_token)
      })
    });
    const verifyJson = await verifyResp.json();
    if (!verifyJson.success) {
      return new Response(JSON.stringify({ error: 'Spam verification failed.' }), {
        status: 403,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }
  }

  const adminClient = createClient(supabaseUrl, serviceRoleKey);
  const clientIp = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const ipHash = await sha256Hex(`${clientIp}:${salt}`);
  const hourWindow = new Date();
  hourWindow.setMinutes(0, 0, 0);

  const { data: rl } = await adminClient
    .from('submission_rate_limits')
    .select('request_count')
    .eq('ip_hash', ipHash)
    .eq('window_start', hourWindow.toISOString())
    .maybeSingle();

  if (rl && rl.request_count >= 10) {
    return new Response(
      JSON.stringify({ error: 'Rate limit exceeded (max 10 resource submissions per hour).' }),
      { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  await adminClient.from('submission_rate_limits').upsert({
    ip_hash: ipHash,
    window_start: hourWindow.toISOString(),
    request_count: (rl?.request_count ?? 0) + 1
  });

  const { data: inserted, error } = await adminClient
    .from('submissions')
    .insert({
      resource_name: String(body.resource_name).trim(),
      resource_url: String(body.resource_url).trim(),
      github_url: body.github_url ? String(body.github_url).trim() : null,
      resource_type: body.resource_type,
      primary_domain: body.primary_domain,
      description: String(body.description).trim(),
      documentation_url: body.documentation_url ? String(body.documentation_url).trim() : null,
      suggested_tags: Array.isArray(body.suggested_tags) ? body.suggested_tags.slice(0, 12) : [],
      submitter_name: String(body.submitter_name).trim(),
      submitter_email: String(body.submitter_email).trim(),
      submitter_affiliation: body.submitter_affiliation ? String(body.submitter_affiliation).trim() : null,
      submitter_notes: body.submitter_notes ? String(body.submitter_notes).trim() : null,
      review_status: 'pending'
    })
    .select('id')
    .single();

  if (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }

  return new Response(
    JSON.stringify({
      id: inserted.id,
      message: 'Submission queued for moderator verification and license review.'
    }),
    { status: 201, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
  );
});
