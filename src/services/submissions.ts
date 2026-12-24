import { getEdgeFunctionsBaseUrl, getSupabaseClient, isSupabaseConfigured } from '../lib/supabase';
import { validateSubmissionInput } from '../lib/validation';
import type { ResourceSubmission } from '../types/robotics';

export interface SubmissionResult {
  ok: boolean;
  message: string;
  submissionId?: string;
  errors?: Record<string, string>;
  requiresSetup?: boolean;
}

export async function submitResourceSuggestion(
  input: ResourceSubmission,
  turnstileToken?: string
): Promise<SubmissionResult> {
  const validation = validateSubmissionInput(input);
  if (!validation.valid) {
    return {
      ok: false,
      message: 'Please fix the highlighted validation errors.',
      errors: validation.errors
    };
  }

  const emailHandle = input.submitter_email.trim().split('@')[0] || 'Contributor';
  const fallbackDesc = `${input.resource_name.trim()} submitted for verification at ${input.resource_url.trim()}.`;

  const sanitizedPayload = {
    resource_name: input.resource_name.trim(),
    resource_url: input.resource_url.trim(),
    github_url: input.github_url?.trim() || null,
    resource_type: input.resource_type,
    primary_domain: input.primary_domain || 'mobile_robotics',
    description: input.description?.trim() ? input.description.trim() : fallbackDesc,
    documentation_url: input.documentation_url?.trim() || null,
    suggested_tags: input.suggested_tags
      .map((t) => t.trim().toLowerCase())
      .filter(Boolean)
      .slice(0, 12),
    submitter_name: input.submitter_name?.trim() || emailHandle,
    submitter_email: input.submitter_email.trim(),
    submitter_affiliation: input.submitter_affiliation?.trim() || null,
    submitter_notes: input.submitter_notes?.trim() || null,
    turnstile_token: turnstileToken || undefined
  };

  // Prefer server-side Supabase Edge Function (handles Turnstile + IP rate limiting)
  const edgeBase = getEdgeFunctionsBaseUrl();
  if (edgeBase) {
    try {
      const response = await fetch(`${edgeBase}/submit-resource`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sanitizedPayload)
      });
      if (response.ok) {
        const body = (await response.json()) as { id?: string; message?: string };
        return {
          ok: true,
          submissionId: body.id,
          message:
            body.message ||
            'Submission received and placed in the moderator review queue. Approved resources appear after verification.'
        };
      }
      if (response.status !== 404) {
        const errBody = (await response.json().catch(() => ({}))) as { error?: string };
        return {
          ok: false,
          message: errBody.error || `Submission rejected (${response.status}).`
        };
      }
    } catch {
      // Fall through to direct RLS-enforced insert if Edge Function isn't deployed yet
    }
  }

  // Direct Supabase RLS-protected INSERT (review_status forced to 'pending')
  const supabase = getSupabaseClient();
  if (!supabase || !isSupabaseConfigured()) {
    return {
      ok: false,
      requiresSetup: true,
      message:
        'Supabase is not configured in this preview environment. Configure PUBLIC_SUPABASE_URL and PUBLIC_SUPABASE_ANON_KEY (and deploy 001_initial_schema.sql) to enable live submission persistence.'
    };
  }

  const { data: sessionRes } = await supabase.auth.getSession();
  const submitterUserId = sessionRes.session?.user?.id ?? null;

  const { turnstile_token: _ignored, ...dbInsert } = sanitizedPayload;
  const { error } = await supabase.from('submissions').insert({
    ...dbInsert,
    submitter_user_id: submitterUserId,
    review_status: 'pending'
  });

  if (error) {
    return {
      ok: false,
      message: error.message || 'Unable to submit resource right now.'
    };
  }

  return {
    ok: true,
    message:
      'Thank you! Your suggestion has entered the pending review queue and will be evaluated by an administrator before publication.'
  };
}
