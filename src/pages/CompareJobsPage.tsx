import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, GitCompareArrows, Plus, X } from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { CompanyMark } from '../components/brand/KaamConnectLogo';
import { computeDeterministicMatch } from '../utils/matching';

export const CompareJobsPage: React.FC = () => {
  const {
    jobs,
    compareJobIds,
    toggleCompareJob,
    clearCompareJobs,
    companyById,
    currentUser,
  } = usePortal();

  const selectedJobs = compareJobIds
    .map((id) => jobs.find((j) => j.id === id))
    .filter((j): j is NonNullable<typeof j> => Boolean(j));

  const availableToAdd = jobs.filter((j) => !compareJobIds.includes(j.id)).slice(0, 30);

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-kc-fade">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#777777] hover:text-[#151515] mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Find Jobs
          </Link>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#151515] flex items-center gap-2.5">
            <GitCompareArrows className="w-7 h-7 text-[#30406B]" />
            Side-by-Side Job Comparison
          </h1>
          <p className="text-xs sm:text-sm text-[#777777] mt-1">
            Compare up to 3 roles across compensation, work mode, deterministic skill overlap, and
            benefits.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {selectedJobs.length < 3 && (
            <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-[#E5E5E2] text-xs font-semibold">
              <Plus className="w-3.5 h-3.5 text-[#30406B]" />
              <select
                aria-label="Add job to comparison"
                value=""
                onChange={(e) => {
                  if (e.target.value) toggleCompareJob(e.target.value);
                }}
                className="bg-transparent outline-none max-w-[200px]"
              >
                <option value="">Add role to compare...</option>
                {availableToAdd.map((j) => (
                  <option key={j.id} value={j.id}>
                    {j.title} — {j.companyName}
                  </option>
                ))}
              </select>
            </label>
          )}
          {selectedJobs.length > 0 && (
            <button
              type="button"
              onClick={clearCompareJobs}
              className="px-4 py-2 rounded-full border border-[#E5E5E2] bg-white text-xs font-semibold hover:border-[#151515]"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {selectedJobs.length === 0 ? (
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-12 text-center">
          <GitCompareArrows className="w-10 h-10 text-[#30406B] mx-auto mb-3" />
          <h2 className="font-display text-xl font-bold text-[#151515]">
            No roles selected for comparison yet
          </h2>
          <p className="text-sm text-[#777777] max-w-md mx-auto mt-1.5">
            Click the compare icon on any job card or use the dropdown above to compare up to 3
            openings side by side.
          </p>
          <Link
            to="/"
            className="inline-flex items-center mt-5 px-5 py-2.5 rounded-full bg-[#151515] text-white text-xs font-bold"
          >
            Browse Jobs
          </Link>
        </div>
      ) : (
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-[#E5E5E2] bg-[#F8F8F6]">
                <th className="p-5 text-xs font-bold uppercase tracking-wider text-[#777777] w-48">
                  Dimension
                </th>
                {selectedJobs.map((job) => {
                  const company = companyById[job.companyId];
                  return (
                    <th key={job.id} className="p-5 align-top min-w-[230px]">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          {company && (
                            <CompanyMark
                              name={company.name}
                              pattern={company.logoPattern}
                              primary={company.brandPrimary}
                              secondary={company.brandSecondary}
                              size={36}
                            />
                          )}
                          <div>
                            <div className="text-xs font-medium text-[#777777]">
                              {job.companyName}
                            </div>
                            <Link
                              to={`/jobs/${job.id}`}
                              className="font-display text-sm font-bold text-[#151515] hover:text-[#30406B]"
                            >
                              {job.title}
                            </Link>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleCompareJob(job.id, job.title)}
                          aria-label={`Remove ${job.title}`}
                          className="p-1 rounded-full hover:bg-[#E5E5E2]"
                        >
                          <X className="w-3.5 h-3.5 text-[#777777]" />
                        </button>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5E2] text-xs">
              <tr>
                <td className="p-4 font-semibold text-[#777777]">Compensation</td>
                {selectedJobs.map((j) => (
                  <td key={j.id} className="p-4 font-display text-sm font-bold text-[#151515] tabular-nums">
                    {j.salaryLabel}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[#777777]">Profile Fit (Deterministic)</td>
                {selectedJobs.map((j) => {
                  const m = computeDeterministicMatch(j, currentUser);
                  return (
                    <td key={j.id} className="p-4">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#E2F2FC] text-[#151515] font-bold tabular-nums">
                        {m.score}% Overlap
                      </span>
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[#777777]">Location &amp; Mode</td>
                {selectedJobs.map((j) => (
                  <td key={j.id} className="p-4 font-medium text-[#151515]">
                    {j.location} • {j.workMode}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[#777777]">Experience &amp; Type</td>
                {selectedJobs.map((j) => (
                  <td key={j.id} className="p-4 text-[#151515]">
                    {j.experienceLevel} ({j.experienceYears}) • {j.employmentType}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[#777777]">Company Size</td>
                {selectedJobs.map((j) => (
                  <td key={j.id} className="p-4 text-[#151515]">
                    {j.companySize}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[#777777] align-top">Skills Required</td>
                {selectedJobs.map((j) => {
                  const m = computeDeterministicMatch(j, currentUser);
                  return (
                    <td key={j.id} className="p-4 align-top">
                      <div className="flex flex-wrap gap-1.5">
                        {j.skills.map((s) => (
                          <span
                            key={s}
                            className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                              m.matchedSkills.includes(s)
                                ? 'bg-[#CFF1E8] text-[#151515]'
                                : 'bg-[#F1F1EF] text-[#777777]'
                            }`}
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </td>
                  );
                })}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[#777777] align-top">Key Benefits</td>
                {selectedJobs.map((j) => (
                  <td key={j.id} className="p-4 align-top space-y-1">
                    {j.benefits.slice(0, 3).map((b) => (
                      <div key={b} className="flex items-start gap-1.5 text-[#151515]/85">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#30406B] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </div>
                    ))}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-[#777777]">Deadline</td>
                {selectedJobs.map((j) => (
                  <td key={j.id} className="p-4 font-medium text-[#151515] tabular-nums">
                    {j.deadline}
                  </td>
                ))}
              </tr>
              <tr className="bg-[#F8F8F6]">
                <td className="p-4 font-semibold text-[#777777]">Action</td>
                {selectedJobs.map((j) => (
                  <td key={j.id} className="p-4">
                    <Link
                      to={`/jobs/${j.id}`}
                      className="inline-flex px-4 py-2 rounded-full bg-[#151515] text-white font-bold hover:bg-[#30406B] transition-colors"
                    >
                      View &amp; Apply
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
