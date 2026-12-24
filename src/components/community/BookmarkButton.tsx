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
      aria-label={saved ? `${saved ? 'Saved' : 'Save bookmark'} — remove ${resourceTitle}` : `Save bookmark for ${resourceTitle}`}
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 text-[14px] font-medium transition-colors ${
        saved
          ? 'bg-[#E6F2FF] text-[#004488] dark:bg-[#0A2540] dark:text-[#7DD3FC]'
          : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E8E8ED] dark:bg-[#2C2C2E] dark:text-[#F5F5F7]'
      }`}
    >
      {saved ? <Check className="h-4 w-4 shrink-0" aria-hidden="true" /> : <Bookmark className="h-4 w-4 shrink-0" aria-hidden="true" />}
      <span>
        {saved
          ? storageMode === 'cloud'
            ? 'Saved in Account'
            : 'Saved'
          : 'Save bookmark'}
      </span>
    </button>
  );
}
