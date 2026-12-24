import { useEffect, useState, type SyntheticEvent } from 'react';
import {
  AlertTriangle,
  Check,
  Database,
  FolderKanban,
  GitBranch,
  Inbox,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  ShieldCheck,
  Tags,
  Trash2
} from 'lucide-react';
import {
  deleteResourceRecord,
  deleteTagRecord,
  fetchAdminDashboardData,
  getCurrentAdminSession,
  moderateSubmissionRecord,
  saveCategoryRecord,
  saveCollectionRecord,
  saveResourceRecord,
  saveTagRecord,
  sendAdminMagicLink,
  signInAdmin,
  signOutAdmin,
  updateResourceStatus,
  type AdminDashboardPayload,
  type AdminSession
} from '../../services/admin';
import { requestGitHubImportDraft } from '../../services/github';
import { getEdgeFunctionsBaseUrl, getSupabaseClient } from '../../lib/supabase';
import type {
  CuratedCollection,
  GitHubImportDraft,
  PublicationStatus,
  ResourceSubmission,
  RoboticsResource
} from '../../types/robotics';
import ResourceEditorForm from './ResourceEditorForm';

type AdminTab = 'resources' | 'github' | 'submissions' | 'taxonomy' | 'collections';

export default function AdminDashboard() {
  const [loading, setLoading] = useState(true);
  const [configured, setConfigured] = useState(false);
  const [session, setSession] = useState<AdminSession | null>(null);
  const [unauthorizedEmail, setUnauthorizedEmail] = useState<string | undefined>();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginNotice, setLoginNotice] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<AdminTab>('resources');
  const [data, setData] = useState<AdminDashboardPayload | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // Resource Editor state
  const [editingResource, setEditingResource] = useState<Partial<RoboticsResource> | null>(null);
  const [resourceFilter, setResourceFilter] = useState<'all' | 'published' | 'draft' | 'stale' | 'unverified'>('all');

  // GitHub Importer state
  const [repoInput, setRepoInput] = useState('');
  const [forceRefresh, setForceRefresh] = useState(false);
  const [importing, setImporting] = useState(false);
  const [importedDraft, setImportedDraft] = useState<GitHubImportDraft | null>(null);
  const [importError, setImportError] = useState<string | null>(null);

  // Taxonomy & Collections quick forms
  const [newTagName, setNewTagName] = useState('');
  const [catName, setCatName] = useState('');
  const [catDesc, setCatDesc] = useState('');
  const [colTitle, setColTitle] = useState('');
  const [colSubtitle, setColSubtitle] = useState('');
  const [colIntro, setColIntro] = useState('');
  const [colSlugs, setColSlugs] = useState('');

  const loadSessionAndData = async () => {
    setLoading(true);
    const res = await getCurrentAdminSession();
    setConfigured(res.configured);
    setSession(res.session);
    setUnauthorizedEmail(res.unauthorizedEmail);
    if (res.session) {
      const payload = await fetchAdminDashboardData();
      setData(payload);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadSessionAndData();
    const supabase = getSupabaseClient();
    if (!supabase) return;
    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED' || event === 'SIGNED_OUT') {
        loadSessionAndData();
      }
    });
    return () => subscription.unsubscribe();
  }, []);

  const handleLogin = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoginError(null);
    setLoginNotice(null);
    const res = await signInAdmin(email, password);
    if (!res.ok) {
      setLoginError(res.error || 'Authentication failed.');
      return;
    }
    await loadSessionAndData();
  };

  const handleLogout = async () => {
    await signOutAdmin();
    setSession(null);
    setData(null);
  };

  const handleGitHubImport = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!session) return;
    setImporting(true);
    setImportError(null);
    setImportedDraft(null);

    const res = await requestGitHubImportDraft(repoInput, session.accessToken, forceRefresh);
    setImporting(false);
    if (!res.ok || !res.draft) {
      setImportError(res.error || 'Failed to inspect GitHub repository.');
      return;
    }
    setImportedDraft(res.draft);
  };

  const handleBatchSync = async () => {
    if (!session) return;
    const edgeBase = getEdgeFunctionsBaseUrl();
    if (!edgeBase) {
      setNotice('Deploy Supabase Edge Function `github-sync` to run batch metadata refresh.');
      return;
    }
    const resp = await fetch(`${edgeBase}/github-sync`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${session.accessToken}` }
    });
    const body = (await resp.json().catch(() => ({}))) as { updatedCount?: number; error?: string };
    if (!resp.ok) {
      setNotice(body.error || 'Batch metadata sync failed.');
      return;
    }
    setNotice(`Refreshed GitHub metadata for ${body.updatedCount ?? 0} stale repositories.`);
    await loadSessionAndData();
  };

  const handleSaveResource = async (payload: Partial<RoboticsResource>) => {
    if (!session) return;
    const res = await saveResourceRecord(payload, session.userId);
    if (!res.ok) throw new Error(res.error || 'Save failed.');
    setEditingResource(null);
    setNotice('Resource saved to Supabase PostgreSQL.');
    await loadSessionAndData();
  };

  const handleStatusChange = async (id: string, status: PublicationStatus) => {
    const res = await updateResourceStatus(id, status);
    if (res.ok) {
      setNotice(`Updated publication status to "${status}".`);
      await loadSessionAndData();
    }
  };

  const handleDeleteResource = async (id: string, title: string) => {
    if (!window.confirm(`Delete "${title}" permanently?`)) return;
    const res = await deleteResourceRecord(id);
    if (res.ok) {
      setNotice(`Deleted "${title}".`);
      await loadSessionAndData();
    }
  };

  const handleModerate = async (
    sub: ResourceSubmission,
    decision: 'approved' | 'rejected' | 'needs_info',
    createDraft = false
  ) => {
    if (!session) return;
    const notes = window.prompt('Optional moderation notes for audit trail:', sub.reviewer_notes || '') ?? '';
    const res = await moderateSubmissionRecord(sub, decision, notes, session.userId, createDraft);
    if (res.ok) {
      setNotice(
        createDraft
          ? `Approved "${sub.resource_name}" and created a Draft resource for final verification.`
          : `Updated submission status to ${decision}.`
      );
      await loadSessionAndData();
    }
  };

  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-600">
        Verifying admin session and loading workspace...
      </div>
    );
  }

  if (!configured) {
    return (
      <div className="mx-auto max-w-2xl rounded-xl border border-amber-300 bg-white p-8">
        <div className="flex items-center gap-3 text-navy-900">
          <Database className="h-6 w-6 text-amber-600" />
          <h2 className="text-xl font-bold">Supabase Backend Not Configured</h2>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          The Admin Dashboard enforces real Supabase Auth and PostgreSQL Row Level Security (RLS) and never simulates admin permissions in unauthenticated static mode.
        </p>
        <ol className="mt-4 list-decimal pl-5 space-y-2 text-sm text-slate-700">
          <li>Create a Supabase project and execute <code className="rounded bg-slate-100 px-1.5 py-0.5">supabase/migrations/001_initial_schema.sql</code>.</li>
          <li>Seed initial records with <code className="rounded bg-slate-100 px-1.5 py-0.5">supabase/seed/seed.sql</code>.</li>
          <li>Create an auth user and grant admin access in <code className="rounded bg-slate-100 px-1.5 py-0.5">public.admin_roles</code>.</li>
          <li>Set <code className="rounded bg-slate-100 px-1.5 py-0.5">PUBLIC_SUPABASE_URL</code> and <code className="rounded bg-slate-100 px-1.5 py-0.5">PUBLIC_SUPABASE_ANON_KEY</code> in <code className="rounded bg-slate-100 px-1.5 py-0.5">.env</code>.</li>
        </ol>
        <a href="/docs" className="mt-6 inline-block rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white">
          Read Setup &amp; Deployment Docs
        </a>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="mx-auto max-w-md rounded-xl border border-slate-200 bg-white p-8 shadow-xs">
        <div className="flex items-center gap-2.5 text-navy-900">
          <Lock className="h-5 w-5 text-blue-700" />
          <h2 className="text-xl font-bold">Administrator Sign-In</h2>
        </div>
        <p className="mt-2 text-sm text-slate-600">
          Authorized SARISA Robotics curators only. Role verification is enforced via Supabase RLS (<code className="rounded bg-slate-100 px-1">admin_roles</code>).
        </p>

        {unauthorizedEmail && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
            Signed in as <strong>{unauthorizedEmail}</strong>, which does not carry an administrator role.
            <button type="button" onClick={handleLogout} className="ml-2 underline font-semibold">
              Sign out
            </button>
          </div>
        )}

        {loginError && (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
            {loginError}
          </div>
        )}

        {loginNotice && (
          <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
            {loginNotice}
          </div>
        )}

        <form onSubmit={handleLogin} className="mt-5 space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-sm font-medium text-slate-700">Email</label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label htmlFor="admin-password" className="block text-sm font-medium text-slate-700">Password</label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
          >
            Sign in to Admin Console
          </button>
          <button
            type="button"
            onClick={async () => {
              setLoginError(null);
              setLoginNotice(null);
              if (!email.trim()) {
                setLoginError('Enter your admin email address first.');
                return;
              }
              const res = await sendAdminMagicLink(email);
              if (res.ok) setLoginNotice(res.message);
              else setLoginError(res.message);
            }}
            className="w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
          >
            Email me a one-click Admin Magic Link
          </button>
        </form>
      </div>
    );
  }

  const staleThresholdMs = Date.now() - 90 * 24 * 60 * 60 * 1000;
  const filteredAdminResources = (data?.resources || []).filter((r) => {
    if (resourceFilter === 'published') return r.publication_status === 'published';
    if (resourceFilter === 'draft') return r.publication_status === 'draft' || r.publication_status === 'pending_review';
    if (resourceFilter === 'unverified') {
      return (
        r.license_verification_status === 'unverified_no_license' ||
        r.license_verification_status === 'unverified_pending'
      );
    }
    if (resourceFilter === 'stale') {
      return !r.last_verified_at || new Date(r.last_verified_at).getTime() < staleThresholdMs;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Top Admin Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-5 w-5 text-emerald-600" />
          <div>
            <p className="text-sm font-semibold text-navy-900">
              {session.email} <span className="ml-2 rounded bg-blue-50 px-2 py-0.5 font-mono text-xs text-blue-800">{session.role}</span>
            </p>
            <p className="text-xs text-slate-500">Authenticated via Supabase Auth &amp; RLS</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleBatchSync}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh GitHub Metadata
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </div>

      {notice && (
        <div className="flex items-center justify-between rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm text-blue-900">
          <span>{notice}</span>
          <button type="button" onClick={() => setNotice(null)} className="font-bold">&times;</button>
        </div>
      )}

      {/* Real Database Metrics */}
      {data && (
        <div className="grid gap-3 grid-cols-2 md:grid-cols-4 lg:grid-cols-6">
          {[
            { label: 'Total Resources', value: data.stats.totalResources },
            { label: 'Published', value: data.stats.publishedCount },
            { label: 'Drafts', value: data.stats.draftCount },
            { label: 'Pending Submissions', value: data.stats.pendingSubmissions },
            { label: 'Unverified Licenses', value: data.stats.unverifiedLicenses },
            { label: 'Stale (>90d)', value: data.stats.staleVerifications }
          ].map((m) => (
            <div key={m.label} className="rounded-lg border border-slate-200 bg-white p-3.5">
              <p className="text-xs font-medium text-slate-500">{m.label}</p>
              <p className="mt-1 text-2xl font-bold font-mono text-navy-900">{m.value}</p>
            </div>
          ))}
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {[
          { id: 'resources', label: 'Resources', icon: FolderKanban },
          { id: 'github', label: 'GitHub Importer', icon: GitBranch },
          { id: 'submissions', label: `Submissions (${data?.stats.pendingSubmissions ?? 0})`, icon: Inbox },
          { id: 'taxonomy', label: 'Categories & Tags', icon: Tags },
          { id: 'collections', label: 'Curated Collections', icon: Database }
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActiveTab(t.id as AdminTab)}
            className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
              activeTab === t.id
                ? 'bg-navy-900 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            <t.icon className="h-4 w-4" />
            {t.label}
          </button>
        ))}
      </div>

      {/* Tab 1: Resources */}
      {activeTab === 'resources' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {(['all', 'published', 'draft', 'unverified', 'stale'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setResourceFilter(f)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize ${
                    resourceFilter === f
                      ? 'bg-blue-700 text-white'
                      : 'border border-slate-300 bg-white text-slate-700'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setEditingResource({})}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-sm font-semibold text-white hover:bg-blue-800"
            >
              <Plus className="h-4 w-4" />
              Add New Resource
            </button>
          </div>

          {editingResource && (
            <ResourceEditorForm
              initial={editingResource}
              availableCategories={data?.categories || []}
              onSave={handleSaveResource}
              onCancel={() => setEditingResource(null)}
            />
          )}

          <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50 text-left text-xs font-semibold uppercase text-slate-500">
                <tr>
                  <th className="px-4 py-3">Resource</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">License</th>
                  <th className="px-4 py-3">Last Verified</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAdminResources.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3">
                      <p className="font-semibold text-navy-900">{r.title}</p>
                      <p className="font-mono text-xs text-slate-500">/{r.slug}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs">
                        {r.publication_status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs">
                      {r.license_spdx || 'None'} ({r.license_verification_status})
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-500">
                      {r.last_verified_at ? r.last_verified_at.slice(0, 10) : 'Never'}
                    </td>
                    <td className="px-4 py-3 text-right space-x-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setEditingResource(r)}
                        className="text-xs font-medium text-blue-700 hover:underline"
                      >
                        Edit
                      </button>
                      {r.publication_status !== 'published' ? (
                        <button
                          type="button"
                          onClick={() => handleStatusChange(r.id, 'published')}
                          className="text-xs font-medium text-emerald-700 hover:underline"
                        >
                          Publish
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleStatusChange(r.id, 'archived')}
                          className="text-xs font-medium text-amber-700 hover:underline"
                        >
                          Archive
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeleteResource(r.id, r.title)}
                        className="text-xs font-medium text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: GitHub Importer */}
      {activeTab === 'github' && (
        <div className="space-y-6">
          <form onSubmit={handleGitHubImport} className="rounded-xl border border-slate-200 bg-white p-6 space-y-4">
            <h3 className="text-lg font-semibold text-navy-900">Import Resource Metadata from GitHub</h3>
            <p className="text-sm text-slate-600">
              Uses the server-side GitHub REST API integration to populate a <strong>Draft</strong> for human review. Repositories lacking an explicit license are flagged as unverified and never auto-published.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                type="text"
                required
                value={repoInput}
                onChange={(e) => setRepoInput(e.target.value)}
                placeholder="https://github.com/owner/repo or owner/repo"
                className="flex-1 rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm font-mono"
              />
              <label className="inline-flex items-center gap-2 text-xs text-slate-600">
                <input
                  type="checkbox"
                  checked={forceRefresh}
                  onChange={(e) => setForceRefresh(e.target.checked)}
                />
                Bypass cache
              </label>
              <button
                type="submit"
                disabled={importing}
                className="rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-60"
              >
                {importing ? 'Fetching...' : 'Fetch Repository Draft'}
              </button>
            </div>
            {importError && (
              <p className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
                {importError}
              </p>
            )}
          </form>

          {importedDraft && (
            <div className="rounded-xl border border-blue-200 bg-white p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-base font-bold text-navy-900">
                  Draft Preview: {importedDraft.full_name}
                </h4>
                <span className="font-mono text-xs text-slate-500">
                  {importedDraft.cached ? 'Served from cache' : 'Live GitHub API snapshot'}
                </span>
              </div>

              {importedDraft.license_verification_status === 'unverified_no_license' && (
                <div className="flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm font-medium text-amber-950">
                  <AlertTriangle className="h-4 w-4 text-amber-700" />
                  <span>{importedDraft.license_notes}</span>
                </div>
              )}

              <div className="grid gap-3 sm:grid-cols-4 text-xs font-mono bg-slate-50 p-4 rounded-lg border border-slate-200">
                <div>Stars: {importedDraft.repository_stars}</div>
                <div>Forks: {importedDraft.repository_forks}</div>
                <div>Issues: {importedDraft.repository_open_issues}</div>
                <div>License: {importedDraft.license_spdx || 'None'}</div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setEditingResource({
                    title: importedDraft.title,
                    slug: importedDraft.slug,
                    short_description: importedDraft.short_description,
                    full_description: importedDraft.short_description,
                    source_url: importedDraft.source_url,
                    github_url: importedDraft.github_url,
                    github_owner: importedDraft.owner,
                    github_repo: importedDraft.repo,
                    documentation_url: importedDraft.documentation_url,
                    programming_languages: importedDraft.programming_languages,
                    tags: importedDraft.tags,
                    license_name: importedDraft.license_name,
                    license_spdx: importedDraft.license_spdx,
                    license_url: importedDraft.license_url,
                    license_verification_status: importedDraft.license_verification_status,
                    license_notes: importedDraft.license_notes,
                    repository_stars: importedDraft.repository_stars,
                    repository_forks: importedDraft.repository_forks,
                    repository_open_issues: importedDraft.repository_open_issues,
                    latest_repository_update: importedDraft.latest_repository_update,
                    maintenance_status: importedDraft.maintenance_status,
                    metadata_checked_at: importedDraft.metadata_checked_at,
                    publication_status: 'draft'
                  });
                  setActiveTab('resources');
                }}
                className="rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800"
              >
                Open in Resource Editor (Save as Draft)
              </button>
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Submissions Moderation */}
      {activeTab === 'submissions' && (
        <div className="space-y-4">
          {(data?.submissions || []).length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
              No community submissions in the queue yet.
            </div>
          ) : (
            data?.submissions.map((sub) => (
              <div key={sub.id} className="rounded-xl border border-slate-200 bg-white p-5 space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h4 className="text-base font-bold text-navy-900">{sub.resource_name}</h4>
                    <p className="text-xs font-mono text-slate-500">
                      {sub.resource_type} · {sub.primary_domain} · Submitted by {sub.submitter_name} ({sub.submitter_email})
                    </p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-xs font-semibold">
                    {sub.review_status}
                  </span>
                </div>
                <p className="text-sm text-slate-700">{sub.description}</p>
                <div className="flex flex-wrap gap-4 text-xs">
                  <a href={sub.resource_url} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                    URL: {sub.resource_url}
                  </a>
                  {sub.github_url && (
                    <a href={sub.github_url} target="_blank" rel="noopener noreferrer" className="text-blue-700 underline">
                      GitHub: {sub.github_url}
                    </a>
                  )}
                </div>
                {sub.review_status === 'pending' && (
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleModerate(sub, 'approved', true)}
                      className="inline-flex items-center gap-1 rounded-md bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Approve &amp; Create Draft
                    </button>
                    <button
                      type="button"
                      onClick={() => handleModerate(sub, 'needs_info', false)}
                      className="rounded-md border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700"
                    >
                      Needs Info
                    </button>
                    <button
                      type="button"
                      onClick={() => handleModerate(sub, 'rejected', false)}
                      className="rounded-md border border-red-300 px-3 py-1.5 text-xs font-medium text-red-700"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {/* Tab 4: Categories & Tags */}
      {activeTab === 'taxonomy' && (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <h3 className="text-base font-bold text-navy-900">Categories ({data?.categories.length ?? 0})</h3>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const res = await saveCategoryRecord({ name: catName, description: catDesc });
                if (res.ok) {
                  setCatName('');
                  setCatDesc('');
                  await loadSessionAndData();
                }
              }}
              className="space-y-2 border-b border-slate-100 pb-4"
            >
              <input
                type="text"
                required
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
                placeholder="Category name"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                type="text"
                required
                value={catDesc}
                onChange={(e) => setCatDesc(e.target.value)}
                placeholder="Category description"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <button type="submit" className="rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white">
                Add Category
              </button>
            </form>
            <ul className="space-y-2 text-sm">
              {data?.categories.map((c) => (
                <li key={c.id} className="rounded border border-slate-100 bg-slate-50 p-2.5">
                  <p className="font-semibold text-navy-900">{c.name}</p>
                  <p className="text-xs text-slate-600">{c.description}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
            <h3 className="text-base font-bold text-navy-900">Tags ({data?.tags.length ?? 0})</h3>
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                const res = await saveTagRecord(newTagName);
                if (res.ok) {
                  setNewTagName('');
                  await loadSessionAndData();
                }
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                required
                value={newTagName}
                onChange={(e) => setNewTagName(e.target.value)}
                placeholder="New tag (e.g., visual-odometry)"
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <button type="submit" className="rounded-lg bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white">
                Add Tag
              </button>
            </form>
            <div className="flex flex-wrap gap-2">
              {data?.tags.map((t) => (
                <span key={t.id} className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs">
                  #{t.slug}
                  <button
                    type="button"
                    onClick={async () => {
                      await deleteTagRecord(t.id);
                      await loadSessionAndData();
                    }}
                    className="text-slate-400 hover:text-red-600"
                    aria-label={`Remove ${t.slug}`}
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 5: Collections */}
      {activeTab === 'collections' && (
        <div className="space-y-6">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              const res = await saveCollectionRecord({
                title: colTitle,
                subtitle: colSubtitle,
                editorial_intro: colIntro,
                resource_slugs: colSlugs.split(',').map((s) => s.trim()).filter(Boolean),
                publication_status: 'published',
                featured: false
              } as Partial<CuratedCollection>);
              if (res.ok) {
                setColTitle('');
                setColSubtitle('');
                setColIntro('');
                setColSlugs('');
                setNotice('Saved curated collection.');
                await loadSessionAndData();
              }
            }}
            className="rounded-xl border border-slate-200 bg-white p-6 space-y-3"
          >
            <h3 className="text-base font-bold text-navy-900">Create Curated Collection</h3>
            <input
              type="text"
              required
              value={colTitle}
              onChange={(e) => setColTitle(e.target.value)}
              placeholder="Collection title"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              value={colSubtitle}
              onChange={(e) => setColSubtitle(e.target.value)}
              placeholder="Subtitle"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <textarea
              rows={3}
              required
              value={colIntro}
              onChange={(e) => setColIntro(e.target.value)}
              placeholder="Editorial introduction explaining who this collection serves and why..."
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={colSlugs}
              onChange={(e) => setColSlugs(e.target.value)}
              placeholder="Ordered resource slugs (comma-separated: ros2, nav2, moveit-2)"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm"
            />
            <button type="submit" className="rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white">
              Publish Collection
            </button>
          </form>

          <div className="grid gap-4 md:grid-cols-2">
            {data?.collections.map((c) => (
              <div key={c.id} className="rounded-xl border border-slate-200 bg-white p-4">
                <h4 className="font-bold text-navy-900">{c.title}</h4>
                <p className="mt-1 text-xs text-slate-600">{c.subtitle}</p>
                <p className="mt-2 font-mono text-xs text-slate-500">
                  {c.resource_slugs.length} linked resources · {c.publication_status}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
