import type { APIRoute } from 'astro';
import { AUTONOMY_MISSIONS, getAllDomainsWithStatus } from '../content/autonomy';
import { FOUNDER_PROFILE } from '../content/founder';

export const prerender = true;

export const GET: APIRoute = () => {
  const baseUrl = (import.meta.env.PUBLIC_SITE_URL || 'https://sarisarobotics.pages.dev').replace(/\/$/, '');
  const domains = getAllDomainsWithStatus();

  const lines = [
    `# ${FOUNDER_PROFILE.brand}`,
    '',
    `> ${FOUNDER_PROFILE.name} — ${FOUNDER_PROFILE.role}`,
    `> Location: ${FOUNDER_PROFILE.location}`,
    '',
    '## Main Sitemap',
    `- Home: ${baseUrl}/`,
    `- Autonomy Domains: ${baseUrl}/autonomy/`,
    `- Worked Missions: ${baseUrl}/missions/`,
    `- Freelance Services: ${baseUrl}/freelance/`,
    `- Resume & CV: ${baseUrl}/about/`,
    `- Contact: ${baseUrl}/contact/`,
    '',
    '## Autonomy Domains',
    ...domains.map(
      (d) => `- ${d.name} (${d.statusLabel}): ${baseUrl}/autonomy/${d.slug}/`
    ),
    '',
    '## Documented Company & University Missions',
    ...AUTONOMY_MISSIONS.map(
      (m) => `- ${m.title} [${m.organization} | ${m.status}]: ${baseUrl}/missions/${m.slug}/`
    )
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    }
  });
};
