import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Check, CheckCircle2, Copy, Mail, Send, ShieldCheck } from 'lucide-react';
import { FOUNDER_PROFILE } from '../../content/founder';

const PROJECT_TYPES = [
  '1-Week Paid Autonomy & Architecture Audit',
  '2-Week Gazebo + PX4/ArduPilot SITL Sprint',
  'Precision Landing & Moving-Pad Module',
  'Onboard Edge Vision & GStreamer Pipeline (Jetson)',
  'Offboard UAV Autonomy & B-Spline Planning',
  'SARISA UAS Commercial Stack Evaluation',
  'Freelance UAV Autonomy Engineering Project'
] as const;

const TOPIC_TO_PROJECT_TYPE: Record<string, string> = {
  audit: '1-Week Paid Autonomy & Architecture Audit',
  'sitl-sprint': '2-Week Gazebo + PX4/ArduPilot SITL Sprint',
  'precision-landing': 'Precision Landing & Moving-Pad Module',
  'perception-poc': 'Onboard Edge Vision & GStreamer Pipeline (Jetson)',
  'srv-01': 'SARISA UAS Commercial Stack Evaluation',
  'srv-02': 'Offboard UAV Autonomy & B-Spline Planning',
  'srv-03': 'Onboard Edge Vision & GStreamer Pipeline (Jetson)',
  'srv-04': '1-Week Paid Autonomy & Architecture Audit',
  'uas-evaluation': 'SARISA UAS Commercial Stack Evaluation',
  freelance: 'Freelance UAV Autonomy Engineering Project'
};

const AIRFRAMES = ['quad_x', 'hex_x', 'fixed-wing', 'hybrid-vtol', 'custom'] as const;
const AUTOPILOTS = ['PX4', 'ArduPilot', 'Custom'] as const;
const COMPUTERS = [
  'NVIDIA Jetson Orin / Xavier',
  'Raspberry Pi 4 / 5',
  'x86 Industrial Companion',
  'Autopilot Only (No Companion)'
] as const;
const TIMELINES = [
  'Immediate (1–2 weeks)',
  'Within 30 days',
  '1–3 months',
  'Flexible / Exploratory'
] as const;
const BUDGET_RANGES = [
  '$500 – $1,500 (Audit / Review)',
  '$1,500 – $4,000 (2-Week SITL Sprint)',
  '$4,000 – $10,000 (Autonomy Module)',
  '$10,000+ (End-to-End / Retainer)',
  'Discuss on Call'
] as const;

interface Props {
  defaultTopic?: string;
  compactTitle?: string;
}

