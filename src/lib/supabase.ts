import { createClient, type SupabaseClient } from '@supabase/supabase-js';

let cachedClient: SupabaseClient | null = null;

function readEnv(key: string): string {
  // Works in both Vite/Astro (import.meta.env) and Node/Vitest (process.env)
  const metaEnv = (typeof import.meta !== 'undefined' && (import.meta as unknown as { env?: Record<string, string | undefined> }).env) || {};
  const procEnv = typeof process !== 'undefined' ? process.env : {};
  return (metaEnv[key] ?? procEnv[key] ?? '').trim();
}

export function getSupabaseConfig() {
  const url = readEnv('PUBLIC_SUPABASE_URL');
  const anonKey = readEnv('PUBLIC_SUPABASE_ANON_KEY');
  const isPlaceholder =
    !url ||
    !anonKey ||
    url.includes('your-project-ref') ||
    anonKey.includes('your-supabase-anon-key');

  return {
    url,
    anonKey,
    configured: !isPlaceholder && /^https?:\/\//i.test(url)
  };
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseConfig().configured;
}

export function getSupabaseClient(): SupabaseClient | null {
  const { url, anonKey, configured } = getSupabaseConfig();
  if (!configured) return null;
  if (!cachedClient) {
    cachedClient = createClient(url, anonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    });
  }
  return cachedClient;
}

export function getEdgeFunctionsBaseUrl(): string | null {
  const override = readEnv('PUBLIC_EDGE_FUNCTIONS_URL');
  if (override) return override.replace(/\/$/, '');
  const { url, configured } = getSupabaseConfig();
  if (!configured) return null;
  return `${url.replace(/\/$/, '')}/functions/v1`;
}

export function getTurnstileSiteKey(): string {
  return readEnv('PUBLIC_TURNSTILE_SITE_KEY');
}
