import { getEdgeFunctionsBaseUrl } from '../lib/supabase';
import { parseGitHubRepoUrl } from '../lib/validation';
import type { GitHubImportDraft } from '../types/robotics';

export interface GitHubImportResponse {
  ok: boolean;
  draft?: GitHubImportDraft;
  error?: string;
  requiresBackend?: boolean;
}

export async function requestGitHubImportDraft(
  repoUrlOrSlug: string,
  accessToken: string,
  forceRefresh = false
): Promise<GitHubImportResponse> {
  const parsed = parseGitHubRepoUrl(repoUrlOrSlug);
  if (!parsed) {
    return {
      ok: false,
      error: 'Enter a valid GitHub repository URL (https://github.com/owner/repo) or owner/repo.'
    };
  }

  const edgeBase = getEdgeFunctionsBaseUrl();
  const endpoints: string[] = [];
  if (edgeBase) endpoints.push(`${edgeBase}/github-import`);
  endpoints.push('/api/github-import');

  for (const endpoint of endpoints) {
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`
        },
        body: JSON.stringify({
          repository: parsed.canonicalUrl,
          forceRefresh
        })
      });

      if (response.status === 404) {
        continue;
      }

      const data = (await response.json().catch(() => ({}))) as {
        draft?: GitHubImportDraft;
        error?: string;
      };

      if (!response.ok) {
        return {
          ok: false,
          error: data.error || `GitHub importer returned status ${response.status}.`
        };
      }

      if (data.draft) {
        return { ok: true, draft: data.draft };
      }
    } catch {
      continue;
    }
  }

  return {
    ok: false,
    requiresBackend: true,
    error:
      'Server-side GitHub importer endpoint is not reachable. Deploy the Supabase Edge Function `github-import` (with GITHUB_TOKEN) or Cloudflare Pages Function `/api/github-import`.'
  };
}
