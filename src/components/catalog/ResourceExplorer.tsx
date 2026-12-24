import { useEffect, useMemo, useState } from 'react';
import {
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
import { extractFacetOptions, filterAndSortResources } from '../../lib/search';
import { getHubId } from '../../lib/hub';
import { formatVerificationBadgeLabel, getVerificationEvidence } from '../../lib/verification';
import { parseNaturalLanguageQuery } from '../../lib/nl-search';
import { getSupabaseClient } from '../../lib/supabase';

interface ResourceExplorerProps {
  initialResources: RoboticsResource[];
  initialFilters?: SearchFilters;
  presetScopeLabel?: string;
}

const PAGE_SIZE = 12;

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
  initialFilters = {},
  presetScopeLabel
}: ResourceExplorerProps) {
  const [resources, setResources] = useState<RoboticsResource[]>(initialResources);
  const [filters, setFilters] = useState<SearchFilters>({
    sort: 'relevant',
    ...initialFilters
  });
  const [updatedWindow, setUpdatedWindow] = useState<string>('');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_SIZE);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState<boolean>(false);
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);

  function toggleCompareSlug(slug: string) {
    setCompareSlugs((prev) =>
      prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : prev.length >= 4
          ? [...prev.slice(1), slug]
          : [...prev, slug]
    );
  }

  // Sync URL query params on mount (only when query params exist) & refresh live Supabase rows
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.search) {
      const sp = new URLSearchParams(window.location.search);
      const next: SearchFilters = { ...initialFilters, sort: initialFilters.sort || 'relevant' };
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
      setFilters(next);
    }

    const supabase = getSupabaseClient();
    if (!supabase) return;

    supabase
      .from('resources')
      .select('*, resource_categories(categories(slug)), resource_tags(tags(slug))')
      .eq('publication_status', 'published')
      .then(({ data, error }) => {
        if (error || !data || data.length === 0) return;
        const mapped: RoboticsResource[] = data.map((row: Record<string, unknown>) => ({
          ...(row as unknown as RoboticsResource),
          categories: ((row.resource_categories as Array<{ categories?: { slug?: string } }>) || [])
            .map((x) => x.categories?.slug)
            .filter((x): x is string => Boolean(x)),
          tags: ((row.resource_tags as Array<{ tags?: { slug?: string } }>) || [])
            .map((x) => x.tags?.slug)
            .filter((x): x is string => Boolean(x)),
          secondary_domains: (row.secondary_domains as RoboticsDomain[]) || [],
          main_features: (row.main_features as string[]) || [],
          programming_languages: (row.programming_languages as string[]) || [],
          frameworks: (row.frameworks as string[]) || [],
          dependencies: (row.dependencies as string[]) || [],
          supported_ros_distributions: (row.supported_ros_distributions as string[]) || [],
          simulators: (row.simulators as string[]) || [],
          supported_platforms: (row.supported_platforms as string[]) || [],
          supported_operating_systems: (row.supported_operating_systems as string[]) || [],
          hardware_requirements: (row.hardware_requirements as string[]) || []
        }));
        setResources(mapped);
      });
  }, []);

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

  const visibleResources = filteredResources.slice(0, visibleCount);
  const hasMore = visibleCount < filteredResources.length;

  const updateFilter = <K extends keyof SearchFilters>(key: K, value: SearchFilters[K]) => {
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
      <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1">
        {label}
      </label>
      <select
        id={id}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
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
            <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[11px] font-bold text-white">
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
            Reset
          </button>
        )}
      </div>

      {!initialFilters.resourceType &&
        renderFilterSelect(
          'filter-type',
          'Resource Type',
          filters.resourceType,
          (v) => updateFilter('resourceType', v as ResourceType | ''),
          Object.entries(RESOURCE_TYPE_LABELS).map(([value, label]) => ({ value, label }))
        )}

      {!initialFilters.domain &&
        renderFilterSelect(
          'filter-domain',
          'Robotics Domain',
          filters.domain,
          (v) => updateFilter('domain', v as RoboticsDomain | ''),
          Object.entries(DOMAIN_LABELS).map(([value, label]) => ({ value, label }))
        )}

      {renderFilterSelect(
        'filter-language',
        'Programming Language',
        filters.language,
        (v) => updateFilter('language', v),
        facets.languages.map((l) => ({ value: l, label: l }))
      )}

      {renderFilterSelect(
        'filter-framework',
        'Framework / Stack',
        filters.framework,
        (v) => updateFilter('framework', v),
        facets.frameworks.map((f) => ({ value: f, label: f }))
      )}

      {renderFilterSelect(
        'filter-ros',
        'ROS Distribution',
        filters.rosDistro,
        (v) => updateFilter('rosDistro', v),
        facets.rosDistributions.map((r) => ({ value: r, label: r }))
      )}

      <details className="border-t border-slate-200 pt-3 group">
        <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-semibold uppercase tracking-wide text-slate-600 hover:text-navy-950">
          <span>Advanced Specs &amp; Compliance</span>
          <span className="font-mono text-[11px] text-blue-600 group-open:hidden">+ More</span>
          <span className="font-mono text-[11px] text-slate-400 hidden group-open:inline">− Less</span>
        </summary>
        <div className="mt-3 space-y-3.5">
          {renderFilterSelect(
            'filter-simulator',
            'Simulator',
            filters.simulator,
            (v) => updateFilter('simulator', v),
            facets.simulators.map((s) => ({ value: s, label: s }))
          )}

          {renderFilterSelect(
            'filter-hardware',
            'Hardware Requirement',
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
            'Difficulty Level',
            filters.difficulty,
            (v) => updateFilter('difficulty', v as DifficultyLevel | ''),
            Object.entries(DIFFICULTY_LABELS).map(([value, label]) => ({ value, label }))
          )}

          {renderFilterSelect(
            'filter-license',
            'License Verification',
            filters.licenseStatus,
            (v) => updateFilter('licenseStatus', v as LicenseVerificationStatus | ''),
            Object.entries(LICENSE_STATUS_LABELS).map(([value, label]) => ({ value, label }))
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
    <div className="min-w-0 max-w-full space-y-6">
      {/* Top Search & Sort Control Bar */}
      <div className="sr-card min-w-0 max-w-full overflow-hidden border border-slate-200 bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <label htmlFor="explorer-search-query" className="sr-only">
              Search robotics projects, frameworks, simulators, hardware
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="explorer-search-query"
              type="search"
              value={filters.query || ''}
              onChange={(e) => updateFilter('query', e.target.value)}
              placeholder="Search robotics projects, tools, frameworks, simulators (e.g., ROS2 navigation, PX4 Gazebo)..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-navy-950 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/15 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              className="inline-flex items-center gap-2 rounded-[6px] border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-slate-700 hover:bg-slate-50 lg:hidden"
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
              className={`inline-flex items-center gap-1.5 rounded-[6px] border px-3 py-2 font-mono text-xs font-semibold transition-colors whitespace-nowrap ${
                filters.licenseStatus === 'verified_osi'
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-800 hover:border-emerald-400'
              }`}
            >
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              OSI Verified
            </button>

            <div className="flex min-w-0 flex-1 sm:flex-initial items-center gap-2">
              <label htmlFor="explorer-sort" className="hidden sm:inline font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500 whitespace-nowrap">
                Sort by
              </label>
              <select
                id="explorer-sort"
                value={filters.sort || 'relevant'}
                onChange={(e) => updateFilter('sort', e.target.value as SortOption)}
                className="w-full sm:w-auto max-w-full min-w-0 rounded-[6px] border border-slate-300 bg-white px-2.5 py-2 text-xs sm:text-sm font-medium text-navy-950 focus:border-blue-600 focus:outline-none"
              >
                <option value="relevant">Most relevant</option>
                <option value="recently_updated">Recently updated</option>
                <option value="recently_added">Recently added</option>
                <option value="most_stars">Most GitHub stars</option>
                <option value="alphabetical">Alphabetical (A–Z)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Quick 1-Tap Filter Chips (Mobile + Desktop horizontal bar) */}
        <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-slate-400 shrink-0 mr-1">
            Quick:
          </span>
          {!initialFilters.resourceType &&
            (['project', 'framework', 'simulator', 'dataset', 'sensor'] as ResourceType[]).map((rt) => (
              <button
                key={rt}
                type="button"
                onClick={() => updateFilter('resourceType', filters.resourceType === rt ? '' : rt)}
                className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold shrink-0 transition-colors ${
                  filters.resourceType === rt
                    ? 'border-navy-950 bg-navy-950 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-400'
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
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium shrink-0 transition-colors ${
                filters.query === preset
                  ? 'border-sky-600 bg-sky-50 text-sky-800'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-sky-400'
              }`}
            >
              {preset}
            </button>
          ))}
        </div>

        {nlSuggestion && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-200 bg-blue-50/70 px-3.5 py-2.5 text-xs">
            <span className="text-blue-900">
              Detected intent: <strong>{nlSuggestion.inferredReasons.join(' · ')}</strong>
            </span>
            <button
              type="button"
              onClick={applyNaturalLanguageFilters}
              className="rounded-lg bg-blue-600 px-3 py-1.5 font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              Apply Smart Filters
            </button>
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Mobile collapsible filter drawer */}
        {mobileFiltersOpen && (
          <aside className="sr-card p-5 lg:hidden">
            {filterSidebar}
          </aside>
        )}

        {/* Desktop Filter Sidebar (scrollable inside viewport so tall filter groups never clip) */}
        <aside className="hidden lg:block lg:col-span-3">
          <div className="sr-card lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto p-5">
            {filterSidebar}
          </div>
        </aside>

        {/* Results Grid */}
        <div className="min-w-0 lg:col-span-9">
          <div className="mb-4 space-y-2.5 text-sm text-slate-600">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p>
                Showing <strong className="font-semibold text-navy-950">{filteredResources.length}</strong>{' '}
                verified {filteredResources.length === 1 ? 'resource' : 'resources'}
                {presetScopeLabel ? ` in ${presetScopeLabel}` : ''}
              </p>
              {activeFilterChips.length > 0 && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="font-mono text-xs font-semibold text-sky-700 hover:text-navy-950"
                >
                  Reset all ({activeFilterChips.length})
                </button>
              )}
            </div>

            {activeFilterChips.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {activeFilterChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={chip.clear}
                    className="inline-flex items-center gap-1 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sky-900 hover:border-sky-400"
                    title="Click to remove filter"
                  >
                    <span>{chip.label}</span>
                    <span aria-hidden="true">&times;</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {filteredResources.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <p className="text-lg font-bold text-navy-950">
                No matching robotics resources found
              </p>
              <p className="mt-2 mx-auto max-w-md text-sm text-slate-600">
                {activeFilterChips.length > 0
                  ? `Your current ${activeFilterChips.length} active constraint${activeFilterChips.length === 1 ? '' : 's'} left 0 intersecting entries. Remove one constraint below or reset all:`
                  : 'Try broadening your search keyword or checking our Robotics Hub registries.'}
              </p>
              {activeFilterChips.length > 0 && (
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {activeFilterChips.map((chip) => (
                    <button
                      key={`empty-${chip.key}`}
                      type="button"
                      onClick={chip.clear}
                      className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1 font-mono text-xs font-semibold text-amber-900 hover:bg-amber-100"
                    >
                      Remove {chip.label} &times;
                    </button>
                  ))}
                </div>
              )}
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-lg bg-navy-950 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
                >
                  Clear all filters
                </button>
                <a
                  href="/submit"
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Suggest missing resource
                </a>
              </div>
            </div>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                {visibleResources.map((r) => (
                  <article
                    key={r.id}
                    className="sr-card group flex flex-col justify-between p-5"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-md bg-navy-950 px-2 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-wide text-white">
                            {RESOURCE_TYPE_LABELS[r.resource_type]}
                          </span>
                          <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-medium text-slate-700">
                            {DOMAIN_LABELS[r.primary_domain]}
                          </span>
                        </div>
                        {r.repository_stars !== null && (
                          <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-slate-600">
                            <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500" aria-hidden="true" />
                            {r.repository_stars.toLocaleString('en-US')}
                          </span>
                        )}
                      </div>

                      <p className="mt-3 truncate font-mono text-[11px] font-semibold text-[#c2410c]">
                        {getHubId(r)}
                      </p>

                      <h3 className="mt-1 text-base font-bold tracking-tight text-navy-950 group-hover:text-[#c2410c] transition-colors">
                        <a href={`/resources/${r.slug}`}>
                          {r.title}
                        </a>
                      </h3>

                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-600">
                        {r.short_description}
                      </p>

                      <div className="mt-3.5 flex flex-wrap gap-1.5">
                        {r.programming_languages.slice(0, 1).map((lang) => (
                          <span
                            key={lang}
                            className="max-w-36 truncate rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10.5px] font-medium text-slate-700"
                          >
                            {lang}
                          </span>
                        ))}
                        {r.frameworks.slice(0, 1).map((fw) => (
                          <span
                            key={fw}
                            className="max-w-36 truncate rounded-md border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[10.5px] font-medium text-blue-800"
                          >
                            {fw}
                          </span>
                        ))}
                        {r.supported_ros_distributions.slice(0, 1).map((distro) => (
                          <span
                            key={distro}
                            className="max-w-36 truncate rounded-md bg-slate-100 px-2 py-0.5 font-mono text-[10.5px] text-slate-700"
                          >
                            ROS {distro}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5 text-xs">
                      <div className="flex items-center gap-1.5 min-w-0">
                        {r.license_verification_status === 'verified_osi' ? (
                          <span className="inline-flex items-center gap-1 rounded-[3px] border border-emerald-300 bg-emerald-50 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-emerald-900">
                            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{formatVerificationBadgeLabel('verified_osi', r.license_spdx, true)}</span>
                          </span>
                        ) : r.license_verification_status === 'verified_non_commercial_or_custom' ? (
                          <span className="inline-flex items-center gap-1 rounded-[3px] border border-amber-300 bg-amber-50 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-amber-900">
                            <span>{formatVerificationBadgeLabel('verified_non_commercial_or_custom', r.license_spdx, true)}</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded-[3px] border border-slate-300 bg-slate-100 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-slate-800">
                            <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{formatVerificationBadgeLabel(r.license_verification_status, r.license_spdx, true)}</span>
                          </span>
                        )}
                        <span className="hidden sm:inline font-mono text-[10px] text-slate-500 shrink-0">
                          · {getVerificationEvidence(r).checkedDate}
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => toggleCompareSlug(r.slug)}
                          aria-pressed={compareSlugs.includes(r.slug)}
                          className={`rounded-[3px] border px-2 py-0.5 font-mono text-[10.5px] font-semibold transition-colors ${
                            compareSlugs.includes(r.slug)
                              ? 'border-[#c2410c] bg-[#c2410c] text-white'
                              : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-navy-950 hover:text-navy-950'
                          }`}
                        >
                          {compareSlugs.includes(r.slug) ? '✓ Selected' : '+ Compare'}
                        </button>
                        <a
                          href={`/resources/${r.slug}`}
                          className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#c2410c] hover:text-navy-950"
                        >
                          View card <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">&rarr;</span>
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              {compareSlugs.length > 0 && (
                <div className="sticky bottom-3 z-30 mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[4px] border border-slate-800 bg-[#0b0f17] px-4 py-3 text-white shadow-xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                    <span className="text-orange-400 font-bold">COMPARE TRAY ({compareSlugs.length}/4):</span>
                    {compareSlugs.map((slug) => (
                      <button
                        key={slug}
                        type="button"
                        onClick={() => toggleCompareSlug(slug)}
                        className="rounded-[3px] border border-slate-700 bg-[#111827] px-2 py-0.5 text-slate-200 hover:border-orange-500"
                      >
                        {slug} &times;
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setCompareSlugs([])}
                      className="font-mono text-[11px] text-slate-400 hover:text-white"
                    >
                      Clear
                    </button>
                    <a
                      href={`/compare?items=${encodeURIComponent(compareSlugs.join(','))}`}
                      className="rounded-[3px] bg-[#c2410c] px-3.5 py-1.5 font-mono text-xs font-semibold text-white hover:bg-[#ea580c]"
                    >
                      Compare Now &rarr;
                    </a>
                  </div>
                </div>
              )}

              {hasMore && (
                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    className="rounded-lg border border-slate-300 bg-white px-6 py-2.5 text-sm font-semibold text-navy-900 hover:border-blue-500 hover:bg-slate-50 transition-colors"
                  >
                    Load more resources ({filteredResources.length - visibleCount} remaining)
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
