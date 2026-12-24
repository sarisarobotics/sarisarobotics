import { useEffect, useRef, useState, type SyntheticEvent } from 'react';
import { CheckCircle2, AlertCircle, Send } from 'lucide-react';
import {
  DOMAIN_LABELS,
  RESOURCE_TYPE_LABELS,
  type ResourceType,
  type RoboticsDomain
} from '../../types/robotics';
import { submitResourceSuggestion } from '../../services/submissions';
import { getTurnstileSiteKey } from '../../lib/supabase';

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

  const [submitting, setSubmitting] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
    requiresSetup?: boolean;
  } | null>(null);
  const [turnstileToken, setTurnstileToken] = useState('');
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);

  const turnstileKey = getTurnstileSiteKey();

  function loadVerifiedExample() {
    setResourceName('KISS-ICP LiDAR Odometry');
    setResourceUrl('https://github.com/PRBonn/kiss-icp');
    setGithubUrl('https://github.com/PRBonn/kiss-icp');
    setResourceType('library');
    setPrimaryDomain('ai_perception');
    setDescription(
      'Sensor-agnostic 3D LiDAR odometry pipeline supporting ROS 2 Humble/Jazzy bags and real-time mobile robots without manual parameter tuning.'
    );
    setDocumentationUrl('https://github.com/PRBonn/kiss-icp');
    setSuggestedTags('lidar-odometry, slam, ros2, cpp, mit');
    setSubmitterNotes('Tested on Ubuntu 24.04 + ROS 2 Jazzy; verified MIT LICENSE at repo root.');
  }

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!turnstileKey || !turnstileContainerRef.current) return;

    const renderWidget = () => {
      if (!window.turnstile || !turnstileContainerRef.current || turnstileWidgetIdRef.current) return;
      turnstileWidgetIdRef.current = window.turnstile.render(turnstileContainerRef.current, {
        sitekey: turnstileKey,
        theme: 'light',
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
  }, [turnstileKey]);

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setFieldErrors({});
    setStatusMessage(null);

    const tagsArray = suggestedTags
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const turnstileTokenInput = document.querySelector<HTMLInputElement>(
      'input[name="cf-turnstile-response"]'
    );

    const result = await submitResourceSuggestion(
      {
        resource_name: resourceName,
        resource_url: resourceUrl,
        github_url: githubUrl || null,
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

  return (
    <form
      onSubmit={handleSubmit}
      data-hydrated={hydrated ? 'true' : 'false'}
      className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
      noValidate
    >
      {statusMessage && (
        <div
          role="alert"
          className={`flex items-start gap-3 rounded-lg border p-4 text-sm ${
            statusMessage.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-amber-300 bg-amber-50 text-amber-950'
          }`}
        >
          {statusMessage.type === 'success' ? (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600 mt-0.5" />
          ) : (
            <AlertCircle className="h-5 w-5 shrink-0 text-amber-600 mt-0.5" />
          )}
          <div>
            <p className="font-medium">{statusMessage.text}</p>
            {statusMessage.requiresSetup && (
              <p className="mt-1 text-xs text-amber-900">
                See <a href="/docs" className="underline font-semibold">Platform Documentation</a> for Supabase setup and Edge Function deployment steps.
              </p>
            )}
          </div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="sub-name" className="block text-sm font-semibold text-navy-900">
            Resource Name <span className="text-red-600">*</span>
          </label>
          <input
            id="sub-name"
            type="text"
            required
            value={resourceName}
            onChange={(e) => setResourceName(e.target.value)}
            placeholder="e.g., FAST-LIO2, Foxglove Studio, PX4 Offboard Template"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
          />
          {fieldErrors.resource_name && <p className="mt-1 text-xs text-red-600">{fieldErrors.resource_name}</p>}
        </div>

        <div>
          <label htmlFor="sub-url" className="block text-sm font-semibold text-navy-900">
            Official Resource URL <span className="text-red-600">*</span>
          </label>
          <input
            id="sub-url"
            type="url"
            required
            value={resourceUrl}
            onChange={(e) => setResourceUrl(e.target.value)}
            placeholder="https://example.org/project"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
          />
          {fieldErrors.resource_url && <p className="mt-1 text-xs text-red-600">{fieldErrors.resource_url}</p>}
        </div>

        <div>
          <label htmlFor="sub-github" className="block text-sm font-semibold text-navy-900">
            GitHub Repository URL (if applicable)
          </label>
          <input
            id="sub-github"
            type="url"
            value={githubUrl}
            onChange={(e) => setGithubUrl(e.target.value)}
            placeholder="https://github.com/owner/repository"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
          />
          {fieldErrors.github_url && <p className="mt-1 text-xs text-red-600">{fieldErrors.github_url}</p>}
        </div>

        <div>
          <label htmlFor="sub-type" className="block text-sm font-semibold text-navy-900">
            Resource Classification <span className="text-red-600">*</span>
          </label>
          <select
            id="sub-type"
            value={resourceType}
            onChange={(e) => setResourceType(e.target.value as ResourceType)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
          >
            {Object.entries(RESOURCE_TYPE_LABELS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sub-domain" className="block text-sm font-semibold text-navy-900">
            Primary Robotics Domain <span className="text-red-600">*</span>
          </label>
          <select
            id="sub-domain"
            value={primaryDomain}
            onChange={(e) => setPrimaryDomain(e.target.value as RoboticsDomain)}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
          >
            {Object.entries(DOMAIN_LABELS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="sub-desc" className="block text-sm font-semibold text-navy-900">
            Technical Description <span className="text-red-600">*</span>
          </label>
          <textarea
            id="sub-desc"
            rows={4}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe what the project does, supported ROS distributions or simulators, hardware compatibility, and why engineers should inspect it..."
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
          />
          {fieldErrors.description && <p className="mt-1 text-xs text-red-600">{fieldErrors.description}</p>}
        </div>

        <div>
          <label htmlFor="sub-docs" className="block text-sm font-semibold text-navy-900">
            Documentation URL
          </label>
          <input
            id="sub-docs"
            type="url"
            value={documentationUrl}
            onChange={(e) => setDocumentationUrl(e.target.value)}
            placeholder="https://docs.example.org"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
          />
          {fieldErrors.documentation_url && <p className="mt-1 text-xs text-red-600">{fieldErrors.documentation_url}</p>}
        </div>

        <div>
          <label htmlFor="sub-tags" className="block text-sm font-semibold text-navy-900">
            Suggested Tags (comma-separated)
          </label>
          <input
            id="sub-tags"
            type="text"
            value={suggestedTags}
            onChange={(e) => setSuggestedTags(e.target.value)}
            placeholder="ros2, lidar-slam, px4, cpp"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      <div className="border-t border-slate-200 pt-5 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="sub-submitter-name" className="block text-sm font-semibold text-navy-900">
            Your Name / GitHub Handle <span className="text-red-600">*</span>
          </label>
          <input
            id="sub-submitter-name"
            type="text"
            required
            value={submitterName}
            onChange={(e) => setSubmitterName(e.target.value)}
            placeholder="e.g., Alex Rivera (@arivera)"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
          />
          {fieldErrors.submitter_name && <p className="mt-1 text-xs text-red-600">{fieldErrors.submitter_name}</p>}
        </div>

        <div>
          <label htmlFor="sub-submitter-email" className="block text-sm font-semibold text-navy-900">
            Contact Email (never published publicly) <span className="text-red-600">*</span>
          </label>
          <input
            id="sub-submitter-email"
            type="email"
            required
            value={submitterEmail}
            onChange={(e) => setSubmitterEmail(e.target.value)}
            placeholder="engineer@example.org"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
          />
          {fieldErrors.submitter_email && <p className="mt-1 text-xs text-red-600">{fieldErrors.submitter_email}</p>}
        </div>

        <div>
          <label htmlFor="sub-affiliation" className="block text-sm font-semibold text-navy-900">
            Affiliation / Lab / Role (optional)
          </label>
          <input
            id="sub-affiliation"
            type="text"
            value={submitterAffiliation}
            onChange={(e) => setSubmitterAffiliation(e.target.value)}
            placeholder="Maintainer, Student, Autonomy Engineer..."
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="sub-notes" className="block text-sm font-semibold text-navy-900">
            License / Verification Notes (optional)
          </label>
          <input
            id="sub-notes"
            type="text"
            value={submitterNotes}
            onChange={(e) => setSubmitterNotes(e.target.value)}
            placeholder="Tested on ROS 2 Jazzy; Apache-2.0 in LICENSE file"
            className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      {turnstileKey && (
        <div ref={turnstileContainerRef} className="min-h-[65px]" aria-label="Bot protection verification"></div>
      )}

      <div className="rounded-[6px] border border-slate-200 bg-slate-50 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-800">
              LIVE CARD PREVIEW · MODERATED QUEUE
            </span>
            <p className="text-xs text-slate-600">
              Verify how your entry will appear on the Hub before moderator review.
            </p>
          </div>
          <button
            type="button"
            onClick={loadVerifiedExample}
            className="rounded-[4px] border border-cyan-300 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-800 hover:bg-cyan-50"
          >
            Load Sample Entry
          </button>
        </div>
        <div className="rounded-[6px] border border-slate-300 bg-white p-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-slate-500">
            <span className="rounded-[4px] bg-navy-950 px-2 py-0.5 text-white">
              {RESOURCE_TYPE_LABELS[resourceType]}
            </span>
            <span>{DOMAIN_LABELS[primaryDomain]}</span>
          </div>
          <h3 className="mt-1.5 text-sm font-bold text-navy-950">
            {resourceName.trim() || 'Your Robotics Stack Name'}
          </h3>
          <p className="mt-1 text-xs text-slate-600">
            {description.trim() ||
              'Your concise engineering summary covering ROS 2 support, simulator compatibility, and hardware requirements.'}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-slate-500">
          All submissions enter a moderated <code className="rounded bg-slate-100 px-1.5 py-0.5">pending</code> review queue. Unverified resources never publish automatically.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60 transition-colors"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {submitting ? 'Submitting...' : 'Submit for Moderation'}
        </button>
      </div>
    </form>
  );
}
