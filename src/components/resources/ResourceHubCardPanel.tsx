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
    <div className="sr-card min-w-0 overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.08] px-5 py-3.5 dark:border-white/[0.1]">
        <div className="flex min-w-0 max-w-full flex-wrap items-center gap-2">
          <span className="min-w-0 max-w-full font-mono text-[13px] font-semibold [overflow-wrap:anywhere] text-[#1D1D1F] dark:text-[#F5F5F7]">
            {hubId}
          </span>
          <button
            type="button"
            onClick={() => handleCopy('hubid', hubId)}
            title="Copy Hub Identifier"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#F5F5F7] px-3 text-[12px] font-medium text-[#1D1D1F] hover:text-[#0066CC] dark:bg-black dark:text-[#F5F5F7] dark:hover:text-[#2997FF]"
          >
            {copiedId === 'hubid' ? (
              <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
            ) : (
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{copiedId === 'hubid' ? 'Copied ID' : 'Copy ID'}</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Integration view">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'use'}
            onClick={() => setViewMode('use')}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium transition-colors ${
              viewMode === 'use'
                ? 'bg-[#0066CC] text-white dark:bg-[#2997FF] dark:text-[#000000] dark:font-semibold'
                : 'bg-[#F5F5F7] text-[#1D1D1F] hover:text-[#0066CC] dark:bg-black dark:text-[#F5F5F7]'
            }`}
          >
            <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
            Install
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'yaml'}
            onClick={() => setViewMode('yaml')}
            className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium transition-colors ${
              viewMode === 'yaml'
                ? 'bg-[#0066CC] text-white dark:bg-[#2997FF] dark:text-[#000000] dark:font-semibold'
                : 'bg-[#F5F5F7] text-[#1D1D1F] hover:text-[#0066CC] dark:bg-black dark:text-[#F5F5F7]'
            }`}
          >
            <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
            Metadata YAML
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
                  className={`min-h-[36px] rounded-full px-3 text-[12px] font-medium transition-colors ${
                    activeSnippet.id === tab.id
                      ? 'bg-[#1D1D1F] text-white dark:bg-[#F5F5F7] dark:text-[#000000]'
                      : 'bg-[#F5F5F7] text-[#1D1D1F] hover:text-[#0066CC] dark:bg-black dark:text-[#F5F5F7]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          )}

          <div className="relative rounded-xl bg-black p-4 text-[#F5F5F7]">
            <button
              type="button"
              onClick={() => handleCopy('code', activeSnippet.code)}
              className="absolute right-3 top-3 inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#1D1D1F] px-3 text-[12px] font-medium text-[#F5F5F7] hover:text-[#2997FF]"
            >
              {copiedId === 'code' ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copiedId === 'code' ? 'Copied' : 'Copy'}</span>
            </button>
            <pre className="overflow-x-auto pr-24 font-mono text-[13px] leading-relaxed text-[#7DD3FC]">
              <code>{activeSnippet.code}</code>
            </pre>
          </div>
          <p className="text-[13px] text-[#6E6E73] dark:text-[#A1A1A6]">{activeSnippet.note}</p>
        </div>
      ) : (
        <div className="p-5 space-y-3">
          <div className="relative rounded-xl bg-black p-4 text-[#F5F5F7]">
            <button
              type="button"
              onClick={() => handleCopy('yaml', yamlCard)}
              className="absolute right-3 top-3 inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#1D1D1F] px-3 text-[12px] font-medium text-[#F5F5F7] hover:text-[#2997FF]"
            >
              {copiedId === 'yaml' ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{copiedId === 'yaml' ? 'Copied' : 'Copy YAML'}</span>
            </button>
            <pre className="overflow-x-auto pr-24 font-mono text-[13px] leading-relaxed text-[#6EE7B7]">
              <code>{yamlCard}</code>
            </pre>
          </div>
          <p className="text-[13px] text-[#6E6E73] dark:text-[#A1A1A6]">
            Structured robotics card metadata generated from verified registry records.
          </p>
        </div>
      )}
    </div>
  );
}
