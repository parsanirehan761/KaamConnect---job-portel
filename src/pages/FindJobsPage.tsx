import React, { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  GitCompareArrows,
  Info,
  LayoutGrid,
  List,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { SearchBar } from '../components/discovery/SearchBar';
import { FilterSidebar } from '../components/discovery/FilterSidebar';
import { JobCard } from '../components/discovery/JobCard';
import { EmptySearchIllustration } from '../components/brand/Illustrations';
import { JobCardSkeleton } from '../components/common/UIPrimitives';
import { countActiveFilters, filterAndSortJobs } from '../utils/matching';
import type { JobCategory, SortOption } from '../types';

const QUICK_CATEGORIES: JobCategory[] = [
  'Software Development',
  'Frontend Development',
  'Backend Development',
  'Full Stack',
  'Java Development',
  'Python Development',
  'Artificial Intelligence',
  'Data Science',
  'UI/UX Design',
  'Product Management',
  'Cybersecurity',
  'DevOps',
  'Internships',
  'Government Jobs',
];

export const FindJobsPage: React.FC = () => {
  const {
    jobs,
    filters,
    setFilters,
    resetFilters,
    sortBy,
    setSortBy,
    currentUser,
    compareJobIds,
    clearCompareJobs,
    platformSettings,
  } = usePortal();

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(12);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const deferredFilters = useDeferredValue(filters);
  const isFiltering = deferredFilters !== filters;

  const filteredJobs = useMemo(
    () => filterAndSortJobs(jobs, deferredFilters, sortBy, currentUser),
    [jobs, deferredFilters, sortBy, currentUser]
  );

  useEffect(() => {
    setPage(1);
  }, [filters, sortBy, pageSize]);

  const totalPages = Math.max(1, Math.ceil(filteredJobs.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const visibleJobs = useMemo(
    () => filteredJobs.slice((safePage - 1) * pageSize, safePage * pageSize),
    [filteredJobs, safePage, pageSize]
  );

  const activeFilterCount = countActiveFilters(filters);

  const activeChips: Array<{ label: string; onRemove: () => void }> = [];
  if (filters.query.trim()) {
    activeChips.push({
      label: `Search: "${filters.query.trim()}"`,
      onRemove: () => setFilters((p) => ({ ...p, query: '' })),
    });
  }
  if (filters.location.trim()) {
    activeChips.push({
      label: `Location: ${filters.location}`,
      onRemove: () => setFilters((p) => ({ ...p, location: '' })),
    });
  }
  filters.categories.forEach((c) =>
    activeChips.push({
      label: c,
      onRemove: () =>
        setFilters((p) => ({ ...p, categories: p.categories.filter((x) => x !== c) })),
    })
  );
  filters.workModes.forEach((m) =>
    activeChips.push({
      label: m,
      onRemove: () =>
        setFilters((p) => ({ ...p, workModes: p.workModes.filter((x) => x !== m) })),
    })
  );
  filters.employmentTypes.forEach((t) =>
    activeChips.push({
      label: t,
      onRemove: () =>
        setFilters((p) => ({
          ...p,
          employmentTypes: p.employmentTypes.filter((x) => x !== t),
        })),
    })
  );
  filters.experienceLevels.forEach((e) =>
    activeChips.push({
      label: e,
      onRemove: () =>
        setFilters((p) => ({
          ...p,
          experienceLevels: p.experienceLevels.filter((x) => x !== e),
        })),
    })
  );
  filters.skills.forEach((s) =>
    activeChips.push({
      label: `Skill: ${s}`,
      onRemove: () =>
        setFilters((p) => ({ ...p, skills: p.skills.filter((x) => x !== s) })),
    })
  );
  if (filters.salaryMinLpa > 0 || filters.salaryMaxLpa < 70) {
    activeChips.push({
      label: `Salary: ₹${filters.salaryMinLpa}L–₹${filters.salaryMaxLpa}L`,
      onRemove: () => setFilters((p) => ({ ...p, salaryMinLpa: 0, salaryMaxLpa: 70 })),
    });
  }
  if (filters.postedWithinDays !== null) {
    activeChips.push({
      label: `Posted ≤ ${filters.postedWithinDays}d`,
      onRemove: () => setFilters((p) => ({ ...p, postedWithinDays: null })),
    });
  }

  const pageNumbers = useMemo(() => {
    const nums: Array<number | 'ellipsis'> = [];
    for (let i = 1; i <= totalPages; i++) {
      if (i === 1 || i === totalPages || Math.abs(i - safePage) <= 1) {
        nums.push(i);
      } else if (nums[nums.length - 1] !== 'ellipsis') {
        nums.push('ellipsis');
      }
    }
    return nums;
  }, [totalPages, safePage]);

  return (
    <div>
      {/* Dark Horizontal Search Header Band */}
      <SearchBar isSearching={isFiltering} />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Transparent Demo Dataset Notice */}
        {platformSettings.showDemoBanner && (
          <div className="mb-5 px-4 py-2.5 rounded-2xl bg-white border border-[#E5E5E2] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 text-[#151515]">
              <Info className="w-4 h-4 text-[#30406B] shrink-0" />
              <span>
                <strong>Illustrative Demo Catalogue:</strong> Exploring{' '}
                <strong className="tabular-nums">{jobs.length}</strong> structured demo roles across 26
                industries in India &amp; global remote (not verified live vacancies).
              </span>
            </div>
            <Link
              to="/about"
              className="text-[#30406B] font-semibold hover:underline shrink-0"
            >
              Methodology &amp; Disclosure →
            </Link>
          </div>
        )}

        {/* Quick Category Strip */}
        <div className="mb-6 flex items-center gap-2 overflow-x-auto pb-1.5">
          <button
            type="button"
            onClick={() => setFilters((p) => ({ ...p, categories: [] }))}
            className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
              filters.categories.length === 0
                ? 'bg-[#151515] text-white border-[#151515]'
                : 'bg-white text-[#151515] border-[#E5E5E2] hover:border-[#30406B]'
            }`}
          >
            All Categories
          </button>
          {QUICK_CATEGORIES.map((cat) => {
            const active = filters.categories.includes(cat);
            return (
              <button
                key={cat}
                type="button"
                onClick={() =>
                  setFilters((p) => ({
                    ...p,
                    categories: active
                      ? p.categories.filter((c) => c !== cat)
                      : [...p.categories, cat],
                  }))
                }
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  active
                    ? 'bg-[#30406B] text-white border-[#30406B]'
                    : 'bg-white text-[#151515]/85 border-[#E5E5E2] hover:border-[#30406B]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Main Two-Column Discovery Grid */}
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Left Filter Sidebar (Desktop) */}
          <div className="hidden lg:block w-[290px] xl:w-[304px] shrink-0">
            <FilterSidebar />
          </div>

          {/* Right Job Discovery Area */}
          <div className="flex-1 min-w-0 w-full">
            {/* Heading + Sort & View Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-3 flex-wrap">
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#151515] text-white text-xs font-semibold"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  Filters
                  {activeFilterCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-[#F1843B] text-white text-[10px] font-bold">
                      {activeFilterCount}
                    </span>
                  )}
                </button>

                <h1 className="font-display text-2xl sm:text-[28px] font-bold tracking-tight text-[#151515]">
                  {activeFilterCount > 0 ? 'Matching Jobs' : 'Recommended Jobs'}
                </h1>

                <span className="px-3 py-1 rounded-full bg-white border border-[#E5E5E2] text-xs font-bold text-[#151515] tabular-nums">
                  {filteredJobs.length}
                </span>
              </div>

              <div className="flex items-center gap-2.5 flex-wrap">
                {/* Sort Dropdown */}
                <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-[#E5E5E2] text-xs font-medium text-[#151515]">
                  <ArrowUpDown className="w-3.5 h-3.5 text-[#777777]" />
                  <span className="text-[#777777] hidden sm:inline">Sort by:</span>
                  <select
                    aria-label="Sort jobs"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="bg-transparent font-semibold text-[#151515] outline-none cursor-pointer"
                  >
                    <option value="relevance">Relevance / Best Fit</option>
                    <option value="newest">Last Updated</option>
                    <option value="salary-desc">Salary: High to Low</option>
                    <option value="salary-asc">Salary: Low to High</option>
                    <option value="deadline">Closing Soon</option>
                  </select>
                </label>

                {/* Page Size */}
                <select
                  aria-label="Results per page"
                  value={pageSize}
                  onChange={(e) => setPageSize(Number(e.target.value))}
                  className="px-3 py-2 rounded-full bg-white border border-[#E5E5E2] text-xs font-semibold text-[#151515] outline-none cursor-pointer"
                >
                  <option value={12}>12 / page</option>
                  <option value={18}>18 / page</option>
                  <option value={24}>24 / page</option>
                </select>

                {/* Grid / List Toggle */}
                <div
                  className="inline-flex items-center p-1 rounded-full bg-white border border-[#E5E5E2]"
                  role="group"
                  aria-label="Layout view"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                    className={`p-1.5 rounded-full transition-colors ${
                      viewMode === 'grid'
                        ? 'bg-[#151515] text-white'
                        : 'text-[#777777] hover:text-[#151515]'
                    }`}
                  >
                    <LayoutGrid className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                    className={`p-1.5 rounded-full transition-colors ${
                      viewMode === 'list'
                        ? 'bg-[#151515] text-white'
                        : 'text-[#777777] hover:text-[#151515]'
                    }`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Filter Chips + Compare Bar */}
            {(activeChips.length > 0 || compareJobIds.length > 0) && (
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {activeChips.map((chip) => (
                    <button
                      key={chip.label}
                      type="button"
                      onClick={chip.onRemove}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#E5E5E2] hover:border-[#F1843B] text-xs font-medium text-[#151515] transition-colors"
                    >
                      <span>{chip.label}</span>
                      <X className="w-3 h-3 text-[#777777]" />
                    </button>
                  ))}
                  {activeChips.length > 1 && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="px-2.5 py-1 text-xs font-semibold text-[#30406B] hover:text-[#F1843B]"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                {compareJobIds.length > 0 && (
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#30406B] text-white text-xs font-semibold">
                    <GitCompareArrows className="w-3.5 h-3.5 text-[#8CCFF0]" />
                    <span>{compareJobIds.length}/3 selected</span>
                    <Link
                      to="/compare"
                      className="px-2.5 py-0.5 rounded-full bg-[#8CCFF0] text-[#151515] font-bold hover:bg-white transition-colors"
                    >
                      Compare Now
                    </Link>
                    <button
                      type="button"
                      onClick={clearCompareJobs}
                      aria-label="Clear compare selection"
                      className="text-white/70 hover:text-white"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Job Cards Feed */}
            {isFiltering ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {Array.from({ length: 6 }).map((_, idx) => (
                  <JobCardSkeleton key={idx} />
                ))}
              </div>
            ) : visibleJobs.length === 0 ? (
              <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-10 text-center flex flex-col items-center">
                <EmptySearchIllustration />
                <h2 className="font-display text-xl font-bold text-[#151515] mt-4">
                  No roles match your exact filters
                </h2>
                <p className="text-sm text-[#777777] max-w-md mt-1.5">
                  Try widening your salary band, switching location to Remote, or clearing some
                  category filters to explore all {jobs.length} roles.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 px-5 py-2.5 rounded-full bg-[#151515] text-white text-xs font-bold hover:bg-[#30406B] transition-colors"
                >
                  Reset All Filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 animate-kc-fade">
                {visibleJobs.map((job) => (
                  <JobCard key={job.id} job={job} viewMode="grid" />
                ))}
              </div>
            ) : (
              <div className="space-y-3 animate-kc-fade">
                {visibleJobs.map((job) => (
                  <JobCard key={job.id} job={job} viewMode="list" />
                ))}
              </div>
            )}

            {/* Pagination Footer */}
            {filteredJobs.length > 0 && (
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-[#E5E5E2] rounded-2xl px-4 py-3">
                <div className="text-xs text-[#777777] tabular-nums">
                  Showing{' '}
                  <strong className="text-[#151515]">
                    {(safePage - 1) * pageSize + 1}–{Math.min(safePage * pageSize, filteredJobs.length)}
                  </strong>{' '}
                  of <strong className="text-[#151515]">{filteredJobs.length}</strong> roles
                </div>

                <nav className="flex items-center gap-1" aria-label="Pagination">
                  <button
                    type="button"
                    disabled={safePage <= 1}
                    onClick={() => {
                      setPage((p) => Math.max(1, p - 1));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#E5E5E2] text-xs font-semibold disabled:opacity-40 hover:border-[#151515] transition-colors"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    Prev
                  </button>

                  {pageNumbers.map((item, idx) =>
                    item === 'ellipsis' ? (
                      <span key={`el-${idx}`} className="px-2 text-xs text-[#777777]">
                        …
                      </span>
                    ) : (
                      <button
                        key={item}
                        type="button"
                        onClick={() => {
                          setPage(item);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        aria-current={item === safePage ? 'page' : undefined}
                        className={`w-8 h-8 rounded-full text-xs font-bold tabular-nums transition-colors ${
                          item === safePage
                            ? 'bg-[#151515] text-white'
                            : 'text-[#151515] hover:bg-[#F1F1EF]'
                        }`}
                      >
                        {item}
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    disabled={safePage >= totalPages}
                    onClick={() => {
                      setPage((p) => Math.min(totalPages, p + 1));
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#E5E5E2] text-xs font-semibold disabled:opacity-40 hover:border-[#151515] transition-colors"
                  >
                    Next
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </nav>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileDrawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-black/50 backdrop-blur-[2px] flex justify-start"
          onClick={() => setMobileDrawerOpen(false)}
        >
          <div
            className="w-[88%] max-w-sm bg-[#F8F8F6] h-full overflow-y-auto p-4 shadow-2xl animate-kc-fade"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E5E5E2]">
              <h2 className="font-display text-lg font-bold text-[#151515]">
                Filter Jobs ({filteredJobs.length})
              </h2>
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close filter drawer"
                className="p-2 rounded-full bg-white border border-[#E5E5E2]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <FilterSidebar onAppliedMobile={() => setMobileDrawerOpen(false)} />
            <div className="sticky bottom-0 pt-3 pb-2 bg-[#F8F8F6] mt-4">
              <button
                type="button"
                onClick={() => setMobileDrawerOpen(false)}
                className="w-full py-3 rounded-full bg-[#151515] text-white text-sm font-bold"
              >
                Show {filteredJobs.length} Roles
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
