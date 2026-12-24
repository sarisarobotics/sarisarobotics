import type { ResourceSubmission, RoboticsResource } from '../types/robotics';

export function isValidHttpUrl(value: string | null | undefined): boolean {
  if (!value || typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return (parsed.protocol === 'https:' || parsed.protocol === 'http:') && Boolean(parsed.hostname);
  } catch {
    return false;
  }
}

export interface ParsedGitHubRepo {
  owner: string;
  repo: string;
  fullName: string;
  canonicalUrl: string;
}

export function parseGitHubRepoUrl(input: string | null | undefined): ParsedGitHubRepo | null {
  if (!input || typeof input !== 'string') return null;
  const trimmed = input.trim();

  // Support owner/repo shorthand as well as full URLs
  const shorthandMatch = trimmed.match(/^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)$/);
  if (shorthandMatch) {
    const owner = shorthandMatch[1];
    const repo = shorthandMatch[2].replace(/\.git$/i, '');
    return {
      owner,
      repo,
      fullName: `${owner}/${repo}`,
      canonicalUrl: `https://github.com/${owner}/${repo}`
    };
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.hostname !== 'github.com' && parsed.hostname !== 'www.github.com') {
      return null;
    }
    const parts = parsed.pathname.split('/').filter(Boolean);
    if (parts.length < 2) return null;
    const owner = parts[0];
    const repo = parts[1].replace(/\.git$/i, '');
    if (!/^[A-Za-z0-9_.-]+$/.test(owner) || !/^[A-Za-z0-9_.-]+$/.test(repo)) {
      return null;
    }
    return {
      owner,
      repo,
      fullName: `${owner}/${repo}`,
      canonicalUrl: `https://github.com/${owner}/${repo}`
    };
  } catch {
    return null;
  }
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96);
}

export function isValidEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function validateSubmissionInput(input: Partial<ResourceSubmission>): {
  valid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};

  if (!input.resource_name || input.resource_name.trim().length < 2) {
    errors.resource_name = 'Resource name must be at least 2 characters.';
  }
  if (!isValidHttpUrl(input.resource_url)) {
    errors.resource_url = 'Enter a valid http:// or https:// official resource URL.';
  }
  if (input.github_url && input.github_url.trim() !== '' && !parseGitHubRepoUrl(input.github_url)) {
    errors.github_url = 'GitHub URL must point to a valid github.com/owner/repo repository.';
  }
  if (
    input.documentation_url &&
    input.documentation_url.trim() !== '' &&
    !isValidHttpUrl(input.documentation_url)
  ) {
    errors.documentation_url = 'Documentation URL must be a valid http:// or https:// link.';
  }
  if (!input.resource_type) {
    errors.resource_type = 'Select a resource classification.';
  }
  if (!input.primary_domain) {
    errors.primary_domain = 'Select a primary robotics domain.';
  }
  if (!input.description || input.description.trim().length < 20) {
    errors.description = 'Provide a clear technical description (at least 20 characters).';
  }
  if (!input.submitter_name || input.submitter_name.trim().length < 2) {
    errors.submitter_name = 'Please enter your name or handle.';
  }
  if (!isValidEmail(input.submitter_email)) {
    errors.submitter_email = 'Please enter a valid contact email for moderation follow-up.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}

export function validateResourceInput(input: Partial<RoboticsResource>): {
  valid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};
  if (!input.title || input.title.trim().length < 2) {
    errors.title = 'Title is required (min 2 chars).';
  }
  const slug = input.slug?.trim() || (input.title ? slugify(input.title) : '');
  if (!slug || !/^[a-z0-9-]+$/.test(slug)) {
    errors.slug = 'Slug must contain only lowercase letters, numbers, and hyphens.';
  }
  if (!input.short_description || input.short_description.trim().length < 10) {
    errors.short_description = 'Short description must be at least 10 characters.';
  }
  if (!input.full_description || input.full_description.trim().length < 20) {
    errors.full_description = 'Full description must be at least 20 characters.';
  }
  if (!isValidHttpUrl(input.source_url)) {
    errors.source_url = 'Valid primary source URL is required.';
  }
  if (input.github_url && !parseGitHubRepoUrl(input.github_url)) {
    errors.github_url = 'Invalid GitHub repository URL.';
  }
  if (input.documentation_url && !isValidHttpUrl(input.documentation_url)) {
    errors.documentation_url = 'Invalid documentation URL.';
  }
  if (input.demo_url && !isValidHttpUrl(input.demo_url)) {
    errors.demo_url = 'Invalid demo URL.';
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
}