export default function ContactInquiryForm({ defaultTopic, compactTitle }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [projectType, setProjectType] = useState<string>(
    (defaultTopic && TOPIC_TO_PROJECT_TYPE[defaultTopic]) || PROJECT_TYPES[6]
  );
  const [airframe, setAirframe] = useState<string>(AIRFRAMES[0]);
  const [autopilot, setAutopilot] = useState<string>(AUTOPILOTS[0]);
  const [companion, setCompanion] = useState<string>(COMPUTERS[0]);
  const [timeline, setTimeline] = useState<string>(TIMELINES[0]);
  const [budgetRange, setBudgetRange] = useState<string>(BUDGET_RANGES[1]);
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

  // Read ?topic=, ?stack=, and UTM attribution on mount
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
      setMessage((prev) => prev || `Requesting evaluation & integration scope for ${s}.`);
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

  // Listen for custom package selection events emitted from /freelance/ package buttons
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

  // Optional Turnstile load on user focus
  useEffect(() => {
    if (!turnstileKey || !turnstileRef.current || !turnstileReady) return;
    const render = () => {
      if (!window.turnstile || !turnstileRef.current || turnstileWidgetIdRef.current) return;
      turnstileWidgetIdRef.current = window.turnstile.render(turnstileRef.current, {
        sitekey: turnstileKey,
        theme: 'dark',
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
      `SARISA Robotics — UAV Autonomy Project Brief${inquiryId ? ` (${inquiryId})` : ''}`,
      `------------------------------------------------------------`,
      `Name: ${name.trim() || 'Not specified'}`,
      `Email: ${email.trim() || 'Not specified'}`,
      `Company: ${company.trim() || 'Not specified'}`,
      `Project Type: ${projectType}`,
      stackParam ? `Requested Stack: ${stackParam}` : null,
      `Airframe: ${airframe}`,
      `Target Autopilot: ${autopilot}`,
      `Companion Computer: ${companion}`,
      `Timeline: ${timeline}`,
      `Budget Range: ${budgetRange}`,
      utmSource ? `Source Attribution: ${utmSource}${utmMedium ? ` / ${utmMedium}` : ''}` : null,
      ``,
      `Mission & Engineering Requirements:`,
      message.trim() || 'Requesting initial technical scoping call.'
    ]
      .filter(Boolean)
      .join('\n');
  }

  function buildMailtoHref(inquiryId?: string): string {
    const subject = encodeURIComponent(
      `[SARISA UAV Brief${inquiryId ? ` ${inquiryId}` : ''}] ${projectType} — ${airframe} (${autopilot})`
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

  async function handleSubmit(e: FormEvent) {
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
          error?: string;
        };
        if (data.ok) {
          const refId = data.inquiryId || `SRQ-${Date.now().toString(36).toUpperCase()}`;
          const delivery = data.delivery || 'client_fallback';
          setResultState({
            inquiryId: refId,
            delivery,
            notice:
              delivery === 'client_fallback'
                ? 'Your structured UAV brief is ready. Click "Open in Email App" below (or copy the brief) to send it directly to Sarisa Sai Dinesh.'
                : data.message || `Inquiry ${refId} delivered! Expect a technical reply within 24 hours.`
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
      // Static preview or offline fallback — seamlessly prepare mailto + brief summary
    }

    const fallbackId = `SRQ-${Date.now().toString(36).toUpperCase()}`;
    setResultState({
      inquiryId: fallbackId,
      delivery: 'client_fallback',
      notice:
        'Your structured UAV brief is ready. Send via your email app below or copy the formatted brief to share directly.'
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
      className="aero-glass p-6 sm:p-7 space-y-4"
    >
      <div className="border-b border-[rgba(241,236,228,0.12)] pb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="eyebrow-label text-[#22D3EE]">Structured UAV Engineering Intake</p>
          <h2 className="font-display mt-1 text-[20px] font-bold text-[#F1ECE4]">
            {compactTitle || 'Send a Project Brief or Evaluation Request'}
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#34C759]/40 bg-[#34C759]/10 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-[#86EFAC]">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>24h Reply SLA</span>
        </span>
      </div>

      {/* Honeypot anti-spam trap */}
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
          className="rounded-[10px] border border-[#EF4444]/50 bg-[#EF4444]/10 px-3.5 py-2.5 text-[13px] text-[#FCA5A5]"
        >
          {error}
        </div>
      )}

      {resultState && (
        <div
          role="status"
          className="rounded-[12px] border border-[#22D3EE]/45 bg-[#070B11] p-4 space-y-3"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#34C759] mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#22D3EE]">
                Brief Prepared &middot; Ref {resultState.inquiryId}
              </p>
              <p className="text-[13.5px] leading-relaxed text-[#F1ECE4]">{resultState.notice}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <a href={buildMailtoHref(resultState.inquiryId)} className="sr-btn-primary !min-h-[38px] !px-4 !text-[11px]">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open in Email App</span>
            </a>
            <button
              type="button"
              onClick={handleCopyBrief}
              className="sr-btn-secondary !min-h-[38px] !px-4 !text-[11px]"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#34C759]" aria-hidden="true" /> : <Copy className="h-3.5 w-3.5" aria-hidden="true" />}
              <span>{copied ? 'Copied Brief' : 'Copy Structured Brief'}</span>
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-3.5 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A8B3C2]">
            Your Name *
          </span>
          <input
            type="text"
            name="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Arjun Rao"
            className="w-full rounded-[10px] border border-[rgba(241,236,228,0.16)] bg-[#070B11] px-3 py-2.5 text-[13.5px] text-[#F1ECE4] placeholder:text-[#8B96A6] focus:border-[#22D3EE] focus:outline-none"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A8B3C2]">
            Work / Contact Email *
          </span>
          <input
            type="email"
            name="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="arjun@dronecompany.com"
            className="w-full rounded-[10px] border border-[rgba(241,236,228,0.16)] bg-[#070B11] px-3 py-2.5 text-[13.5px] text-[#F1ECE4] placeholder:text-[#8B96A6] focus:border-[#22D3EE] focus:outline-none"
          />
        </label>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <label className="block space-y-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A8B3C2]">
            Company / Lab
          </span>
          <input
            type="text"
            name="company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Startup, OEM, or R&D Lab"
            className="w-full rounded-[10px] border border-[rgba(241,236,228,0.16)] bg-[#070B11] px-3 py-2.5 text-[13.5px] text-[#F1ECE4] placeholder:text-[#8B96A6] focus:border-[#22D3EE] focus:outline-none"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A8B3C2]">
            Project Type / Package
          </span>
          <select
            name="projectType"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="w-full rounded-[10px] border border-[rgba(241,236,228,0.16)] bg-[#070B11] px-3 py-2.5 text-[13.5px] text-[#F1ECE4] focus:border-[#22D3EE] focus:outline-none"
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
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A8B3C2]">
            Airframe
          </span>
          <select
            name="airframe"
            value={airframe}
            onChange={(e) => setAirframe(e.target.value)}
            className="w-full rounded-[10px] border border-[rgba(241,236,228,0.16)] bg-[#070B11] px-3 py-2.5 font-mono text-[12.5px] text-[#F1ECE4] focus:border-[#22D3EE] focus:outline-none"
          >
            {AIRFRAMES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A8B3C2]">
            Autopilot
          </span>
          <select
            name="autopilot"
            value={autopilot}
            onChange={(e) => setAutopilot(e.target.value)}
            className="w-full rounded-[10px] border border-[rgba(241,236,228,0.16)] bg-[#070B11] px-3 py-2.5 font-mono text-[12.5px] text-[#F1ECE4] focus:border-[#22D3EE] focus:outline-none"
          >
            {AUTOPILOTS.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A8B3C2]">
            Companion
          </span>
          <select
            name="companion"
            value={companion}
            onChange={(e) => setCompanion(e.target.value)}
            className="w-full rounded-[10px] border border-[rgba(241,236,228,0.16)] bg-[#070B11] px-3 py-2.5 text-[12.5px] text-[#F1ECE4] focus:border-[#22D3EE] focus:outline-none"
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
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A8B3C2]">
            Target Timeline
          </span>
          <select
            name="timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="w-full rounded-[10px] border border-[rgba(241,236,228,0.16)] bg-[#070B11] px-3 py-2.5 text-[13px] text-[#F1ECE4] focus:border-[#22D3EE] focus:outline-none"
          >
            {TIMELINES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A8B3C2]">
            Budget Range
          </span>
          <select
            name="budgetRange"
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
            className="w-full rounded-[10px] border border-[rgba(241,236,228,0.16)] bg-[#070B11] px-3 py-2.5 text-[13px] text-[#F1ECE4] focus:border-[#22D3EE] focus:outline-none"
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
        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#A8B3C2]">
          Mission Requirements &amp; Current Blockers
        </span>
        <textarea
          name="message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe what you need validated in SITL or on hardware (e.g. PX4 offboard precision landing, NED/ENU cleanup, Jetson ONNX + GStreamer detection)..."
          className="w-full rounded-[10px] border border-[rgba(241,236,228,0.16)] bg-[#070B11] px-3 py-2.5 text-[13.5px] text-[#F1ECE4] placeholder:text-[#8B96A6] focus:border-[#22D3EE] focus:outline-none"
        />
      </label>

      {turnstileKey && <div ref={turnstileRef} className="pt-1" />}

      <div className="flex flex-wrap gap-3 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="sr-btn-primary flex-1 justify-center disabled:opacity-60"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{submitting ? 'Sending Brief...' : 'Submit Project Brief'}</span>
        </button>
        <button
          type="button"
          onClick={handleCopyBrief}
          className="sr-btn-secondary justify-center"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#34C759]" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy Brief</span>
            </>
          )}
        </button>
      </div>

      <p className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#8B96A6]">
        <span className="inline-flex items-center gap-1.5">
          <Mail className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
          <a href={`mailto:${FOUNDER_PROFILE.email}`} className="hover:text-[#22D3EE]">
            {FOUNDER_PROFILE.email}
          </a>
        </span>
        <span>Mutual NDA available before codebase review</span>
      </p>
    </form>
  );
}
