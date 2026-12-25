import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  Download,
  Filter,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Star,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';
import {
  DIFFICULTY_LABELS,
  DOMAIN_LABELS,
  LICENSE_STATUS_LABELS,
  RESOURCE_TYPE_LABELS,
  type DifficultyLevel,
  type LicenseVerificationStatus,
  type MaintenanceStatus,
  type ResourceType,
  type RoboticsDomain,
  type RoboticsResource,
  type SearchFilters,
  type SortOption
} from '../../types/robotics';
import { computeFacetCounts, extractFacetOptions, filterAndSortResources } from '../../lib/search';
import { getDomainAccent } from '../../lib/domain-theme';
import { getPublisherInfo } from '../../lib/hub';
import {
  formatRosSupportSummary,
  formatUpstreamPushAge,
  formatVerificationBadgeLabel,
  getLastVerifiedMonth,
  getRosEolWarning,
  getVerificationEvidence,
  getVerificationLevelBadge
} from '../../lib/verification';
import { parseNaturalLanguageQuery } from '../../lib/nl-search';

interface ResourceExplorerProps {
  initialResources: RoboticsResource[];
  totalResourcesCount?: number;
  initialFilters?: SearchFilters;
  presetScopeLabel?: string;
}

const PAGE_SIZE = 12;
const SAVED_PRESETS_KEY = 'sarisa_saved_explorer_views_v1';

interface SavedViewPreset {
  id: string;
  label: string;
  filters: SearchFilters;
}

const QUICK_SEARCH_PRESETS = [
  'ROS2 navigation',
  'Gazebo PX4',
  'SLAM C++',
  'robotic arm',
  'LiDAR',
  'VIO'
];

function computeUpdatedAfterIso(windowKey: string): string | undefined {
  const now = Date.now();
  if (windowKey === '30d') return new Date(now - 30 * 86400_000).toISOString();
  if (windowKey === '90d') return new Date(now - 90 * 86400_000).toISOString();
  if (windowKey === '1y') return new Date(now - 365 * 86400_000).toISOString();
  return undefined;
}

