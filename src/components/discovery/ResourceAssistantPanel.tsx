import { useState } from 'react';
import { Sparkles, AlertTriangle } from 'lucide-react';
import {
  requestAssistedResourceBrief,
  synthesizeDeterministicBrief
} from '../../lib/assistant';
import type { GeneratedExplanation, RoboticsResource } from '../../types/robotics';

interface ResourceAssistantPanelProps {
  resource: RoboticsResource;
  allResources: RoboticsResource[];
}

export default function ResourceAssistantPanel({
  resource,
  allResources
}: ResourceAssistantPanelProps) {
  const [brief, setBrief] = useState<GeneratedExplanation>(() =>
    synthesizeDeterministicBrief(resource, allResources)
  );
  const [loading, setLoading] = useState(false);

  const handleRefreshWithEdge = async () => {
    setLoading(true);
    const enhanced = await requestAssistedResourceBrief(resource, allResources);
    setBrief(enhanced);
    setLoading(false);
  };

  return (
    <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-blue-700" aria-hidden="true" />
          <h2 className="text-base font-bold text-navy-900">
            AI-Assisted Engineering Fit &amp; Pairing Brief
          </h2>
        </div>
        <span className="rounded-full border border-blue-200 bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-blue-800">
          {brief.sourceLabel}
        </span>
      </div>

      <p className="text-sm leading-relaxed text-slate-700">{brief.bestFor}</p>

      {brief.pairingStack.length > 0 && (
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">
            Compatible Companion Stack
          </h3>
          <ul className="mt-1.5 flex flex-wrap gap-2">
            {brief.pairingStack.map((item) => (
              <li
                key={item}
                className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-navy-900"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">
          Integration Caveats &amp; Verification Reminders
        </h3>
        <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
          {brief.integrationCaveats.map((c) => (
            <li key={c} className="flex items-start gap-1.5">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-600 mt-0.5" />
              <span>{c}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-blue-100 pt-3 text-xs">
        <span className="text-slate-600">
          <strong>Suggested first step:</strong> {brief.firstStep}
        </span>
        <button
          type="button"
          onClick={handleRefreshWithEdge}
          disabled={loading}
          className="rounded-md border border-blue-300 bg-white px-3 py-1.5 font-semibold text-blue-800 hover:bg-blue-50 shrink-0"
        >
          {loading ? 'Analyzing...' : 'Refresh Analysis'}
        </button>
      </div>
    </div>
  );
}
