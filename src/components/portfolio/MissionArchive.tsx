import { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, Layers, X } from 'lucide-react';
import { ACTIVE_MISSIONS, type MissionCaseSpec, type MissionCategory } from '../../content/founder';

const FILTERS: Array<'ALL' | MissionCategory> = [
  'ALL',
  'Counter-UAS & Defense',
  'Swarm & Sim',
  'BVLOS Delivery',
  'Vision & ROS SDKs'
];

export default function MissionArchive() {
  const [activeFilter, setActiveFilter] = useState<'ALL' | MissionCategory>('ALL');
  const [selectedMission, setSelectedMission] = useState<MissionCaseSpec | null>(null);

  const visibleMissions =
    activeFilter === 'ALL'
      ? ACTIVE_MISSIONS
      : ACTIVE_MISSIONS.filter((m) => m.category === activeFilter);

  useEffect(() => {
    if (!selectedMission) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedMission(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedMission]);

  return (
    <div>
      {/* Filter Controls */}
      <div
        role="tablist"
        aria-label="Filter missions by domain"
        className="mt-7 flex flex-wrap gap-2"
      >
        {FILTERS.map((filter) => {
          const active = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveFilter(filter)}
              className={`min-h-[38px] rounded-full px-4 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                active
                  ? 'border border-[#22D3EE] bg-[#22D3EE] font-semibold text-[#070B11]'
                  : 'border border-[rgba(241,236,228,0.18)] bg-[#0E1520] text-[#A8B3C2] hover:border-[#22D3EE] hover:text-[#F1ECE4]'
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Mission Cards Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleMissions.map((mission) => (
          <article
            key={mission.id}
            className="group flex flex-col justify-between overflow-hidden rounded-[12px] border border-[rgba(241,236,228,0.14)] bg-[#0E1520]/90 transition-all duration-200 hover:border-[#22D3EE]/55"
          >
            <div>
              {/* Hardware / Field Visual Header */}
              <div className="sr-photo-stage relative h-48 w-full overflow-hidden border-b border-[rgba(241,236,228,0.12)] bg-[#070B11]">
                <picture>
                  <source
                    srcSet={mission.image.replace(/\.(jpg|jpeg)$/i, '.webp')}
                    type="image/webp"
                  />
                  <img
                    src={mission.image}
                    alt={mission.alt}
                    width={640}
                    height={384}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </picture>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B11] via-[#070B11]/35 to-[#070B11]/60"
                />
                <div className="absolute inset-x-3.5 top-3 flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                  <span className="rounded-full border border-[rgba(34,211,238,0.4)] bg-[#070B11]/85 px-2.5 py-0.5 text-[#22D3EE]">
                    {mission.period}
                  </span>
                  <span className="rounded-full border border-[rgba(232,145,60,0.45)] bg-[#070B11]/85 px-2.5 py-0.5 text-[#E8913C]">
                    {mission.evidenceBadge}
                  </span>
                </div>
                <p className="absolute inset-x-3.5 bottom-3 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#F1ECE4]/90">
                  {mission.organization}
                </p>
              </div>

              <div className="p-5 sm:p-6">
                <h3 className="font-display text-[19px] font-bold leading-[1.2] text-[#F1ECE4]">
                  {mission.title}
                </h3>
                <p className="mt-2 text-[13px] font-medium text-[#E8913C]">
                  {mission.tagline}
                </p>
                <p className="mt-3 text-[13.5px] leading-[1.6] text-[#A8B3C2]">
                  {mission.brief}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {mission.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[rgba(241,236,228,0.16)] bg-[#070B11]/75 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#F1ECE4]/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[rgba(241,236,228,0.1)] bg-[#070B11]/70 px-5 py-3.5 sm:px-6">
              <button
                type="button"
                onClick={() => setSelectedMission(mission)}
                className="inline-flex min-h-[36px] items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#22D3EE] transition-colors hover:text-[#E8913C]"
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Inspect Pipeline</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              {mission.primaryLink.external ? (
                <a
                  href={mission.primaryLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#A8B3C2] hover:text-[#F1ECE4]"
                >
                  <span>Source</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : (
                <a
                  href={mission.primaryLink.href}
                  className="inline-flex min-h-[36px] items-center gap-1 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#A8B3C2] hover:text-[#F1ECE4]"
                >
                  <span>Docs &rarr;</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      {/* Interactive Autonomy Architecture Modal */}
      {selectedMission && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="mission-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#070B11]/85 p-4 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedMission(null);
          }}
        >
          <div className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[16px] border border-[rgba(34,211,238,0.35)] bg-[#0E1520] text-[#F1ECE4] shadow-[0_30px_90px_-15px_rgba(0,0,0,0.95)]">
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[rgba(241,236,228,0.14)] bg-[#070B11]/95 px-6 py-4 backdrop-blur-md">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#22D3EE]">
                  {selectedMission.code} &middot; {selectedMission.organization}
                </p>
                <h3 id="mission-modal-title" className="font-display mt-1 text-[20px] font-bold text-[#F1ECE4]">
                  {selectedMission.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMission(null)}
                aria-label="Close mission modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(241,236,228,0.2)] bg-[#0E1520] text-[#F1ECE4] hover:border-[#E8913C] hover:text-[#E8913C]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div className="overflow-hidden rounded-[12px] border border-[rgba(241,236,228,0.14)] bg-[#070B11]">
                <img
                  src={selectedMission.image}
                  alt={selectedMission.alt}
                  className="h-56 w-full object-cover object-center sm:h-64"
                />
              </div>

              <div className="space-y-3">
                <p className="text-[15px] leading-[1.68] text-[#F1ECE4]/90">
                  {selectedMission.brief}
                </p>
                <div className="rounded-[10px] border border-[rgba(232,145,60,0.35)] bg-[#070B11] p-4">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#E8913C]">
                    Verified Field Outcomes
                  </p>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#F1ECE4]">
                    {selectedMission.outcomes}
                  </p>
                </div>
              </div>

              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#22D3EE]">
                  Autonomy Signal Chain
                </p>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {selectedMission.architecture.map((step, idx) => (
                    <div
                      key={step.stage}
                      className="rounded-[10px] border border-[rgba(241,236,228,0.14)] bg-[#070B11] p-3.5"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#E8913C]">
                        0{idx + 1} &middot; {step.stage}
                      </p>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-[#A8B3C2]">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-[rgba(241,236,228,0.12)] pt-5">
                {selectedMission.primaryLink.external ? (
                  <a
                    href={selectedMission.primaryLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sr-btn-primary"
                  >
                    {selectedMission.primaryLink.label} &nearr;
                  </a>
                ) : (
                  <a href={selectedMission.primaryLink.href} className="sr-btn-primary">
                    {selectedMission.primaryLink.label} &rarr;
                  </a>
                )}

                {selectedMission.secondaryLink &&
                  (selectedMission.secondaryLink.external ? (
                    <a
                      href={selectedMission.secondaryLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="sr-btn-secondary"
                    >
                      {selectedMission.secondaryLink.label} &nearr;
                    </a>
                  ) : (
                    <a href={selectedMission.secondaryLink.href} className="sr-btn-secondary">
                      {selectedMission.secondaryLink.label} &rarr;
                    </a>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
