import { useMemo, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { getHubBucket, getHubId, HUB_BUCKETS, type HubBucket } from '../../lib/hub';
import { RESOURCE_TYPE_LABELS, type RoboticsResource } from '../../types/robotics';

interface Props {
  resources: RoboticsResource[];
}

type FilterKey = 'all' | HubBucket;

export default function RoboticsHubExplorer({ resources }: Props) {
  const [activeBucket, setActiveBucket] = useState<FilterKey>('all');
  const [verifiedOnly, setVerifiedOnly] = useState(false);

  const bucketCounts = useMemo(() => {
    const map = new Map<HubBucket, number>();
    for (const r of resources) {
      if (verifiedOnly && r.license_verification_status !== 'verified_osi') continue;
      const b = getHubBucket(r);
      map.set(b, (map.get(b) ?? 0) + 1);
    }
    return map;
  }, [resources, verifiedOnly]);

  const totalPoolCount = useMemo(
    () =>
      verifiedOnly
        ? resources.filter((r) => r.license_verification_status === 'verified_osi').length
        : resources.length,
    [resources, verifiedOnly]
  );

  const visibleItems = useMemo(() => {
    let pool =
      activeBucket === 'all'
        ? resources
        : resources.filter((r) => getHubBucket(r) === activeBucket);

    if (verifiedOnly) {
      pool = pool.filter((r) => r.license_verification_status === 'verified_osi');
    }

    return [...pool]
      .sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return (b.repository_stars ?? 0) - (a.repository_stars ?? 0);
      })
      .slice(0, 9);
  }, [resources, activeBucket, verifiedOnly]);

  const activeMeta = HUB_BUCKETS.find((b) => b.id === activeBucket);

  return (
    <div className="space-y-5">
      {/* Hugging Face-style Hub Pillar Switcher + OSI License Audit Filter */}
      <div className="flex flex-col gap-3 border-b border-slate-200 pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Robotics Hub registry pillars"
          className="flex flex-wrap items-center gap-1.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeBucket === 'all'}
            onClick={() => setActiveBucket('all')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-xs font-semibold transition-colors ${
              activeBucket === 'all'
                ? 'bg-navy-950 text-white shadow-xs'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-navy-950'
            }`}
          >
            <span>All Hub</span>
            <span
              className={`rounded px-1.5 py-0.5 text-[10px] ${
                activeBucket === 'all' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {totalPoolCount}
            </span>
          </button>

          {HUB_BUCKETS.map((bucket) => {
            const isSelected = activeBucket === bucket.id;
            return (
              <button
                key={bucket.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveBucket(bucket.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 font-mono text-xs font-semibold transition-colors ${
                  isSelected
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-navy-950'
                }`}
              >
                <span>{bucket.shortLabel}</span>
                <span
                  className={`rounded px-1.5 py-0.5 text-[10px] ${
                    isSelected ? 'bg-navy-950/50 text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {bucketCounts.get(bucket.id) ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          aria-pressed={verifiedOnly}
          onClick={() => setVerifiedOnly((v) => !v)}
          className={`inline-flex items-center gap-1.5 self-start rounded-xl border px-3 py-2 font-mono text-[11px] font-semibold transition-colors shrink-0 ${
            verifiedOnly
              ? 'border-emerald-600 bg-emerald-600 text-white'
              : 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:border-emerald-400'
          }`}
        >
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Verified OSI Only</span>
        </button>
      </div>

      {/* Active Registry Subtitle & Single Disciplined Registry Action */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600">
          {activeMeta
            ? `${activeMeta.label}: ${activeMeta.description}`
            : `Showing top ${visibleItems.length} curated robotics stacks ranked by verification & engineering adoption.`}
        </p>
        <a
          href={activeMeta ? activeMeta.href : '/explore'}
          className="font-mono text-xs font-semibold text-sky-700 hover:text-navy-950 whitespace-nowrap"
        >
          {activeMeta ? `Filter ${activeMeta.shortLabel} (${bucketCounts.get(activeMeta.id) ?? 0})` : `Browse all ${totalPoolCount}`} &rarr;
        </a>
      </div>

      {/* Dense 3x3 Hub Card Grid (9 Cards, zero skeleton flash) */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((r) => {
          const hubId = getHubId(r);
          const chips = [
            ...r.frameworks.slice(0, 1),
            ...r.programming_languages.slice(0, 1),
            ...r.supported_ros_distributions.slice(0, 1).map((d) => `ROS ${d}`)
          ].slice(0, 3);

          const isOsi = r.license_verification_status === 'verified_osi';
          const isCustom = r.license_verification_status === 'verified_non_commercial_or_custom';

          return (
            <a
              key={r.slug}
              href={`/resources/${r.slug}`}
              className="sr-card sr-3d-tilt min-w-0 overflow-hidden group flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-[11px] font-semibold text-blue-700">
                    {hubId}
                  </span>
                  {r.repository_stars !== null && (
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-slate-600 shrink-0">
                      ★ {r.repository_stars.toLocaleString('en-US')}
                    </span>
                  )}
                </div>

                <h3 className="mt-2 text-base font-bold tracking-tight text-navy-950 group-hover:text-blue-600 transition-colors">
                  {r.title}
                </h3>

                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                  {r.short_description}
                </p>

                <div className="mt-3 flex items-center gap-1.5 overflow-hidden">
                  <span className="shrink-0 rounded bg-navy-950 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-white">
                    {RESOURCE_TYPE_LABELS[r.resource_type]}
                  </span>
                  {chips.map((c) => (
                    <span
                      key={c}
                      className="max-w-28 truncate rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 text-[11px]">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                    isOsi
                      ? 'border border-emerald-200 bg-emerald-50 text-emerald-800'
                      : isCustom
                        ? 'border border-sky-200 bg-sky-50 text-sky-800'
                        : 'border border-amber-200 bg-amber-50 text-amber-900'
                  }`}
                >
                  {isOsi ? `✓ ${r.license_spdx || 'OSI Verified'}` : isCustom ? r.license_spdx || 'Custom' : '⚠ Unverified'}
                </span>
                <span className="font-mono text-[10.5px] font-semibold text-sky-700 group-hover:translate-x-0.5 transition-transform whitespace-nowrap">
                  View card &rarr;
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
