import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, RotateCcw, Sparkles } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import {
  ALL_INDUSTRIES,
  INDIAN_LOCATIONS,
  JOB_CATEGORIES,
  POPULAR_SKILLS,
} from '../../data/jobs';
import { countActiveFilters } from '../../utils/matching';
import { SidebarPromoIllustration } from '../brand/Illustrations';
import type {
  CompanySize,
  EducationLevel,
  EmploymentType,
  ExperienceLevel,
  JobCategory,
  SearchFilters,
  WorkMode,
  WorkingSchedule,
} from '../../types';

interface AccordionProps {
  title: string;
  count?: number;
  defaultOpen?: boolean;
  children: React.ReactNode;
}

const FilterGroup: React.FC<AccordionProps> = ({
  title,
  count = 0,
  defaultOpen = false,
  children,
}) => {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-[#E5E5E2] py-3.5 last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="w-full flex items-center justify-between text-left group"
      >
        <span className="text-[13px] font-semibold text-[#151515] group-hover:text-[#30406B] transition-colors flex items-center gap-2">
          {title}
          {count > 0 && (
            <span className="px-1.5 py-0.5 rounded-full bg-[#F1843B] text-white text-[10px] font-bold leading-none">
              {count}
            </span>
          )}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#777777] transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && <div className="mt-3 space-y-2 animate-kc-fade">{children}</div>}
    </div>
  );
};

interface CheckboxOptionProps {
  label: string;
  checked: boolean;
  badge?: number;
  onChange: () => void;
}

