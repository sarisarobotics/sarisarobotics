interface Env {
  RESEND_API_KEY?: string;
  INQUIRY_TO_EMAIL?: string;
  INQUIRY_FROM_EMAIL?: string;
  FORMSPREE_ENDPOINT?: string;
  INQUIRY_WEBHOOK_URL?: string;
  TURNSTILE_SECRET_KEY?: string;
  SUPABASE_URL?: string;
  SUPABASE_SERVICE_ROLE_KEY?: string;
}

interface InquiryBody {
  name?: string;
  email?: string;
  company?: string;
  projectType?: string;
  airframe?: string;
  autopilot?: string;
  companion?: string;
  timeline?: string;
  budgetRange?: string;
  message?: string;
  topic?: string;
  stack?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  referrer?: string;
  website_honeypot?: string;
  turnstileToken?: string;
}

const jsonHeaders = {
  'Content-Type': 'application/json; charset=utf-8',
  'Cache-Control': 'no-store'
};

export const onRequestOptions = async () => {
  return new Response(null, {
    status: 204,
    headers: {
      'Access-Control-Allow-Origin': 'https://sarisarobotics.pages.dev',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    }
  });
};

export const onRequestPost = async (context: { request: Request; env: Env }) => {
  const { request, env } = context;

  let body: InquiryBody;
  try {
    body = (await request.json()) as InquiryBody;
  } catch {
    return new Response(JSON.stringify({ ok: false, error: 'Invalid JSON request body.' }), {
      status: 400,
      headers: jsonHeaders
    });
  }

  if (body.website_honeypot && body.website_honeypot.trim().length > 0) {
    return new Response(JSON.stringify({ ok: false, error: 'Inquiry rejected by spam filter.' }), {
      status: 400,
      headers: jsonHeaders
    });
  }

  const name = String(body.name || '').trim();
  const email = String(body.email || '').trim();
  const company = String(body.company || '').trim();
  const projectType = String(body.projectType || 'Freelance UAV Autonomy').trim();
  const airframe = String(body.airframe || 'Not specified').trim();
  const autopilot = String(body.autopilot || 'Not specified').trim();
  const companion = String(body.companion || 'Not specified').trim();
  const timeline = String(body.timeline || 'Not specified').trim();
  const budgetRange = String(body.budgetRange || 'Discuss on Call').trim();
  const message = String(body.message || '').trim();

  if (!name || name.length < 2) {
    return new Response(JSON.stringify({ ok: false, error: 'Please provide your name.' }), {
      status: 400,
      headers: jsonHeaders
    });
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return new Response(JSON.stringify({ ok: false, error: 'Please provide a valid email address.' }), {
      status: 400,
      headers: jsonHeaders
    });
  }

  if (env.TURNSTILE_SECRET_KEY) {
    if (!body.turnstileToken) {
      return new Response(JSON.stringify({ ok: false, error: 'Please complete the spam verification check.' }), {
        status: 400,
        headers: jsonHeaders
      });
    }
    const verifyResp = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        secret: env.TURNSTILE_SECRET_KEY,
        response: String(body.turnstileToken)
      })
    });
    const verifyJson = (await verifyResp.json().catch(() => ({ success: false }))) as { success?: boolean };
    if (!verifyJson.success) {
      return new Response(JSON.stringify({ ok: false, error: 'Spam verification failed.' }), {
        status: 403,
        headers: jsonHeaders
      });
    }
  }

  const inquiryId = `SRQ-${Date.now().toString(36).toUpperCase()}`;
  const targetEmail = (env.INQUIRY_TO_EMAIL || 'sarisasaidinesh2536@gmail.com').trim();
  const lines = [
    `Inquiry ID: ${inquiryId}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Company: ${company || 'Not specified'}`,
    `Project Type: ${projectType}`,
    `Topic / Stack: ${body.topic || '-'} / ${body.stack || '-'}`,
    `Airframe: ${airframe}`,
    `Autopilot: ${autopilot}`,
    `Companion Computer: ${companion}`,
    `Timeline: ${timeline}`,
    `Budget Range: ${budgetRange}`,
    `Attribution: utm_source=${body.utmSource || '-'} | utm_medium=${body.utmMedium || '-'} | referrer=${body.referrer || '-'}`,
    '',
    'Mission & Engineering Brief:',
    message || 'Requesting initial UAV autonomy consultation.'
  ];
  const plainText = lines.join('\n');

  // 1. Primary delivery: Resend email API when RESEND_API_KEY is configured
  if (env.RESEND_API_KEY) {
    try {
      const resendResp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: env.INQUIRY_FROM_EMAIL || 'SARISA Robotics <onboarding@resend.dev>',
          to: [targetEmail],
          reply_to: email,
          subject: `[SARISA Lead ${inquiryId}] ${projectType} — ${airframe} (${autopilot})`,
          text: plainText
        })
      });
      if (resendResp.ok) {
        return new Response(
          JSON.stringify({
            ok: true,
            delivery: 'email_sent',
            inquiryId,
            message: `Inquiry ${inquiryId} sent directly to Sarisa Sai Dinesh. Expect a technical reply within 24 hours.`
          }),
          { status: 200, headers: jsonHeaders }
        );
      }
    } catch {
      // Fall through to secondary relays
    }
  }

  // 2. Secondary delivery: Formspree endpoint
  if (env.FORMSPREE_ENDPOINT) {
    try {
      const fsResp = await fetch(env.FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inquiryId,
          name,
          email,
          company,
          projectType,
          airframe,
          autopilot,
          companion,
          timeline,
          budgetRange,
          message,
          utmSource: body.utmSource,
          referrer: body.referrer
        })
      });
      if (fsResp.ok) {
        return new Response(
          JSON.stringify({
            ok: true,
            delivery: 'formspree_sent',
            inquiryId,
            message: `Inquiry ${inquiryId} delivered. Expect a reply within 24 hours.`
          }),
          { status: 200, headers: jsonHeaders }
        );
      }
    } catch {
      // Fall through
    }
  }

  // 3. Tertiary delivery: Webhook (Slack / Discord / n8n / custom relay)
  if (env.INQUIRY_WEBHOOK_URL) {
    try {
      const whResp = await fetch(env.INQUIRY_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: `*New SARISA UAV Lead (${inquiryId})*\n${plainText}`,
          inquiryId,
          name,
          email,
          company,
          projectType,
          airframe,
          autopilot,
          companion,
          timeline,
          budgetRange,
          message
        })
      });
      if (whResp.ok) {
        return new Response(
          JSON.stringify({
            ok: true,
            delivery: 'webhook_sent',
            inquiryId,
            message: `Inquiry ${inquiryId} received. Expect a technical response within 24 hours.`
          }),
          { status: 200, headers: jsonHeaders }
        );
      }
    } catch {
      // Fall through
    }
  }

  // 4. Graceful client-assisted fallback when server email secret is not yet provisioned
  return new Response(
    JSON.stringify({
      ok: true,
      delivery: 'client_fallback',
      inquiryId,
      message:
        'Brief validated and formatted. Direct mail relay is awaiting server key setup — please send the pre-filled email draft or copy the brief below.'
    }),
    { status: 200, headers: jsonHeaders }
  );
};
