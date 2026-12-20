import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Bookmark,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  Flag,
  GitCompareArrows,
  GraduationCap,
  MapPin,
  MessageSquare,
  Share2,
  Sparkles,
  Users,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { CompanyMark } from '../components/brand/KaamConnectLogo';
import { CompanyCoverBanner } from '../components/brand/Illustrations';
import { Modal } from '../components/common/UIPrimitives';
import { JobCard } from '../components/discovery/JobCard';
import { computeDeterministicMatch } from '../utils/matching';

export const JobDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    allJobsIncludingInactive,
    jobs,
    companyById,
    currentUser,
    savedJobIds,
    toggleSaveJob,
    followedCompanyIds,
    toggleFollowCompany,
    compareJobIds,
    toggleCompareJob,
    applications,
    submitApplication,
    resumes,
    startConversation,
    submitReport,
    showToast,
  } = usePortal();

  const job = allJobsIncludingInactive.find((j) => j.id === id);
  const company = job ? companyById[job.companyId] : undefined;

  const [applyOpen, setApplyOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState('');

  // Application form state
  const primaryResume = resumes.find((r) => r.isPrimary) ?? resumes[0];
  const [selectedResume, setSelectedResume] = useState(
    primaryResume?.fileName ?? `${currentUser.name.replace(/\s+/g, '_')}_Resume.pdf`
  );
  const [customResumeFile, setCustomResumeFile] = useState('');
  const [coverNote, setCoverNote] = useState('');
  const [expectedCtc, setExpectedCtc] = useState(`₹${currentUser.expectedSalaryLpa} LPA`);
  const [noticePeriod, setNoticePeriod] = useState('30 Days');
  const [portfolioUrl, setPortfolioUrl] = useState('https://portfolio.example.dev');
  const [formError, setFormError] = useState('');

  const similarJobs = useMemo(() => {
    if (!job) return [];
    return jobs
      .filter((j) => j.id !== job.id && (j.category === job.category || j.industry === job.industry))
      .slice(0, 3);
  }, [job, jobs]);

  if (!job) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-[#151515]">Job listing not found</h1>
        <p className="text-sm text-[#777777] mt-2">
          This listing may have been closed or removed by the employer.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 mt-6 px-5 py-2.5 rounded-full bg-[#151515] text-white text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Find Jobs
        </Link>
      </div>
    );
  }

  const isSaved = savedJobIds.includes(job.id);
  const isFollowed = followedCompanyIds.includes(job.companyId);
  const isComparing = compareJobIds.includes(job.id);
  const existingApp = applications.find(
    (a) => a.jobId === job.id && a.applicantId === currentUser.id && a.stage !== 'Withdrawn'
  );
  const match = computeDeterministicMatch(job, currentUser);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Job link copied to clipboard', 'success');
    } catch {
      showToast('Share link ready: ' + shareUrl, 'info');
    }
  };

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    const resumeUsed = customResumeFile.trim() || selectedResume;
    if (!resumeUsed) {
      setFormError('Please select or attach a resume.');
      return;
    }
    if (coverNote.trim().length < 15) {
      setFormError('Please write a brief cover note (at least 15 characters) explaining your fit.');
      return;
    }
    if (
      portfolioUrl.trim() &&
      !/^https?:\/\/.+/i.test(portfolioUrl.trim())
    ) {
      setFormError('Portfolio/LinkedIn URL must start with http:// or https://');
      return;
    }

    submitApplication({
      job,
      resumeName: resumeUsed,
      coverNote: coverNote.trim(),
      expectedCtc: expectedCtc.trim() || 'Negotiable',
      noticePeriod,
      portfolioUrl: portfolioUrl.trim(),
    });
    setApplyOpen(false);
    setCoverNote('');
  };

  const handleMessageRecruiter = () => {
    startConversation(
      `${job.companyName} Talent Team`,
      'Recruiting Partner',
      job.companyName,
      `Hi team, I'm interested in the ${job.title} role (${job.location}) and wanted to connect regarding next steps.`,
      job.title
    );
    const dash =
      currentUser.role === 'recruiter'
        ? '/dashboard/recruiter/messages'
        : currentUser.role === 'admin'
          ? '/dashboard/admin/messages'
          : '/dashboard/seeker/messages';
    navigate(dash);
  };

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reportReason.trim().length < 8) return;
    submitReport({
      targetType: 'Job',
      targetId: job.id,
      targetTitle: `${job.title} — ${job.companyName}`,
      reason: reportReason.trim(),
      reportedBy: currentUser.name,
    });
    setReportReason('');
    setReportOpen(false);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 animate-kc-fade">
      {/* Breadcrumb */}
      <div className="flex items-center justify-between gap-4 mb-5">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#777777] hover:text-[#151515] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Recommended Jobs
        </Link>
        <span className="px-3 py-1 rounded-full bg-white border border-[#E5E5E2] text-[11px] font-semibold text-[#777777]">
          Demo Listing ID: {job.id}
        </span>
      </div>

      {/* Hero Header Card */}
      <div className="bg-white border border-[#E5E5E2] rounded-[26px] overflow-hidden shadow-xs">
        <div className="h-32 sm:h-40 w-full relative overflow-hidden">
          {company && <CompanyCoverBanner variant={company.coverVariant} seed={company.name} />}
          <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#151515]/85 text-white text-[11px] font-semibold">
            Illustrative Demo Vacancy
          </div>
        </div>

        <div className="px-6 sm:px-8 pb-6 pt-0">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 -mt-8 relative z-10">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4">
              {company && (
                <div className="p-1.5 rounded-2xl bg-white border border-[#E5E5E2] shadow-md inline-block w-fit">
                  <CompanyMark
                    name={company.name}
                    pattern={company.logoPattern}
                    primary={company.brandPrimary}
                    secondary={company.brandSecondary}
                    textColor={company.brandText}
                    size={64}
                  />
                </div>
              )}

              <div className="pt-1 sm:pb-1">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <Link
                    to={`/companies/${job.companyId}`}
                    className="font-bold text-[#30406B] hover:underline"
                  >
                    {job.companyName}
                  </Link>
                  <span className="text-[#777777]">•</span>
                  <span className="text-[#777777]">{job.industry}</span>
                  <span className="text-[#777777]">•</span>
                  <span className="text-[#777777]">{job.category}</span>
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#151515] mt-1">
                  {job.title}
                </h1>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              {existingApp ? (
                <Link
                  to="/dashboard/seeker/applications"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#CFF1E8] text-[#151515] text-xs font-bold border border-[#151515]/15"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  Applied ({existingApp.stage})
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setApplyOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#151515] text-white text-xs sm:text-sm font-bold hover:bg-[#30406B] transition-colors shadow-sm"
                >
                  Apply Now
                </button>
              )}

              <button
                type="button"
                onClick={() => toggleSaveJob(job.id, job.title)}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border text-xs font-bold transition-colors ${
                  isSaved
                    ? 'bg-[#F1843B] text-white border-[#F1843B]'
                    : 'bg-white text-[#151515] border-[#E5E5E2] hover:border-[#151515]'
                }`}
              >
                <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                {isSaved ? 'Saved' : 'Save Job'}
              </button>

              <button
                type="button"
                onClick={() => toggleCompareJob(job.id, job.title)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full border text-xs font-semibold transition-colors ${
                  isComparing
                    ? 'bg-[#30406B] text-white border-[#30406B]'
                    : 'bg-white text-[#151515] border-[#E5E5E2] hover:border-[#151515]'
                }`}
              >
                <GitCompareArrows className="w-3.5 h-3.5" />
                {isComparing ? 'Comparing' : 'Compare'}
              </button>

              <button
                type="button"
                onClick={handleShare}
                aria-label="Share job"
                className="p-2.5 rounded-full bg-white border border-[#E5E5E2] hover:border-[#151515] text-[#151515] transition-colors"
              >
                <Share2 className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setReportOpen(true)}
                aria-label="Report listing"
                title="Report or flag listing"
                className="p-2.5 rounded-full bg-white border border-[#E5E5E2] hover:border-red-400 text-[#777777] hover:text-red-600 transition-colors"
              >
                <Flag className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Key Metadata Strip */}
          <div className="mt-6 pt-5 border-t border-[#E5E5E2] grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            <div>
              <div className="text-[11px] text-[#777777] font-medium">Compensation</div>
              <div className="font-display text-sm sm:text-base font-bold text-[#151515] mt-0.5 tabular-nums">
                {job.salaryLabel}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#777777] font-medium">Location</div>
              <div className="text-xs sm:text-sm font-semibold text-[#151515] mt-0.5 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#30406B]" />
                {job.location}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#777777] font-medium">Work Mode &amp; Type</div>
              <div className="text-xs sm:text-sm font-semibold text-[#151515] mt-0.5 flex items-center gap-1">
                <Briefcase className="w-3.5 h-3.5 text-[#30406B]" />
                {job.workMode} • {job.employmentType}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#777777] font-medium">Experience</div>
              <div className="text-xs sm:text-sm font-semibold text-[#151515] mt-0.5 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#30406B]" />
                {job.experienceLevel} ({job.experienceYears})
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#777777] font-medium">Education</div>
              <div className="text-xs sm:text-sm font-semibold text-[#151515] mt-0.5 flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-[#30406B]" />
                {job.education}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#777777] font-medium">Deadline &amp; Activity</div>
              <div className="text-xs sm:text-sm font-semibold text-[#151515] mt-0.5 flex items-center gap-1 tabular-nums">
                <Calendar className="w-3.5 h-3.5 text-[#F1843B]" />
                {job.deadline} ({job.applicantsCount} applied)
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Two-Column */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Details Column */}
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 sm:p-7 space-y-6">
            <div>
              <h2 className="font-display text-lg font-bold text-[#151515] mb-2">Role Overview</h2>
              <p className="text-sm text-[#151515]/85 leading-relaxed">{job.description}</p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-[#151515] mb-3">
                Key Responsibilities
              </h2>
              <ul className="space-y-2.5">
                {job.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#151515]/85">
                    <span className="w-2 h-2 rounded-full bg-[#30406B] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-[#151515] mb-3">
                Qualifications &amp; Requirements
              </h2>
              <ul className="space-y-2.5">
                {job.qualifications.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#151515]/85">
                    <span className="w-2 h-2 rounded-full bg-[#F1843B] mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-[#151515] mb-3">
                Required Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill) => {
                  const matched = match.matchedSkills.includes(skill);
                  return (
                    <span
                      key={skill}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold border ${
                        matched
                          ? 'bg-[#CFF1E8] text-[#151515] border-[#151515]/15'
                          : 'bg-[#F8F8F6] text-[#151515] border-[#E5E5E2]'
                      }`}
                    >
                      {matched && <CheckCircle2 className="w-3.5 h-3.5 text-[#151515]" />}
                      {skill}
                    </span>
                  );
                })}
              </div>
              <p className="text-[11.5px] text-[#777777] mt-2">
                Green tags indicate direct overlap with skills listed in your active KaamConnect
                profile.
              </p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-[#151515] mb-3">
                Benefits &amp; Perks
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {job.benefits.map((b) => (
                  <div
                    key={b}
                    className="px-4 py-3 rounded-2xl bg-[#F8F8F6] border border-[#E5E5E2] text-xs font-medium text-[#151515] flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#30406B] shrink-0" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Right Sidebar: Deterministic Fit + Company Card */}
        <div className="space-y-6">
          {/* Transparent Rule-Based Match Panel */}
          <div className="bg-[#151515] text-white rounded-[24px] p-6 border border-white/10">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8CCFF0]">
                <Sparkles className="w-3.5 h-3.5 text-[#F1843B]" />
                Profile Fit Analysis
              </span>
              <span className="font-display text-2xl font-bold text-white tabular-nums">
                {match.score}%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/15 mt-3 overflow-hidden">
              <div
                className="h-full rounded-full bg-[#8CCFF0] transition-all duration-500"
                style={{ width: `${match.score}%` }}
              />
            </div>
            <p className="text-[11px] text-white/60 mt-2">
              Calculated deterministically from your profile skills, level, location, and CTC target.
            </p>
            <ul className="mt-4 space-y-2 text-xs text-white/85">
              {match.reasons.map((r) => (
                <li key={r} className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#CFF1E8] shrink-0" />
                  <span>{r}</span>
                </li>
              ))}
              {match.missingSkills.length > 0 && (
                <li className="text-[11.5px] text-[#F9DCC9] pt-1">
                  Skills to review: {match.missingSkills.join(', ')}
                </li>
              )}
            </ul>
            <Link
              to="/resources?tab=skills"
              className="mt-4 inline-flex items-center justify-center w-full py-2.5 rounded-full bg-white/12 hover:bg-white/20 text-xs font-bold text-white transition-colors"
            >
              Open Skill Gap Analyzer
            </Link>
          </div>

          {/* Company Information Card */}
          {company && (
            <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <CompanyMark
                    name={company.name}
                    pattern={company.logoPattern}
                    primary={company.brandPrimary}
                    secondary={company.brandSecondary}
                    textColor={company.brandText}
                    size={46}
                  />
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold text-[#151515] truncate">
                      {company.name}
                    </h3>
                    <p className="text-xs text-[#777777] truncate">{company.industry}</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#F9DCC9] text-[#151515] text-xs font-bold">
                  ★ {company.rating}
                </span>
              </div>

              <p className="text-xs text-[#151515]/80 leading-relaxed">{company.description}</p>

              <div className="space-y-1.5 text-xs text-[#777777]">
                <div className="flex items-center gap-2">
                  <Building2 className="w-3.5 h-3.5 text-[#30406B]" />
                  <span>HQ: {company.headquarters} • Est. {company.founded}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-3.5 h-3.5 text-[#30406B]" />
                  <span>{company.size}</span>
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => toggleFollowCompany(company.id, company.name)}
                  className={`w-full py-2.5 rounded-full text-xs font-bold border transition-colors ${
                    isFollowed
                      ? 'bg-[#151515] text-white border-[#151515]'
                      : 'bg-[#F8F8F6] text-[#151515] border-[#E5E5E2] hover:border-[#151515]'
                  }`}
                >
                  {isFollowed ? 'Following Company ✓' : 'Follow Company'}
                </button>
                <button
                  type="button"
                  onClick={handleMessageRecruiter}
                  className="w-full py-2.5 rounded-full bg-[#E2F2FC] text-[#151515] text-xs font-bold hover:bg-[#8CCFF0] transition-colors inline-flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  Message Talent Team
                </button>
                <Link
                  to={`/companies/${company.id}`}
                  className="text-center text-xs font-semibold text-[#30406B] hover:underline pt-1"
                >
                  Explore Company Profile &amp; Open Roles →
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Similar Jobs */}
      {similarJobs.length > 0 && (
        <section className="mt-12">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-xl font-bold text-[#151515]">Similar Demo Roles</h2>
            <Link to="/" className="text-xs font-semibold text-[#30406B] hover:underline">
              Browse all {jobs.length} roles →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {similarJobs.map((sj) => (
              <JobCard key={sj.id} job={sj} viewMode="grid" />
            ))}
          </div>
        </section>
      )}

      {/* Application Modal */}
      <Modal
        open={applyOpen}
        onClose={() => setApplyOpen(false)}
        title={`Apply for ${job.title}`}
        subtitle={`${job.companyName} • ${job.location} • ${job.salaryLabel}`}
      >
        <form onSubmit={handleApplySubmit} className="space-y-4" noValidate>
          <div>
            <label className="block text-xs font-semibold text-[#151515] mb-1">
              Select Saved Resume
            </label>
            <select
              value={selectedResume}
              onChange={(e) => setSelectedResume(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] bg-white text-sm outline-none focus:border-[#30406B]"
            >
              {resumes.map((r) => (
                <option key={r.id} value={r.fileName}>
                  {r.fileName} {r.isPrimary ? '(Primary)' : ''}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#151515] mb-1">
              Or Attach Another Resume File (PDF/DOCX)
            </label>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) setCustomResumeFile(file.name);
              }}
              className="w-full text-xs text-[#777777] file:mr-3 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#F1F1EF] file:text-[#151515] hover:file:bg-[#E5E5E2]"
            />
            {customResumeFile && (
              <p className="text-[11px] text-[#30406B] mt-1 font-medium">
                Selected file: {customResumeFile}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#151515] mb-1">
                Expected Compensation
              </label>
              <input
                type="text"
                value={expectedCtc}
                onChange={(e) => setExpectedCtc(e.target.value)}
                placeholder="e.g., ₹24 LPA"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm outline-none focus:border-[#30406B]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#151515] mb-1">
                Notice Period
              </label>
              <select
                value={noticePeriod}
                onChange={(e) => setNoticePeriod(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] bg-white text-sm outline-none focus:border-[#30406B]"
              >
                <option value="Immediate">Immediate</option>
                <option value="15 Days">15 Days</option>
                <option value="30 Days">30 Days</option>
                <option value="45 Days">45 Days</option>
                <option value="60 Days">60 Days</option>
                <option value="90 Days">90 Days</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#151515] mb-1">
              Portfolio / LinkedIn / GitHub URL
            </label>
            <input
              type="url"
              value={portfolioUrl}
              onChange={(e) => setPortfolioUrl(e.target.value)}
              placeholder="https://..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm outline-none focus:border-[#30406B]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#151515] mb-1">
              Why are you a strong fit for this role? *
            </label>
            <textarea
              rows={4}
              value={coverNote}
              onChange={(e) => setCoverNote(e.target.value)}
              placeholder="Share relevant projects, domain experience, or measurable outcomes..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm outline-none focus:border-[#30406B]"
            />
          </div>

          {formError && (
            <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
              {formError}
            </p>
          )}

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setApplyOpen(false)}
              className="px-4 py-2.5 rounded-full border border-[#E5E5E2] text-xs font-semibold text-[#151515]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-[#151515] text-white text-xs font-bold hover:bg-[#30406B] transition-colors"
            >
              Submit Application
            </button>
          </div>
        </form>
      </Modal>

      {/* Report Modal */}
      <Modal
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        title="Flag Demo Listing"
        subtitle="Send a moderation review request to KaamConnect Admin"
        maxWidthClass="max-w-md"
      >
        <form onSubmit={handleReportSubmit} className="space-y-4">
          <textarea
            rows={3}
            required
            value={reportReason}
            onChange={(e) => setReportReason(e.target.value)}
            placeholder="Describe the discrepancy (e.g., outdated salary range, unclear qualification)..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm outline-none focus:border-[#30406B]"
          />
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setReportOpen(false)}
              className="px-4 py-2 rounded-full border border-[#E5E5E2] text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-[#151515] text-white text-xs font-bold"
            >
              Submit Report
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