const CheckboxOption: React.FC<CheckboxOptionProps> = ({
  label,
  checked,
  badge,
  onChange,
}) => (
  <label className="flex items-center justify-between gap-2 cursor-pointer text-xs text-[#151515]/85 hover:text-[#151515] py-0.5 select-none">
    <span className="flex items-center gap-2.5 min-w-0">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-4 h-4 rounded border-[#E5E5E2] accent-[#151515] cursor-pointer shrink-0"
      />
      <span className={`truncate ${checked ? 'font-semibold text-[#151515]' : ''}`}>{label}</span>
    </span>
    {badge !== undefined && (
      <span className="text-[11px] text-[#777777] tabular-nums">{badge}</span>
    )}
  </label>
);

const SCHEDULES: WorkingSchedule[] = ['Full day', 'Flexible hours', 'Shift work', 'Project-based'];
const EMP_TYPES: EmploymentType[] = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance'];
const EXP_LEVELS: ExperienceLevel[] = ['Fresher', 'Junior', 'Mid-Level', 'Senior', 'Lead'];
const WORK_MODES: WorkMode[] = ['Remote', 'Hybrid', 'On-site'];
const EDUCATIONS: EducationLevel[] = [
  'Any Graduate',
  'B.Tech / B.E.',
  'MCA / M.Tech',
  'MBA / PGDM',
  'Design / Arts Degree',
  'PhD / Research',
];
const COMPANY_SIZES: CompanySize[] = [
  'Startup (1-50)',
  'Growth (51-250)',
  'Mid-Market (251-1000)',
  'Enterprise (1000+)',
];

function toggleArrayItem<K extends keyof SearchFilters>(
  setFilters: React.Dispatch<React.SetStateAction<SearchFilters>>,
  key: K,
  value: SearchFilters[K] extends Array<infer U> ? U : never
) {
  setFilters((prev) => {
    const arr = prev[key] as unknown[];
    const exists = arr.includes(value);
    return {
      ...prev,
      [key]: exists ? arr.filter((x) => x !== value) : [...arr, value],
    };
  });
}

export const FilterSidebar: React.FC<{ onAppliedMobile?: () => void }> = ({
  onAppliedMobile,
}) => {
  const { filters, setFilters, resetFilters, jobs } = usePortal();
  const [categorySearch, setCategorySearch] = useState('');
  const activeCount = countActiveFilters(filters);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const j of jobs) {
      map[j.category] = (map[j.category] ?? 0) + 1;
    }
    return map;
  }, [jobs]);

  const filteredCategories = useMemo(() => {
    const q = categorySearch.trim().toLowerCase();
    return q
      ? JOB_CATEGORIES.filter((c) => c.toLowerCase().includes(q))
      : JOB_CATEGORIES;
  }, [categorySearch]);

  return (
    <aside className="space-y-4" aria-label="Job filters">
      {/* Premium Dark Promo Card */}
      <div className="bg-[#151515] text-white rounded-[22px] p-5 border border-white/10 shadow-sm overflow-hidden">
        <SidebarPromoIllustration />
        <div className="mt-3 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-[#8CCFF0] text-[10.5px] font-semibold">
            <Sparkles className="w-3 h-3 text-[#F1843B]" />
            Career Accelerator
          </div>
          <h2 className="font-display text-lg font-bold leading-snug">
            Find Your People. Build Your Future.
          </h2>
          <p className="text-xs text-white/70 leading-relaxed">
            Compare deterministic skill overlap across 315+ roles or build a crisp ATS-ready resume.
          </p>
          <div className="pt-2 flex flex-wrap gap-2">
            <Link
              to="/resources?tab=resume"
              onClick={onAppliedMobile}
              className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-[#8CCFF0] text-[#151515] text-xs font-bold hover:bg-white transition-colors"
            >
              Build Resume
            </Link>
            <Link
              to="/resources?tab=skills"
              onClick={onAppliedMobile}
              className="inline-flex items-center justify-center px-3.5 py-2 rounded-full bg-white/10 text-white text-xs font-semibold hover:bg-white/20 transition-colors"
            >
              Skill Gap
            </Link>
          </div>
        </div>
      </div>

      {/* Filters Accordion Box */}
      <div className="bg-white rounded-[22px] border border-[#E5E5E2] p-5">
        <div className="flex items-center justify-between pb-3 border-b border-[#E5E5E2]">
          <div className="flex items-center gap-2">
            <h2 className="font-display text-base font-bold text-[#151515]">Filters</h2>
            {activeCount > 0 && (
              <span className="px-2 py-0.5 rounded-full bg-[#151515] text-white text-[11px] font-bold">
                {activeCount}
              </span>
            )}
          </div>
          {activeCount > 0 && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#30406B] hover:text-[#F1843B] transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              Clear all
            </button>
          )}
        </div>

        {/* 1. Working Schedule */}
        <FilterGroup
          title="Working Schedule"
          count={filters.workingSchedules.length}
          defaultOpen
        >
          {SCHEDULES.map((sch) => (
            <CheckboxOption
              key={sch}
              label={sch}
              checked={filters.workingSchedules.includes(sch)}
              onChange={() => toggleArrayItem(setFilters, 'workingSchedules', sch)}
            />
          ))}
        </FilterGroup>

        {/* 2. Employment Type */}
        <FilterGroup
          title="Employment Type"
          count={filters.employmentTypes.length}
          defaultOpen
        >
          {EMP_TYPES.map((type) => (
            <CheckboxOption
              key={type}
              label={type}
              checked={filters.employmentTypes.includes(type)}
              onChange={() => toggleArrayItem(setFilters, 'employmentTypes', type)}
            />
          ))}
        </FilterGroup>

        {/* 3. Work Mode */}
        <FilterGroup title="Work Mode" count={filters.workModes.length} defaultOpen>
          {WORK_MODES.map((mode) => (
            <CheckboxOption
              key={mode}
              label={mode}
              checked={filters.workModes.includes(mode)}
              onChange={() => toggleArrayItem(setFilters, 'workModes', mode)}
            />
          ))}
        </FilterGroup>

        {/* 4. Experience Level */}
        <FilterGroup
          title="Experience Level"
          count={filters.experienceLevels.length}
          defaultOpen
        >
          {EXP_LEVELS.map((lvl) => (
            <CheckboxOption
              key={lvl}
              label={lvl}
              checked={filters.experienceLevels.includes(lvl)}
              onChange={() => toggleArrayItem(setFilters, 'experienceLevels', lvl)}
            />
          ))}
        </FilterGroup>

        {/* 5. Salary Range */}
        <FilterGroup
          title="Salary Range (INR LPA)"
          count={filters.salaryMinLpa > 0 || filters.salaryMaxLpa < 70 ? 1 : 0}
          defaultOpen
        >
          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between text-xs font-semibold tabular-nums">
              <span className="px-2.5 py-1 rounded-lg bg-[#F8F8F6] border border-[#E5E5E2]">
                Min: ₹{filters.salaryMinLpa}L
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[#F8F8F6] border border-[#E5E5E2]">
                Max: ₹{filters.salaryMaxLpa}L
              </span>
            </div>
            <div>
              <label className="block text-[11px] text-[#777777] mb-1">Minimum LPA</label>
              <input
                type="range"
                min={0}
                max={60}
                step={2}
                value={filters.salaryMinLpa}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setFilters((p) => ({
                    ...p,
                    salaryMinLpa: val,
                    salaryMaxLpa: Math.max(val + 2, p.salaryMaxLpa),
                  }));
                }}
                className="w-full kc-range"
              />
            </div>
            <div>
              <label className="block text-[11px] text-[#777777] mb-1">Maximum LPA</label>
              <input
                type="range"
                min={4}
                max={70}
                step={2}
                value={filters.salaryMaxLpa}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setFilters((p) => ({
                    ...p,
                    salaryMaxLpa: val,
                    salaryMinLpa: Math.min(p.salaryMinLpa, val - 2),
                  }));
                }}
                className="w-full kc-range"
              />
            </div>
          </div>
        </FilterGroup>

        {/* 6. Location */}
        <FilterGroup title="Location" count={filters.location ? 1 : 0}>
          <select
            aria-label="Filter by location"
            value={filters.location}
            onChange={(e) => setFilters((p) => ({ ...p, location: e.target.value }))}
            className="w-full px-3 py-2 rounded-xl border border-[#E5E5E2] bg-[#F8F8F6] text-xs font-medium text-[#151515] outline-none"
          >
            <option value="">All Locations</option>
            {INDIAN_LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </FilterGroup>

        {/* 7. Job Category */}
        <FilterGroup title="Job Category" count={filters.categories.length}>
          <input
            type="text"
            value={categorySearch}
            onChange={(e) => setCategorySearch(e.target.value)}
            placeholder="Filter 26 categories..."
            className="w-full px-2.5 py-1.5 rounded-lg border border-[#E5E5E2] bg-[#F8F8F6] text-xs outline-none focus:border-[#30406B]"
          />
          <div className="max-h-52 overflow-y-auto pr-1 space-y-1">
            {filteredCategories.map((cat: JobCategory) => (
              <CheckboxOption
                key={cat}
                label={cat}
                badge={categoryCounts[cat] ?? 0}
                checked={filters.categories.includes(cat)}
                onChange={() => toggleArrayItem(setFilters, 'categories', cat)}
              />
            ))}
          </div>
        </FilterGroup>

        {/* 8. Industry */}
        <FilterGroup title="Industry" count={filters.industries.length}>
          {ALL_INDUSTRIES.map((ind) => (
            <CheckboxOption
              key={ind}
              label={ind}
              checked={filters.industries.includes(ind)}
              onChange={() => toggleArrayItem(setFilters, 'industries', ind)}
            />
          ))}
        </FilterGroup>

        {/* 9. Required Skills */}
        <FilterGroup title="Required Skills" count={filters.skills.length}>
          <div className="flex flex-wrap gap-1.5">
            {POPULAR_SKILLS.map((skill) => {
              const active = filters.skills.includes(skill);
              return (
                <button
                  key={skill}
                  type="button"
                  onClick={() => toggleArrayItem(setFilters, 'skills', skill)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                    active
                      ? 'bg-[#30406B] text-white border-[#30406B]'
                      : 'bg-[#F8F8F6] text-[#151515] border-[#E5E5E2] hover:border-[#30406B]'
                  }`}
                >
                  {skill}
                </button>
              );
            })}
          </div>
        </FilterGroup>

        {/* 10. Education */}
        <FilterGroup title="Education" count={filters.educations.length}>
          {EDUCATIONS.map((edu) => (
            <CheckboxOption
              key={edu}
              label={edu}
              checked={filters.educations.includes(edu)}
              onChange={() => toggleArrayItem(setFilters, 'educations', edu)}
            />
          ))}
        </FilterGroup>

        {/* 11. Company Size */}
        <FilterGroup title="Company Size" count={filters.companySizes.length}>
          {COMPANY_SIZES.map((sz) => (
            <CheckboxOption
              key={sz}
              label={sz}
              checked={filters.companySizes.includes(sz)}
              onChange={() => toggleArrayItem(setFilters, 'companySizes', sz)}
            />
          ))}
        </FilterGroup>

        {/* 12. Posted Date */}
        <FilterGroup title="Posted Date" count={filters.postedWithinDays ? 1 : 0}>
          {[
            { label: 'Last 24 hours', days: 1 },
            { label: 'Last 3 days', days: 3 },
            { label: 'Last 7 days', days: 7 },
            { label: 'Last 30 days', days: 30 },
            { label: 'All time', days: null },
          ].map((opt) => (
            <label
              key={opt.label}
              className="flex items-center gap-2.5 text-xs text-[#151515]/85 cursor-pointer py-0.5"
            >
              <input
                type="radio"
                name="postedDate"
                checked={filters.postedWithinDays === opt.days}
                onChange={() => setFilters((p) => ({ ...p, postedWithinDays: opt.days }))}
                className="accent-[#151515]"
              />
              <span>{opt.label}</span>
            </label>
          ))}
        </FilterGroup>
      </div>
    </aside>
  );
};
