import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BellPlus,
  Briefcase,
  Clock,
  IndianRupee,
  Loader2,
  MapPin,
  Search,
  Sparkles,
  TrendingUp,
  UserCheck,
  X,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { INDIAN_LOCATIONS, POPULAR_SEARCHES, POPULAR_SKILLS } from '../../data/jobs';
import type { EmploymentType, ExperienceLevel } from '../../types';

interface SearchBarProps {
  isSearching?: boolean;
}

const EXP_LEVELS: Array<ExperienceLevel | ''> = [
  '',
  'Fresher',
  'Junior',
  'Mid-Level',
  'Senior',
  'Lead',
];

const EMP_TYPES: Array<EmploymentType | ''> = [
  '',
  'Full-time',
  'Part-time',
  'Contract',
  'Internship',
  'Freelance',
];

const SALARY_PRESETS = [
  { label: 'Any Salary (LPA)', min: 0, max: 70 },
  { label: '₹3L – ₹8L /yr', min: 3, max: 8 },
  { label: '₹8L – ₹15L /yr', min: 8, max: 15 },
  { label: '₹15L – ₹25L /yr', min: 15, max: 25 },
  { label: '₹25L – ₹40L /yr', min: 25, max: 40 },
  { label: '₹40L+ /yr', min: 40, max: 70 },
];

