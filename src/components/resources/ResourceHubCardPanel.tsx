import { useEffect, useState } from 'react';
import { Check, Copy, FileCode2, Terminal } from 'lucide-react';
import { buildRoboticsCardYaml, buildUseSnippets, getHubId } from '../../lib/hub';
import type { RoboticsResource } from '../../types/robotics';

interface Props {
  resource: RoboticsResource;
}

export default function ResourceHubCardPanel({ resource }: Props) {
  const hubId = getHubId(resource);
  const snippets = buildUseSnippets(resource);
  const yamlCard = buildRoboticsCardYaml(resource);

  const [viewMode, setViewMode] = useState<'use' | 'yaml'>('use');
  const [snippetId, setSnippetId] = useState(snippets[0]?.id || 'git');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeSnippet = snippets.find((s) => s.id === snippetId) || snippets[0];

  // Record locally viewed resource for Homepage "Recently Viewed" strip (Jellykit-style persistence)
  useEffect(() => {
    try {
      const raw = localStorage.getItem('sarisa_recent_v1');
      const parsed: Array<{ slug: string; title: string; hubId: string; type: string }> = raw
        ? JSON.parse(raw)
        : [];
      const next = [
        { slug: resource.slug, title: resource.title, hubId, type: resource.resource_type },
        ...parsed.filter((item) => item.slug !== resource.slug)
      ].slice(0, 6);
      localStorage.setItem('sarisa_recent_v1', JSON.stringify(next));
    } catch {
      // Ignore storage quota errors in private contexts
    }
  }, [resource.slug, resource.title, hubId, resource.resource_type]);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1600);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="sr-card overflow-hidden bg-white">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs font-semibold text-navy-950">{hubId}</span>
          <button
            type="button"
            onClick={() => handleCopy('hubid', hubId)}
            title="Copy Hub Identifier"
            className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 hover:border-blue-500 hover:text-blue-600"
          >
            {copiedId === 'hubid' ? (
              <Check className="h-3 w-3 text-emerald-600" />
            ) : (
              <Copy className="h-3 w-3" />
            )}
            <span>{copiedId === 'hubid' ? 'Copied ID' : 'Copy Hub ID'}</span>
          </button>
        </div>

        <div className="flex items-center gap-1" role="tablist" aria-label="Robotics Hub integration view">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'use'}
            onClick={() => setViewMode('use')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
              viewMode === 'use'
                ? 'bg-navy-950 text-white'
                : 'text-slate-600 hover:bg-slate-200/70'
            }`}
          >
            <Terminal className="h-3.5 w-3.5" />
            Use Stack
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'yaml'}
            onClick={() => setViewMode('yaml')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
              viewMode === 'yaml'
                ? 'bg-navy-950 text-white'
                : 'text-slate-600 hover:bg-slate-200/70'
            }`}
          >
            <FileCode2 className="h-3.5 w-3.5" />
            YAML Card
          </button>
        </div>
      </div>

      {viewMode === 'use' && activeSnippet ? (
        <div className="p-5 space-y-3">
          {snippets.length > 1 && (
            <div className="flex flex-wrap gap-1.5">
              {snippets.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSnippetId(tab.id)}
                  className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    activeSnippet.id === tab.id
                      ? 'bg-blue-600 text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-400'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}

          <div className="relative rounded-xl bg-navy-950 p-4 text-slate-100">
            <button
              type="button"
              onClick={() => handleCopy('code', activeSnippet.code)}
              className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md border border-slate-700 bg-navy-900 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-200 hover:border-blue-400 hover:text-white"
            >
              {copiedId === 'code' ? (
                <Check className="h-3 w-3 text-emerald-400" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
              <span>{copiedId === 'code' ? 'Copied' : 'Copy'}</span>
            </button>
            <pre className="overflow-x-auto pr-20 font-mono text-xs leading-relaxed text-sky-200">
              <code>{activeSnippet.code}</code>
            </pre>
          </div>
          <p className="text-xs text-slate-600">{activeSnippet.note}</p>
        </div>
      ) : (
        <div className="p-5 space-y-3">
          <div className="relative rounded-xl bg-navy-950 p-4 text-slate-100">
            <button
              type="button"
              onClick={() => handleCopy('yaml', yamlCard)}
              className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-md border border-slate-700 bg-navy-900 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-200 hover:border-blue-400 hover:text-white"
            >
              {copiedId === 'yaml' ? (
                <Check className="h-3 w-3 text-emerald-400" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
              <span>{copiedId === 'yaml' ? 'Copied' : 'Copy YAML'}</span>
            </button>
            <pre className="overflow-x-auto pr-24 font-mono text-xs leading-relaxed text-emerald-300">
              <code>{yamlCard}</code>
            </pre>
          </div>
          <p className="text-xs text-slate-500">
            Machine-readable Hugging-Face-style Robotics Card metadata generated directly from verified catalogue records.
          </p>
        </div>
      )}
    </div>
  );
}
