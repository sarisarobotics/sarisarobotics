import { useEffect, useState } from 'react';
import { GitBranch, Globe, MapPin, PlusCircle, Users } from 'lucide-react';
import { isSupabaseConfigured } from '../../lib/supabase';
import { loadPublicCommunityProfiles } from '../../services/community';
import type { DeveloperProfile } from '../../types/robotics';

export default function CommunityDirectory() {
  const [profiles, setProfiles] = useState<DeveloperProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      if (isSupabaseConfigured()) {
        setProfiles(await loadPublicCommunityProfiles());
      }
      setLoading(false);
    })();
  }, []);

  if (loading || profiles.length === 0) {
    return (
      <div className="sr-card p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-wider text-[#0066CC] dark:text-[#2997FF]">
              <Users className="h-4 w-4" aria-hidden="true" />
              Community Contributors
            </div>
            <h2 className="mt-1 text-[21px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
              Share Your Robotics Profile &amp; Stacks
            </h2>
            <p className="mt-1.5 max-w-2xl text-[15px] text-[#6E6E73] dark:text-[#A1A1A6]">
              Publish your GitHub handle, ROS 2 specialization, and saved stack collections alongside upstream maintainers, or submit an open robotics package for verification.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 sm:shrink-0">
            <a
              href="/submit/"
              className="sr-btn-primary"
            >
              <PlusCircle className="h-4 w-4" aria-hidden="true" />
              Submit Resource
            </a>
            <a
              href="/account/"
              className="inline-flex items-center rounded-[6px] border border-slate-300 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-navy-900 hover:border-blue-600"
            >
              Configure Opt-In Profile &rarr;
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="flex items-center gap-2 text-xl font-bold text-navy-950">
          <Users className="h-5 w-5 text-blue-700" />
          Community Developer Profiles
        </h2>
        <a href="/account/" className="text-[14px] font-medium text-[#0066CC] hover:underline dark:text-[#2997FF]">
          Manage your public profile &rarr;
        </a>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {profiles.map((p) => (
          <article key={p.id} className="sr-card rounded-[6px] border border-slate-200 bg-white p-5 space-y-2.5">
            <div>
              <h3 className="font-bold text-navy-950">{p.display_name || p.username}</h3>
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
    </div>
  );
}
