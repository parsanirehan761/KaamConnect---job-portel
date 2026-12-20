import type { JobListing, SearchFilters, SortOption, UserProfile } from '../types';

export const DEFAULT_FILTERS: SearchFilters = {
  query: '',
  location: '',
  experienceLevels: [],
  employmentTypes: [],
  workingSchedules: [],
  workModes: [],
  categories: [],
  industries: [],
  skills: [],
  educations: [],
  companySizes: [],
  salaryMinLpa: 0,
  salaryMaxLpa: 70,
  postedWithinDays: null,
};

/**
 * Deterministic rule-based overlap score between a user's profile and a job listing.
 * Explicitly transparent — never mislabeled as live external AI.
 */
export function computeDeterministicMatch(
  job: JobListing,
  profile: UserProfile
): {
  score: number;
  matchedSkills: string[];
  missingSkills: string[];
  reasons: string[];
} {
  const userSkillsLower = new Set(profile.skills.map((s) => s.toLowerCase()));
  const matchedSkills: string[] = [];
  const missingSkills: string[] = [];

  for (const skill of job.skills) {
    const sl = skill.toLowerCase();
    const isHit =
      userSkillsLower.has(sl) ||
      profile.skills.some((us) => sl.includes(us.toLowerCase()) || us.toLowerCase().includes(sl));
    if (isHit) {
      matchedSkills.push(skill);
    } else {
      missingSkills.push(skill);
    }
  }

  const skillRatio = job.skills.length > 0 ? matchedSkills.length / job.skills.length : 0.4;
  let score = Math.round(skillRatio * 62);

  const reasons: string[] = [];
  if (matchedSkills.length > 0) {
    reasons.push(`${matchedSkills.length}/${job.skills.length} skill overlap (${matchedSkills.slice(0, 3).join(', ')})`);
  }

  // Experience alignment (up to 16 pts)
  const expOrder = ['Fresher', 'Junior', 'Mid-Level', 'Senior', 'Lead'];
  const diff = Math.abs(
    expOrder.indexOf(job.experienceLevel) - expOrder.indexOf(profile.experienceLevel)
  );
  if (diff === 0) {
    score += 16;
    reasons.push(`Exact ${job.experienceLevel} level alignment`);
  } else if (diff === 1) {
    score += 10;
  } else {
    score += 4;
  }

  // Location / Work Mode alignment (up to 12 pts)
  const userCity = profile.location.split(',')[0].trim().toLowerCase();
  if (
    job.workMode === 'Remote' ||
    (userCity && job.location.toLowerCase().includes(userCity))
  ) {
    score += 12;
    reasons.push(job.workMode === 'Remote' ? 'Remote-compatible role' : `Located in ${profile.location}`);
  } else if (profile.preferredWorkModes.includes(job.workMode)) {
    score += 8;
  }

  // Compensation alignment (up to 10 pts)
  if (job.salaryMaxLpa >= profile.expectedSalaryLpa) {
    score += 10;
    reasons.push('Meets expected CTC band');
  } else if (job.salaryMaxLpa >= profile.expectedSalaryLpa * 0.8) {
    score += 5;
  }

  return {
    score: Math.min(98, Math.max(22, score)),
    matchedSkills,
    missingSkills,
    reasons,
  };
}