export default function ResourceExplorer({
  initialResources,
  totalResourcesCount,
  initialFilters = {},
  presetScopeLabel
}: ResourceExplorerProps) {
  const [resources, setResources] = useState<RoboticsResource[]>(initialResources);
  const [fullCatalogLoaded, setFullCatalogLoaded] = useState<boolean>(false);
  const [isLoadingMore, setIsLoadingMore] = useState<boolean>(false);
  const catalogFetchPromiseRef = useRef<Promise<void> | null>(null);
  const [filters, setFilters] = useState<SearchFilters>({
    sort: 'relevant',
    ...initialFilters
  });
  const [updatedWindow, setUpdatedWindow] = useState<string>('');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [savedViews, setSavedViews] = useState<SavedViewPreset[]>([]);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVED_PRESETS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedViewPreset[];
        if (Array.isArray(parsed)) setSavedViews(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable) {
        return;
      }
      e.preventDefault();
      searchInputRef.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const ensureFullCatalog = useCallback(async () => {
    if (fullCatalogLoaded) return;
    if (catalogFetchPromiseRef.current) {
      await catalogFetchPromiseRef.current;
      return;
    }

    setIsLoadingMore(true);
    const curatedBySlug = new Map(initialResources.map((r) => [r.slug, r]));
    catalogFetchPromiseRef.current = (async () => {
      try {
        const resp = await fetch('/hub-catalog.json');
        if (resp.ok) {
          const allSlim = (await resp.json()) as RoboticsResource[];
          if (Array.isArray(allSlim) && allSlim.length > 0) {
            for (const item of allSlim) curatedBySlug.set(item.slug, item);
            setResources(allSlim);
            setFullCatalogLoaded(true);
          }
        }
      } catch {
        // Keep SSR initial slice if offline
      } finally {
        setIsLoadingMore(false);
      }

      try {
        const { getSupabaseClient } = await import('../../lib/supabase');
        const supabase = getSupabaseClient();
        if (!supabase) return;
        const { data, error } = await supabase
          .from('resources')
          .select('*, resource_categories(categories(slug)), resource_tags(tags(slug))')
          .eq('publication_status', 'published');
        if (error || !data || data.length === 0) return;

        const mapped: RoboticsResource[] = data.map((row: Record<string, unknown>) => {
          const slug = String(row.slug || '');
          const curated = curatedBySlug.get(slug);
          return {
            ...(row as unknown as RoboticsResource),
            ...(curated
              ? {
                  publisher_name: curated.publisher_name,
                  publisher_url: curated.publisher_url,
                  license_spdx: curated.license_spdx,
                  license_name: curated.license_name,
                  license_url: curated.license_url,
                  license_verification_status: curated.license_verification_status,
                  license_scope: curated.license_scope,
                  license_breakdown: curated.license_breakdown,
                  license_notes: curated.license_notes,
                  supported_ros_distributions: curated.supported_ros_distributions,
                  ros_support_tier: curated.ros_support_tier,
                  ros_evidence_url: curated.ros_evidence_url,
                  verification_method: curated.verification_method,
                  human_verified_at: curated.human_verified_at,
                  metadata_checked_at: curated.metadata_checked_at,
                  last_verified_at: curated.last_verified_at
                }
              : {}),
            categories: ((row.resource_categories as Array<{ categories?: { slug?: string } }>) || [])
              .map((x) => x.categories?.slug)
              .filter((x): x is string => Boolean(x)),
            tags: ((row.resource_tags as Array<{ tags?: { slug?: string } }>) || [])
              .map((x) => x.tags?.slug)
              .filter((x): x is string => Boolean(x)),
            secondary_domains: (row.secondary_domains as RoboticsDomain[]) || [],
            main_features: [],
            programming_languages: (row.programming_languages as string[]) || [],
            frameworks: (row.frameworks as string[]) || [],
            dependencies: [],
            supported_ros_distributions:
              curated?.supported_ros_distributions ??
              ((row.supported_ros_distributions as string[]) || []),
            simulators: (row.simulators as string[]) || [],
            supported_platforms: (row.supported_platforms as string[]) || [],
            supported_operating_systems: (row.supported_operating_systems as string[]) || [],
            hardware_requirements: (row.hardware_requirements as string[]) || []
          };
        });
        setResources(mapped);
        setFullCatalogLoaded(true);
      } catch {
        // Fallback silently to static catalog
      }
    })();

    await catalogFetchPromiseRef.current;
  }, [fullCatalogLoaded, initialResources]);

  function toggleCompareSlug(slug: string) {
    setCompareSlugs((prev) =>
      prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : prev.length >= 4
          ? [...prev.slice(1), slug]
          : [...prev, slug]
    );
  }

  // Sync URL query params and any pre-hydration typed search query on mount; load hub-catalog on demand
  useEffect(() => {
    let hasInitialInteraction = false;
    const next: SearchFilters = { ...initialFilters, sort: initialFilters.sort || 'relevant' };

    if (typeof window !== 'undefined' && window.location.search) {
      const sp = new URLSearchParams(window.location.search);
      if (sp.toString()) hasInitialInteraction = true;
      if (sp.get('q')) next.query = sp.get('q') || '';
      if (sp.get('type')) next.resourceType = sp.get('type') as ResourceType;
      if (sp.get('domain')) next.domain = sp.get('domain') as RoboticsDomain;
      if (sp.get('lang')) next.language = sp.get('lang') || '';
      if (sp.get('fw')) next.framework = sp.get('fw') || '';
      if (sp.get('ros')) next.rosDistro = sp.get('ros') || '';
      if (sp.get('sim')) next.simulator = sp.get('sim') || '';
      if (sp.get('hw')) next.hardware = sp.get('hw') || '';
      if (sp.get('os')) next.operatingSystem = sp.get('os') || '';
      if (sp.get('diff')) next.difficulty = sp.get('diff') as DifficultyLevel;
      if (sp.get('lic')) next.licenseStatus = sp.get('lic') as LicenseVerificationStatus;
      if (sp.get('maint')) next.maintenanceStatus = sp.get('maint') as MaintenanceStatus;
      if (sp.get('tag')) next.tag = sp.get('tag') || '';
      if (sp.get('sort')) next.sort = sp.get('sort') as SortOption;
      if (sp.get('updated')) {
        setUpdatedWindow(sp.get('updated') || '');
        next.updatedAfter = computeUpdatedAfterIso(sp.get('updated') || '');
      }
    }

    const searchInput = document.getElementById('explorer-search-query') as HTMLInputElement | null;
    if (searchInput && searchInput.value && !next.query) {
      next.query = searchInput.value;
      hasInitialInteraction = true;
    }

    if (hasInitialInteraction) {
      setFilters(next);
      void ensureFullCatalog();
    }
  }, [ensureFullCatalog, initialFilters]);

  // Update URL search query cleanly on filter updates
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const sp = new URLSearchParams();
    if (filters.query) sp.set('q', filters.query);
    if (filters.resourceType && !initialFilters.resourceType) sp.set('type', filters.resourceType);
    if (filters.domain && !initialFilters.domain) sp.set('domain', filters.domain);
    if (filters.language) sp.set('lang', filters.language);
    if (filters.framework) sp.set('fw', filters.framework);
    if (filters.rosDistro) sp.set('ros', filters.rosDistro);
    if (filters.simulator) sp.set('sim', filters.simulator);
    if (filters.hardware) sp.set('hw', filters.hardware);
    if (filters.operatingSystem) sp.set('os', filters.operatingSystem);
    if (filters.difficulty) sp.set('diff', filters.difficulty);
    if (filters.licenseStatus) sp.set('lic', filters.licenseStatus);
    if (filters.maintenanceStatus) sp.set('maint', filters.maintenanceStatus);
    if (filters.tag) sp.set('tag', filters.tag);
    if (updatedWindow) sp.set('updated', updatedWindow);
    if (filters.sort && filters.sort !== 'relevant') sp.set('sort', filters.sort);

    const qs = sp.toString();
    const targetUrl = qs ? `${window.location.pathname}?${qs}` : window.location.pathname;
    window.history.replaceState({}, '', targetUrl);
  }, [filters, updatedWindow]);

  const facets = useMemo(() => extractFacetOptions(resources), [resources]);
  const nlSuggestion = useMemo(() => {
    const q = (filters.query || '').trim();
    if (q.split(/\s+/).length < 3) return null;
    const parsed = parseNaturalLanguageQuery(q);
    return parsed.inferredReasons.length > 0 ? parsed : null;
  }, [filters.query]);

  const applyNaturalLanguageFilters = () => {
    if (!nlSuggestion) return;
    setVisibleCount(PAGE_SIZE);
    setFilters((prev) => ({
      ...prev,
      ...nlSuggestion.extractedFilters
    }));
  };

  const filteredResources = useMemo(
    () => filterAndSortResources(resources, filters),
    [resources, filters]
  );

  const facetCounts = useMemo(
    () => computeFacetCounts(filteredResources),
    [filteredResources]
  );

  const saveCurrentView = () => {
    if (activeFilterChips.length === 0) return;
    const label = activeFilterChips
      .slice(0, 2)
      .map((c) => c.label.replace(/^[^:]+:\s*/, ''))
      .join(' · ');
    const preset: SavedViewPreset = {
      id: `view-${Date.now()}`,
      label: label || 'Custom View',
      filters: { ...filters }
    };
    const next = [preset, ...savedViews.filter((v) => v.label !== preset.label)].slice(0, 5);
    setSavedViews(next);
    try {
      localStorage.setItem(SAVED_PRESETS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const removeSavedView = (id: string) => {
    const next = savedViews.filter((v) => v.id !== id);
    setSavedViews(next);
    try {
      localStorage.setItem(SAVED_PRESETS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const exportFilteredJson = () => {
    const payload = filteredResources.map((r) => ({
      slug: r.slug,
      title: r.title,
      domain: r.primary_domain,
      license_spdx: r.license_spdx,
      license_verification_status: r.license_verification_status,
      ros_distros: r.supported_ros_distributions,
      ros_support_tier: r.ros_support_tier,
      github_url: r.github_url,
      latest_repository_update: r.latest_repository_update,
      metadata_checked_at: r.metadata_checked_at
    }));
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sarisa-robotics-filtered-${filteredResources.length}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const visibleResources = filteredResources.slice(0, visibleCount);
  const canRevealMoreFromServer =
    !fullCatalogLoaded &&
    Boolean(totalResourcesCount && totalResourcesCount > visibleCount) &&
    !filters.query &&
    !filters.rosDistro &&
    !filters.licenseStatus &&
    !filters.language &&
    !filters.framework &&
    !filters.simulator &&
    !filters.hardware &&
    !filters.operatingSystem &&
    !filters.difficulty &&
    !filters.maintenanceStatus &&
    !filters.tag;
  const hasMore = visibleCount < filteredResources.length || canRevealMoreFromServer;
  const remainingCount = canRevealMoreFromServer
    ? (totalResourcesCount || initialResources.length) - visibleCount
    : filteredResources.length - visibleCount;

  const updateFilter = <K extends keyof SearchFilters>(key: K, value: SearchFilters[K]) => {
    void ensureFullCatalog();
    setVisibleCount(PAGE_SIZE);
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setVisibleCount(PAGE_SIZE);
    setUpdatedWindow('');
    setFilters({
      ...initialFilters,
      query: '',
      sort: 'relevant'
    });
  };

  const activeFilterChips = useMemo(() => {
    const chips: Array<{ key: string; label: string; clear: () => void }> = [];
    if (filters.query) chips.push({ key: 'q', label: `Query: "${filters.query}"`, clear: () => updateFilter('query', '') });
    if (filters.resourceType && !initialFilters.resourceType) {
      chips.push({ key: 'type', label: `Type: ${RESOURCE_TYPE_LABELS[filters.resourceType]}`, clear: () => updateFilter('resourceType', '') });
    }
    if (filters.domain && !initialFilters.domain) {
      chips.push({ key: 'domain', label: `Domain: ${DOMAIN_LABELS[filters.domain]}`, clear: () => updateFilter('domain', '') });
    }
    if (filters.language) chips.push({ key: 'lang', label: `Lang: ${filters.language}`, clear: () => updateFilter('language', '') });
    if (filters.framework) chips.push({ key: 'fw', label: `Framework: ${filters.framework}`, clear: () => updateFilter('framework', '') });
    if (filters.rosDistro) chips.push({ key: 'ros', label: `ROS: ${filters.rosDistro}`, clear: () => updateFilter('rosDistro', '') });
    if (filters.simulator) chips.push({ key: 'sim', label: `Sim: ${filters.simulator}`, clear: () => updateFilter('simulator', '') });
    if (filters.hardware) chips.push({ key: 'hw', label: `Hardware: ${filters.hardware}`, clear: () => updateFilter('hardware', '') });
    if (filters.operatingSystem) chips.push({ key: 'os', label: `OS: ${filters.operatingSystem}`, clear: () => updateFilter('operatingSystem', '') });
    if (filters.difficulty) chips.push({ key: 'diff', label: `Level: ${DIFFICULTY_LABELS[filters.difficulty]}`, clear: () => updateFilter('difficulty', '') });
    if (filters.licenseStatus) chips.push({ key: 'lic', label: `License: ${LICENSE_STATUS_LABELS[filters.licenseStatus]}`, clear: () => updateFilter('licenseStatus', '') });
    if (filters.maintenanceStatus) chips.push({ key: 'maint', label: `Maintenance: ${filters.maintenanceStatus}`, clear: () => updateFilter('maintenanceStatus', '') });
    if (filters.tag) chips.push({ key: 'tag', label: `#${filters.tag}`, clear: () => updateFilter('tag', '') });
    if (updatedWindow) chips.push({ key: 'updated', label: `Updated: ${updatedWindow}`, clear: () => { setUpdatedWindow(''); updateFilter('updatedAfter', undefined); } });
    return chips;
  }, [filters, updatedWindow, initialFilters]);

  const activeFilterCount = activeFilterChips.length;

  const renderFilterSelect = (
    id: string,
    label: string,
    value: string | undefined,
    onChange: (val: string) => void,
    options: Array<{ value: string; label: string }>
  ) => (
    <div>
      <label htmlFor={id} className="block text-[12px] font-semibold text-[#6E6E73] dark:text-[#A1A1A6] mb-1.5">
        {label}
      </label>
      <select
        id={id}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        className="min-h-[40px] w-full rounded-xl bg-[#F5F5F7] px-3 py-2 text-[14px] text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#0066CC] dark:bg-black dark:text-[#F5F5F7] dark:focus:ring-[#2997FF]"
      >
        <option value="">All</option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );

  const filterSidebar = (
    <div className="space-y-4">
      <div className="flex items-center justify-between border-b border-slate-200 pb-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-navy-900">
          <Filter className="h-4 w-4 text-blue-700" aria-hidden="true" />
          <span>Technical Filters</span>
          {activeFilterCount > 0 && (
            <span className="rounded-full bg-[#0066CC] px-2.5 py-0.5 text-[12px] font-semibold text-white dark:bg-[#2997FF] dark:text-[#000000]">
              {activeFilterCount}
            </span>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 text-xs font-medium text-blue-700 hover:text-blue-900"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Clear all
          </button>
        )}
      </div>

      {!initialFilters.resourceType &&
        renderFilterSelect(
          'filter-type',
          'Type',
          filters.resourceType,
          (v) => updateFilter('resourceType', v as ResourceType | ''),
          Object.entries(RESOURCE_TYPE_LABELS).map(([value, label]) => ({
            value,
            label: `${label} (${facetCounts.types[value] ?? 0})`
          }))
        )}

      {!initialFilters.domain &&
        renderFilterSelect(
          'filter-domain',
          'Domain',
          filters.domain,
          (v) => updateFilter('domain', v as RoboticsDomain | ''),
          Object.entries(DOMAIN_LABELS).map(([value, label]) => ({
            value,
            label: `${label} (${facetCounts.domains[value] ?? 0})`
          }))
        )}

      {renderFilterSelect(
        'filter-ros',
        'ROS version',
        filters.rosDistro,
        (v) => updateFilter('rosDistro', v),
        facets.rosDistributions.map((r) => ({
          value: r,
          label: `${r} (${facetCounts.rosDistributions[r] ?? 0})`
        }))
      )}

      {renderFilterSelect(
        'filter-license',
        'License',
        filters.licenseStatus,
        (v) => updateFilter('licenseStatus', v as LicenseVerificationStatus | ''),
        [
          { value: 'verified_osi', label: `Open source (OSI) (${facetCounts.licenseStatuses.verified_osi ?? 0})` },
          { value: 'verified_open_content', label: `Open content (CC) (${facetCounts.licenseStatuses.verified_open_content ?? 0})` },
          { value: 'verified_non_commercial_or_custom', label: `Restricted (${facetCounts.licenseStatuses.verified_non_commercial_or_custom ?? 0})` },
          { value: 'unverified_no_license', label: `Not verified (${facetCounts.licenseStatuses.unverified_no_license ?? 0})` }
        ]
      )}

      {renderFilterSelect(
        'filter-language',
        'Language',
        filters.language,
        (v) => updateFilter('language', v),
        facets.languages.map((l) => ({
          value: l,
          label: `${l} (${facetCounts.languages[l] ?? 0})`
        }))
      )}

      <details className="border-t border-black/[0.08] pt-3 group dark:border-white/[0.1]">
        <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between text-[13px] font-semibold text-[#1D1D1F] hover:text-[#0066CC] dark:text-[#F5F5F7] dark:hover:text-[#2997FF]">
          <span>More filters</span>
          <span className="text-[12px] font-medium text-[#0066CC] dark:text-[#2997FF] group-open:hidden">+ Expand</span>
          <span className="text-[12px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] hidden group-open:inline">&minus; Hide</span>
        </summary>
        <div className="mt-3 space-y-3.5">
          {renderFilterSelect(
            'filter-framework',
            'Framework',
            filters.framework,
            (v) => updateFilter('framework', v),
            facets.frameworks.map((f) => ({ value: f, label: f }))
          )}

          {renderFilterSelect(
            'filter-simulator',
            'Simulator',
            filters.simulator,
            (v) => updateFilter('simulator', v),
            facets.simulators.map((s) => ({ value: s, label: s }))
          )}

          {renderFilterSelect(
            'filter-hardware',
            'Hardware',
            filters.hardware,
            (v) => updateFilter('hardware', v),
            facets.hardware.map((h) => ({ value: h, label: h }))
          )}

          {renderFilterSelect(
            'filter-os',
            'Operating System',
            filters.operatingSystem,
            (v) => updateFilter('operatingSystem', v),
            facets.operatingSystems.map((o) => ({ value: o, label: o }))
          )}

          {renderFilterSelect(
            'filter-difficulty',
            'Difficulty',
            filters.difficulty,
            (v) => updateFilter('difficulty', v as DifficultyLevel | ''),
            Object.entries(DIFFICULTY_LABELS).map(([value, label]) => ({ value, label }))
          )}

          {renderFilterSelect(
            'filter-maintenance',
            'Maintenance Status',
            filters.maintenanceStatus,
            (v) => updateFilter('maintenanceStatus', v as MaintenanceStatus | ''),
            [
              { value: 'active', label: 'Active (updated <= 6 mo)' },
              { value: 'maintained', label: 'Maintained (updated <= 18 mo)' },
              { value: 'archived', label: 'Archived' },
              { value: 'unknown', label: 'External / Unknown' }
            ]
          )}

          {renderFilterSelect(
            'filter-updated',
            'Last Updated Window',
            updatedWindow,
            (v) => {
              setUpdatedWindow(v);
              updateFilter('updatedAfter', computeUpdatedAfterIso(v));
            },
            [
              { value: '30d', label: 'Past 30 days' },
              { value: '90d', label: 'Past 90 days' },
              { value: '1y', label: 'Past 12 months' }
            ]
          )}
        </div>
      </details>
    </div>
  );

  return (
    <div
      className="min-w-0 max-w-full space-y-6"
      onMouseEnter={() => void ensureFullCatalog()}
      onFocusCapture={() => void ensureFullCatalog()}
    >
      {/* Top Search & Sort Control Bar */}
      <div className="sr-card min-w-0 max-w-full p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <label htmlFor="explorer-search-query" className="sr-only">
              Search robotics projects, frameworks, simulators, hardware
            </label>
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6E73] dark:text-[#A1A1A6]"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              id="explorer-search-query"
              type="search"
              value={filters.query || ''}
              onFocus={() => void ensureFullCatalog()}
              onChange={(e) => updateFilter('query', e.target.value)}
              placeholder="Search ROS 2 stacks, PX4, MuJoCo, sensors... (press /)"
              className="min-h-[44px] w-full rounded-full bg-[#F5F5F7] py-2.5 pl-11 pr-4 text-[15px] text-[#1D1D1F] placeholder:text-[#6E6E73] focus:outline-none focus:ring-2 focus:ring-[#0066CC] dark:bg-black dark:text-[#F5F5F7] dark:placeholder:text-[#A1A1A6] dark:focus:ring-[#2997FF]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => {
                void ensureFullCatalog();
                setMobileFiltersOpen(true);
              }}
              aria-expanded={mobileFiltersOpen}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#F5F5F7] px-4 text-[14px] font-medium text-[#1D1D1F] hover:bg-[#E8E8ED] dark:bg-black dark:text-[#F5F5F7] lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ''}
            </button>

            <button
              type="button"
              aria-pressed={filters.licenseStatus === 'verified_osi'}
              onClick={() =>
                updateFilter(
                  'licenseStatus',
                  filters.licenseStatus === 'verified_osi' ? '' : 'verified_osi'
                )
              }
              className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-[13px] font-medium transition-colors whitespace-nowrap ${
                filters.licenseStatus === 'verified_osi'
                  ? 'bg-[#0066D6] text-white dark:bg-[#006AE0] dark:text-white font-medium'
                  : 'bg-[#34C759]/15 text-[#157830] hover:opacity-90 dark:bg-[#34C759]/18 dark:text-[#4ADE80]'
              }`}
            >
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              Open source (OSI)
            </button>

            <div className="flex w-full sm:w-auto items-center gap-2">
              <label htmlFor="explorer-sort" className="text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] whitespace-nowrap">
                Sort
              </label>
              <select
                id="explorer-sort"
                value={filters.sort || 'relevant'}
                onChange={(e) => updateFilter('sort', e.target.value as SortOption)}
                className="min-h-[44px] flex-1 sm:flex-initial sm:w-auto min-w-0 rounded-full bg-[#F5F5F7] px-4 text-[14px] font-medium text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#0066CC] dark:bg-black dark:text-[#F5F5F7] dark:focus:ring-[#2997FF]"
              >
                <option value="relevant">Relevance</option>
                <option value="recently_added">Newest</option>
                <option value="most_stars">Most starred</option>
                <option value="recently_updated">Recently verified</option>
                <option value="alphabetical">Alphabetical (A–Z)</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 overflow-x-auto pb-1 text-[13px]">
          <span className="text-[12px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] shrink-0 mr-1">
            Quick:
          </span>
          {!initialFilters.resourceType &&
            (['project', 'framework', 'simulator', 'dataset', 'sensor'] as ResourceType[]).map((rt) => (
              <button
                key={rt}
                type="button"
                onClick={() => updateFilter('resourceType', filters.resourceType === rt ? '' : rt)}
                className={`inline-flex min-h-[36px] items-center rounded-full px-3.5 text-[12px] font-medium shrink-0 transition-colors ${
                  filters.resourceType === rt
                    ? 'bg-[#0066D6] text-white dark:bg-[#006AE0] dark:text-white font-medium'
                    : 'bg-black/[0.04] text-[#1D1D1F] hover:text-[#005BBF] dark:bg-white/[0.08] dark:text-[#F5F5F7] dark:hover:text-[#5CB0FF]'
                }`}
              >
                {RESOURCE_TYPE_LABELS[rt]}
              </button>
            ))}
          {QUICK_SEARCH_PRESETS.slice(0, 4).map((preset) => (
            <button
              key={preset}
              type="button"
              onClick={() => updateFilter('query', filters.query === preset ? '' : preset)}
              className={`inline-flex min-h-[36px] items-center rounded-full px-3.5 text-[12px] font-medium shrink-0 transition-colors ${
                filters.query === preset
                  ? 'bg-[#007AFF]/15 text-[#005BBF] dark:bg-[#0A84FF]/22 dark:text-[#5CB0FF]'
                  : 'bg-black/[0.04] text-[#1D1D1F] hover:text-[#005BBF] dark:bg-white/[0.08] dark:text-[#F5F5F7] dark:hover:text-[#5CB0FF]'
              }`}
            >
              {preset}
            </button>
          ))}
        </div>

        {nlSuggestion && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-[14px] border border-[#007AFF]/30 bg-[#007AFF]/10 px-4 py-2.5 text-[13px] text-[#005BBF] dark:border-[#0A84FF]/35 dark:bg-[#0A84FF]/15 dark:text-[#5CB0FF]">
            <span>
              Detected intent: <strong>{nlSuggestion.inferredReasons.join(' · ')}</strong>
            </span>
            <button
              type="button"
              onClick={applyNaturalLanguageFilters}
              className="sr-btn-primary !min-h-[36px] !px-3.5 text-[12px]"
            >
              Apply Smart Filters
            </button>
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Mobile Filter Bottom Sheet Drawer (< lg) */}
        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-50 flex flex-col justify-end bg-black/50 lg:hidden" role="dialog" aria-modal="true" aria-label="Filter robotics resources">
            <div className="max-h-[82vh] overflow-y-auto rounded-t-[24px] bg-white p-6 shadow-2xl dark:bg-[#1D1D1F]">
              <div className="mb-4 flex items-center justify-between border-b border-black/[0.08] pb-3 dark:border-white/[0.1]">
                <h2 className="text-[17px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">Filters</h2>
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="inline-flex min-h-[44px] items-center rounded-full bg-[#F5F5F7] px-4 text-[14px] font-medium text-[#1D1D1F] dark:bg-black dark:text-[#F5F5F7]"
                >
                  Done ({filteredResources.length})
                </button>
              </div>
              {filterSidebar}
            </div>
          </div>
        )}

        {/* Desktop Filter Sidebar */}
        <aside className="hidden lg:block lg:col-span-3" aria-label="Catalog filters">
          <div className="sr-card lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto p-5">
            {filterSidebar}
          </div>
        </aside>

        {/* Results Grid */}
        <div className="min-w-0 lg:col-span-9">
          <h2 className="sr-only">Matching robotics resources</h2>
          <div className="mb-5 space-y-3 text-[14px] text-[#6E6E73] dark:text-[#A1A1A6]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p>
                Showing{' '}
                <strong className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                  {resources.length === initialResources.length && totalResourcesCount && activeFilterCount === 0 && !filters.query
                    ? totalResourcesCount
                    : filteredResources.length}
                </strong>{' '}
                verified {(filteredResources.length === 1 && !totalResourcesCount) ? 'resource' : 'resources'}
                {presetScopeLabel ? ` in ${presetScopeLabel}` : ''}
              </p>
              <div className="flex flex-wrap items-center gap-3">
                {activeFilterChips.length > 0 && (
                  <>
                    <button
                      type="button"
                      onClick={saveCurrentView}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#F4F6F9] px-3 text-[12px] font-medium text-[#0B1220] hover:text-[#0057D8] dark:bg-[#101520] dark:text-[#F1F5F9] dark:hover:text-[#2997FF]"
                    >
                      <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                      Save view
                    </button>
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="min-h-[36px] text-[13px] font-medium text-[#0066CC] hover:underline dark:text-[#2997FF]"
                    >
                      Clear all ({activeFilterChips.length})
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={exportFilteredJson}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-black/[0.08] px-3 text-[12px] font-medium text-[#0B1220] hover:border-[#0057D8] dark:border-white/[0.12] dark:text-[#F1F5F9]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Export JSON
                </button>
              </div>
            </div>

            {savedViews.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 text-[12px]">
                <span className="font-medium text-[#6E6E73] dark:text-[#A1A1A6]">Saved views:</span>
                {savedViews.map((sv) => (
                  <span
                    key={sv.id}
                    className="inline-flex items-center rounded-full border border-black/[0.08] bg-white px-2.5 py-0.5 dark:border-white/[0.12] dark:bg-[#101520]"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        void ensureFullCatalog();
                        setFilters(sv.filters);
                      }}
                      className="font-medium text-[#0B1220] hover:text-[#0057D8] dark:text-[#F1F5F9] dark:hover:text-[#2997FF]"
                    >
                      {sv.label}
                    </button>
                    <button
                      type="button"
                      aria-label={`Remove saved view ${sv.label}`}
                      onClick={() => removeSavedView(sv.id)}
                      className="ml-1.5 text-[#6E6E73] hover:text-[#0B1220] dark:hover:text-white"
                    >
                      &times;
                    </button>
                  </span>
                ))}
              </div>
            )}

            {activeFilterChips.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {activeFilterChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.clear}
                    className="inline-flex min-h-[32px] items-center gap-1.5 rounded-full bg-[#E6F2FF] px-3 text-[12px] font-medium text-[#004488] hover:opacity-90 dark:bg-[#0A2540] dark:text-[#7DD3FC]"
                    title="Click to remove filter"
                  >
                    <span>{chip.label}</span>
                    <span aria-hidden="true">&times;</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {isLoadingMore && filteredResources.length === 0 ? (
            <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3" aria-label="Loading matching robotics resources">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={`skeleton-${idx}`} className="sr-card flex h-[270px] flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="sr-skeleton h-3.5 w-28" />
                      <span className="sr-skeleton h-3.5 w-12" />
                    </div>
                    <div className="sr-skeleton mt-3 h-6 w-4/5" />
                    <div className="sr-skeleton mt-2 h-3.5 w-32" />
                    <div className="sr-skeleton mt-4 h-3.5 w-full" />
                    <div className="sr-skeleton mt-2 h-3.5 w-3/4" />
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-black/[0.06] dark:border-white/[0.08]">
                    <span className="sr-skeleton h-6 w-28 rounded-full" />
                    <span className="sr-skeleton h-6 w-20 rounded-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredResources.length === 0 ? (
            <div className="sr-card p-8 sm:p-10 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F5F5F7] text-[#6E6E73] dark:bg-black dark:text-[#A1A1A6]">
                <Search className="h-6 w-6" aria-hidden="true" />
              </div>
              <p className="mt-4 text-[21px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                No matching robotics resources found
              </p>
              <p className="mt-2 mx-auto max-w-md text-[14px] text-[#6E6E73] dark:text-[#A1A1A6]">
                {activeFilterChips.length > 0
                  ? `Your ${activeFilterChips.length} active constraint${activeFilterChips.length === 1 ? '' : 's'} returned 0 intersecting entries. Remove a constraint, pick a quick search below, or reset:`
                  : 'Try broadening your keyword or jumping straight to a core stack:'}
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {['ROS 2', 'PX4', 'MuJoCo', 'OpenVLA'].map((sug) => (
                  <button
                    key={sug}
                    type="button"
                    onClick={() => {
                      resetFilters();
                      updateFilter('query', sug);
                    }}
                    className="inline-flex min-h-[36px] items-center rounded-full bg-[#E6F2FF] px-3.5 text-[12px] font-medium text-[#004488] hover:opacity-90 dark:bg-[#0A2540] dark:text-[#7DD3FC]"
                  >
                    Try &ldquo;{sug}&rdquo;
                  </button>
                ))}
              </div>
              {activeFilterChips.length > 0 && (
                <div className="mt-3 flex flex-wrap justify-center gap-2">
                  {activeFilterChips.map((chip) => (
                    <button
                      key={`empty-${chip.key}`}
                      type="button"
                      onClick={chip.clear}
                      className="inline-flex min-h-[36px] items-center rounded-full bg-[#FEF3C7] px-3.5 text-[12px] font-medium text-[#78350F] hover:opacity-90 dark:bg-[#3B2204] dark:text-[#FCD34D]"
                    >
                      Remove {chip.label} &times;
                    </button>
                  ))}
                </div>
              )}
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="sr-btn-primary"
                >
                  Clear all filters
                </button>
                <a
                  href="/submit/"
                  className="sr-btn-secondary"
                >
                  Suggest missing resource
                </a>
              </div>
            </div>
          ) : (
            <>
              <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                {visibleResources.map((r) => {
                  const accent = getDomainAccent(r);
                  const evidence = getVerificationEvidence(r);
                  const tier = getVerificationLevelBadge(r);
                  const eol = getRosEolWarning(r);
                  const verifiedMonth = getLastVerifiedMonth(r);
                  const pushAge = formatUpstreamPushAge(r.latest_repository_update);
                  const rosSummary = formatRosSupportSummary(
                    r.supported_ros_distributions,
                    r.ros_support_tier
                  );
                  const repoId =
                    r.github_owner && r.github_repo
                      ? `${r.github_owner}/${r.github_repo}`
                      : getPublisherInfo(r).name;

                  return (
                    <article
                      key={r.id}
                      className={`sr-card group flex h-full flex-col justify-between p-5 ${accent.leftBorderClass}`}
                    >
                      <div>
                        {/* 1. Top Row: Verification Level + License Badge + Domain Type */}
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={`inline-flex items-center rounded-[5px] px-2 py-0.5 font-mono text-[12px] font-semibold ${
                                tier.level === 'L3' || tier.level === 'L2'
                                  ? 'border border-[#10B981]/40 bg-[#10B981]/15 text-[#065F46] dark:text-[#6EE7B7]'
                                  : 'border border-[#CBD5E1] text-[#475569] dark:border-[#2C364D] dark:text-[#94A3B8]'
                              }`}
                              title={tier.detail}
                            >
                              {tier.shortLabel}
                            </span>

                            {r.license_verification_status === 'verified_osi' ? (
                              <span className="inline-flex items-center gap-1 rounded-[5px] bg-[#10B981] px-2 py-0.5 font-mono text-[12px] font-semibold text-[#022C22] transition-shadow duration-150 group-hover:shadow-[0_0_12px_rgba(16,185,129,0.35)]">
                                <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>{formatVerificationBadgeLabel('verified_osi', r.license_spdx, true, r.license_scope)}</span>
                              </span>
                            ) : r.license_verification_status === 'verified_open_content' ? (
                              <span className="inline-flex items-center gap-1 rounded-[5px] border border-[#0891B2] bg-[#ECFEFF] px-2 py-0.5 font-mono text-[12px] font-medium text-[#155E75] dark:border-[#06B6D4] dark:bg-[#11151E] dark:text-[#67E8F9]">
                                <span>{formatVerificationBadgeLabel('verified_open_content', r.license_spdx, true, r.license_scope)}</span>
                              </span>
                            ) : r.license_verification_status === 'verified_non_commercial_or_custom' ? (
                              <span className="inline-flex items-center gap-1 rounded-[5px] border border-[#D97706] bg-transparent px-2 py-0.5 font-mono text-[12px] font-medium text-[#92400E] dark:border-[#F59E0B] dark:text-[#FDE68A]">
                                <span>{formatVerificationBadgeLabel('verified_non_commercial_or_custom', r.license_spdx, true, r.license_scope)}</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 rounded-[5px] border border-[#DC2626] bg-transparent px-2 py-0.5 font-mono text-[12px] font-medium text-[#991B1B] dark:border-[#EF4444] dark:text-[#FCA5A5]">
                                <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                <span>{formatVerificationBadgeLabel(r.license_verification_status, r.license_spdx, true, r.license_scope)}</span>
                              </span>
                            )}
                          </div>

                          <span className={`inline-flex items-center gap-1.5 font-mono text-[12px] font-medium ${accent.badgeTextClass}`}>
                            <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ backgroundColor: accent.dotColor }} aria-hidden="true" />
                            <span className="truncate max-w-[130px]">{RESOURCE_TYPE_LABELS[r.resource_type]}</span>
                          </span>
                        </div>

                        {eol.badgeText && (
                          <div
                            className={`mt-2.5 inline-flex items-center gap-1.5 rounded-[5px] border px-2 py-0.5 font-mono text-[12px] font-medium ${
                              eol.severity === 'eol'
                                ? 'border-[#DC2626] bg-[#FEE2E2]/40 text-[#991B1B] dark:border-[#EF4444] dark:bg-[#EF4444]/10 dark:text-[#FCA5A5]'
                                : 'border-[#D97706] bg-[#FEF3C7]/40 text-[#92400E] dark:border-[#F59E0B] dark:bg-[#F59E0B]/10 dark:text-[#FDE68A]'
                            }`}
                            title={eol.detail || undefined}
                          >
                            ! {eol.badgeText}
                          </div>
                        )}

                        {/* 2. Title + Repo Handle */}
                        <h3 className="mt-3 text-[17px] font-semibold leading-[1.3] tracking-[-0.015em] text-[#0F172A] dark:text-[#F3F5F8]">
                          <a
                            href={`/resources/${r.slug}/`}
                            className="hover:text-[#0E7490] dark:hover:text-[#22D3EE] transition-colors"
                          >
                            {r.title}
                          </a>
                        </h3>

                        <p className="mt-1 truncate font-mono text-[12px] text-[#475569] dark:text-[#94A3B8]">
                          {repoId} &middot; {DOMAIN_LABELS[r.primary_domain]}
                        </p>

                        {/* 3. Description */}
                        <p className="mt-2 line-clamp-2 text-[14px] leading-[1.5] text-[#475569] dark:text-[#94A3B8]">
                          {r.short_description}
                        </p>

                        {/* 4. Dense Monospace Spec Row */}
                        <div className="mt-3.5 flex flex-wrap items-center gap-1.5 font-mono text-[12px]">
                          {rosSummary && (
                            <span className="max-w-full truncate rounded-[5px] border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[#0F172A] dark:border-[#1D2433] dark:bg-[#171D2A] dark:text-[#F3F5F8]">
                              {rosSummary}
                            </span>
                          )}
                          {r.programming_languages.slice(0, 1).map((lang) => (
                            <span
                              key={lang}
                              className="max-w-36 truncate rounded-[5px] border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[#475569] dark:border-[#1D2433] dark:bg-[#171D2A] dark:text-[#94A3B8]"
                            >
                              {lang}
                            </span>
                          ))}
                          {r.simulators[0] && (
                            <span className="rounded-[5px] border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[#B91C1C] dark:border-white/10 dark:bg-zinc-900 dark:text-[#FF5A6E]">
                              Sim:{r.simulators[0]}
                            </span>
                          )}
                          {r.repository_stars !== null && (
                            <span className="inline-flex items-center gap-1 rounded-[5px] border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 text-[#0F172A] dark:border-[#1D2433] dark:bg-[#171D2A] dark:text-[#F3F5F8]">
                              <Star className="h-3 w-3 text-[#F59E0B] fill-[#F59E0B]" aria-hidden="true" />
                              {r.repository_stars.toLocaleString('en-US')}
                            </span>
                          )}
                          {pushAge && (
                            <span
                              className={`rounded-[5px] border px-2 py-0.5 ${
                                r.maintenance_status === 'archived'
                                  ? 'border-[#DC2626] text-[#991B1B] dark:border-[#EF4444] dark:text-[#FCA5A5]'
                                  : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] dark:border-[#1D2433] dark:bg-[#171D2A] dark:text-[#94A3B8]'
                              }`}
                              title={`Latest repository update: ${r.latest_repository_update}`}
                            >
                              {pushAge}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="mt-4 border-t border-[#E2E8F0] pt-3 dark:border-[#1D2433]">
                        <div className="flex items-center justify-between gap-2 text-[12px] text-[#475569] dark:text-[#94A3B8]">
                          <span className="truncate font-mono">
                            Last Verified: {verifiedMonth}
                          </span>
                          <a
                            href={evidence.proofUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[32px] items-center shrink-0 font-mono hover:text-[#B91C1C] dark:hover:text-[#FF5A6E]"
                          >
                            Source &nearr;
                          </a>
                        </div>

                        <div className="mt-1.5 flex flex-wrap items-center justify-between gap-2 text-[13px]">
                          <a
                            href={`/resources/${r.slug}/`}
                            className="inline-flex min-h-[36px] items-center gap-1 font-medium text-[#B91C1C] hover:underline dark:text-[#FF5A6E]"
                          >
                            Inspect spec <span aria-hidden="true">&rarr;</span>
                          </a>
                          <button
                            type="button"
                            onClick={() => toggleCompareSlug(r.slug)}
                            aria-pressed={compareSlugs.includes(r.slug)}
                            className={`inline-flex min-h-[36px] items-center rounded-full px-3 text-[12px] font-medium transition-colors ${
                              compareSlugs.includes(r.slug)
                                ? 'bg-[#B91C1C] text-white dark:bg-[#ef233c] dark:text-black dark:font-semibold'
                                : 'border border-zinc-200 bg-zinc-50 text-zinc-900 hover:border-[#B91C1C] dark:border-white/10 dark:bg-zinc-900 dark:text-white'
                            }`}
                          >
                            {compareSlugs.includes(r.slug) ? 'Selected' : 'Compare'}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              {compareSlugs.length > 0 && (
                <div className="sticky bottom-3 z-30 mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#1D1D1F] px-5 py-3.5 text-white shadow-xl dark:bg-[#F5F5F7] dark:text-[#000000]">
                  <div className="flex flex-wrap items-center gap-2 text-[13px]">
                    <span className="font-semibold">Compare ({compareSlugs.length}/4):</span>
                    {compareSlugs.map((slug) => (
                      <button
                        key={slug}
                        type="button"
                        onClick={() => toggleCompareSlug(slug)}
                        className="inline-flex min-h-[32px] items-center rounded-full bg-white/15 px-3 text-[12px] font-medium hover:bg-white/25 dark:bg-black/10"
                      >
                        {slug} &times;
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setCompareSlugs([])}
                      className="min-h-[36px] px-2 text-[13px] text-[#A1A1A6] hover:text-white dark:text-[#6E6E73] dark:hover:text-black"
                    >
                      Clear
                    </button>
                    <a
                      href={`/compare/?items=${encodeURIComponent(compareSlugs.join(','))}`}
                      className="sr-btn-primary"
                    >
                      Compare &rarr;
                    </a>
                  </div>
                </div>
              )}

              {hasMore && (
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={async () => {
                      await ensureFullCatalog();
                      setVisibleCount((c) => c + PAGE_SIZE);
                    }}
                    className="sr-btn-secondary"
                  >
                    Load more ({remainingCount} remaining)
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
