import { useEffect, useState } from 'react';
import { CheckCircle2, CheckSquare, ChevronDown, Square, Wrench } from 'lucide-react';

interface LearningPathProgressProps {
  pathSlug: string;
  outcomes: string[];
  workbenchUrl?: string;
  workbenchLabel?: string;
  defaultOpen?: boolean;
}

const STORAGE_KEY = 'sarisa_learning_progress_v1';

export default function LearningPathProgress({
  pathSlug,
  outcomes,
  workbenchUrl,
  workbenchLabel,
  defaultOpen = false
}: LearningPathProgressProps) {
  const [checked, setChecked] = useState<boolean[]>(() => outcomes.map(() => false));
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Record<string, boolean[]>;
        if (Array.isArray(parsed[pathSlug])) {
          setChecked(outcomes.map((_, i) => Boolean(parsed[pathSlug][i])));
        }
      }
    } catch {
      // Ignore storage errors
    }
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
    <div className="space-y-3">
      <div>
        <div className="flex items-center justify-between gap-2 text-[13px]">
          <span className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">Progress (saved locally)</span>
          <span className={`inline-flex items-center gap-1 font-medium ${pct === 100 ? 'text-[#14532D] dark:text-[#6EE7B7]' : 'text-[#6E6E73] dark:text-[#A1A1A6]'}`}>
            {pct === 100 && <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
            {hydrated ? `${completedCount}/${outcomes.length} done (${pct}%)` : `0/${outcomes.length} milestones`}
          </span>
        </div>

        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#F5F5F7] dark:bg-black">
          <div
            className={`h-full rounded-full transition-all duration-200 ${pct === 100 ? 'bg-[#15803D] dark:bg-[#34D399]' : 'bg-[#0066CC] dark:bg-[#2997FF]'}`}
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <details open={defaultOpen} className="group rounded-2xl bg-[#F5F5F7] p-3.5 dark:bg-black">
        <summary className="flex min-h-[36px] cursor-pointer items-center justify-between gap-2 text-[14px] font-medium text-[#1D1D1F] hover:text-[#0066CC] dark:text-[#F5F5F7] dark:hover:text-[#2997FF]">
          <span>Milestones checklist ({outcomes.length})</span>
          <ChevronDown className="h-4 w-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <ul className="mt-3 space-y-2">
          {outcomes.map((outcome, idx) => {
            const isDone = Boolean(checked[idx]);
            return (
              <li key={outcome}>
                <button
                  type="button"
                  onClick={() => toggleStep(idx)}
                  aria-pressed={isDone}
                  className={`flex min-h-[44px] w-full items-start gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] transition-colors ${
                    isDone
                      ? 'bg-[#E8F5E9] text-[#14532D] dark:bg-[#062E1B] dark:text-[#6EE7B7]'
                      : 'bg-white text-[#1D1D1F] hover:text-[#0066CC] dark:bg-[#1D1D1F] dark:text-[#F5F5F7]'
                  }`}
                >
                  {isDone ? (
                    <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D] dark:text-[#34D399]" aria-hidden="true" />
                  ) : (
                    <Square className="mt-0.5 h-4 w-4 shrink-0 text-[#6E6E73] dark:text-[#A1A1A6]" aria-hidden="true" />
                  )}
                  <span className={isDone ? 'line-through opacity-85' : ''}>{outcome}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </details>

      {workbenchUrl && (
        <a
          href={workbenchUrl}
          className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#E6F2FF] px-3.5 text-[13px] font-medium text-[#004488] hover:opacity-90 dark:bg-[#0A2540] dark:text-[#7DD3FC]"
        >
          <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{workbenchLabel || 'Practice in Workbench'} &rarr;</span>
        </a>
      )}
    </div>
  );
}
