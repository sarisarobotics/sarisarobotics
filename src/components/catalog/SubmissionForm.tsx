import { useEffect, useRef, useState, type SyntheticEvent } from 'react';
import { CheckCircle2, AlertCircle, Send, Sparkles } from 'lucide-react';
import {
  DOMAIN_LABELS,
  RESOURCE_TYPE_LABELS,
  type ResourceType,
  type RoboticsDomain
} from '../../types/robotics';
import { parseGitHubRepoUrl } from '../../lib/validation';

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: 'light' | 'dark' | 'auto';
          callback?: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: () => void;
        }
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

export default function SubmissionForm() {
  const [resourceName, setResourceName] = useState('');
  const [resourceUrl, setResourceUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [resourceType, setResourceType] = useState<ResourceType>('project');
  const [primaryDomain, setPrimaryDomain] = useState<RoboticsDomain>('mobile_robotics');
  const [description, setDescription] = useState('');
  const [documentationUrl, setDocumentationUrl] = useState('');
  const [suggestedTags, setSuggestedTags] = useState('');
  const [submitterName, setSubmitterName] = useState('');
  const [submitterEmail, setSubmitterEmail] = useState('');
  const [submitterAffiliation, setSubmitterAffiliation] = useState('');
  const [submitterNotes, setSubmitterNotes] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [autofillLoading, setAutofillLoading] = useState(false);
  const [autofillNotice, setAutofillNotice] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [claimSlug, setClaimSlug] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
    requiresSetup?: boolean;
  } | null>(null);
  const [turnstileToken, setTurnstileToken] = useState('');
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);

  const turnstileKey = (import.meta.env.PUBLIC_TURNSTILE_SITE_KEY || '').trim();

  async function autofillFromGitHub(candidateUrl: string) {
    const parsed = parseGitHubRepoUrl(candidateUrl);
    if (!parsed) {
      setAutofillNotice('Enter a valid github.com/owner/repo URL to fetch details.');
      return;
    }
    setAutofillLoading(true);
    setAutofillNotice(null);
    try {
      const resp = await fetch(`https://api.github.com/repos/${parsed.owner}/${parsed.repo}`, {
        headers: { Accept: 'application/vnd.github+json' }
      });
      if (!resp.ok) {
        setAutofillNotice(`GitHub returned ${resp.status}. You can still submit the link directly.`);
        return;
      }
      const data = (await resp.json()) as {
        name?: string;
        description?: string;
        homepage?: string;
        topics?: string[];
        license?: { spdx_id?: string | null };
      };
      setGithubUrl(parsed.canonicalUrl);
      if (!resourceUrl.trim()) setResourceUrl(data.homepage || parsed.canonicalUrl);
      if (!resourceName.trim() && data.name) setResourceName(data.name);
      if (!description.trim() && data.description) setDescription(data.description);
      if (!documentationUrl.trim() && data.homepage) setDocumentationUrl(data.homepage);
      if (!suggestedTags.trim() && Array.isArray(data.topics) && data.topics.length > 0) {
        setSuggestedTags(data.topics.slice(0, 6).join(', '));
      }
      if (data.license?.spdx_id && !submitterNotes.trim()) {
        setSubmitterNotes(`GitHub reported license: ${data.license.spdx_id}`);
      }
      setAutofillNotice(`Loaded metadata from github.com/${parsed.fullName}.`);
    } catch {
      setAutofillNotice('Unable to reach GitHub API right now. Fill fields manually.');
    } finally {
      setAutofillLoading(false);
    }
  }

  useEffect(() => {
    setHydrated(true);
    if (typeof window === 'undefined') return;
    const sp = new URLSearchParams(window.location.search);
    const claim = (sp.get('claim') || sp.get('update') || '').trim();
    if (!claim) return;

    (async () => {
      try {
        const resp = await fetch('/hub-catalog.json');
        if (!resp.ok) return;
        const list = (await resp.json()) as Array<{
          slug: string;
          title: string;
          source_url: string;
          github_url?: string | null;
          resource_type: ResourceType;
          primary_domain: RoboticsDomain;
          short_description: string;
          documentation_url?: string | null;
        }>;
        const target = list.find((item) => item.slug === claim);
        if (!target) return;
        setClaimSlug(target.slug);
        setResourceName(target.title);
        setResourceUrl(target.source_url);
        if (target.github_url) setGithubUrl(target.github_url);
        setResourceType(target.resource_type);
        setPrimaryDomain(target.primary_domain);
        if (!description) setDescription(target.short_description);
        if (target.documentation_url) setDocumentationUrl(target.documentation_url);
        setSubmitterNotes(`Maintainer claim / metadata update for card slug: ${target.slug}`);
      } catch {
        // Ignore claim prefill network failure cleanly
      }
    })();
  }, []);

  const [turnstileReadyToLoad, setTurnstileReadyToLoad] = useState(false);

  useEffect(() => {
    if (!turnstileKey || !turnstileContainerRef.current || !turnstileReadyToLoad) return;

    const renderWidget = () => {
      if (!window.turnstile || !turnstileContainerRef.current || turnstileWidgetIdRef.current) return;
      turnstileWidgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
        sitekey: turnstileKey,
        theme: 'auto',
        callback: (token) => setTurnstileToken(token),
        'expired-callback': () => setTurnstileToken(''),
        'error-callback': () => setTurnstileToken('')
      });
    };

    if (window.turnstile) {
      renderWidget();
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
      script.addEventListener('load', renderWidget);
      return () => {
        script?.removeEventListener('load', renderWidget);
        if (turnstileWidgetIdRef.current && window.turnstile) {
          window.turnstile.remove(turnstileWidgetIdRef.current);
          turnstileWidgetIdRef.current = null;
        }
      };
    }

    return () => {
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, [turnstileKey, turnstileReadyToLoad]);

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (honeypot.trim() !== '') {
      setStatusMessage({ type: 'error', text: 'Submission blocked by spam check.' });
      return;
    }
    setSubmitting(true);
    setFieldErrors({});
    setStatusMessage(null);

    const tagsArray = suggestedTags
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const detectedGh = parseGitHubRepoUrl(githubUrl || resourceUrl)?.canonicalUrl || null;
    const turnstileTokenInput = document.querySelector<HTMLInputElement>(
      'input[name="cf-turnstile-response"]'
    );

    const { submitResourceSuggestion } = await import('../../services/submissions');
    const result = await submitResourceSuggestion(
      {
        resource_name: resourceName,
        resource_url: resourceUrl,
        github_url: detectedGh,
        resource_type: resourceType,
        primary_domain: primaryDomain,
        description,
        documentation_url: documentationUrl || null,
        suggested_tags: tagsArray,
        submitter_name: submitterName,
        submitter_email: submitterEmail,
        submitter_affiliation: submitterAffiliation || null,
        submitter_notes: submitterNotes || null
      },
      turnstileToken || turnstileTokenInput?.value
    );

    setSubmitting(false);
    if (turnstileKey && turnstileWidgetIdRef.current && window.turnstile) {
      window.turnstile.reset(turnstileWidgetIdRef.current);
      setTurnstileToken('');
    }

    if (!result.ok) {
      if (result.errors) setFieldErrors(result.errors);
      setStatusMessage({
        type: 'error',
        text: result.message,
        requiresSetup: result.requiresSetup
      });
      return;
    }

    setStatusMessage({ type: 'success', text: result.message });
    setResourceName('');
    setResourceUrl('');
    setGithubUrl('');
    setDescription('');
    setDocumentationUrl('');
    setSuggestedTags('');
    setSubmitterNotes('');
  };

  const ghReadyUrl = parseGitHubRepoUrl(resourceUrl || githubUrl)?.canonicalUrl;
  const fieldCls =
    'mt-1.5 w-full min-h-[44px] rounded-xl border border-black/[0.12] bg-[#F5F5F7] px-3.5 py-2.5 text-[14px] text-[#1D1D1F] placeholder-[#6E6E73] focus:border-[#0066CC] focus:outline-none dark:border-white/[0.16] dark:bg-black dark:text-[#F5F5F7] dark:placeholder-[#A1A1A6] dark:focus:border-[#2997FF]';
  const labelCls = 'block text-[14px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]';
  const errorCls = 'mt-1.5 text-[12px] font-medium text-[#B91C1C] dark:text-[#FCA5A5]';

  if (statusMessage?.type === 'success') {
    return (
      <div className="sr-card p-8 sm:p-10 text-center space-y-5" role="status">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E8F5E9] text-[#14532D] dark:bg-[#062E1B] dark:text-[#6EE7B7]">
          <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
        </div>
        <div className="space-y-2">
          <h2 className="text-[28px] font-semibold tracking-[-0.02em] text-[#1D1D1F] dark:text-[#F5F5F7]">
            Submission queued for review
          </h2>
          <p className="mx-auto max-w-md text-[15px] leading-[1.55] text-[#6E6E73] dark:text-[#A1A1A6]">
            {statusMessage.text} Maintainers will check the upstream license file, ROS distro support, and documentation links before listing it.
          </p>
        </div>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => setStatusMessage(null)}
            className="sr-btn-primary"
          >
            Submit another resource
          </button>
          <a href="/explore/" className="sr-btn-secondary">
            Explore Catalogue &rarr;
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onFocus={() => setTurnstileReadyToLoad(true)}
      data-hydrated={hydrated ? 'true' : 'false'}
      className="sr-card space-y-6 p-6 sm:p-8"
      noValidate
    >
      {/* Spam honeypot (hidden from visual users & screen readers) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="sub-website">Leave empty</label>
        <input
          id="sub-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {statusMessage && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-2xl bg-[#FEF3C7] p-4 text-[14px] text-[#78350F] dark:bg-[#3B2204] dark:text-[#FCD34D]"
        >
          <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-medium">{statusMessage.text}</p>
            {statusMessage.requiresSetup && (
              <p className="mt-1 text-[12px]">
                See <a href="/docs/" className="underline font-semibold">Documentation</a> for backend setup.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Step 1: 4 Required Fields + Instant GitHub Autofill */}
      <div className="space-y-5">
        {claimSlug && (
          <div className="rounded-2xl bg-[#E6F2FF] px-4 py-3 text-[13px] text-[#004488] dark:bg-[#0A2540] dark:text-[#7DD3FC]">
            <strong>Maintainer claim / metadata update:</strong> pre-filled from{' '}
            <a href={`/resources/${claimSlug}/`} className="underline font-semibold">
              {claimSlug}
            </a>
            . Edit outdated fields or add updated ROS/license notes below.
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/[0.08] pb-4 dark:border-white/[0.1]">
          <div>
            <h2 className="text-[21px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">Core Details</h2>
            <p className="mt-1 text-[14px] text-[#6E6E73] dark:text-[#A1A1A6]">Only name, URL, type, and email are required.</p>
          </div>
          {ghReadyUrl && (
            <button
              type="button"
              disabled={autofillLoading}
              onClick={() => autofillFromGitHub(ghReadyUrl)}
              className="sr-btn-secondary text-[13px] disabled:opacity-60"
            >
              <Sparkles className="h-4 w-4 text-[#0066CC] dark:text-[#2997FF]" aria-hidden="true" />
              {autofillLoading ? 'Loading GitHub...' : 'Auto-fill from GitHub'}
            </button>
          )}
        </div>

        {autofillNotice && (
          <p className="rounded-2xl bg-[#E6F2FF] px-4 py-2.5 text-[13px] text-[#004488] dark:bg-[#0A2540] dark:text-[#7DD3FC]">
            {autofillNotice}
          </p>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="sub-url" className={labelCls}>
              Official or GitHub URL <span className="text-[#0066CC] dark:text-[#2997FF]">*</span>
            </label>
            <input
              id="sub-url"
              type="url"
              required
              value={resourceUrl}
              onChange={(e) => setResourceUrl(e.target.value)}
              onBlur={(e) => {
                const urlVal = e.target.value;
                if (parseGitHubRepoUrl(urlVal) && !resourceName.trim()) {
                  autofillFromGitHub(urlVal);
                }
              }}
              placeholder="https://github.com/owner/repository or https://example.org"
              className={fieldCls}
            />
            {fieldErrors.resource_url && <p className={errorCls}>{fieldErrors.resource_url}</p>}
          </div>

          <div>
            <label htmlFor="sub-name" className={labelCls}>
              Resource Name <span className="text-[#0066CC] dark:text-[#2997FF]">*</span>
            </label>
            <input
              id="sub-name"
              type="text"
              required
              value={resourceName}
              onChange={(e) => setResourceName(e.target.value)}
              placeholder="e.g., FAST-LIO2, Foxglove Studio"
              className={fieldCls}
            />
            {fieldErrors.resource_name && <p className={errorCls}>{fieldErrors.resource_name}</p>}
          </div>

          <div>
            <label htmlFor="sub-type" className={labelCls}>
              Resource Type <span className="text-[#0066CC] dark:text-[#2997FF]">*</span>
            </label>
            <select
              id="sub-type"
              value={resourceType}
              onChange={(e) => setResourceType(e.target.value as ResourceType)}
              className={fieldCls}
            >
              {Object.entries(RESOURCE_TYPE_LABELS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="sub-submitter-email" className={labelCls}>
              Your Contact Email (never published) <span className="text-[#0066CC] dark:text-[#2997FF]">*</span>
            </label>
            <input
              id="sub-submitter-email"
              type="email"
              required
              value={submitterEmail}
              onChange={(e) => setSubmitterEmail(e.target.value)}
              placeholder="engineer@example.org"
              className={fieldCls}
            />
            {fieldErrors.submitter_email && <p className={errorCls}>{fieldErrors.submitter_email}</p>}
          </div>
        </div>
      </div>

      {/* Step 2: Optional Context & Technical Metadata */}
      <details className="rounded-2xl bg-[#F5F5F7] p-4 dark:bg-black">
        <summary className="min-h-[36px] cursor-pointer text-[14px] font-semibold text-[#1D1D1F] hover:text-[#0066CC] dark:text-[#F5F5F7] dark:hover:text-[#2997FF]">
          Optional technical details (domain, description, docs, tags)
        </summary>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="sub-github" className={labelCls}>
              GitHub Repository URL
            </label>
            <input
              id="sub-github"
              type="url"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              placeholder="https://github.com/owner/repository"
              className={`${fieldCls} !bg-white dark:!bg-[#1D1D1F]`}
            />
            {fieldErrors.github_url && <p className={errorCls}>{fieldErrors.github_url}</p>}
          </div>

          <div>
            <label htmlFor="sub-domain" className={labelCls}>
              Primary Domain
            </label>
            <select
              id="sub-domain"
              value={primaryDomain}
              onChange={(e) => setPrimaryDomain(e.target.value as RoboticsDomain)}
              className={`${fieldCls} !bg-white dark:!bg-[#1D1D1F]`}
            >
              {Object.entries(DOMAIN_LABELS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="sub-desc" className={labelCls}>
              Short Technical Summary
            </label>
            <textarea
              id="sub-desc"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Supported ROS versions, simulator compatibility, hardware targets..."
              className={`${fieldCls} !bg-white dark:!bg-[#1D1D1F]`}
            />
          </div>

          <div>
            <label htmlFor="sub-docs" className={labelCls}>
              Documentation URL
            </label>
            <input
              id="sub-docs"
              type="url"
              value={documentationUrl}
              onChange={(e) => setDocumentationUrl(e.target.value)}
              placeholder="https://docs.example.org"
              className={`${fieldCls} !bg-white dark:!bg-[#1D1D1F]`}
            />
            {fieldErrors.documentation_url && <p className={errorCls}>{fieldErrors.documentation_url}</p>}
          </div>

          <div>
            <label htmlFor="sub-tags" className={labelCls}>
              Tags (comma-separated)
            </label>
            <input
              id="sub-tags"
              type="text"
              value={suggestedTags}
              onChange={(e) => setSuggestedTags(e.target.value)}
              placeholder="ros2, lidar-slam, px4, cpp"
              className={`${fieldCls} !bg-white dark:!bg-[#1D1D1F]`}
            />
          </div>

          <div>
            <label htmlFor="sub-submitter-name" className={labelCls}>
              Your Name or Handle
            </label>
            <input
              id="sub-submitter-name"
              type="text"
              value={submitterName}
              onChange={(e) => setSubmitterName(e.target.value)}
              placeholder="Alex Rivera (@arivera)"
              className={`${fieldCls} !bg-white dark:!bg-[#1D1D1F]`}
            />
            {fieldErrors.submitter_name && <p className={errorCls}>{fieldErrors.submitter_name}</p>}
          </div>

          <div>
            <label htmlFor="sub-affiliation" className={labelCls}>
              Lab or Organization
            </label>
            <input
              id="sub-affiliation"
              type="text"
              value={submitterAffiliation}
              onChange={(e) => setSubmitterAffiliation(e.target.value)}
              placeholder="Maintainer, Student, Autonomy Team"
              className={`${fieldCls} !bg-white dark:!bg-[#1D1D1F]`}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="sub-notes" className={labelCls}>
              License or Testing Notes
            </label>
            <input
              id="sub-notes"
              type="text"
              value={submitterNotes}
              onChange={(e) => setSubmitterNotes(e.target.value)}
              placeholder="Tested on ROS 2 Jazzy; Apache-2.0 LICENSE checked"
              className={`${fieldCls} !bg-white dark:!bg-[#1D1D1F]`}
            />
          </div>
        </div>
      </details>

      {turnstileKey && (
        <div
          ref={turnstileContainerRef}
          role="group"
          className="min-h-[65px]"
          aria-label="Spam protection verification"
        ></div>
      )}

      <div className="flex flex-col gap-3 border-t border-black/[0.08] pt-5 dark:border-white/[0.1] sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[13px] text-[#6E6E73] dark:text-[#A1A1A6]">
          All suggestions enter moderator review before publication.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="sr-btn-primary disabled:opacity-60"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {submitting ? 'Submitting...' : 'Submit Resource'}
        </button>
      </div>
    </form>
  );
}
