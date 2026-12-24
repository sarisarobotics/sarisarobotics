import { useMemo, useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { getHubBucket, getHubId, HUB_BUCKETS, type HubBucket } from '../../lib/hub';
import { formatVerificationBadgeLabel, getVerificationEvidence } from '../../lib/verification';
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
    <div className="space-y-4">
      {/* Horizontal Snap Rail on Mobile + Compact Hardware Filter Tabs */}
      <div className="flex flex-col gap-2.5 border-b border-slate-300/80 pb-3.5 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Robotics Hub registry pillars"
          className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeBucket === 'all'}
            onClick={() => setActiveBucket('all')}
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-[4px] px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
              activeBucket === 'all'
                ? 'bg-navy-950 text-white'
                : 'border border-slate-300 bg-white text-slate-700 hover:border-navy-950'
            }`}
          >
            <span>All Hub</span>
            <span
              className={`rounded-[3px] px-1.5 py-0.5 text-[10px] ${
                activeBucket === 'all' ? 'bg-[#c2410c] text-white' : 'bg-[#f4f3ef] text-slate-700'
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
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-[4px] px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  isSelected
                    ? 'bg-[#c2410c] text-white'
                    : 'border border-slate-300 bg-white text-slate-700 hover:border-navy-950'
                }`}
              >
                <span>{bucket.shortLabel}</span>
                <span
                  className={`rounded-[3px] px-1.5 py-0.5 text-[10px] ${
                    isSelected ? 'bg-navy-950/60 text-white' : 'bg-[#f4f3ef] text-slate-700'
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
          className={`inline-flex items-center gap-1.5 self-start rounded-[4px] border px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors shrink-0 ${
            verifiedOnly
              ? 'border-emerald-700 bg-emerald-700 text-white'
              : 'border-emerald-300 bg-emerald-50 text-emerald-900 hover:border-emerald-500'
          }`}
        >
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Verified OSI Only</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
        <p className="text-slate-600">
          {activeMeta
            ? `${activeMeta.label}: ${activeMeta.description}`
            : `Showing top ${visibleItems.length} verified robotics stacks across ${totalPoolCount} audited entries.`}
        </p>
        <a
          href={activeMeta ? activeMeta.href : '/explore'}
          className="font-mono text-xs font-semibold text-[#c2410c] hover:underline whitespace-nowrap"
        >
          {activeMeta ? `Filter ${activeMeta.shortLabel} (${bucketCounts.get(activeMeta.id) ?? 0})` : `Browse all ${totalPoolCount}`} &rarr;
        </a>
      </div>

      {/* Mobile-First Horizontal Snap Deck (<640px) / 3x3 Hardware Datasheet Grid on Desktop */}
      <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-3.5 md:overflow-visible md:pb-0">
        {visibleItems.map((r) => {
          const hubId = getHubId(r);
          const rosLabel =
            r.supported_ros_distributions.length > 0
              ? `ROS: ${r.supported_ros_distributions.join(', ')}`
              : null;
          const chips = [
            ...r.frameworks.slice(0, 1),
            ...r.programming_languages.slice(0, 1),
            ...(rosLabel ? [rosLabel] : [])
          ].slice(0, 3);

          const isOsi = r.license_verification_status === 'verified_osi';
          const isOpenContent = r.license_verification_status === 'verified_open_content';
          const isCustom = r.license_verification_status === 'verified_non_commercial_or_custom';
          const evidence = getVerificationEvidence(r);

          return (
            <a
              key={r.slug}
              href={`/resources/${r.slug}`}
              className="sr-card w-[82vw] max-w-[320px] shrink-0 snap-start md:w-auto md:max-w-none md:shrink min-w-0 overflow-hidden group flex flex-col justify-between p-4 sm:p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-[11px] font-semibold text-[#c2410c]">
                    {hubId}
                  </span>
                  {r.repository_stars !== null && (
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-slate-600 shrink-0">
                      ★ {r.repository_stars.toLocaleString('en-US')}
                    </span>
                  )}
                </div>

                <h3 className="mt-2 text-base font-bold tracking-tight text-navy-950 group-hover:text-[#c2410c] transition-colors">
                  {r.title}
                </h3>

                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                  {r.short_description}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="shrink-0 rounded-[3px] bg-navy-950 px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase text-white">
                    {RESOURCE_TYPE_LABELS[r.resource_type]}
                  </span>
                  {chips.map((c) => (
                    <span
                      key={c}
                      className="rounded-[3px] border border-slate-200 bg-[#f4f3ef] px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-700"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 text-[11px]">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span
                    className={`inline-flex items-center gap-1 rounded-[3px] px-2 py-0.5 font-mono text-[10px] font-semibold truncate ${
                      isOsi
                        ? 'border border-emerald-300 bg-emerald-50 text-emerald-900'
                        : isOpenContent
                          ? 'border border-sky-300 bg-sky-50 text-sky-900'
                          : isCustom
                            ? 'border border-amber-300 bg-amber-50 text-amber-900'
                            : 'border border-slate-300 bg-slate-100 text-slate-700'
                    }`}
                  >
                    {formatVerificationBadgeLabel(r.license_verification_status, r.license_spdx, true, r.license_scope)}
                  </span>
                  <span className="hidden sm:inline font-mono text-[9.5px] text-slate-500 shrink-0">
                    {evidence.checkedDate}
                  </span>
                </div>
                <span className="font-mono text-[10.5px] font-semibold text-navy-950 group-hover:text-[#c2410c] group-hover:translate-x-0.5 transition-all whitespace-nowrap shrink-0">
                  Open spec &rarr;
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
