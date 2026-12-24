import { useEffect, useState } from 'react';
import { CheckSquare, Square, Wrench } from 'lucide-react';

interface PathOutcomeProps {
  pathSlug: string;
  outcomes: string[];
  workbenchUrl?: string;
  workbenchLabel?: string;
}

const STORAGE_KEY = 'sarisa_learning_progress_v1';

export default function LearningPathProgress({
  pathSlug,
  outcomes,
  workbenchUrl,
  workbenchLabel
}: PathOutcomeProps) {
  const [checked, setChecked] = useState<boolean[]>(() => outcomes.map(() => false));
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, boolean[]>;
        if (Array.isArray(parsed[pathSlug])) {
          setChecked(outcomes.map((_, i) => Boolean(parsed[pathSlug][i])));
        }
      }
    } catch {
      // Ignore storage restrictions
    }
    setHydrated(true);
  }, [pathSlug, outcomes]);

  function toggleStep(idx: number) {
    setChecked((prev) => {
      const next = prev.map((v, i) => (i === idx ? !v : v));
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        const all = raw ? (JSON.parse(raw) as Record<string, boolean[]>) : {};
        all[pathSlug] = next;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }

  const completedCount = checked.filter(Boolean).length;
  const pct = outcomes.length > 0 ? Math.round((completedCount / outcomes.length) * 100) : 0;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
          Engineering Milestones Checklist
        </p>
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span className={pct === 100 ? 'font-bold text-emerald-700' : 'text-slate-600'}>
            {hydrated ? `${completedCount}/${outcomes.length} done (${pct}%)` : `0/${outcomes.length} milestones`}
          </span>
        </div>
      </div>

      {/* Linear CAD progress bar */}
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-[2px] bg-slate-200">
        <div
          className={`h-full transition-all duration-200 ${pct === 100 ? 'bg-emerald-600' : 'bg-cyan-600'}`}
          style={{ width: `${pct}%` }}
        />
      </div>

      <ul className="mt-3 space-y-2">
        {outcomes.map((outcome, idx) => {
          const isDone = Boolean(checked[idx]);
          return (
            <li key={outcome}>
              <button
                type="button"
                onClick={() => toggleStep(idx)}
                className={`flex w-full items-start gap-2 rounded-[6px] border px-2.5 py-2 text-left text-xs transition ${
                  isDone
                    ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-cyan-500 hover:bg-slate-50'
                }`}
              >
                {isDone ? (
                  <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                ) : (
                  <Square className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                )}
                <span className={isDone ? 'line-through opacity-80' : ''}>{outcome}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {workbenchUrl && (
        <a
          href={workbenchUrl}
          className="mt-3 inline-flex items-center gap-1.5 rounded-[4px] border border-cyan-300 bg-cyan-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-cyan-900 hover:bg-cyan-100"
        >
          <Wrench className="h-3.5 w-3.5" />
          {workbenchLabel || 'Practice in Workbench'} &rarr;
        </a>
      )}
    </div>
  );
}
