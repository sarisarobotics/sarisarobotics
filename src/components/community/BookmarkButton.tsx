import { useEffect, useState } from 'react';
import { Bookmark, Check } from 'lucide-react';
import { getCommunitySession, loadBookmarks, toggleBookmark } from '../../services/community';

interface BookmarkButtonProps {
  resourceSlug: string;
  resourceTitle: string;
}

export default function BookmarkButton({ resourceSlug, resourceTitle }: BookmarkButtonProps) {
  const [hydrated, setHydrated] = useState(false);
  const [saved, setSaved] = useState(false);
  const [storageMode, setStorageMode] = useState<'cloud' | 'local'>('local');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    setHydrated(true);
    (async () => {
      const session = await getCommunitySession();
      const list = await loadBookmarks(session.userId);
      const match = list.find((b) => b.resourceSlug === resourceSlug);
      setSaved(Boolean(match));
      setStorageMode(session.userId ? 'cloud' : 'local');
    })();
  }, [resourceSlug]);

  const handleToggle = async () => {
    setBusy(true);
    const res = await toggleBookmark(resourceSlug);
    setSaved(res.bookmarked);
    setStorageMode(res.storage);
    setBusy(false);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={busy}
      data-hydrated={hydrated ? 'true' : 'false'}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${resourceTitle} from bookmarks` : `Bookmark ${resourceTitle}`}
      className={`inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors ${
        saved
          ? 'border-blue-600 bg-blue-50 text-blue-800 hover:bg-blue-100'
          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
      }`}
    >
      {saved ? <Check className="h-4 w-4 text-blue-700" /> : <Bookmark className="h-4 w-4" />}
      <span>
        {saved
          ? storageMode === 'cloud'
            ? 'Saved in Account'
            : 'Saved in Browser'
          : 'Save Bookmark'}
      </span>
    </button>
  );
}
