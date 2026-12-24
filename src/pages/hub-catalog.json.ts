import type { APIRoute } from 'astro';
import { getPublishedResources } from '../services/catalog';
import { stripHeavyResourceFields } from '../lib/search';

export const prerender = true;

export const GET: APIRoute = async () => {
  const resources = await getPublishedResources();
  const slim = resources.map(stripHeavyResourceFields);

  return new Response(JSON.stringify(slim), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=3600'
    }
  });
};
