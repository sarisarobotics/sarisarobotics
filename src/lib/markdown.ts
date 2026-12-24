import { marked } from 'marked';

const ALLOWED_TAGS = new Set([
  'h1',
  'h2',
  'h3',
  'h4',
  'p',
  'ul',
  'ol',
  'li',
  'strong',
  'em',
  'code',
  'pre',
  'blockquote',
  'a',
  'hr',
  'br',
  'table',
  'thead',
  'tbody',
  'tr',
  'th',
  'td'
]);

const DANGEROUS_TAG_BLOCKS = /<(script|style|iframe|object|embed|svg|math|form|input|button|textarea|select)[^>]*>[\s\S]*?<\/\1>/gi;
const SELF_CLOSING_DANGEROUS = /<(script|style|iframe|object|embed|link|meta|base|input)[^>]*\/?>/gi;

export function sanitizeHtml(rawHtml: string): string {
  if (!rawHtml) return '';

  // Remove dangerous block tags and self-closing tags first
  let cleaned = rawHtml
    .replace(DANGEROUS_TAG_BLOCKS, '')
    .replace(SELF_CLOSING_DANGEROUS, '');

  // Strip event handlers and dangerous URL protocols, enforce whitelist
  cleaned = cleaned.replace(/<\/?([a-zA-Z0-9-]+)([^>]*)>/g, (match, tagName: string, attrs: string) => {
    const lowerTag = tagName.toLowerCase();
    if (!ALLOWED_TAGS.has(lowerTag)) {
      return '';
    }
    if (match.startsWith('</')) {
      return `</${lowerTag}>`;
    }

    if (lowerTag === 'a') {
      const hrefMatch = attrs.match(/href\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i);
      const rawHref = (hrefMatch?.[1] ?? hrefMatch?.[2] ?? hrefMatch?.[3] ?? '').trim();
      const safeHref = /^https?:\/\//i.test(rawHref) || rawHref.startsWith('/') ? rawHref : '#';
      const escapedHref = safeHref.replace(/"/g, '&quot;');
      const isExternal = /^https?:\/\//i.test(safeHref);
      return isExternal
        ? `<a href="${escapedHref}" target="_blank" rel="noopener noreferrer">`
        : `<a href="${escapedHref}">`;
    }

    return `<${lowerTag}>`;
  });

  return cleaned;
}

export function renderSafeMarkdown(markdown: string | null | undefined): string {
  if (!markdown) return '';
  const parsed = marked.parse(markdown, {
    async: false,
    gfm: true,
    breaks: false
  }) as string;
  return sanitizeHtml(parsed);
}