export const SearchBar: React.FC<SearchBarProps> = ({ isSearching = false }) => {
  const {
    filters,
    setFilters,
    jobs,
    recentSearches,
    recordSearchTerm,
    addSavedSearch,
    showToast,
  } = usePortal();

  const [localQuery, setLocalQuery] = useState(filters.query);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeSuggestionIdx, setActiveSuggestionIdx] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLocalQuery(filters.query);
  }, [filters.query]);

  // Debounced instant search into global filters
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setFilters((prev) => (prev.query === localQuery ? prev : { ...prev, query: localQuery }));
    }, 170);
    return () => window.clearTimeout(timer);
  }, [localQuery, setFilters]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const suggestions = useMemo(() => {
    const q = localQuery.trim().toLowerCase();
    if (!q) return [];
    const titles = Array.from(
      new Set(
        jobs
          .filter(
            (j) =>
              j.title.toLowerCase().includes(q) ||
              j.skills.some((s) => s.toLowerCase().includes(q)) ||
              j.companyName.toLowerCase().includes(q)
          )
          .map((j) => j.title)
      )
    ).slice(0, 5);
    const matchingSkills = POPULAR_SKILLS.filter((s) => s.toLowerCase().includes(q)).slice(0, 3);
    return Array.from(new Set([...titles, ...matchingSkills])).slice(0, 6);
  }, [localQuery, jobs]);

  const selectableList = localQuery.trim()
    ? suggestions
    : [...recentSearches, ...POPULAR_SEARCHES].slice(0, 8);

  const applySuggestion = (term: string) => {
    setLocalQuery(term);
    setFilters((prev) => ({ ...prev, query: term }));
    recordSearchTerm(term);
    setDropdownOpen(false);
    setActiveSuggestionIdx(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!dropdownOpen && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setDropdownOpen(true);
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveSuggestionIdx((i) => Math.min(selectableList.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveSuggestionIdx((i) => Math.max(-1, i - 1));
    } else if (e.key === 'Enter') {
      if (activeSuggestionIdx >= 0 && selectableList[activeSuggestionIdx]) {
        e.preventDefault();
        applySuggestion(selectableList[activeSuggestionIdx]);
      } else if (localQuery.trim()) {
        recordSearchTerm(localQuery);
        setDropdownOpen(false);
      }
    } else if (e.key === 'Escape') {
      setDropdownOpen(false);
    }
  };

  const selectedSalaryIndex = useMemo(() => {
    const idx = SALARY_PRESETS.findIndex(
      (p) => p.min === filters.salaryMinLpa && p.max === filters.salaryMaxLpa
    );
    return idx >= 0 ? idx : 0;
  }, [filters.salaryMinLpa, filters.salaryMaxLpa]);

  const handleSaveAlert = () => {
    const label =
      [filters.query || 'All Roles', filters.location || 'Pan-India'].join(' • ');
    addSavedSearch({
      name: label,
      query: filters.query,
      location: filters.location || 'Remote / India',
      minSalaryLpa: filters.salaryMinLpa,
      frequency: 'Daily',
      active: true,
    });
  };

  return (
    <section className="bg-[#151515] text-white pb-6 pt-3 border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Horizontal 5-Control Search Bar */}
        <div
          ref={containerRef}
          className="relative bg-[#202020] border border-white/12 rounded-2xl lg:rounded-full p-2 lg:p-1.5 shadow-lg transition-all focus-within:border-[#8CCFF0]/60"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 items-center gap-1 lg:gap-0">
            {/* 1. Job Title / Keywords */}
            <div className="lg:col-span-4 relative flex items-center px-3 py-2 lg:border-r lg:border-white/12">
              <Search className="w-4 h-4 text-[#8CCFF0] shrink-0 mr-2.5" />
              <input
                type="text"
                value={localQuery}
                onFocus={() => setDropdownOpen(true)}
                onChange={(e) => {
                  setLocalQuery(e.target.value);
                  setDropdownOpen(true);
                  setActiveSuggestionIdx(-1);
                }}
                onKeyDown={handleKeyDown}
                placeholder="Job title, skill, or company..."
                aria-label="Job title, keywords, or company"
                aria-autocomplete="list"
                aria-expanded={dropdownOpen}
                className="w-full bg-transparent text-sm text-white placeholder:text-white/45 outline-none"
              />
              {isSearching && (
                <Loader2 className="w-3.5 h-3.5 text-[#8CCFF0] animate-spin mr-1.5 shrink-0" />
              )}
              {localQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setLocalQuery('');
                    setFilters((prev) => ({ ...prev, query: '' }));
                  }}
                  aria-label="Clear search query"
                  className="p-1 rounded-full text-white/55 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}

              {/* Autocomplete & Recent/Popular Dropdown */}
              {dropdownOpen && (
                <div
                  role="listbox"
                  className="animate-kc-fade absolute left-0 right-0 top-[calc(100%+10px)] bg-white text-[#151515] rounded-2xl border border-[#E5E5E2] shadow-2xl p-3 z-50"
                >
                  {localQuery.trim() ? (
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#777777] px-2 mb-1.5 flex items-center gap-1.5">
                        <Sparkles className="w-3 h-3 text-[#30406B]" />
                        Suggestions for “{localQuery.trim()}”
                      </div>
                      {suggestions.length > 0 ? (
                        suggestions.map((item, idx) => (
                          <button
                            key={item}
                            type="button"
                            role="option"
                            aria-selected={activeSuggestionIdx === idx}
                            onClick={() => applySuggestion(item)}
                            className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium flex items-center justify-between transition-colors ${
                              activeSuggestionIdx === idx
                                ? 'bg-[#E2F2FC] text-[#151515]'
                                : 'hover:bg-[#F8F8F6]'
                            }`}
                          >
                            <span>{item}</span>
                            <span className="text-[10.5px] text-[#777777]">Search</span>
                          </button>
                        ))
                      ) : (
                        <div className="px-3 py-2 text-xs text-[#777777]">
                          Press Enter to search across all 315+ roles
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {recentSearches.length > 0 && (
                        <div>
                          <div className="text-[11px] font-semibold uppercase tracking-wider text-[#777777] px-2 mb-1.5 flex items-center gap-1.5">
                            <Clock className="w-3 h-3" /> Recent Searches
                          </div>
                          <div className="flex flex-wrap gap-1.5 px-1">
                            {recentSearches.map((term) => (
                              <button
                                key={term}
                                type="button"
                                onClick={() => applySuggestion(term)}
                                className="px-2.5 py-1 rounded-full bg-[#F1F1EF] hover:bg-[#E2F2FC] text-xs font-medium text-[#151515] transition-colors"
                              >
                                {term}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#777777] px-2 mb-1.5 flex items-center gap-1.5">
                          <TrendingUp className="w-3 h-3 text-[#F1843B]" /> Popular Searches
                        </div>
                        <div className="space-y-0.5">
                          {POPULAR_SEARCHES.map((term) => (
                            <button
                              key={term}
                              type="button"
                              onClick={() => applySuggestion(term)}
                              className="w-full text-left px-3 py-1.5 rounded-xl text-xs font-medium hover:bg-[#F8F8F6] flex items-center justify-between"
                            >
                              <span>{term}</span>
                              <span className="text-[10.5px] text-[#30406B] font-semibold">Popular</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* 2. Work Location */}
            <div className="lg:col-span-2 flex items-center px-3 py-2 lg:border-r lg:border-white/12">
              <MapPin className="w-4 h-4 text-white/55 shrink-0 mr-2" />
              <select
                aria-label="Work Location"
                value={filters.location}
                onChange={(e) => setFilters((prev) => ({ ...prev, location: e.target.value }))}
                className="w-full bg-transparent text-xs sm:text-[13px] text-white outline-none cursor-pointer [&>option]:text-[#151515]"
              >
                <option value="">Work Location</option>
                <option value="Remote">Remote Only</option>
                {INDIAN_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            {/* 3. Experience Level */}
            <div className="lg:col-span-2 flex items-center px-3 py-2 lg:border-r lg:border-white/12">
              <UserCheck className="w-4 h-4 text-white/55 shrink-0 mr-2" />
              <select
                aria-label="Experience Level"
                value={filters.experienceLevels[0] ?? ''}
                onChange={(e) => {
                  const v = e.target.value as ExperienceLevel | '';
                  setFilters((prev) => ({ ...prev, experienceLevels: v ? [v] : [] }));
                }}
                className="w-full bg-transparent text-xs sm:text-[13px] text-white outline-none cursor-pointer [&>option]:text-[#151515]"
              >
                <option value="">Experience</option>
                {EXP_LEVELS.filter(Boolean).map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>

            {/* 4. Employment Type */}
            <div className="lg:col-span-2 flex items-center px-3 py-2 lg:border-r lg:border-white/12">
              <Briefcase className="w-4 h-4 text-white/55 shrink-0 mr-2" />
              <select
                aria-label="Employment Type"
                value={filters.employmentTypes[0] ?? ''}
                onChange={(e) => {
                  const v = e.target.value as EmploymentType | '';
                  setFilters((prev) => ({ ...prev, employmentTypes: v ? [v] : [] }));
                }}
                className="w-full bg-transparent text-xs sm:text-[13px] text-white outline-none cursor-pointer [&>option]:text-[#151515]"
              >
                <option value="">Job Type</option>
                {EMP_TYPES.filter(Boolean).map((et) => (
                  <option key={et} value={et}>
                    {et}
                  </option>
                ))}
              </select>
            </div>

            {/* 5. Salary Range */}
            <div className="lg:col-span-2 flex items-center px-3 py-2">
              <IndianRupee className="w-4 h-4 text-[#F1843B] shrink-0 mr-1.5" />
              <select
                aria-label="Salary Range"
                value={selectedSalaryIndex}
                onChange={(e) => {
                  const preset = SALARY_PRESETS[Number(e.target.value)] ?? SALARY_PRESETS[0];
                  setFilters((prev) => ({
                    ...prev,
                    salaryMinLpa: preset.min,
                    salaryMaxLpa: preset.max,
                  }));
                }}
                className="w-full bg-transparent text-xs sm:text-[13px] text-white outline-none cursor-pointer [&>option]:text-[#151515]"
              >
                {SALARY_PRESETS.map((p, idx) => (
                  <option key={p.label} value={idx}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Quick Search Chips + Create Alert */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-white/55 mr-1 font-medium">Trending:</span>
            {POPULAR_SEARCHES.map((term) => {
              const active = filters.query.toLowerCase() === term.toLowerCase();
              return (
                <button
                  key={term}
                  type="button"
                  onClick={() => {
                    if (active) {
                      applySuggestion('');
                      setLocalQuery('');
                      setFilters((p) => ({ ...p, query: '' }));
                    } else {
                      applySuggestion(term);
                    }
                  }}
                  className={`px-3 py-1 rounded-full border text-[11.5px] font-medium transition-colors ${
                    active
                      ? 'bg-[#F1843B] border-[#F1843B] text-white'
                      : 'bg-white/6 border-white/12 text-white/80 hover:bg-white/12 hover:text-white'
                  }`}
                >
                  {term}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => {
              handleSaveAlert();
              showToast('Search alert saved to Career Resources > Alerts', 'success');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 hover:bg-[#30406B] text-white/90 text-[11.5px] font-semibold border border-white/12 transition-colors"
          >
            <BellPlus className="w-3.5 h-3.5 text-[#8CCFF0]" />
            Save Search Alert
          </button>
        </div>
      </div>
    </section>
  );
};
