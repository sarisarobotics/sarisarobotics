import { useEffect, useRef, useState, type SyntheticEvent } from 'react';
import { Check, CheckCircle2, Copy, Loader2, Mail, Send, ShieldCheck } from 'lucide-react';
import { FOUNDER_PROFILE } from '../../content/founder';

const PROJECT_TYPES = [
  'PKG-01: Autonomy & Codebase Audit',
  'PKG-02: Simulation Prototype Sprint',
  'PKG-03: Precision Landing & Moving-Pad Module',
  'PKG-04: Onboard Vision & GStreamer Pipeline',
  'General: Custom Robotics Autonomy Consultation'
] as const;

const TOPIC_TO_PROJECT_TYPE: Record<string, string> = {
  audit: 'PKG-01: Autonomy & Codebase Audit',
  'pkg-01': 'PKG-01: Autonomy & Codebase Audit',
  'sitl-sprint': 'PKG-02: Simulation Prototype Sprint',
  'pkg-02': 'PKG-02: Simulation Prototype Sprint',
  'precision-landing': 'PKG-03: Precision Landing & Moving-Pad Module',
  'pkg-03': 'PKG-03: Precision Landing & Moving-Pad Module',
  'perception-poc': 'PKG-04: Onboard Vision & GStreamer Pipeline',
  'pkg-04': 'PKG-04: Onboard Vision & GStreamer Pipeline',
  freelance: 'General: Custom Robotics Autonomy Consultation'
};

const AIRFRAMES = [
  'Not specified yet (Discuss on Call)',
  'Multirotor (Quad / Hex)',
  'Fixed-Wing',
  'Hybrid VTOL',
  'Autonomous Ground Vehicle (AGV)',
  'Custom Robotics Platform'
] as const;

const AUTOPILOTS = [
  'Not specified yet (Discuss on Call)',
  'ArduPilot / DroneKit',
  'ROS / ROS 2 Autonomy Stack',
  'Custom Controller / Simulation'
] as const;

const COMPUTERS = [
  'Not specified yet (Discuss on Call)',
  'Embedded Linux Companion SBC',
  'GPU-Accelerated Edge Compute',
  'x86 Industrial PC',
  'Simulation Only (Gazebo / Ignition / Isaac Sim)'
] as const;

const TIMELINES = [
  'Flexible / Discuss on Call',
  'Immediate (1–2 weeks)',
  'Within 30 days',
  '1–3 months'
] as const;

const BUDGET_RANGES = [
  'Discuss fixed scope on call',
  '1-Week Audit Scope',
  '2-Week Simulation Sprint',
  '3–4 Week Autonomy Module',
  'Multi-Milestone Engagement'
] as const;

interface Props {
  defaultTopic?: string;
  compactTitle?: string;
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: 'light' | 'dark';
          callback: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: () => void;
        }
      ) => string;
    };
  }
}

