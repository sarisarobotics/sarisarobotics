import { useEffect, useState } from 'react';
import { GitBranch, Globe, MapPin, Users } from 'lucide-react';
import { isSupabaseConfigured } from '../../lib/supabase';
import { loadPublicCommunityProfiles } from '../../services/community';
import type { DeveloperProfile } from '../../types/robotics';

export default function CommunityDirectory() {
  const [profiles, setProfiles] = useState<DeveloperProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [configured, setConfigured] = useState(false);

  useEffect(() => {
    (async () => {
      const cfg = isSupabaseConfigured();
      setConfigured(cfg);
      if (cfg) {
        setProfiles(await loadPublicCommunityProfiles());
      }
      setLoading(false);
    })();
  }, []);

  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
        Loading community developer profiles...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-xl font-bold text-navy-900">
          <Users className="h-5 w-5 text-blue-700" />
          Public Developer Profiles
        </h2>
        <a href="/account" className="text-sm font-semibold text-blue-700 hover:underline">
          Create or edit your profile &rarr;
        </a>
      </div>

      {!configured ? (
        <div className="rounded-xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
          Public developer profiles require a connected Supabase project with <code className="rounded bg-slate-100 px-1.5 py-0.5">002_community_and_discovery.sql</code> applied. You can still save bookmarks and build local personal collections on the <a href="/account" className="text-blue-700 underline font-medium">Account Workspace</a> page.
        </div>
      ) : profiles.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
          No opted-in public developer profiles yet. Be the first contributor to publish your profile from <a href="/account" className="text-blue-700 underline font-semibold">/account</a>.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {profiles.map((p) => (
            <article key={p.id} className="rounded-xl border border-slate-200 bg-white p-5 space-y-2.5">
              <div>
                <h3 className="font-bold text-navy-900">{p.display_name || p.username}</h3>
                {p.username && <p className="font-mono text-xs text-blue-700">@{p.username}</p>}
              </div>
              {p.headline && <p className="text-sm font-medium text-slate-700">{p.headline}</p>}
              {p.bio && <p className="text-xs leading-relaxed text-slate-600">{p.bio}</p>}
              <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-slate-500">
                {p.location && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" /> {p.location}
                  </span>
                )}
                {p.github_handle && (
                  <a
                    href={`https://github.com/${p.github_handle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-blue-700 hover:underline"
                  >
                    <GitBranch className="h-3.5 w-3.5" /> {p.github_handle}
                  </a>
                )}
                {p.website_url && (
                  <a
                    href={p.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-blue-700 hover:underline"
                  >
                    <Globe className="h-3.5 w-3.5" /> Website
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
