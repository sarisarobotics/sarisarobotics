interface AnalyticsEnv {
  ANALYTICS_WEBHOOK_URL?: string;
}

export const onRequestPost = async (context: { request: Request; env: AnalyticsEnv }) => {
  const { request, env } = context;
  const payload = await request.json().catch(() => null);

  if (payload && env.ANALYTICS_WEBHOOK_URL) {
    await fetch(env.ANALYTICS_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ts: new Date().toISOString(),
        ...payload
      })
    }).catch(() => {});
  }

  return new Response(null, {
    status: 204,
    headers: { 'Cache-Control': 'no-store' }
  });
};