export default function ContactInquiryForm({ defaultTopic, compactTitle }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [projectType, setProjectType] = useState<string>(
    (defaultTopic && TOPIC_TO_PROJECT_TYPE[defaultTopic]) || PROJECT_TYPES[4]
  );
  const [airframe, setAirframe] = useState<string>(AIRFRAMES[0]);
  const [autopilot, setAutopilot] = useState<string>(AUTOPILOTS[0]);
  const [companion, setCompanion] = useState<string>(COMPUTERS[0]);
  const [timeline, setTimeline] = useState<string>(TIMELINES[0]);
  const [budgetRange, setBudgetRange] = useState<string>(BUDGET_RANGES[0]);
  const [message, setMessage] = useState('');
  const [topicParam, setTopicParam] = useState(defaultTopic || '');
  const [stackParam, setStackParam] = useState('');
  const [utmSource, setUtmSource] = useState('');
  const [utmMedium, setUtmMedium] = useState('');
  const [utmCampaign, setUtmCampaign] = useState('');
  const [referrer, setReferrer] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileReady, setTurnstileReady] = useState(false);
  const turnstileRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [resultState, setResultState] = useState<{
    inquiryId: string;
    delivery: string;
    notice: string;
  } | null>(null);

  const turnstileKey = (import.meta.env.PUBLIC_TURNSTILE_SITE_KEY || '').trim();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const sp = new URLSearchParams(window.location.search);
    const t = (sp.get('topic') || defaultTopic || '').trim().toLowerCase();
    const s = (sp.get('stack') || '').trim();
    if (t) {
      setTopicParam(t);
      const matched = TOPIC_TO_PROJECT_TYPE[t];
      if (matched) setProjectType(matched);
    }
    if (s) {
      setStackParam(s);
      setMessage((prev) => prev || `Requesting engineering scope discussion for ${s}.`);
    }

    const uSrc = sp.get('utm_source') || sessionStorage.getItem('sarisa_utm_source') || '';
    const uMed = sp.get('utm_medium') || sessionStorage.getItem('sarisa_utm_medium') || '';
    const uCam = sp.get('utm_campaign') || sessionStorage.getItem('sarisa_utm_campaign') || '';
    if (sp.get('utm_source')) sessionStorage.setItem('sarisa_utm_source', uSrc);
    if (sp.get('utm_medium')) sessionStorage.setItem('sarisa_utm_medium', uMed);
    if (sp.get('utm_campaign')) sessionStorage.setItem('sarisa_utm_campaign', uCam);

    setUtmSource(uSrc);
    setUtmMedium(uMed);
    setUtmCampaign(uCam);
    setReferrer(document.referrer || '');
  }, [defaultTopic]);

  useEffect(() => {
    const onSelectPackage = (ev: Event) => {
      const custom = ev as CustomEvent<{ topic?: string }>;
      const t = (custom.detail?.topic || '').toLowerCase();
      if (t && TOPIC_TO_PROJECT_TYPE[t]) {
        setTopicParam(t);
        setProjectType(TOPIC_TO_PROJECT_TYPE[t]);
      }
    };
    window.addEventListener('sarisa:select-topic', onSelectPackage);
    return () => window.removeEventListener('sarisa:select-topic', onSelectPackage);
  }, []);

  useEffect(() => {
    if (!turnstileKey || !turnstileRef.current || !turnstileReady) return;
    const render = () => {
      if (!window.turnstile || !turnstileRef.current || turnstileWidgetIdRef.current) return;
      const isDark = document.documentElement.classList.contains('dark');
      turnstileWidgetIdRef.current = window.turnstile.render(turnstileRef.current, {
        sitekey: turnstileKey,
        theme: isDark ? 'dark' : 'light',
        callback: (tok) => setTurnstileToken(tok),
        'expired-callback': () => setTurnstileToken(''),
        'error-callback': () => setTurnstileToken('')
      });
    };
    if (window.turnstile) {
      render();
    } else {
      let script = document.querySelector<HTMLScriptElement>(
        'script[src^="https://challenges.cloudflare.com/turnstile/v0/api.js"]'
      );
      if (!script) {
        script = document.createElement('script');
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }
      script.addEventListener('load', render);
      return () => {
        script?.removeEventListener('load', render);
      };
    }
  }, [turnstileKey, turnstileReady]);

  function buildBriefText(inquiryId?: string): string {
    return [
      `SARISA Robotics — Robotics Autonomy Project Brief${inquiryId ? ` (${inquiryId})` : ''}`,
      `------------------------------------------------------------`,
      `Name: ${name.trim() || 'Not specified'}`,
      `Email: ${email.trim() || 'Not specified'}`,
      `Company: ${company.trim() || 'Not specified'}`,
      `Scope: ${projectType}`,
      stackParam ? `Focus Reference: ${stackParam}` : null,
      `Platform: ${airframe}`,
      `Autonomy / Control: ${autopilot}`,
      `Compute / Sim: ${companion}`,
      `Timeline: ${timeline}`,
      `Engagement Model: ${budgetRange}`,
      utmSource ? `Source Attribution: ${utmSource}${utmMedium ? ` / ${utmMedium}` : ''}` : null,
      ``,
      `Mission & Engineering Requirements:`,
      message.trim() || 'Requesting initial technical scoping discussion.'
    ]
      .filter(Boolean)
      .join('\n');
  }

  function buildMailtoHref(inquiryId?: string): string {
    const subject = encodeURIComponent(
      `[SARISA Brief${inquiryId ? ` ${inquiryId}` : ''}] ${projectType} — ${airframe}`
    );
    const body = encodeURIComponent(buildBriefText(inquiryId));
    return `mailto:${FOUNDER_PROFILE.email}?subject=${subject}&body=${body}`;
  }

  function validate(): boolean {
    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your full name.');
      return false;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return false;
    }
    setError(null);
    return true;
  }

  async function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (honeypot.trim()) {
      setError('Submission blocked by spam check.');
      return;
    }
    if (!validate()) return;

    setSubmitting(true);
    setError(null);

    try {
      const resp = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          projectType,
          airframe,
          autopilot,
          companion,
          timeline,
          budgetRange,
          message: message.trim(),
          topic: topicParam,
          stack: stackParam,
          utmSource,
          utmMedium,
          utmCampaign,
          referrer,
          website_honeypot: honeypot,
          turnstileToken
        })
      });

      if (resp.ok) {
        const data = (await resp.json()) as {
          ok?: boolean;
          delivery?: string;
          inquiryId?: string;
          message?: string;
        };
        if (data.ok) {
          const refId = data.inquiryId || `SRQ-${Date.now().toString(36).toUpperCase()}`;
          const delivery = data.delivery || 'client_fallback';
          setResultState({
            inquiryId: refId,
            delivery,
            notice:
              delivery === 'client_fallback'
                ? 'Your structured brief is prepared below. Click "Open in Email App" (or copy the brief) to send directly to Sarisa Sai Dinesh.'
                : data.message || `Inquiry ${refId} sent and confirmed.`
          });
          setSubmitting(false);
          return;
        }
      }

      if (resp.status >= 400 && resp.status < 500 && resp.status !== 404 && resp.status !== 405) {
        const errData = (await resp.json().catch(() => ({}))) as { error?: string };
        setError(errData.error || 'Please check your form details and try again.');
        setSubmitting(false);
        return;
      }
    } catch {
      // Fallback to direct mailto / copy when API is offline
    }

    const fallbackId = `SRQ-${Date.now().toString(36).toUpperCase()}`;
    setResultState({
      inquiryId: fallbackId,
      delivery: 'client_fallback',
      notice:
        'Your structured brief is ready. Click "Open in Email App" or copy the formatted brief to share directly.'
    });
    setSubmitting(false);
  }

  async function handleCopyBrief() {
    if (!validate()) return;
    try {
      await navigator.clipboard.writeText(buildBriefText(resultState?.inquiryId));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setError('Clipboard unavailable; use the email link instead.');
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      onFocusCapture={() => setTurnstileReady(true)}
      noValidate
      aria-busy={submitting}
      className="rounded-[10px] border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-7 space-y-4"
    >
      <div className="border-b border-[var(--border)] pb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="sr-eyebrow">Direct Project Intake</p>
          <h2 className="mt-1 font-display text-[20px] font-bold text-[var(--text-primary)]">
            {compactTitle || 'Send a technical project brief'}
          </h2>
        </div>
        <span className="sr-status-pill sr-status-field">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Direct Review</span>
        </span>
      </div>

      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </label>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-[6px] border border-red-500/45 bg-red-500/10 px-3.5 py-2.5 text-[13.5px] font-medium text-red-600 dark:text-red-300"
        >
          {error}
        </div>
      )}

      {resultState && (
        <div
          role="status"
          className="rounded-[8px] border border-[var(--border-strong)] bg-[var(--bg-band)] p-4 space-y-3"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2
              className={`h-5 w-5 shrink-0 mt-0.5 ${
                resultState.delivery === 'client_fallback' ? 'text-[var(--amber)]' : 'text-[var(--emerald)]'
              }`}
              aria-hidden="true"
            />
            <div className="space-y-1">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--blueprint)]">
                {resultState.delivery === 'client_fallback'
                  ? `Brief Prepared · Ref ${resultState.inquiryId}`
                  : `Brief Sent · Ref ${resultState.inquiryId}`}
              </p>
              <p className="text-[13.5px] leading-relaxed text-[var(--text-primary)]">{resultState.notice}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <a href={buildMailtoHref(resultState.inquiryId)} className="sr-btn-primary">
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Open in Email App</span>
            </a>
            <button type="button" onClick={handleCopyBrief} className="sr-btn-secondary">
              {copied ? (
                <Check className="h-4 w-4 text-[var(--emerald)]" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{copied ? 'Copied brief' : 'Copy structured brief'}</span>
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-3.5 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="block text-[12.5px] font-medium text-[var(--text-secondary)]">Your name *</span>
          <input
            type="text"
            name="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Arjun Rao"
            className="sr-input"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="block text-[12.5px] font-medium text-[var(--text-secondary)]">Work or contact email *</span>
          <input
            type="email"
            name="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="arjun@robotics-team.com"
            className="sr-input"
          />
        </label>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="block text-[12.5px] font-medium text-[var(--text-secondary)]">Organization or lab</span>
          <input
            type="text"
            name="company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company, team, or lab"
            className="sr-input"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="block text-[12.5px] font-medium text-[var(--text-secondary)]">Engagement scope</span>
          <select
            name="projectType"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="sr-input"
          >
            {PROJECT_TYPES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-3">
        <label className="block space-y-1.5">
          <span className="block text-[12.5px] font-medium text-[var(--text-secondary)]">Platform</span>
          <select
            name="airframe"
            value={airframe}
            onChange={(e) => setAirframe(e.target.value)}
            className="sr-input"
          >
            {AIRFRAMES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="block text-[12.5px] font-medium text-[var(--text-secondary)]">Autonomy Stack</span>
          <select
            name="autopilot"
            value={autopilot}
            onChange={(e) => setAutopilot(e.target.value)}
            className="sr-input"
          >
            {AUTOPILOTS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="block text-[12.5px] font-medium text-[var(--text-secondary)]">Compute / Sim</span>
          <select
            name="companion"
            value={companion}
            onChange={(e) => setCompanion(e.target.value)}
            className="sr-input"
          >
            {COMPUTERS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="block text-[12.5px] font-medium text-[var(--text-secondary)]">Target timeline</span>
          <select
            name="timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="sr-input"
          >
            {TIMELINES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="block text-[12.5px] font-medium text-[var(--text-secondary)]">Engagement format</span>
          <select
            name="budgetRange"
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
            className="sr-input"
          >
            {BUDGET_RANGES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="block space-y-1.5">
        <span className="block text-[12.5px] font-medium text-[var(--text-secondary)]">
          Mission objectives &amp; current technical blockers
        </span>
        <textarea
          name="message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe what you need reviewed or prototyped (e.g. ArduPilot precision landing, ROS 2 navigation node, Gazebo SITL validation, ONNX/OpenCV pipeline)..."
          className="sr-input"
        />
      </label>

      {turnstileKey && <div ref={turnstileRef} className="pt-1" />}

      <div className="flex flex-wrap gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="sr-btn-primary flex-1 justify-center disabled:opacity-60"
        >
          {submitting ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Send className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{submitting ? 'Sending brief...' : 'Submit project brief'}</span>
        </button>
        <button type="button" onClick={handleCopyBrief} className="sr-btn-secondary justify-center">
          {copied ? (
            <>
              <Check className="h-4 w-4 text-[var(--emerald)]" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>Copy brief</span>
            </>
          )}
        </button>
      </div>

      <p className="m-0 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[var(--text-muted)]">
        <span className="inline-flex items-center gap-1.5">
          <Mail className="h-3.5 w-3.5 text-[var(--blueprint)]" aria-hidden="true" />
          <a href={`mailto:${FOUNDER_PROFILE.email}`} className="hover:text-[var(--blueprint)]">
            {FOUNDER_PROFILE.email}
          </a>
        </span>
        <span>NDA available prior to repository access</span>
      </p>
    </form>
  );
}
