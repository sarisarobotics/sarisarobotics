const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
};

const DEFAULT_MODELS = [
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite',
  'gemini-2.0-flash',
  'gemini-1.5-flash'
];

function stripCodeFences(text: string): string {
  return text
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
}

function buildModelChain(): string[] {
  const preferred = (Deno.env.get('GEMINI_MODEL') ?? '').trim();
  return preferred
    ? [preferred, ...DEFAULT_MODELS.filter((m) => m !== preferred)]
    : DEFAULT_MODELS;
}

function normalizeExplanation(
  raw: Record<string, unknown>,
  model: string
): Record<string, unknown> | null {
  const bestFor = typeof raw.bestFor === 'string' ? raw.bestFor.trim() : '';
  if (!bestFor) return null;

  const toStringList = (val: unknown): string[] =>
    Array.isArray(val)
      ? val.map((item) => String(item).trim()).filter(Boolean).slice(0, 6)
      : [];

  return {
    bestFor,
    pairingStack: toStringList(raw.pairingStack),
    integrationCaveats: toStringList(raw.integrationCaveats),
    firstStep: typeof raw.firstStep === 'string' ? raw.firstStep.trim() : '',
    model
  };
}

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

  const geminiKey = (Deno.env.get('GEMINI_API_KEY') ?? '').trim();
  if (!geminiKey) {
    // Return 503 cleanly so client uses deterministic synthesis without throwing
    return new Response(
      JSON.stringify({ error: 'LLM API key not configured on Edge Function; using deterministic synthesis.' }),
      { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }

  const r = body.resource;
  const prompt = `You are a senior robotics engineer. Using ONLY the verified metadata below, return strict JSON with keys: bestFor (string), pairingStack (string[]), integrationCaveats (string[]), firstStep (string). Never invent stars, licenses, or features not listed.\nMetadata: ${JSON.stringify(r)}`;

  const models = buildModelChain();
  const attempts: Array<{ model: string; status: number }> = [];

  for (const model of models) {
    try {
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(geminiKey)}`,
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
        attempts.push({ model, status: resp.status });
        continue;
      }

      const json = await resp.json();
      const rawText = stripCodeFences(String(json?.candidates?.[0]?.content?.parts?.[0]?.text ?? ''));
      if (!rawText) {
        attempts.push({ model, status: 422 });
        continue;
      }

      const normalized = normalizeExplanation(JSON.parse(rawText) as Record<string, unknown>, model);
      if (!normalized) {
        attempts.push({ model, status: 422 });
        continue;
      }

      return new Response(JSON.stringify(normalized), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    } catch {
      attempts.push({ model, status: 500 });
    }
  }

  return new Response(
    JSON.stringify({
      error: 'Upstream AI model unavailable across fallback chain.',
      attempts
    }),
    {
      status: 502,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    }
  );
});
