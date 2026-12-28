import { useEffect, useMemo, useState } from 'react';
import { Download, GitCompare, Plus, X } from 'lucide-react';
import { HARDWARE_SPEC_MATRIX } from '../../content/hardware-specs';
import { formatRosSupportSummary, formatUpstreamPushAge, getVerificationEvidence } from '../../lib/verification';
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
  { label: 'Core vs Multi-Rotor vs VTOL', slugs: ['uas-common-core', 'uas-multirotor-autonomy-stack', 'uas-vtol-autonomy-stack'] },
  { label: 'Fixed-Wing vs Hybrid VTOL', slugs: ['uas-fixed-wing-autonomy-stack', 'uas-vtol-autonomy-stack'] },
  { label: 'PX4 vs ArduPilot', slugs: ['px4-autopilot', 'ardupilot'] },
  { label: 'uXRCE-DDS vs MAVROS vs MAVSDK', slugs: ['px4-ros-com', 'mavros', 'mavsdk'] }
];

export default function ProjectComparator({ allResources }: ProjectComparatorProps) {
  const [selectedSlugs, setSelectedSlugs] = useState<string[]>([]);
  const [highlightDiffs, setHighlightDiffs] = useState(true);
  const [onlyDiffs, setOnlyDiffs] = useState(false);
  const [hwCategory, setHwCategory] = useState<'all' | 'IMU' | 'LiDAR & Depth' | 'Compute & Flight Controller'>('all');
  const [ready, setReady] = useState(false);

  const filteredHardware = useMemo(() => {
    if (hwCategory === 'all') return HARDWARE_SPEC_MATRIX;
    return HARDWARE_SPEC_MATRIX.filter((h) => h.category === hwCategory);
  }, [hwCategory]);

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const items = sp.get('items');
    if (items) {
      const valid = items
        .split(',')
        .map((s) => s.trim())
        .filter((s) => allResources.some((r) => r.slug === s))
        .slice(0, 4);
      setSelectedSlugs(valid.length > 0 ? valid : ['px4-autopilot', 'ardupilot']);
    } else {
      setSelectedSlugs(['px4-autopilot', 'ardupilot']);
    }
    setReady(true);
  }, [allResources]);

  useEffect(() => {
    if (!ready || typeof window === 'undefined') return;
    const sp = new URLSearchParams();
    if (selectedSlugs.length > 0) sp.set('items', selectedSlugs.join(','));
    const nextUrl = selectedSlugs.length > 0
      ? `${window.location.pathname}?${sp.toString()}`
      : window.location.pathname;
    window.history.replaceState({}, '', nextUrl);
  }, [selectedSlugs, ready]);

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
    (r) => r.tags.includes('sarisa-uas-stack') || r.license_spdx === 'Commercial SaaS'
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

  const peerSuggestions = useMemo(() => {
    if (selectedResources.length !== 1) return [];
    const anchor = selectedResources[0];
    return allResources
      .filter(
        (r) =>
          r.slug !== anchor.slug &&
          (r.primary_domain === anchor.primary_domain || r.resource_type === anchor.resource_type)
      )
      .sort((a, b) => (b.repository_stars ?? 0) - (a.repository_stars ?? 0))
      .slice(0, 3);
  }, [allResources, selectedResources]);

  const rows: Array<{ label: string; render: (r: RoboticsResource) => string }> = [
    { label: 'Classification', render: (r) => RESOURCE_TYPE_LABELS[r.resource_type] },
    { label: 'Primary Domain', render: (r) => DOMAIN_LABELS[r.primary_domain] },
    { label: 'Difficulty', render: (r) => DIFFICULTY_LABELS[r.difficulty_level] },
    { label: 'License SPDX', render: (r) => r.license_spdx || 'No license specified' },
    { label: 'License Breakdown', render: (r) => r.license_breakdown ? [r.license_breakdown.code && `Code: ${r.license_breakdown.code}`, r.license_breakdown.runtime && `Runtime: ${r.license_breakdown.runtime}`, r.license_breakdown.weights && `Weights: ${r.license_breakdown.weights}`, r.license_breakdown.data && `Data: ${r.license_breakdown.data}`].filter(Boolean).join(' · ') : r.license_spdx || 'Not verified' },
    { label: 'License Verification', render: (r) => LICENSE_STATUS_LABELS[r.license_verification_status] },
    { label: 'Programming Languages', render: (r) => fmtList(r.programming_languages) },
    { label: 'Frameworks & Stacks', render: (r) => fmtList(r.frameworks) },
    { label: 'Dependencies', render: (r) => fmtList(r.dependencies) },
    { label: 'ROS Distributions', render: (r) => formatRosSupportSummary(r.supported_ros_distributions, r.ros_support_tier) || 'Engine / Standalone' },
    { label: 'Simulators', render: (r) => fmtList(r.simulators) },
    { label: 'Operating Systems', render: (r) => fmtList(r.supported_operating_systems) },
    { label: 'Hardware Requirements', render: (r) => fmtList(r.hardware_requirements) },
    {
      label: 'GitHub Stars (verified)',
      render: (r) =>
        r.repository_stars !== null
          ? r.repository_stars.toLocaleString('en-US')
          : r.github_url
            ? 'Commercial / Private Repo'
            : 'N/A'
    },
    { label: 'Maintenance Status', render: (r) => r.maintenance_status },
    {
      label: 'Last Upstream Push',
      render: (r) => {
        const age = formatUpstreamPushAge(r.latest_repository_update);
        return r.latest_repository_update
          ? `${r.latest_repository_update.slice(0, 10)}${age ? ` (${age})` : ''}`
          : 'N/A';
      }
    },
    {
      label: 'Audit Evidence',
      render: (r) => {
        const ev = getVerificationEvidence(r);
        return `${ev.checkedLabel} · ${ev.checkedDate}`;
      }
    }
  ];

  const exportMarkdown = () => {
    if (selectedResources.length === 0) return;
    const header = `| Dimension | ${selectedResources.map((r) => r.title).join(' | ')} |`;
    const sep = `| --- | ${selectedResources.map(() => '---').join(' | ')} |`;
    const body = visibleRows
      .map((row) => `| ${row.label} | ${selectedResources.map((r) => row.render(r).replace(/\|/g, '\\|')).join(' | ')} |`)
      .join('\n');
    const md = `# SARISA Robotics Stack Comparison\n\n${header}\n${sep}\n${body}\n`;
    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sarisa-compare-${selectedResources.map((r) => r.slug).join('-vs-')}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const visibleRows = onlyDiffs && selectedResources.length > 1
    ? rows.filter((row) => new Set(selectedResources.map((r) => row.render(r))).size > 1)
    : rows;

  return (
    <div className="space-y-6">
      {/* Presets & Picker */}
      <div className="sr-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[15px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
            <GitCompare className="h-4 w-4 text-[#0066CC] dark:text-[#2997FF]" aria-hidden="true" />
            <span>Compare up to 4 verified resources</span>
          </div>
          {selectedSlugs.length < 4 && (
            <div className="flex w-full sm:w-auto min-w-0 items-center gap-2">
              <Plus className="h-4 w-4 shrink-0 text-[#6E6E73] dark:text-[#A1A1A6]" aria-hidden="true" />
              <select
                aria-label="Add resource to comparison"
                value=""
                onChange={(e) => addSlug(e.target.value)}
                className="min-h-[44px] w-full sm:w-auto max-w-full min-w-0 rounded-full bg-[#F5F5F7] px-4 text-[14px] text-[#1D1D1F] dark:bg-black dark:text-[#F5F5F7]"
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

        <div className="flex flex-wrap items-center justify-between gap-3 text-[13px]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-[#6E6E73] dark:text-[#A1A1A6]">Presets:</span>
            {COMPARISON_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setSelectedSlugs(preset.slugs)}
                className="inline-flex min-h-[36px] items-center rounded-full bg-[#F5F5F7] px-3.5 text-[12px] font-medium text-[#1D1D1F] hover:text-[#0066CC] dark:bg-black dark:text-[#F5F5F7] dark:hover:text-[#2997FF]"
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              aria-pressed={onlyDiffs}
              onClick={() => setOnlyDiffs((v) => !v)}
              className={`inline-flex min-h-[36px] items-center rounded-full px-3.5 text-[12px] font-medium transition-colors ${
                onlyDiffs
                  ? 'bg-[#0066CC] text-white dark:bg-[#2997FF] dark:text-[#000000] dark:font-semibold'
                  : 'bg-[#F5F5F7] text-[#1D1D1F] hover:text-[#0066CC] dark:bg-black dark:text-[#F5F5F7]'
              }`}
            >
              Show differences only
            </button>
            <button
              type="button"
              aria-pressed={highlightDiffs}
              onClick={() => setHighlightDiffs((v) => !v)}
              className={`inline-flex min-h-[36px] items-center rounded-full px-3.5 text-[12px] font-medium transition-colors ${
                highlightDiffs
                  ? 'bg-[#E6F2FF] text-[#004488] dark:bg-[#0A2540] dark:text-[#7DD3FC]'
                  : 'bg-[#F5F5F7] text-[#6E6E73] dark:bg-black dark:text-[#A1A1A6]'
              }`}
            >
              {highlightDiffs ? 'Diffs highlighted' : 'Highlight diffs'}
            </button>
            <button
              type="button"
              onClick={exportMarkdown}
              disabled={selectedResources.length === 0}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-black/[0.1] px-3.5 text-[12px] font-medium text-[#1D1D1F] hover:border-[#0066CC] disabled:opacity-40 dark:border-white/[0.14] dark:text-[#F5F5F7]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Export .md
            </button>
          </div>
        </div>
      </div>

      {/* Comparison Matrix */}
      {selectedResources.length === 0 ? (
        <div className="sr-card p-10 text-center text-[15px] text-[#6E6E73] dark:text-[#A1A1A6]">
          Pick at least one resource above or choose a preset comparison.
        </div>
      ) : (
        <div className="space-y-5">
          <h2 className="sr-only">Stack Comparison Breakdown</h2>
          {peerSuggestions.length > 0 && (
            <div className="sr-card flex flex-wrap items-center gap-2 bg-[#E6F2FF]/70 px-5 py-3.5 text-[13px] dark:bg-[#0A2540]/70 border-transparent">
              <span className="font-semibold text-[#004488] dark:text-[#7DD3FC]">Compare with:</span>
              {peerSuggestions.map((peer) => (
                <button
                  key={peer.slug}
                  type="button"
                  onClick={() => addSlug(peer.slug)}
                  className="inline-flex min-h-[36px] items-center rounded-full bg-white px-3.5 text-[12px] font-medium text-[#0066CC] hover:bg-[#0066CC] hover:text-white dark:bg-black dark:text-[#2997FF] dark:hover:bg-[#2997FF] dark:hover:text-black transition-colors"
                >
                  + Add {peer.title}
                </button>
              ))}
            </div>
          )}

          {/* Engineering Summary Cards */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sr-card p-5">
              <div className="text-[12px] font-semibold text-[#005BBF] dark:text-[#5CB0FF]">
                Suite Composition
              </div>
              <div className="mt-1.5 text-[17px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                {osiCount} SARISA SaaS / {selectedResources.length} Selected
              </div>
              <p className="mt-1 text-[13px] text-[#6E6E73] dark:text-[#A1A1A6]">
                {osiCount === selectedResources.length
                  ? 'All selected stacks belong to the SARISA Commercial Aerial Autonomy Suite.'
                  : 'Pairs SARISA autonomy stacks cleanly with target flight/sim runtimes.'}
              </p>
            </div>
            <div className="sr-card p-5">
              <div className="text-[12px] font-semibold text-[#0066CC] dark:text-[#2997FF]">
                Upstream Adoption
              </div>
              <div className="mt-1.5 text-[17px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] truncate">
                {topStarred ? `${topStarred.title} (★ ${(topStarred.repository_stars || 0).toLocaleString()})` : 'Hardware / Dataset Spec'}
              </div>
              <p className="mt-1 text-[13px] text-[#6E6E73] dark:text-[#A1A1A6]">
                Ranked from checked upstream repository metadata.
              </p>
            </div>
            <div className="sr-card p-5">
              <div className="text-[12px] font-semibold text-[#6E6E73] dark:text-[#A1A1A6]">
                Shared ROS Overlap
              </div>
              <div className="mt-1.5 text-[17px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                {sharedDistros.length > 0 ? sharedDistros.join(' · ') : 'No common ROS distro'}
              </div>
              <p className="mt-1 text-[13px] text-[#6E6E73] dark:text-[#A1A1A6]">
                {sharedDistros.length > 0
                  ? 'Stacks share a common documented ROS release.'
                  : 'Bridge via Python/C++ or container isolation.'}
              </p>
            </div>
          </div>

          <div className="hidden md:block sr-card overflow-x-auto">
            <table className="min-w-full divide-y divide-black/[0.06] dark:divide-white/[0.08] text-[14px]">
            <thead className="sticky top-[52px] z-20 bg-[#FFFFFF] dark:bg-[#1D1D1F] shadow-[0_1px_0_rgba(0,0,0,0.06)] dark:shadow-[0_1px_0_rgba(255,255,255,0.08)]">
              <tr>
                <th className="sticky left-0 z-30 w-44 bg-[#FFFFFF] px-4 py-4 text-left text-[12px] font-semibold uppercase tracking-wider text-[#6E6E73] dark:bg-[#1D1D1F] dark:text-[#A1A1A6]">
                  Dimension
                </th>
                {selectedResources.map((r) => (
                  <th key={r.slug} className="min-w-52 bg-[#FFFFFF] px-4 py-4 text-left align-top dark:bg-[#1D1D1F]">
                    <div className="flex items-start justify-between gap-2">
                      <a
                        href={`/resources/${r.slug}/`}
                        className="text-[17px] font-semibold text-[#1D1D1F] hover:text-[#0066CC] dark:text-[#F5F5F7] dark:hover:text-[#2997FF]"
                      >
                        {r.title}
                      </a>
                      <button
                        type="button"
                        onClick={() => removeSlug(r.slug)}
                        aria-label={`Remove ${r.title} from comparison`}
                        className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full text-[#6E6E73] hover:bg-[#F5F5F7] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:bg-black"
                      >
                        <X className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="mt-1 text-[13px] font-normal text-[#6E6E73] dark:text-[#A1A1A6] line-clamp-2">
                      {r.short_description}
                    </p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-black/[0.06] dark:divide-white/[0.08]">
              {visibleRows.map((row) => {
                const values = selectedResources.map((r) => row.render(r));
                const hasDiff = selectedResources.length > 1 && new Set(values).size > 1;
                return (
                  <tr
                    key={row.label}
                    className={highlightDiffs && hasDiff ? 'bg-[#E6F2FF]/45 dark:bg-[#0A2540]/45' : ''}
                  >
                    <td className="sticky left-0 z-10 bg-[#FFFFFF] px-4 py-3.5 text-[14px] font-semibold text-[#1D1D1F] align-top dark:bg-[#1D1D1F] dark:text-[#F5F5F7]">
                      <div className="flex items-center gap-2">
                        <span>{row.label}</span>
                        {hasDiff && (
                          <span className="rounded-full bg-[#E6F2FF] px-2 py-0.5 text-[12px] font-medium text-[#004488] dark:bg-[#0A2540] dark:text-[#7DD3FC]">
                            Diff
                          </span>
                        )}
                      </div>
                    </td>
                    {selectedResources.map((r, idx) => (
                      <td key={`${r.slug}-${row.label}`} className="px-4 py-3.5 text-[14px] text-[#1D1D1F] align-top dark:text-[#F5F5F7]">
                        {values[idx]}
                      </td>
                    ))}
                  </tr>
                );
              })}
              <tr>
                <td className="sticky left-0 z-10 bg-[#FFFFFF] px-4 py-3.5 text-[14px] font-semibold text-[#1D1D1F] dark:bg-[#1D1D1F] dark:text-[#F5F5F7]">Links</td>
                {selectedResources.map((r) => (
                  <td key={`${r.slug}-links`} className="px-4 py-3.5 space-x-4 text-[14px] font-medium">
                    <a href={`/resources/${r.slug}/`} className="text-[#0066CC] hover:underline dark:text-[#2997FF]">
                      Details
                    </a>
                    {r.github_url && (
                      <a
                        href={r.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1D1D1F] hover:text-[#0066CC] hover:underline dark:text-[#F5F5F7] dark:hover:text-[#2997FF]"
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

          {/* Mobile Stacked Diff Cards (readable at 375px without horizontal scroll) */}
          <div className="space-y-4 md:hidden">
            {visibleRows.map((row) => {
              const values = selectedResources.map((r) => row.render(r));
              const hasDiff = selectedResources.length > 1 && new Set(values).size > 1;
              return (
                <div key={row.label} className="sr-card p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-[14px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">{row.label}</h3>
                    {hasDiff && (
                      <span className="rounded-full bg-[#E6F2FF] px-2.5 py-0.5 text-[12px] font-medium text-[#004488] dark:bg-[#0A2540] dark:text-[#7DD3FC]">
                        Diff
                      </span>
                    )}
                  </div>
                  <div className="space-y-2">
                    {selectedResources.map((r, idx) => (
                      <div key={r.slug} className="rounded-xl bg-[#F5F5F7] p-3 dark:bg-black">
                        <div className="text-[12px] font-semibold text-[#6E6E73] dark:text-[#A1A1A6]">{r.title}</div>
                        <div className="mt-1 text-[14px] text-[#1D1D1F] dark:text-[#F5F5F7]">{values[idx]}</div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Hardware, Sensor & Compute Comparison Matrix */}
      <section id="hardware-matrix" className="mt-12 rounded-[10px] border border-[#E2E8F0] bg-[#FFFFFF] p-5 dark:border-[#1D2433] dark:bg-[#11151E] sm:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.06em] text-[#B91C1C] dark:text-[#FF5A6E]">
              Hardware &amp; Sensor Spec Matrix
            </p>
            <h2 className="mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[#0F172A] dark:text-[#F3F5F8] sm:text-[28px]">
              IMU, LiDAR, Depth Camera &amp; Compute Comparison
            </h2>
            <p className="mt-1 text-[14px] text-[#475569] dark:text-[#94A3B8]">
              Side-by-side datasheet figures: gyro bias instability, interface bus speed, environmental/shock envelope, ROS 2 driver status, and price tier.
            </p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter hardware category">
            {(['all', 'IMU', 'LiDAR & Depth', 'Compute & Flight Controller'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setHwCategory(cat)}
                aria-pressed={hwCategory === cat}
                className={`min-h-[38px] rounded-full px-4 font-mono text-[12px] font-semibold transition-colors ${
                  hwCategory === cat
                    ? 'bg-[#B91C1C] text-white dark:bg-[#ef233c] dark:text-black'
                    : 'border border-zinc-200 bg-zinc-50 text-zinc-900 hover:border-[#B91C1C] dark:border-white/10 dark:bg-black dark:text-white'
                }`}
              >
                {cat === 'all' ? `All (${HARDWARE_SPEC_MATRIX.length})` : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-[#E2E8F0] font-mono text-[12px] text-[#475569] dark:border-[#1D2433] dark:text-[#94A3B8]">
                <th className="sticky left-0 z-10 bg-[#FFFFFF] py-2.5 pr-4 font-medium dark:bg-[#11151E]">Component</th>
                <th className="py-2.5 pr-4 font-medium">Category</th>
                <th className="py-2.5 pr-4 font-medium">Interface Bus</th>
                <th className="py-2.5 pr-4 font-medium">Key Performance Spec</th>
                <th className="py-2.5 pr-4 font-medium">Shock / Env</th>
                <th className="py-2.5 pr-4 font-medium">ROS 2 Driver</th>
                <th className="py-2.5 font-medium">Price Tier</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1D2433]">
              {filteredHardware.map((item) => (
                <tr key={item.id} className="align-top text-[#0F172A] dark:text-[#F3F5F8]">
                  <td className="sticky left-0 z-10 bg-[#FFFFFF] py-3.5 pr-4 dark:bg-[#11151E]">
                    <div className="font-semibold">{item.name}</div>
                    <div className="text-[12px] text-[#475569] dark:text-[#94A3B8]">{item.vendor} · {item.bestFor}</div>
                  </td>
                  <td className="py-3.5 pr-4 font-mono text-[12px] text-[#B91C1C] dark:text-[#FF5A6E]">{item.category}</td>
                  <td className="py-3.5 pr-4 font-mono text-[12px]">{item.interfaceBus}</td>
                  <td className="py-3.5 pr-4">{item.keyMetric}</td>
                  <td className="py-3.5 pr-4 text-[#475569] dark:text-[#94A3B8]">{item.shockOrEnv}</td>
                  <td className="py-3.5 pr-4">
                    <span
                      className={`inline-block rounded-[5px] px-2 py-0.5 font-mono text-[12px] font-medium ${
                        item.rosDriverStatus === 'Official ROS 2'
                          ? 'bg-[#10B981]/15 text-[#047857] dark:text-[#10B981]'
                          : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] dark:border-[#1D2433] dark:bg-[#090B10] dark:text-[#F3F5F8]'
                      }`}
                    >
                      {item.rosDriverStatus}
                    </span>
                  </td>
                  <td className="py-3.5 font-mono text-[12px] font-semibold">{item.priceTier}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
