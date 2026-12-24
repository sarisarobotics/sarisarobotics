import { useState, type SyntheticEvent } from 'react';
import { Save, X } from 'lucide-react';
import {
  DIFFICULTY_LABELS,
  DOMAIN_LABELS,
  LICENSE_STATUS_LABELS,
  RESOURCE_TYPE_LABELS,
  type DifficultyLevel,
  type LicenseVerificationStatus,
  type MaintenanceStatus,
  type PublicationStatus,
  type ResourceType,
  type RoboticsDomain,
  type RoboticsResource
} from '../../types/robotics';
import { slugify } from '../../lib/validation';

interface ResourceEditorFormProps {
  initial: Partial<RoboticsResource>;
  availableCategories: Array<{ slug: string; name: string }>;
  onSave: (data: Partial<RoboticsResource>) => Promise<void>;
  onCancel: () => void;
}

const splitCsv = (val: string) =>
  val
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

const splitLines = (val: string) =>
  val
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);

export default function ResourceEditorForm({
  initial,
  availableCategories,
  onSave,
  onCancel
}: ResourceEditorFormProps) {
  const [form, setForm] = useState<Partial<RoboticsResource>>({
    resource_type: 'project',
    primary_domain: 'mobile_robotics',
    difficulty_level: 'intermediate',
    publication_status: 'draft',
    license_verification_status: 'unverified_pending',
    maintenance_status: 'unknown',
    featured: false,
    categories: [],
    tags: [],
    ...initial
  });

  const [langsText, setLangsText] = useState((initial.programming_languages || []).join(', '));
  const [frameworksText, setFrameworksText] = useState((initial.frameworks || []).join(', '));
  const [depsText, setDepsText] = useState((initial.dependencies || []).join(', '));
  const [rosText, setRosText] = useState((initial.supported_ros_distributions || []).join(', '));
  const [simsText, setSimsText] = useState((initial.simulators || []).join(', '));
  const [platformsText, setPlatformsText] = useState((initial.supported_platforms || []).join(', '));
  const [osText, setOsText] = useState((initial.supported_operating_systems || []).join(', '));
  const [hwText, setHwText] = useState((initial.hardware_requirements || []).join(', '));
  const [tagsText, setTagsText] = useState((initial.tags || []).join(', '));
  const [featuresText, setFeaturesText] = useState((initial.main_features || []).join('\n'));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const toggleCategory = (slug: string) => {
    const current = new Set(form.categories || []);
    if (current.has(slug)) current.delete(slug);
    else current.add(slug);
    setForm({ ...form, categories: [...current] });
  };

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await onSave({
        ...form,
        slug: form.slug?.trim() || slugify(form.title || ''),
        programming_languages: splitCsv(langsText),
        frameworks: splitCsv(frameworksText),
        dependencies: splitCsv(depsText),
        supported_ros_distributions: splitCsv(rosText),
        simulators: splitCsv(simsText),
        supported_platforms: splitCsv(platformsText),
        supported_operating_systems: splitCsv(osText),
        hardware_requirements: splitCsv(hwText),
        tags: splitCsv(tagsText).map(slugify).filter(Boolean),
        main_features: splitLines(featuresText),
        last_verified_at: new Date().toISOString()
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-slate-300 bg-white p-6 shadow-sm space-y-5">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <h3 className="text-lg font-semibold text-navy-900">
          {form.id ? `Edit Resource: ${form.title}` : 'Create / Review Resource Record'}
        </h3>
        <button type="button" onClick={onCancel} className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100">
          <X className="h-5 w-5" />
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600">Title *</label>
          <input
            type="text"
            required
            value={form.title || ''}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600">Slug *</label>
          <input
            type="text"
            required
            value={form.slug || ''}
            onChange={(e) => setForm({ ...form, slug: e.target.value })}
            placeholder="auto-generated-from-title"
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600">Resource Type</label>
          <select
            value={form.resource_type}
            onChange={(e) => setForm({ ...form, resource_type: e.target.value as ResourceType })}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            {Object.entries(RESOURCE_TYPE_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600">Primary Domain</label>
          <select
            value={form.primary_domain}
            onChange={(e) => setForm({ ...form, primary_domain: e.target.value as RoboticsDomain })}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            {Object.entries(DOMAIN_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase text-slate-600">Short Description *</label>
          <input
            type="text"
            required
            value={form.short_description || ''}
            onChange={(e) => setForm({ ...form, short_description: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase text-slate-600">Full Technical Overview *</label>
          <textarea
            rows={3}
            required
            value={form.full_description || ''}
            onChange={(e) => setForm({ ...form, full_description: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600">Source URL *</label>
          <input
            type="url"
            required
            value={form.source_url || ''}
            onChange={(e) => setForm({ ...form, source_url: e.target.value })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600">GitHub URL</label>
          <input
            type="url"
            value={form.github_url || ''}
            onChange={(e) => setForm({ ...form, github_url: e.target.value || null })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600">Documentation URL</label>
          <input
            type="url"
            value={form.documentation_url || ''}
            onChange={(e) => setForm({ ...form, documentation_url: e.target.value || null })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600">Demo URL</label>
          <input
            type="url"
            value={form.demo_url || ''}
            onChange={(e) => setForm({ ...form, demo_url: e.target.value || null })}
            className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600">Languages (comma-separated)</label>
          <input type="text" value={langsText} onChange={(e) => setLangsText(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600">Frameworks (comma-separated)</label>
          <input type="text" value={frameworksText} onChange={(e) => setFrameworksText(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600">ROS Distributions</label>
          <input type="text" value={rosText} onChange={(e) => setRosText(e.target.value)} placeholder="Humble, Jazzy" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600">Simulators</label>
          <input type="text" value={simsText} onChange={(e) => setSimsText(e.target.value)} placeholder="Gazebo, MuJoCo" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600">Dependencies</label>
          <input type="text" value={depsText} onChange={(e) => setDepsText(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600">Hardware Requirements</label>
          <input type="text" value={hwText} onChange={(e) => setHwText(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600">Operating Systems</label>
          <input type="text" value={osText} onChange={(e) => setOsText(e.target.value)} placeholder="Ubuntu Linux" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600">Supported Platforms</label>
          <input type="text" value={platformsText} onChange={(e) => setPlatformsText(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase text-slate-600">Main Features (one per line)</label>
          <textarea rows={3} value={featuresText} onChange={(e) => setFeaturesText(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold uppercase text-slate-600">Installation Notes</label>
          <input type="text" value={form.installation_notes || ''} onChange={(e) => setForm({ ...form, installation_notes: e.target.value })} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600">License SPDX</label>
          <input type="text" value={form.license_spdx || ''} onChange={(e) => setForm({ ...form, license_spdx: e.target.value || null })} placeholder="Apache-2.0, MIT, BSD-3-Clause" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm" />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600">License Verification Status</label>
          <select
            value={form.license_verification_status}
            onChange={(e) => setForm({ ...form, license_verification_status: e.target.value as LicenseVerificationStatus })}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            {Object.entries(LICENSE_STATUS_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600">Difficulty</label>
          <select
            value={form.difficulty_level}
            onChange={(e) => setForm({ ...form, difficulty_level: e.target.value as DifficultyLevel })}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            {Object.entries(DIFFICULTY_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600">Publication Status</label>
          <select
            value={form.publication_status}
            onChange={(e) => setForm({ ...form, publication_status: e.target.value as PublicationStatus })}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            <option value="draft">Draft</option>
            <option value="pending_review">Pending Review</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600">Maintenance Status</label>
          <select
            value={form.maintenance_status}
            onChange={(e) => setForm({ ...form, maintenance_status: e.target.value as MaintenanceStatus })}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          >
            <option value="active">Active</option>
            <option value="maintained">Maintained</option>
            <option value="archived">Archived</option>
            <option value="unknown">Unknown</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase text-slate-600">Tags (comma-separated)</label>
          <input type="text" value={tagsText} onChange={(e) => setTagsText(e.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
        </div>

        <div className="sm:col-span-2">
          <span className="block text-xs font-semibold uppercase text-slate-600 mb-1.5">Directory Categories</span>
          <div className="flex flex-wrap gap-2">
            {availableCategories.map((c) => {
              const checked = (form.categories || []).includes(c.slug);
              return (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => toggleCategory(c.slug)}
                  className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors ${
                    checked
                      ? 'border-blue-600 bg-blue-600 text-white'
                      : 'border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {c.name}
                </button>
              );
            })}
          </div>
        </div>

        <div className="sm:col-span-2 flex items-center gap-2">
          <input
            id="res-featured-toggle"
            type="checkbox"
            checked={Boolean(form.featured)}
            onChange={(e) => setForm({ ...form, featured: e.target.checked })}
            className="h-4 w-4 rounded border-slate-300"
          />
          <label htmlFor="res-featured-toggle" className="text-sm font-medium text-navy-900">
            Feature this resource on the SARISA Robotics homepage
          </label>
        </div>
      </div>

      <div className="flex justify-end gap-3 border-t border-slate-200 pt-4">
        <button type="button" onClick={onCancel} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700">
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-60"
        >
          <Save className="h-4 w-4" />
          {saving ? 'Saving...' : 'Save Resource'}
        </button>
      </div>
    </form>
  );
}
