import { useEffect, useMemo, useState } from 'react';
import { GitCompare, Plus, X } from 'lucide-react';
import {
  DIFFICULTY_LABELS,
  DOMAIN_LABELS,
  LICENSE_STATUS_LABELS,
  RESOURCE_TYPE_LABELS,
  type RoboticsResource
} from '../../types/robotics';

interface ProjectComparatorProps {
  allResources: RoboticsResource[];
}

const COMPARISON_PRESETS: Array<{ label: string; slugs: string[] }> = [
  { label: 'PX4 vs ArduPilot', slugs: ['px4-autopilot', 'ardupilot'] },
  { label: 'Simulators (Gazebo vs MuJoCo vs Webots vs Isaac Sim)', slugs: ['gazebo-sim', 'mujoco', 'webots', 'nvidia-isaac-sim'] },
  { label: 'VIO & SLAM (OpenVINS vs ORB-SLAM3 vs VINS-Fusion)', slugs: ['open-vins', 'orb-slam3', 'vins-fusion'] },
  { label: 'Navigation & Driving (Nav2 vs Autoware)', slugs: ['nav2', 'autoware'] },
  { label: '3D Perception (Open3D vs PCL)', slugs: ['open3d', 'point-cloud-library'] }
];

export default function ProjectComparator({ allResources }: ProjectComparatorProps) {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([
    'px4-autopilot',
    'ardupilot'
  ]);
  const [highlightDiffs, setHighlightDiffs] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const sp = new URLSearchParams(window.location.search);
    const items = sp.get('items');
    if (items) {
      const valid = items
        .split(',')
        .map((s) => s.trim())
        .filter((s) => allResources.some((r) => r.slug === s))
        .slice(0, 4);
      if (valid.length > 0) setSelectedSlugs(valid);
    }
  }, [allResources]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const sp = new URLSearchParams();
    if (selectedSlugs.length > 0) sp.set('items', selectedSlugs.join(','));
    const nextUrl = `${window.location.pathname}?${sp.toString()}`;
    window.history.replaceState({}, '', nextUrl);
  }, [selectedSlugs]);

  const bySlug = useMemo(
    () => new Map(allResources.map((r) => [r.slug, r])),
    [allResources]
  );

  const selectedResources = selectedSlugs
    .map((s) => bySlug.get(s))
    .filter((r): r is RoboticsResource => Boolean(r));

  const addSlug = (slug: string) => {
    if (!slug || selectedSlugs.includes(slug) || selectedSlugs.length >= 4) return;
    setSelectedSlugs([...selectedSlugs, slug]);
  };

  const removeSlug = (slug: string) => {
    setSelectedSlugs(selectedSlugs.filter((s) => s !== slug));
  };

  const fmtList = (items: string[]) => (items.length > 0 ? items.join(', ') : 'Not specified');

  const osiCount = selectedResources.filter(
    (r) => r.license_verification_status === 'verified_osi'
  ).length;
  const topStarred = [...selectedResources]
    .filter((r) => typeof r.repository_stars === 'number')
    .sort((a, b) => (b.repository_stars || 0) - (a.repository_stars || 0))[0];
  const sharedDistros =
    selectedResources.length > 1
      ? (selectedResources[0].supported_ros_distributions || []).filter((d) =>
          selectedResources.every((r) => (r.supported_ros_distributions || []).includes(d))
        )
      : selectedResources[0]?.supported_ros_distributions || [];

  const rows: Array<{ label: string; render: (r: RoboticsResource) => string }> = [
    { label: 'Classification', render: (r) => RESOURCE_TYPE_LABELS[r.resource_type] },
    { label: 'Primary Domain', render: (r) => DOMAIN_LABELS[r.primary_domain] },
    { label: 'Difficulty', render: (r) => DIFFICULTY_LABELS[r.difficulty_level] },
    { label: 'License SPDX', render: (r) => r.license_spdx || 'No license specified' },
    { label: 'License Verification', render: (r) => LICENSE_STATUS_LABELS[r.license_verification_status] },
    { label: 'Programming Languages', render: (r) => fmtList(r.programming_languages) },
    { label: 'Frameworks & Stacks', render: (r) => fmtList(r.frameworks) },
    { label: 'ROS Distributions', render: (r) => fmtList(r.supported_ros_distributions) },
    { label: 'Simulators', render: (r) => fmtList(r.simulators) },
    { label: 'Operating Systems', render: (r) => fmtList(r.supported_operating_systems) },
    { label: 'Hardware Requirements', render: (r) => fmtList(r.hardware_requirements) },
    {
      label: 'GitHub Stars (verified)',
      render: (r) =>
        r.repository_stars !== null ? r.repository_stars.toLocaleString('en-US') : 'Not on GitHub'
    },
    { label: 'Maintenance Status', render: (r) => r.maintenance_status },
    {
      label: 'Latest Repo Update',
      render: (r) => (r.latest_repository_update ? r.latest_repository_update.slice(0, 10) : 'N/A')
    }
  ];

  return (
    <div className="space-y-6">
      {/* Presets & Picker */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-bold text-navy-900">
            <GitCompare className="h-4 w-4 text-blue-700" />
            <span>Select up to 4 verified resources to compare side-by-side</span>
          </div>
          {selectedSlugs.length < 4 && (
            <div className="flex w-full sm:w-auto min-w-0 items-center gap-2">
              <Plus className="h-4 w-4 shrink-0 text-slate-500" />
              <select
                aria-label="Add resource to comparison"
                value=""
                onChange={(e) => addSlug(e.target.value)}
                className="w-full sm:w-auto max-w-full min-w-0 rounded-[6px] border border-slate-300 bg-white px-3 py-1.5 text-sm"
              >
                <option value="">Add resource...</option>
                {allResources
                  .filter((r) => !selectedSlugs.includes(r.slug))
                  .map((r) => (
                    <option key={r.slug} value={r.slug}>
                      {r.title}
                    </option>
                  ))}
              </select>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-semibold text-slate-500">Presets:</span>
            {COMPARISON_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setSelectedSlugs(preset.slugs)}
                className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-medium text-slate-700 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-800"
              >
                {preset.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            aria-pressed={highlightDiffs}
            onClick={() => setHighlightDiffs((v) => !v)}
            className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
              highlightDiffs
                ? 'border-blue-600 bg-blue-50 text-blue-800'
                : 'border-slate-200 bg-white text-slate-600'
            }`}
          >
            {highlightDiffs ? 'Diffs Highlighted' : 'Highlight Differences'}
          </button>
        </div>
      </div>

      {/* Comparison Matrix */}
      {selectedResources.length === 0 ? (
        <div className="rounded-[6px] border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-600">
          Pick at least one resource above or choose a preset comparison.
        </div>
      ) : (
        <div className="space-y-4">
          {/* Automated Engineering Tradeoff Callouts */}
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-[6px] border border-emerald-200 bg-emerald-50/70 p-4">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                License Verification Margin
              </div>
              <div className="mt-1 text-sm font-bold text-navy-950">
                {osiCount} / {selectedResources.length} OSI Approved
              </div>
              <p className="mt-0.5 text-xs text-slate-600">
                {osiCount === selectedResources.length
                  ? 'All selected stacks carry explicit verified OSI open-source licenses.'
                  : 'Mixed or custom licensing detected — verify commercial deployment clauses.'}
              </p>
            </div>
            <div className="rounded-[6px] border border-cyan-200 bg-cyan-50/70 p-4">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-800">
                Highest Upstream Adoption
              </div>
              <div className="mt-1 text-sm font-bold text-navy-950 truncate">
                {topStarred ? `${topStarred.title} (★ ${(topStarred.repository_stars || 0).toLocaleString()})` : 'Hardware / Dataset Spec'}
              </div>
              <p className="mt-0.5 text-xs text-slate-600">
                Ranked strictly from audited GitHub repository telemetry.
              </p>
            </div>
            <div className="rounded-[6px] border border-slate-200 bg-white p-4">
              <div className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-600">
                Shared ROS 2 Overlap
              </div>
              <div className="mt-1 text-sm font-bold text-navy-950">
                {sharedDistros.length > 0 ? sharedDistros.join(' · ') : 'No common ROS distro'}
              </div>
              <p className="mt-0.5 text-xs text-slate-600">
                {sharedDistros.length > 0
                  ? 'Stacks share a validated ROS 2 release target.'
                  : 'Combine via Python/C++, gRPC, or container isolation.'}
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-[6px] border border-slate-300 bg-white shadow-sm">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="w-48 px-4 py-4 text-left text-xs font-bold uppercase tracking-wider text-slate-500">
                  Technical Dimension
                </th>
                {selectedResources.map((r) => (
                  <th key={r.slug} className="min-w-56 px-4 py-4 text-left align-top">
                    <div className="flex items-start justify-between gap-2">
                      <a
                        href={`/resources/${r.slug}`}
                        className="text-base font-bold text-navy-900 hover:text-blue-700"
                      >
                        {r.title}
                      </a>
                      <button
                        type="button"
                        onClick={() => removeSlug(r.slug)}
                        aria-label={`Remove ${r.title} from comparison`}
                        className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-1 text-xs font-normal text-slate-600 line-clamp-2">
                      {r.short_description}
                    </p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.map((row) => {
                const values = selectedResources.map((r) => row.render(r));
                const hasDiff = selectedResources.length > 1 && new Set(values).size > 1;
                return (
                  <tr
                    key={row.label}
                    className={highlightDiffs && hasDiff ? 'bg-blue-50/35 hover:bg-blue-50/60' : 'hover:bg-slate-50/70'}
                  >
                    <td className="px-4 py-3 font-semibold text-slate-700 align-top">
                      <div className="flex items-center gap-1.5">
                        <span>{row.label}</span>
                        {highlightDiffs && hasDiff && (
                          <span className="rounded bg-blue-100 px-1.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase text-blue-700">
                            Diff
                          </span>
                        )}
                      </div>
                    </td>
                    {selectedResources.map((r, idx) => (
                      <td key={`${r.slug}-${row.label}`} className="px-4 py-3 text-slate-700 align-top">
                        {values[idx]}
                      </td>
                    ))}
                  </tr>
                );
              })}
              <tr>
                <td className="px-4 py-3 font-semibold text-slate-700">Links</td>
                {selectedResources.map((r) => (
                  <td key={`${r.slug}-links`} className="px-4 py-3 space-x-3 text-xs font-semibold">
                    <a href={`/resources/${r.slug}`} className="text-blue-700 hover:underline">
                      Full profile
                    </a>
                    {r.github_url && (
                      <a
                        href={r.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-700 hover:underline"
                      >
                        GitHub
                      </a>
                    )}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
          </div>
        </div>
      )}
    </div>
  );
}
