import { useEffect, useRef } from 'react';
import { Download, ExternalLink } from 'lucide-react';
import { FOUNDER_PROFILE } from '../../content/founder';

export default function HeroCommanderShowcase() {
  const cardRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof window === 'undefined') return;
    if (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
    ) {
      return;
    }

    let rafId = 0;
    const onMove = (e: PointerEvent) => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        el.style.setProperty('--tilt-y', `${(nx * 6.4).toFixed(2)}deg`);
        el.style.setProperty('--tilt-x', `${(-ny * 5.6).toFixed(2)}deg`);
      });
    };

    const onLeave = () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.style.setProperty('--tilt-x', '0deg');
      el.style.setProperty('--tilt-y', '0deg');
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className="sr-photo-stage hero-tilt-card relative overflow-hidden rounded-[18px] border border-[rgba(241,236,228,0.18)] bg-[rgba(11,18,30,0.82)] text-[#F1ECE4] backdrop-blur-xl shadow-[0_24px_64px_-16px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.12)]"
    >
      {/* Top Status Bar (No 3D Twin Tab Switcher on Main Page) */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(241,236,228,0.12)] bg-[#070B11]/85 px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.13em] text-[#22D3EE]">
          <span className="h-2 w-2 rounded-full bg-[#34C759]" aria-hidden="true" />
          <span>Arka Aerospace &middot; Hyderabad</span>
        </div>
        <span className="nowrap-token font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#A8B3C2]">
          ROS &middot; ROS&nbsp;2 &middot; PX4
        </span>
      </div>

      <div>
        {/* Clean Uncluttered Studio Portrait Stage (No SIM PREVIEW / Telemetry Badges) */}
        <div className="sr-photo-stage relative aspect-[4/3] sm:aspect-[16/13] w-full overflow-hidden bg-[#070B11]">
          <picture>
            <source
              srcSet="/images/dinesh-portrait-dark-720.webp 720w, /images/dinesh-portrait-dark.webp 960w"
              sizes="(max-width: 1024px) 100vw, 480px"
              type="image/webp"
            />
            <img
              id="commander-studio-portrait"
              src={FOUNDER_PROFILE.avatarImage}
              alt="Sarisa Sai Dinesh — Freelance UAV Autonomy Engineer & Founder of SARISA Robotics"
              width={960}
              height={960}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover object-top"
            />
          </picture>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B11] via-[#070B11]/20 to-transparent"
          />

          {/* Bottom Portrait Identity Bar */}
          <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="eyebrow text-[#E8913C]">
                Robotics Software Engineer &middot; UAS Autonomy
              </p>
              <p className="font-display mt-0.5 text-[21px] font-bold leading-tight text-[#F1ECE4]">
                {FOUNDER_PROFILE.name}
              </p>
            </div>
            <span className="rounded-full border border-[rgba(241,236,228,0.22)] bg-[#070B11]/85 px-3 py-1 font-sans text-[11px] font-medium text-[#F1ECE4] backdrop-blur-md">
              B.Tech Mechatronics
            </span>
          </div>
        </div>

        {/* Crisp Verification Metrics & Instant Profile Links */}
        <div className="space-y-3.5 border-t border-[rgba(241,236,228,0.12)] bg-[#0B111A]/90 p-4 sm:p-5">
          <div className="grid grid-cols-3 gap-2 font-mono text-[11px]">
            <div className="rounded-[10px] border border-[rgba(241,236,228,0.12)] bg-[#070B11]/85 px-3 py-2">
              <span className="block text-[9.5px] uppercase tracking-[0.12em] text-[#A8B3C2]">Defense IDEX</span>
              <span className="mt-0.5 block font-semibold text-[#E8913C]">IAF &amp; Navy</span>
            </div>
            <div className="rounded-[10px] border border-[rgba(241,236,228,0.12)] bg-[#070B11]/85 px-3 py-2">
              <span className="block text-[9.5px] uppercase tracking-[0.12em] text-[#A8B3C2]">Middleware</span>
              <span className="nowrap-token mt-0.5 block font-semibold text-[#22D3EE]">ROS &middot; ROS&nbsp;2</span>
            </div>
            <div className="rounded-[10px] border border-[rgba(241,236,228,0.12)] bg-[#070B11]/85 px-3 py-2">
              <span className="block text-[9.5px] uppercase tracking-[0.12em] text-[#A8B3C2]">Autopilot</span>
              <span className="mt-0.5 block font-semibold text-[#F1ECE4]">PX4 &middot; ArduPilot</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={FOUNDER_PROFILE.githubPersonalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[rgba(241,236,228,0.2)] bg-[#070B11]/90 px-3 font-sans text-[12px] font-medium text-[#F1ECE4] transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE]"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>@{FOUNDER_PROFILE.githubHandle}</span>
              </a>
              <a
                href={FOUNDER_PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[rgba(241,236,228,0.2)] bg-[#070B11]/90 px-3 font-sans text-[12px] font-medium text-[#F1ECE4] transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE]"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>

            <a
              href={FOUNDER_PROFILE.resumePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[rgba(232,145,60,0.45)] bg-[#070B11]/90 px-3 font-sans text-[12px] font-semibold text-[#E8913C] transition-colors hover:bg-[#E8913C] hover:text-[#070B11]"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume PDF</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
