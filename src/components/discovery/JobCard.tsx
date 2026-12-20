import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, CheckCircle2, GitCompareArrows, MapPin } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { CompanyMark } from '../brand/KaamConnectLogo';
import { computeDeterministicMatch } from '../../utils/matching';
import type { JobListing, PastelTheme } from '../../types';

const PASTEL_STYLES: Record<PastelTheme, string> = {
  peach: 'bg-[#F9DCC9]',
  mint: 'bg-[#CFF1E8]',
  lavender: 'bg-[#E5DDF7]',
  blue: 'bg-[#E2F2FC]',
  pink: 'bg-[#F7DFED]',
  gray: 'bg-[#F1F1EF]',
};

function formatShortDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

interface JobCardProps {
  job: JobListing;
  viewMode: 'grid' | 'list';
}

export const JobCard: React.FC<JobCardProps> = React.memo(({ job, viewMode }) => {
  const {
    companyById,
    savedJobIds,
    toggleSaveJob,
    compareJobIds,
    toggleCompareJob,
    applications,
    currentUser,
  } = usePortal();

  const [popping, setPopping] = useState(false);

  const company = companyById[job.companyId];
  const isSaved = savedJobIds.includes(job.id);
  const isComparing = compareJobIds.includes(job.id);
  const hasApplied = applications.some(
    (a) => a.jobId === job.id && a.applicantId === currentUser.id && a.stage !== 'Withdrawn'
  );
  const match =
    currentUser.role === 'seeker' ? computeDeterministicMatch(job, currentUser) : null;

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setPopping(true);
    window.setTimeout(() => setPopping(false), 320);
    toggleSaveJob(job.id, job.title);
  };

  if (viewMode === 'list') {
    return (
      <article className="group bg-white border border-[#E5E5E2] hover:border-[#151515]/30 rounded-2xl p-3 sm:p-4 transition-all duration-200 hover:shadow-md flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5 min-w-0 flex-1">
          {company && (
            <CompanyMark
              name={company.name}
              pattern={company.logoPattern}
              primary={company.brandPrimary}
              secondary={company.brandSecondary}
              textColor={company.brandText}
              size={48}
            />
          )}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#777777]">
              <span className="font-semibold text-[#151515]">{job.companyName}</span>
              <span>•</span>
              <span>{formatShortDate(job.postedDate)}</span>
              <span className="px-2 py-0.5 rounded-full bg-[#F1F1EF] text-[#777777] text-[10.5px] font-medium">
                Demo Listing
              </span>
              {hasApplied && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#CFF1E8] text-[#151515] text-[10.5px] font-bold">
                  <CheckCircle2 className="w-3 h-3" /> Applied
                </span>
              )}
            </div>

            <Link
              to={`/jobs/${job.id}`}
              className="block font-display text-base sm:text-lg font-bold text-[#151515] group-hover:text-[#30406B] transition-colors mt-0.5 truncate"
            >
              {job.title}
            </Link>

            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold text-[#151515] ${PASTEL_STYLES[job.pastel]}`}>
                {job.workMode}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#F8F8F6] border border-[#E5E5E2] text-[11px] font-medium text-[#151515]">
                {job.employmentType}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#F8F8F6] border border-[#E5E5E2] text-[11px] font-medium text-[#151515]">
                {job.experienceLevel} ({job.experienceYears})
              </span>
              {job.skills.slice(0, 3).map((sk) => (
                <span
                  key={sk}
                  className="px-2 py-0.5 rounded-full bg-[#F1F1EF] text-[11px] font-medium text-[#777777]"
                >
                  {sk}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between md:justify-end gap-4 pt-3 md:pt-0 border-t md:border-t-0 border-[#E5E5E2] shrink-0">
          <div className="md:text-right">
            <div className="font-display text-sm sm:text-base font-bold text-[#151515] tabular-nums">
              {job.salaryLabel}
            </div>
            <div className="text-xs text-[#777777] flex items-center md:justify-end gap-1 mt-0.5">
              <MapPin className="w-3 h-3" />
              {job.location}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleCompareJob(job.id, job.title)}
              aria-label="Compare job"
              title={isComparing ? 'Remove from comparison' : 'Compare job'}
              className={`p-2 rounded-full border transition-colors ${
                isComparing
                  ? 'bg-[#30406B] text-white border-[#30406B]'
                  : 'bg-white text-[#777777] border-[#E5E5E2] hover:border-[#151515] hover:text-[#151515]'
              }`}
            >
              <GitCompareArrows className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={handleBookmark}
              aria-label={isSaved ? 'Remove bookmark' : 'Bookmark job'}
              className={`p-2 rounded-full border transition-colors ${popping ? 'animate-kc-pop' : ''} ${
                isSaved
                  ? 'bg-[#F1843B] text-white border-[#F1843B]'
                  : 'bg-white text-[#151515] border-[#E5E5E2] hover:border-[#151515]'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
            </button>

            <Link
              to={`/jobs/${job.id}`}
              className="px-4 py-2 rounded-full bg-[#151515] text-white text-xs font-bold hover:bg-[#30406B] transition-colors"
            >
              Details
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group bg-white rounded-[22px] border border-[#E5E5E2] hover:border-[#151515]/30 p-2 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg flex flex-col justify-between h-full">
      {/* Upper Pastel Card Canvas */}
      <div
        className={`${PASTEL_STYLES[job.pastel]} rounded-[16px] p-4 flex flex-col justify-between flex-1`}
      >
        <div>
          {/* Top Row: Date Pill + Demo/Match + Bookmark */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-white text-[#151515] text-[11px] font-semibold shadow-2xs">
                {formatShortDate(job.postedDate)}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-white/65 text-[#151515]/70 text-[10px] font-semibold">
                Demo
              </span>
              {match && match.score >= 72 && (
                <span
                  title="Deterministic skill & profile overlap"
                  className="px-2 py-0.5 rounded-full bg-[#151515]/85 text-white text-[10px] font-semibold tabular-nums"
                >
                  {match.score}% Fit
                </span>
              )}
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  toggleCompareJob(job.id, job.title);
                }}
                aria-label="Compare job"
                title={isComparing ? 'Remove from comparison' : 'Compare job'}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                  isComparing
                    ? 'bg-[#30406B] text-white'
                    : 'bg-white/85 text-[#777777] hover:bg-white hover:text-[#151515]'
                }`}
              >
                <GitCompareArrows className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={handleBookmark}
                aria-label={isSaved ? 'Remove bookmark' : 'Save job'}
                className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                  popping ? 'animate-kc-pop' : ''
                } ${
                  isSaved
                    ? 'bg-[#F1843B] text-white shadow-xs'
                    : 'bg-white text-[#151515] hover:bg-[#151515] hover:text-white'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              </button>
            </div>
          </div>

          {/* Company + Job Title Row */}
          <div className="mt-4 flex items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <Link
                to={`/companies/${job.companyId}`}
                className="text-xs font-semibold text-[#151515]/80 hover:text-[#30406B] hover:underline truncate block"
              >
                {job.companyName}
              </Link>
              <Link
                to={`/jobs/${job.id}`}
                className="font-display text-[17px] leading-[1.28] font-bold text-[#151515] group-hover:text-[#30406B] transition-colors mt-1 line-clamp-2 block"
              >
                {job.title}
              </Link>
            </div>

            {company && (
              <Link to={`/companies/${company.id}`} className="shrink-0" tabIndex={-1}>
                <CompanyMark
                  name={company.name}
                  pattern={company.logoPattern}
                  primary={company.brandPrimary}
                  secondary={company.brandSecondary}
                  textColor={company.brandText}
                  size={44}
                />
              </Link>
            )}
          </div>
        </div>

        {/* Metadata & Skill Pills */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          <span className="px-2.5 py-1 rounded-full bg-white/75 border border-black/8 text-[11px] font-semibold text-[#151515]">
            {job.employmentType}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white/75 border border-black/8 text-[11px] font-semibold text-[#151515]">
            {job.workMode}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-white/75 border border-black/8 text-[11px] font-semibold text-[#151515]">
            {job.experienceLevel}
          </span>
          {job.skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="px-2.5 py-1 rounded-full bg-white/50 border border-black/6 text-[11px] font-medium text-[#151515]/85"
            >
              {skill}
            </span>
          ))}
          {job.skills.length > 3 && (
            <span className="px-2 py-1 rounded-full bg-white/40 text-[10.5px] font-semibold text-[#151515]/70">
              +{job.skills.length - 3}
            </span>
          )}
        </div>
      </div>

      {/* Crisp Pure White Bottom Footer */}
      <div className="px-3 pt-3 pb-2 flex items-center justify-between gap-2 bg-white">
        <div className="min-w-0">
          <div className="font-display text-[15px] font-bold text-[#151515] tabular-nums truncate">
            {job.salaryLabel}
          </div>
          <div className="text-xs text-[#777777] flex items-center gap-1 mt-0.5 truncate">
            <MapPin className="w-3 h-3 shrink-0" />
            <span className="truncate">{job.location}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {hasApplied && (
            <span
              title="Application submitted"
              className="px-2 py-1 rounded-full bg-[#CFF1E8] text-[#151515] text-[10.5px] font-bold"
            >
              Applied
            </span>
          )}
          <Link
            to={`/jobs/${job.id}`}
            className="px-4 py-2 rounded-full bg-[#151515] text-white text-xs font-bold hover:bg-[#30406B] transition-colors"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
});
