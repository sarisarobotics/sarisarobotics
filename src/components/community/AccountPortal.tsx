import { useEffect, useState, type SyntheticEvent } from 'react';
import {
  Bookmark,
  FolderPlus,
  Inbox,
  LogOut,
  Plus,
  Trash2,
  User,
  Cloud,
  HardDrive
} from 'lucide-react';
import {
  deletePersonalCollection,
  getCommunitySession,
  loadBookmarks,
  loadMyProfile,
  loadMySubmissions,
  loadPersonalCollections,
  saveMyProfile,
  savePersonalCollection,
  signInCommunityUser,
  signOutCommunityUser,
  signUpCommunityUser,
  toggleBookmark
} from '../../services/community';
import {
  DOMAIN_LABELS,
  type BookmarkEntry,
  type DeveloperProfile,
  type PersonalCollection,
  type ResourceSubmission,
  type RoboticsResource
} from '../../types/robotics';

interface AccountPortalProps {
  allResources: RoboticsResource[];
}

export default function AccountPortal({ allResources }: AccountPortalProps) {
  const [syncing, setSyncing] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);
  const [configured, setConfigured] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);

  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authMessage, setAuthMessage] = useState<string | null>(null);

  const [bookmarks, setBookmarks] = useState<BookmarkEntry[]>([]);
  const [collections, setCollections] = useState<PersonalCollection[]>([]);
  const [submissions, setSubmissions] = useState<ResourceSubmission[]>([]);
  const [profile, setProfile] = useState<Partial<DeveloperProfile>>({
    username: '',
    display_name: '',
    headline: '',
    bio: '',
    robotics_focus: [],
    github_handle: '',
    website_url: '',
    location: '',
    is_public: false
  });

  // Collection builder state
  const [colTitle, setColTitle] = useState('');
  const [colDesc, setColDesc] = useState('');
  const [colSlugs, setColSlugs] = useState<string[]>([]);
  const [colPublic, setColPublic] = useState(false);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const resourceMap = new Map(allResources.map((r) => [r.slug, r]));

  const refreshAll = async () => {
    setSyncing(true);
    setSyncError(null);
    const localBm = await loadBookmarks(null);
    const localCols = await loadPersonalCollections(null);
    setBookmarks(localBm);
    setCollections(localCols);

    try {
      const session = await Promise.race([
        getCommunitySession(),
        new Promise<never>((_, reject) =>
          setTimeout(() => reject(new Error('Account session check timed out after 4s.')), 4000)
        )
      ]);
      setConfigured(session.configured);
      setUserId(session.userId);
      setEmail(session.email);

      if (session.userId) {
        const [bm, cols, prof, subs] = await Promise.all([
          loadBookmarks(session.userId),
          loadPersonalCollections(session.userId),
          loadMyProfile(session.userId),
          loadMySubmissions(session.userId)
        ]);
        setBookmarks(bm);
        setCollections(cols);
        if (prof) setProfile(prof);
        setSubmissions(subs);
      } else {
        setSubmissions([]);
      }
    } catch (err) {
      setSyncError(
        err instanceof Error
          ? `${err.message} Using local browser storage instead.`
          : 'Unable to reach Supabase Auth right now. Using local browser workspace.'
      );
    } finally {
      setSyncing(false);
    }
  };

  useEffect(() => {
    refreshAll();
  }, []);

  const handleAuth = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAuthMessage(null);
    if (authMode === 'signup') {
      const res = await signUpCommunityUser(authEmail, authPassword, authName);
      setAuthMessage(res.message);
      if (res.ok) await refreshAll();
    } else {
      const res = await signInCommunityUser(authEmail, authPassword);
      if (!res.ok) setAuthMessage(res.error || 'Sign in failed.');
      else await refreshAll();
    }
  };

  const handleCreateCollection = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = await savePersonalCollection(
      {
        title: colTitle,
        description: colDesc,
        is_public: colPublic,
        resource_slugs: colSlugs
      },
      userId
    );
    if (!res.ok) {
      setStatusNotice(res.error || 'Unable to save collection.');
      return;
    }
    setCollections(res.collections);
    setColTitle('');
    setColDesc('');
    setColSlugs([]);
    setColPublic(false);
    setStatusNotice(
      userId
        ? 'Saved personal collection to your Supabase account.'
        : 'Saved personal collection in your browser storage.'
    );
  };

  const handleSaveProfile = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!userId) return;
    const res = await saveMyProfile(userId, profile);
    setStatusNotice(
      res.ok ? 'Developer profile updated.' : res.error || 'Unable to save profile.'
    );
  };

  return (
    <div className="space-y-8">
      {syncError && (
        <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-950">
          <span>{syncError}</span>
          <button
            type="button"
            onClick={() => refreshAll()}
            className="rounded-md border border-amber-400 bg-white px-2.5 py-1 font-semibold hover:bg-amber-100"
          >
            Retry sync
          </button>
        </div>
      )}

      {/* Storage / Account Status Banner */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          {userId ? (
            <Cloud className="h-5 w-5 text-emerald-600" />
          ) : (
            <HardDrive className="h-5 w-5 text-blue-700" />
          )}
          <div>
            <p className="text-sm font-semibold text-navy-900">
              {userId
                ? `Signed in as ${email} (Cloud Sync Active)`
                : syncing
                  ? 'Signed out · Checking cloud session (Local workspace ready)'
                  : 'Signed out · Local Browser Workspace Active'}
            </p>
            <p className="text-xs text-slate-600">
              {userId
                ? 'Bookmarks, personal collections, developer profile, and contribution tracking sync via Supabase RLS.'
                : configured
                  ? 'Sign in or create a community account below to sync bookmarks across devices, publish collections, and create a developer profile.'
                  : 'Supabase is not configured in this static preview. Bookmarks and personal collections save locally in browser storage; developer profiles and cloud sync activate once Supabase credentials are configured.'}
            </p>
          </div>
        </div>
        {userId && (
          <button
            type="button"
            onClick={async () => {
              await signOutCommunityUser();
              await refreshAll();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        )}
      </div>

      {statusNotice && (
        <div className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-900">
          {statusNotice}
        </div>
      )}

      {/* Auth Form when Supabase configured & signed out */}
      {configured && !userId && (
        <div className="rounded-xl border border-slate-200 bg-white p-6 max-w-lg">
          <div className="flex gap-3 border-b border-slate-200 pb-3 mb-4">
            <button
              type="button"
              onClick={() => setAuthMode('signin')}
              className={`text-sm font-semibold ${authMode === 'signin' ? 'text-blue-700 underline' : 'text-slate-500'}`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setAuthMode('signup')}
              className={`text-sm font-semibold ${authMode === 'signup' ? 'text-blue-700 underline' : 'text-slate-500'}`}
            >
              Create Account
            </button>
          </div>
          {authMessage && (
            <p className="mb-3 rounded border border-amber-200 bg-amber-50 p-2.5 text-xs text-amber-900">
              {authMessage}
            </p>
          )}
          <form onSubmit={handleAuth} className="space-y-3">
            {authMode === 'signup' && (
              <input
                type="text"
                required
                value={authName}
                onChange={(e) => setAuthName(e.target.value)}
                placeholder="Full name or handle"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
            )}
            <input
              type="email"
              required
              value={authEmail}
              onChange={(e) => setAuthEmail(e.target.value)}
              placeholder="Email address"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="password"
              required
              minLength={6}
              value={authPassword}
              onChange={(e) => setAuthPassword(e.target.value)}
              placeholder="Password (min 6 characters)"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
            >
              {authMode === 'signin' ? 'Sign In' : 'Register Developer Account'}
            </button>
          </form>
        </div>
      )}

      {/* Bookmarks & Personal Collections Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Saved Bookmarks */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-navy-900">
              <Bookmark className="h-5 w-5 text-blue-700" />
              Saved Bookmarks ({bookmarks.length})
            </h2>
            <a href="/explore/" className="text-[13px] font-medium text-[#0066CC] hover:underline dark:text-[#2997FF]">
              Browse resources &rarr;
            </a>
          </div>

          {bookmarks.length === 0 ? (
            <p className="rounded-lg border border-dashed border-slate-300 p-5 text-sm text-slate-600">
              No bookmarks saved yet. Open any resource profile and click <strong>Save Bookmark</strong> to build your engineering shortlist.
            </p>
          ) : (
            <ul className="space-y-2.5">
              {bookmarks.map((bm) => {
                const res = resourceMap.get(bm.resourceSlug);
                return (
                  <li
                    key={bm.resourceSlug}
                    className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3"
                  >
                    <div>
                      <a
                        href={`/resources/${bm.resourceSlug}`}
                        className="text-sm font-semibold text-navy-900 hover:text-blue-700"
                      >
                        {res?.title || bm.resourceSlug}
                      </a>
                      {res && (
                        <p className="text-xs text-slate-500">
                          {DOMAIN_LABELS[res.primary_domain]} · {res.license_spdx || 'Unverified'}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        const resToggle = await toggleBookmark(bm.resourceSlug);
                        setBookmarks(resToggle.bookmarks);
                      }}
                      className="rounded p-1.5 text-slate-400 hover:bg-white hover:text-red-600"
                      aria-label={`Remove bookmark ${bm.resourceSlug}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        {/* Personal Collections Builder */}
        <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-navy-900">
            <FolderPlus className="h-5 w-5 text-blue-700" />
            Personal Resource Collections ({collections.length})
          </h2>

          <form onSubmit={handleCreateCollection} className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
            <input
              type="text"
              required
              value={colTitle}
              onChange={(e) => setColTitle(e.target.value)}
              placeholder="Collection title (e.g., My Quadrotor Autonomy Stack)"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={colDesc}
              onChange={(e) => setColDesc(e.target.value)}
              placeholder="Short engineering goal description"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
            />
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-600 mb-1">
                Add Resources to Collection ({colSlugs.length} selected)
              </label>
              <select
                value=""
                onChange={(e) => {
                  const s = e.target.value;
                  if (s && !colSlugs.includes(s)) setColSlugs([...colSlugs, s]);
                }}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="">+ Pick a verified robotics resource...</option>
                {allResources.map((r) => (
                  <option key={r.slug} value={r.slug}>
                    {r.title}
                  </option>
                ))}
              </select>
              {colSlugs.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {colSlugs.map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center gap-1 rounded bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-900"
                    >
                      {resourceMap.get(s)?.title || s}
                      <button
                        type="button"
                        onClick={() => setColSlugs(colSlugs.filter((x) => x !== s))}
                        className="font-bold"
                      >
                        &times;
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
            {userId && (
              <label className="flex items-center gap-2 text-xs text-slate-700">
                <input
                  type="checkbox"
                  checked={colPublic}
                  onChange={(e) => setColPublic(e.target.checked)}
                />
                Make this collection visible on public developer profile
              </label>
            )}
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-800"
            >
              <Plus className="h-3.5 w-3.5" />
              Save Collection
            </button>
          </form>

          {collections.length > 0 && (
            <div className="space-y-3">
              {collections.map((c) => (
                <div key={c.id} className="rounded-lg border border-slate-200 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-navy-900">{c.title}</h3>
                      {c.description && <p className="text-xs text-slate-600 mt-0.5">{c.description}</p>}
                    </div>
                    <button
                      type="button"
                      onClick={async () => {
                        setCollections(await deletePersonalCollection(c.id, userId));
                      }}
                      className="text-slate-400 hover:text-red-600"
                      aria-label={`Delete collection ${c.title}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {c.resource_slugs.map((s) => (
                      <a
                        key={s}
                        href={`/resources/${s}`}
                        className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs text-blue-700 hover:underline"
                      >
                        {resourceMap.get(s)?.title || s}
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Developer Profile & Contribution Tracker (when signed into Supabase) */}
      {userId && (
        <div className="grid gap-6 lg:grid-cols-2">
          <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <h2 className="flex items-center gap-2 text-lg font-bold text-navy-900">
              <User className="h-5 w-5 text-blue-700" />
              Developer Profile
            </h2>
            <form onSubmit={handleSaveProfile} className="space-y-3">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-600">Username Slug</label>
                  <input
                    type="text"
                    value={profile.username || ''}
                    onChange={(e) => setProfile({ ...profile, username: e.target.value })}
                    placeholder="e.g., robotics-dev"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-600">Display Name</label>
                  <input
                    type="text"
                    value={profile.display_name || ''}
                    onChange={(e) => setProfile({ ...profile, display_name: e.target.value })}
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <input
                type="text"
                value={profile.headline || ''}
                onChange={(e) => setProfile({ ...profile, headline: e.target.value })}
                placeholder="Headline (e.g., UAV Autonomy Engineer · PX4 & ROS 2)"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <textarea
                rows={3}
                value={profile.bio || ''}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                placeholder="Short robotics engineering bio..."
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={profile.github_handle || ''}
                  onChange={(e) => setProfile({ ...profile, github_handle: e.target.value })}
                  placeholder="GitHub username"
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
                <input
                  type="url"
                  value={profile.website_url || ''}
                  onChange={(e) => setProfile({ ...profile, website_url: e.target.value })}
                  placeholder="https://your-site.dev"
                  className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
              <label className="flex items-center gap-2 text-xs text-slate-700">
                <input
                  type="checkbox"
                  checked={Boolean(profile.is_public)}
                  onChange={(e) => setProfile({ ...profile, is_public: e.target.checked })}
                />
                List my developer profile on the public SARISA Community page (email stays private)
              </label>
              <button
                type="submit"
                className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Save Developer Profile
              </button>
            </form>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-bold text-navy-900">
                <Inbox className="h-5 w-5 text-blue-700" />
                My Resource Contributions ({submissions.length})
              </h2>
              <a href="/submit/" className="text-[13px] font-medium text-[#0066CC] hover:underline dark:text-[#2997FF]">
                Submit another &rarr;
              </a>
            </div>
            {submissions.length === 0 ? (
              <p className="text-sm text-slate-600">
                You haven&apos;t submitted any resources while signed in yet.
              </p>
            ) : (
              <ul className="space-y-2.5">
                {submissions.map((s) => (
                  <li key={s.id} className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-navy-900">{s.resource_name}</span>
                      <span className="rounded bg-white px-2 py-0.5 font-mono text-xs border border-slate-200">
                        {s.review_status}
                      </span>
                    </div>
                    {s.reviewer_notes && (
                      <p className="mt-1 text-xs text-slate-600">Moderator note: {s.reviewer_notes}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
