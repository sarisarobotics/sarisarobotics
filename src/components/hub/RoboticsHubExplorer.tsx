import { useMemo, useState } from 'react';
import { getHubBucket, getHubId, HUB_BUCKETS, type HubBucket } from '../../lib/hub';
import { DOMAIN_LABELS, RESOURCE_TYPE_LABELS, type RoboticsResource } from '../../types/robotics';

interface Props {
  resources: RoboticsResource[];
}

type FilterKey = 'all' | HubBucket;

export default function RoboticsHubExplorer({ resources }: Props) {
  const [activeBucket, setActiveBucket] = useState<FilterKey>('all');

  const bucketCounts = useMemo(() => {
    const map = new Map<HubBucket, number>();
    for (const r of resources) {
      const b = getHubBucket(r);
      map.set(b, (map.get(b) ?? 0) + 1);
    }
    return map;
  }, [resources]);

  const visibleItems = useMemo(() => {
    const pool =
      activeBucket === 'all'
        ? resources
        : resources.filter((r) => getHubBucket(r) === activeBucket);

    return [...pool]
      .sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return (b.repository_stars ?? 0) - (a.repository_stars ?? 0);
      })
      .slice(0, 6);
  }, [resources, activeBucket]);

  const activeMeta = HUB_BUCKETS.find((b) => b.id === activeBucket);

  return (
    <div className="space-y-6">
      {/* Hugging Face-style Hub Pillar Switcher */}
      <div
        role="tablist"
        aria-label="Robotics Hub registry pillars"
        className="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-4"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeBucket === 'all'}
          onClick={() => setActiveBucket('all')}
          className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
            activeBucket === 'all'
              ? 'bg-navy-950 text-white shadow-xs'
              : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-navy-950'
          }`}
        >
          <span>Trending Hub</span>
          <span
            className={`rounded-md px-1.5 py-0.5 text-[10px] ${
              activeBucket === 'all' ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {resources.length}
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
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-400 hover:text-navy-950'
              }`}
            >
              <span>{bucket.shortLabel}</span>
              <span
                className={`rounded-md px-1.5 py-0.5 text-[10px] ${
                  isSelected ? 'bg-navy-950/50 text-white' : 'bg-slate-100 text-slate-600'
                }`}
              >
                {bucketCounts.get(bucket.id) ?? 0}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Registry Subtitle & View All Link */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-600">
          {activeMeta
            ? `${activeMeta.label}: ${activeMeta.description}`
            : 'Verified robotics policies, autonomous platforms, ROS 2 stacks, physics simulators, and open datasets.'}
        </p>
        <a
          href={activeMeta ? activeMeta.href : '/explore'}
          className="font-mono text-xs font-semibold text-blue-600 hover:text-blue-800 whitespace-nowrap"
        >
          Open {activeMeta ? activeMeta.shortLabel : 'Full Hub'} &rarr;
        </a>
      </div>

      {/* Clean Hub Card Grid (namespace/repo + stars + license + ROS/framework chips) */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((r) => {
          const hubId = getHubId(r);
          const chips = [
            ...r.frameworks.slice(0, 1),
            ...r.programming_languages.slice(0, 1),
            ...r.supported_ros_distributions.slice(0, 1).map((d) => `ROS ${d}`)
          ].slice(0, 3);

          return (
            <a
              key={r.slug}
              href={`/resources/${r.slug}`}
              className="sr-card sr-3d-tilt group flex flex-col justify-between p-5"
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

                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className="rounded bg-navy-950 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase text-white">
                    {RESOURCE_TYPE_LABELS[r.resource_type]}
                  </span>
                  {chips.map((c) => (
                    <span
                      key={c}
                      className="rounded border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px]">
                <span className="font-mono font-medium text-slate-500">
                  {DOMAIN_LABELS[r.primary_domain]} · {r.license_spdx || 'No License'}
                </span>
                <span className="font-semibold text-blue-600 group-hover:translate-x-0.5 transition-transform">
                  Card &rarr;
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </div>
  );
}
