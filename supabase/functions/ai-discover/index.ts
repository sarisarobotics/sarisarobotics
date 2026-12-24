const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
};

const DEFAULT_MODELS = [
  'gemini-3-flash',
  'gemini-3-flash-preview',
  'gemini-2.5-flash',
  'gemini-2.5-flash-lite',
  'gemini-2.0-flash'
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

async function discoverFlashModels(geminiKey: string): Promise<{
  status: number;
  models: string[];
}> {
  try {
    const resp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${encodeURIComponent(geminiKey)}`
    );
    if (!resp.ok) {
      return { status: resp.status, models: [] };
    }
    const data = (await resp.json()) as {
      models?: Array<{ name?: string; supportedGenerationMethods?: string[] }>;
    };
    const candidates = (data.models ?? [])
      .filter(
        (m) =>
          Array.isArray(m.supportedGenerationMethods) &&
          m.supportedGenerationMethods.includes('generateContent') &&
          typeof m.name === 'string'
      )
      .map((m) => m.name!.replace(/^models\//, ''))
      .filter(
        (id) =>
          id.startsWith('gemini-') &&
          !id.includes('embedding') &&
          !id.includes('image') &&
          !id.includes('tts') &&
          !id.includes('audio') &&
          !id.includes('robotics')
      );

    // Prefer flash / lite variants first, then other gemini models
    candidates.sort((a, b) => {
      const aFlash = a.includes('flash') ? 0 : 1;
      const bFlash = b.includes('flash') ? 0 : 1;
      if (aFlash !== bFlash) return aFlash - bFlash;
      return b.localeCompare(a);
    });

    return { status: 200, models: candidates.slice(0, 5) };
  } catch {
    return { status: 500, models: [] };
  }
}

async function tryGenerateWithModel(
  model: string,
  geminiKey: string,
  prompt: string
): Promise<{ ok: true; payload: Record<string, unknown> } | { ok: false; status: number }> {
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
      return { ok: false, status: resp.status };
    }

    const json = await resp.json();
    const rawText = stripCodeFences(String(json?.candidates?.[0]?.content?.parts?.[0]?.text ?? ''));
    if (!rawText) {
      return { ok: false, status: 422 };
    }

    const normalized = normalizeExplanation(JSON.parse(rawText) as Record<string, unknown>, model);
    if (!normalized) {
      return { ok: false, status: 422 };
    }

    return { ok: true, payload: normalized };
  } catch {
    return { ok: false, status: 500 };
  }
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

  const tried = new Set<string>();
  const attempts: Array<{ model: string; status: number }> = [];

  for (const model of buildModelChain()) {
    tried.add(model);
    const res = await tryGenerateWithModel(model, geminiKey, prompt);
    if (res.ok) {
      return new Response(JSON.stringify(res.payload), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }
    attempts.push({ model, status: res.status });
  }

  // Dynamically discover active generateContent models if static names fail/retire
  const discovery = await discoverFlashModels(geminiKey);
  for (const model of discovery.models) {
    if (tried.has(model)) continue;
    tried.add(model);
    const res = await tryGenerateWithModel(model, geminiKey, prompt);
    if (res.ok) {
      return new Response(JSON.stringify(res.payload), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' }
      });
    }
    attempts.push({ model, status: res.status });
  }

  return new Response(
    JSON.stringify({
      error: 'Upstream AI model unavailable across fallback chain.',
      attempts,
      listModelsStatus: discovery.status,
      discoveredModels: discovery.models
    }),
    {
      status: 502,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' }
    }
  );
});
