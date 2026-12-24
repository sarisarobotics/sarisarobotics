const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
};

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed' }), {
      status: 405,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }

  const body = await req.json().catch(() => null);
  if (!body?.resource?.title) {
    return new Response(JSON.stringify({ error: 'Missing resource payload.' }), {
      status: 400,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }

  const geminiKey = Deno.env.get('GEMINI_API_KEY') ?? '';
  if (!geminiKey) {
    // Return 503 cleanly so client uses deterministic synthesis without throwing
    return new Response(
      JSON.stringify({ error: 'LLM API key not configured on Edge Function; using deterministic synthesis.' }),
      { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  const r = body.resource;
  const prompt = `You are a senior robotics engineer. Using ONLY the verified metadata below, return strict JSON with keys: bestFor (string), pairingStack (string[]), integrationCaveats (string[]), firstStep (string). Never invent stars, licenses, or features not listed.\nMetadata: ${JSON.stringify(r)}`;

  const resp = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json' }
      })
    }
  );

  if (!resp.ok) {
    return new Response(JSON.stringify({ error: 'Upstream AI model unavailable.' }), {
      status: 502,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    });
  }

  const json = await resp.json();
  const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
  const parsed = JSON.parse(rawText);

  return new Response(JSON.stringify(parsed), {
    headers: { ...corsHeaders, 'Content-Type': 'application/json' }
  });
});