export function filterAndSortJobs(
  jobs: JobListing[],
  filters: SearchFilters,
  sort: SortOption,
  profile: UserProfile,
  includeNonActive = false
): JobListing[] {
  const q = filters.query.trim().toLowerCase();
  const loc = filters.location.trim().toLowerCase();

  const filtered = jobs.filter((job) => {
    if (!includeNonActive && job.status !== 'Active') return false;

    if (q) {
      const haystack = `${job.title} ${job.companyName} ${job.category} ${job.industry} ${job.skills.join(' ')} ${job.location}`.toLowerCase();
      const terms = q.split(/\s+/).filter(Boolean);
      const matchesAllTerms = terms.every((t) => haystack.includes(t));
      if (!matchesAllTerms) return false;
    }

    if (loc) {
      if (loc === 'remote') {
        if (job.workMode !== 'Remote' && !job.location.toLowerCase().includes('remote')) {
          return false;
        }
      } else if (!job.location.toLowerCase().includes(loc.split(',')[0].trim())) {
        return false;
      }
    }

    if (
      filters.experienceLevels.length > 0 &&
      !filters.experienceLevels.includes(job.experienceLevel)
    ) {
      return false;
    }

    if (
      filters.employmentTypes.length > 0 &&
      !filters.employmentTypes.includes(job.employmentType)
    ) {
      return false;
    }

    if (
      filters.workingSchedules.length > 0 &&
      !filters.workingSchedules.includes(job.workingSchedule)
    ) {
      return false;
    }

    if (
      filters.workModes.length > 0 &&
      !filters.workModes.includes(job.workMode)
    ) {
      return false;
    }

    if (
      filters.categories.length > 0 &&
      !filters.categories.includes(job.category)
    ) {
      return false;
    }

    if (
      filters.industries.length > 0 &&
      !filters.industries.includes(job.industry)
    ) {
      return false;
    }

    if (filters.skills.length > 0) {
      const jobSkillsLower = job.skills.map((s) => s.toLowerCase());
      const hasAny = filters.skills.some((fs) =>
        jobSkillsLower.some((js) => js.includes(fs.toLowerCase()) || fs.toLowerCase().includes(js))
      );
      if (!hasAny) return false;
    }

    if (
      filters.educations.length > 0 &&
      !filters.educations.includes(job.education)
    ) {
      return false;
    }

    if (
      filters.companySizes.length > 0 &&
      !filters.companySizes.includes(job.companySize)
    ) {
      return false;
    }

    if (job.salaryMaxLpa < filters.salaryMinLpa || job.salaryMinLpa > filters.salaryMaxLpa) {
      return false;
    }

    if (
      filters.postedWithinDays !== null &&
      job.postedDaysAgo > filters.postedWithinDays
    ) {
      return false;
    }

    return true;
  });

  const sorted = [...filtered];
  if (sort === 'newest') {
    sorted.sort((a, b) => a.postedDaysAgo - b.postedDaysAgo);
  } else if (sort === 'salary-desc') {
    sorted.sort((a, b) => b.salaryMaxLpa - a.salaryMaxLpa || b.salaryMinLpa - a.salaryMinLpa);
  } else if (sort === 'salary-asc') {
    sorted.sort((a, b) => a.salaryMinLpa - b.salaryMinLpa || a.salaryMaxLpa - b.salaryMaxLpa);
  } else if (sort === 'deadline') {
    sorted.sort((a, b) => a.deadline.localeCompare(b.deadline));
  } else {
    // Relevance: combine deterministic match score + featured boost + freshness
    const scoreCache = new Map<string, number>();
    for (const j of sorted) {
      const m = computeDeterministicMatch(j, profile).score;
      scoreCache.set(j.id, m + (j.featured ? 6 : 0) - j.postedDaysAgo * 0.25);
    }
    sorted.sort((a, b) => (scoreCache.get(b.id) ?? 0) - (scoreCache.get(a.id) ?? 0));
  }

  return sorted;
}

export function countActiveFilters(filters: SearchFilters): number {
  let count = 0;
  if (filters.query.trim()) count++;
  if (filters.location.trim()) count++;
  count += filters.experienceLevels.length;
  count += filters.employmentTypes.length;
  count += filters.workingSchedules.length;
  count += filters.workModes.length;
  count += filters.categories.length;
  count += filters.industries.length;
  count += filters.skills.length;
  count += filters.educations.length;
  count += filters.companySizes.length;
  if (filters.salaryMinLpa > 0 || filters.salaryMaxLpa < 70) count++;
  if (filters.postedWithinDays !== null) count++;
  return count;
}
