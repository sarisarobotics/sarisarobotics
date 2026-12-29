import { useCallback, useEffect, useRef, useState } from 'react';
import type { DeckCardSpec } from '../../content/founder';

interface ThrowableStackDeckProps {
  cards: DeckCardSpec[];
}

const CARD_TILTS = [0, 2.2, -2.6, 3.1];

export default function ThrowableStackDeck({ cards }: ThrowableStackDeckProps) {
  const deckRef = useRef<HTMLDivElement | null>(null);
  const pointerStartRef = useRef<{ x: number; y: number; id: number } | null>(null);
  const thrownTimerRef = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [throwState, setThrowState] = useState<{ dir: -1 | 1; dist: number } | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    try {
      setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    } catch {
      // ignore
    }
    return () => {
      if (thrownTimerRef.current) window.clearTimeout(thrownTimerRef.current);
    };
  }, []);

  const total = cards.length;

  const advanceDeck = useCallback(
    (step: -1 | 1) => {
      if (total === 0 || throwState) return;
      const deckWidth = deckRef.current?.clientWidth || 380;

      if (reducedMotion) {
        setActiveIndex((prev) => (prev + step + total) % total);
        setDragOffset({ x: 0, y: 0 });
        return;
      }

      setThrowState({ dir: step, dist: Math.max(deckWidth * 1.18, 360) });
      thrownTimerRef.current = window.setTimeout(() => {
        setThrowState(null);
        setDragOffset({ x: 0, y: 0 });
        setActiveIndex((prev) => (prev + step + total) % total);
      }, 220);
    },
    [total, throwState, reducedMotion]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (throwState) return;
    if ((e.target as HTMLElement).closest('a, button')) return;
    try {
      deckRef.current?.setPointerCapture(e.pointerId);
    } catch {
      // synthetic pointer events in automated browsers may omit pointer capture
    }
    pointerStartRef.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !pointerStartRef.current || throwState) return;
    const dx = e.clientX - pointerStartRef.current.x;
    const dy = e.clientY - pointerStartRef.current.y;
    setDragOffset({ x: dx, y: dy * 0.25 });
  };

  const finishPointerDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !pointerStartRef.current) return;
    try {
      if (deckRef.current?.hasPointerCapture(pointerStartRef.current.id)) {
        deckRef.current.releasePointerCapture(pointerStartRef.current.id);
      }
    } catch {
      // ignore
    }

    const dx = e.clientX - pointerStartRef.current.x;
    const deckWidth = deckRef.current?.clientWidth || 380;
    const threshold = deckWidth * 0.1;

    pointerStartRef.current = null;
    setIsDragging(false);

    if (Math.abs(dx) >= threshold) {
      advanceDeck(dx > 0 ? 1 : -1);
    } else {
      setDragOffset({ x: 0, y: 0 });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      advanceDeck(1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      advanceDeck(-1);
    }
  };

  const visibleSlots = Math.min(4, total);

  return (
    <div className="w-full max-w-[430px] mx-auto select-none">
      {/* Square Physical Stack Container (touch-action: pan-y keeps vertical phone scroll intact) */}
      <div
        ref={deckRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="SARISA Autonomy Stack and Field Systems Card Deck"
        tabIndex={0}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishPointerDrag}
        onPointerCancel={finishPointerDrag}
        onKeyDown={handleKeyDown}
        style={{ touchAction: 'pan-y' }}
        className="relative aspect-square w-full cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8913C]"
      >
        {Array.from({ length: visibleSlots }).map((_, revIdx) => {
          const offset = visibleSlots - 1 - revIdx;
          const cardIdx = (activeIndex + offset) % total;
          const card = cards[cardIdx];
          const isTop = offset === 0;

          const cardScale = isTop ? 1.01 : Math.max(0.88, 1 - offset * 0.045);
          let transform = `translate3d(${offset * 8}px, ${-offset * 7}px, 0) scale(${cardScale}) rotate(${CARD_TILTS[offset] ?? 0}deg)`;
          let opacity = isTop ? 1 : Math.max(0.72, 1 - offset * 0.12);
          let transition = reducedMotion
            ? 'none'
            : 'transform 320ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease';

          if (isTop) {
            if (throwState) {
              transform = `translate3d(${throwState.dir * throwState.dist}px, -26px, 0) rotate(${throwState.dir * 16}deg) scale(0.96)`;
              opacity = 0;
            } else if (isDragging) {
              const rot = dragOffset.x * 0.055;
              transform = `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0) rotate(${rot}deg) scale(1.025)`;
              transition = 'none';
            }
          }

          return (
            <article
              key={`${card.id}-${offset}`}
              data-deck-card={isTop ? 'active' : `stack-${offset}`}
              aria-hidden={!isTop}
              style={{
                transform,
                opacity,
                transition,
                zIndex: visibleSlots - offset
              }}
              className="deck-card glass-strong absolute inset-0 flex flex-col justify-between overflow-hidden text-[#F1ECE4]"
            >
              {/* Sleeve Visual Plate */}
              <div className="sr-photo-stage relative h-[42%] w-full overflow-hidden border-b border-[rgba(241,236,228,0.12)] bg-[#070B11]">
                <picture>
                  <source
                    srcSet={card.image.replace(/\.(jpg|jpeg)$/i, '.webp')}
                    type="image/webp"
                  />
                  <img
                    src={card.image}
                    alt={card.title}
                    width={640}
                    height={280}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    className="h-full w-full object-cover opacity-90"
                  />
                </picture>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#070B11]/88 via-[#070B11]/20 to-[#0E1520]"
                />
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.13em]">
                  <span className="rounded-full border border-[rgba(34,211,238,0.4)] bg-[#070B11]/85 px-2.5 py-0.5 text-[#22D3EE] backdrop-blur-md">{card.code}</span>
                  <span className="rounded-full border border-[rgba(241,236,228,0.2)] bg-[#070B11]/85 px-2.5 py-0.5 text-[#F1ECE4] backdrop-blur-md">{card.category}</span>
                </div>
              </div>

              {/* Sleeve Copy & Metadata */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-display text-[20px] font-bold leading-[1.15] tracking-[-0.02em] text-[#F1ECE4]">
                    {card.title}
                  </h3>
                  <p className="mt-1 font-sans text-[12px] font-medium text-[#22D3EE]">
                    {card.subtitle}
                  </p>
                  <p className="mt-2.5 line-clamp-3 font-sans text-[13.5px] leading-[1.56] text-[#A8B3C2]">
                    {card.summary}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex flex-wrap gap-1.5">
                    {card.stackTags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[rgba(241,236,228,0.16)] bg-[#070B11]/75 px-2.5 py-0.5 font-sans text-[11px] font-medium text-[#F1ECE4]/90"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-[rgba(241,236,228,0.12)] pt-3 text-[12px]">
                    <span className="font-mono text-[11px] text-[#A8B3C2]">
                      {card.metaLeft} &middot; {card.metaRight}
                    </span>
                    <a
                      href={card.href}
                      tabIndex={isTop ? 0 : -1}
                      className="font-sans font-semibold text-[#E8913C] hover:text-[#22D3EE] hover:underline"
                    >
                      {card.actionLabel} &rarr;
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Hint Line, Controls & Progress Dots Below Deck */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(241,236,228,0.12)] pt-4">
        <p className="font-sans text-[12.5px] text-[#A8B3C2]">
          Drag, fling, or use &larr; / &rarr; arrow keys
        </p>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2" role="tablist" aria-label="Select stack card">
            {cards.map((c, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show card ${idx + 1}: ${c.title}`}
                  onClick={() => {
                    if (idx !== activeIndex && !throwState) {
                      setActiveIndex(idx);
                    }
                  }}
                  className="inline-flex h-6 w-4 items-center justify-center focus:outline-none"
                >
                  <span
                    className={`block rounded-full transition-all ${
                      active
                        ? 'h-2.5 w-2.5 bg-[#22D3EE]'
                        : 'h-1.5 w-1.5 bg-[#A8B3C2]/45 hover:bg-[#F1ECE4]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Previous card"
              onClick={() => advanceDeck(-1)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(241,236,228,0.2)] text-[12px] text-[#F1ECE4] transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE]"
            >
              &larr;
            </button>
            <button
              type="button"
              aria-label="Next card"
              onClick={() => advanceDeck(1)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(241,236,228,0.2)] text-[12px] text-[#F1ECE4] transition-colors hover:border-[#22D3EE] hover:text-[#22D3EE]"
            >
              &rarr;
            </button>
          </div>

          <span data-testid="deck-counter" className="font-mono text-[11px] tabular-nums text-[#E8913C]">
            {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>
      </div>
    </div>
  );
}
