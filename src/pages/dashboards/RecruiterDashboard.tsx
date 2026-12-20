import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  BarChart3,
  Briefcase,
  Building2,
  Calendar,
  FilePlus2,
  Kanban,
  LayoutDashboard,
  MessageSquare,
  Plus,
  Settings,
  Users,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import {
  AccountSettingsPanel,
  DashboardShell,
  MessagesPanel,
  StatCard,
  type DashNavItem,
} from '../../components/dashboard/DashboardShell';
import { Modal } from '../../components/common/UIPrimitives';
import { INDIAN_LOCATIONS, JOB_CATEGORIES } from '../../data/jobs';
import type {
  ApplicationStage,
  EducationLevel,
  EmploymentType,
  ExperienceLevel,
  JobCategory,
  PastelTheme,
  WorkMode,
  WorkingSchedule,
} from '../../types';

const PIPELINE_STAGES: ApplicationStage[] = [
  'Submitted',
  'Under Review',
  'Shortlisted',
  'Interview Scheduled',
  'Offer Extended',
  'Hired',
];

export const RecruiterDashboard: React.FC = () => {
  const { tab = '' } = useParams<{ tab?: string }>();
  const navigate = useNavigate();
  const {
    currentUser,
    allJobsIncludingInactive,
    createJobPosting,
    updateJobListing,
    deleteJobListing,
    companyById,
    updateCompanyProfile,
    applications,
    updateApplicationStage,
    usersDirectory,
    interviews,
    scheduleInterview,
    startConversation,
    threads,
  } = usePortal();

  const recruiterCompany =
    companyById[currentUser.companyId ?? 'comp-pixelveda'] ??
    Object.values(companyById)[0];

  const myJobs = useMemo(
    () =>
      allJobsIncludingInactive.filter(
        (j) => j.companyId === recruiterCompany?.id || j.id.startsWith('kc-job-custom')
      ),
    [allJobsIncludingInactive, recruiterCompany?.id]
  );

  // Company profile form
  const [compForm, setCompForm] = useState({
    tagline: recruiterCompany?.tagline ?? '',
    description: recruiterCompany?.description ?? '',
    headquarters: recruiterCompany?.headquarters ?? '',
    website: recruiterCompany?.website ?? '',
  });

  // Post a Job form
  const [jobForm, setJobForm] = useState({
    title: '',
    category: 'Frontend Development' as JobCategory,
    location: 'Bengaluru, KA',
    workMode: 'Hybrid' as WorkMode,
    employmentType: 'Full-time' as EmploymentType,
    workingSchedule: 'Full day' as WorkingSchedule,
    experienceLevel: 'Senior' as ExperienceLevel,
    experienceYears: '4–7 yrs',
    education: 'B.Tech / B.E.' as EducationLevel,
    salaryMinLpa: 20,
    salaryMaxLpa: 32,
    skillsText: 'React, TypeScript, Tailwind CSS, GraphQL',
    description: '',
    responsibilitiesText:
      'Architect scalable product features\nCollaborate with design and backend teams\nMentor engineers via code reviews',
    qualificationsText:
      '4+ years building production web applications\nStrong TypeScript and testing fundamentals',
    benefitsText: 'Comprehensive family medical cover\nHybrid flexibility\nLearning stipend ₹60,000',
    deadline: '2027-01-31',
    pastel: 'mint' as PastelTheme,
  });
  const [postError, setPostError] = useState('');

  // Candidate directory search
  const [candSearch, setCandSearch] = useState('');

  // Schedule Interview modal
  const [ivModalOpen, setIvModalOpen] = useState(false);
  const [ivForm, setIvForm] = useState({
    applicationId: applications[0]?.id ?? '',
    dateTime: '2026-12-27T11:00',
    mode: 'Video Call' as 'Video Call' | 'On-site' | 'Phone Screen',
    round: 'Technical Architecture Round',
    interviewerName: currentUser.name,
    meetingLinkOrVenue: 'meet.kaamconnect.demo/room/tech-round',
    notes: 'Review system design & live collaboration.',
  });

  const navItems: DashNavItem[] = [
    { slug: '', label: 'Overview', Icon: LayoutDashboard },
    { slug: 'company', label: 'Company Profile', Icon: Building2 },
    { slug: 'post-job', label: 'Post a Job', Icon: FilePlus2 },
    { slug: 'jobs', label: 'Manage Jobs', Icon: Briefcase, badge: myJobs.length },
    { slug: 'applications', label: 'Applications', Icon: Users, badge: applications.length },
    { slug: 'candidates', label: 'Candidates', Icon: Users },
    { slug: 'pipeline', label: 'ATS Pipeline', Icon: Kanban },
    { slug: 'interviews', label: 'Interviews', Icon: Calendar, badge: interviews.length },
    { slug: 'analytics', label: 'Analytics', Icon: BarChart3 },
    {
      slug: 'messages',
      label: 'Messages',
      Icon: MessageSquare,
      badge: threads.reduce((a, b) => a + b.unreadCount, 0),
    },
    { slug: 'settings', label: 'Settings', Icon: Settings },
  ];

  const handlePublishJob = (e: React.FormEvent) => {
    e.preventDefault();
    setPostError('');
    if (jobForm.title.trim().length < 4) {
      setPostError('Please provide a clear job title (at least 4 characters).');
      return;
    }
    if (jobForm.description.trim().length < 20) {
      setPostError('Please write a meaningful role description (at least 20 characters).');
      return;
    }
    if (jobForm.salaryMaxLpa < jobForm.salaryMinLpa) {
      setPostError('Maximum salary cannot be lower than minimum salary.');
      return;
    }

    const created = createJobPosting({
      title: jobForm.title.trim(),
      companyId: recruiterCompany.id,
      companyName: recruiterCompany.name,
      category: jobForm.category,
      industry: recruiterCompany.industry,
      description: jobForm.description.trim(),
      responsibilities: jobForm.responsibilitiesText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      qualifications: jobForm.qualificationsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      benefits: jobForm.benefitsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      skills: jobForm.skillsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      location: jobForm.location,
      workMode: jobForm.workMode,
      employmentType: jobForm.employmentType,
      workingSchedule: jobForm.workingSchedule,
      experienceLevel: jobForm.experienceLevel,
      experienceYears: jobForm.experienceYears,
      education: jobForm.education,
      companySize: recruiterCompany.size,
      salaryMinLpa: Number(jobForm.salaryMinLpa),
      salaryMaxLpa: Number(jobForm.salaryMaxLpa),
      salaryLabel: `₹${jobForm.salaryMinLpa}L – ₹${jobForm.salaryMaxLpa}L /yr`,
      deadline: jobForm.deadline,
      pastel: jobForm.pastel,
      featured: true,
      status: 'Active',
    });

    navigate(`/jobs/${created.id}`);
  };

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const app = applications.find((a) => a.id === ivForm.applicationId);
    if (!app) return;
    scheduleInterview({
      applicationId: app.id,
      jobId: app.jobId,
      jobTitle: app.jobTitle,
      companyName: app.companyName,
      candidateName: app.applicantName,
      interviewerName: ivForm.interviewerName,
      dateTime: ivForm.dateTime,
      mode: ivForm.mode,
      meetingLinkOrVenue: ivForm.meetingLinkOrVenue,
      round: ivForm.round,
      status: 'Confirmed',
      notes: ivForm.notes,
    });
    setIvModalOpen(false);
  };

  const stageCounts = useMemo(() => {
    return PIPELINE_STAGES.map((st) => ({
      stage: st,
      count: applications.filter((a) => a.stage === st).length,
    }));
  }, [applications]);

  return (
    <DashboardShell
      requiredRole="recruiter"
      title="Recruiter & ATS Workspace"
      subtitle={`Hiring workspace for ${recruiterCompany?.name ?? 'Employer'} — post roles, move candidates through ATS stages, and schedule interviews`}
      basePath="/dashboard/recruiter"
      navItems={navItems}
      activeSlug={tab}
    >
      {/* 1. OVERVIEW */}
      {tab === '' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <StatCard
              label="Active Job Postings"
              value={myJobs.filter((j) => j.status === 'Active').length}
              hint={`${recruiterCompany?.name}`}
              pastel="blue"
            />
            <StatCard
              label="Total Applications"
              value={applications.length}
              hint="Synced across ATS stages"
              pastel="peach"
            />
            <StatCard
              label="Shortlisted & Interview"
              value={
                applications.filter(
                  (a) => a.stage === 'Shortlisted' || a.stage === 'Interview Scheduled'
                ).length
              }
              hint="Active pipeline"
              pastel="mint"
            />
            <StatCard
              label="Interviews Scheduled"
              value={interviews.length}
              hint="Upcoming rounds"
              pastel="lavender"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold">ATS Stage Funnel</h2>
                <Link
                  to="/dashboard/recruiter/pipeline"
                  className="text-xs font-bold text-[#30406B] hover:underline"
                >
                  Open Kanban →
                </Link>
              </div>
              <div className="space-y-3">
                {stageCounts.map((row) => (
                  <div key={row.stage} className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>{row.stage}</span>
                      <span className="tabular-nums">{row.count}</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-[#F1F1EF] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#30406B]"
                        style={{
                          width: `${Math.max(
                            8,
                            (row.count / Math.max(1, applications.length)) * 100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 flex flex-col justify-between">
              <div>
                <h2 className="font-display text-base font-bold mb-2">Quick Recruiter Actions</h2>
                <p className="text-xs text-[#777777] mb-4">
                  Publish a new job directly to the live Find Jobs catalog or invite shortlisted
                  candidates to interview.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Link
                  to="/dashboard/recruiter/post-job"
                  className="p-4 rounded-2xl bg-[#151515] text-white text-xs font-bold hover:bg-[#30406B] transition-colors flex items-center justify-between"
                >
                  <span>Post New Role</span>
                  <Plus className="w-4 h-4 text-[#8CCFF0]" />
                </Link>
                <button
                  type="button"
                  onClick={() => setIvModalOpen(true)}
                  className="p-4 rounded-2xl bg-[#E2F2FC] text-[#151515] text-xs font-bold hover:bg-[#8CCFF0] transition-colors flex items-center justify-between"
                >
                  <span>Schedule Interview</span>
                  <Calendar className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. COMPANY PROFILE */}
      {tab === 'company' && recruiterCompany && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateCompanyProfile(recruiterCompany.id, compForm);
          }}
          className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold">
              Edit {recruiterCompany.name} Profile
            </h2>
            <Link
              to={`/companies/${recruiterCompany.id}`}
              className="text-xs font-bold text-[#30406B] hover:underline"
            >
              Preview Public Page →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Tagline</label>
              <input
                type="text"
                value={compForm.tagline}
                onChange={(e) => setCompForm({ ...compForm, tagline: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Headquarters</label>
              <input
                type="text"
                value={compForm.headquarters}
                onChange={(e) => setCompForm({ ...compForm, headquarters: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Website</label>
              <input
                type="text"
                value={compForm.website}
                onChange={(e) => setCompForm({ ...compForm, website: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">Company Overview</label>
            <textarea
              rows={4}
              value={compForm.description}
              onChange={(e) => setCompForm({ ...compForm, description: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-full bg-[#151515] text-white text-xs font-bold hover:bg-[#30406B]"
          >
            Save Company Profile
          </button>
        </form>
      )}

      {/* 3. POST A JOB */}
      {tab === 'post-job' && (
        <form
          onSubmit={handlePublishJob}
          className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-5"
          noValidate
        >
          <div>
            <h2 className="font-display text-xl font-bold text-[#151515]">
              Publish New Opening ({recruiterCompany?.name})
            </h2>
            <p className="text-xs text-[#777777] mt-0.5">
              Newly published jobs immediately appear on Find Jobs and Manage Jobs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-semibold mb-1">Job Title *</label>
              <input
                type="text"
                value={jobForm.title}
                onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                placeholder="e.g., Principal React & Accessibility Engineer"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Category</label>
              <select
                value={jobForm.category}
                onChange={(e) => setJobForm({ ...jobForm, category: e.target.value as JobCategory })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm bg-white"
              >
                {JOB_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Location</label>
              <select
                value={jobForm.location}
                onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm bg-white"
              >
                {INDIAN_LOCATIONS.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Work Mode</label>
              <select
                value={jobForm.workMode}
                onChange={(e) => setJobForm({ ...jobForm, workMode: e.target.value as WorkMode })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm bg-white"
              >
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Employment Type</label>
              <select
                value={jobForm.employmentType}
                onChange={(e) =>
                  setJobForm({ ...jobForm, employmentType: e.target.value as EmploymentType })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm bg-white"
              >
                {(['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance'] as const).map(
                  (t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  )
                )}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Experience Level</label>
              <select
                value={jobForm.experienceLevel}
                onChange={(e) =>
                  setJobForm({ ...jobForm, experienceLevel: e.target.value as ExperienceLevel })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm bg-white"
              >
                {(['Fresher', 'Junior', 'Mid-Level', 'Senior', 'Lead'] as const).map((e) => (
                  <option key={e} value={e}>
                    {e}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Min Salary (INR LPA)</label>
              <input
                type="number"
                min={1}
                max={100}
                value={jobForm.salaryMinLpa}
                onChange={(e) =>
                  setJobForm({ ...jobForm, salaryMinLpa: Number(e.target.value) })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Max Salary (INR LPA)</label>
              <input
                type="number"
                min={1}
                max={120}
                value={jobForm.salaryMaxLpa}
                onChange={(e) =>
                  setJobForm({ ...jobForm, salaryMaxLpa: Number(e.target.value) })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Card Pastel Theme</label>
              <select
                value={jobForm.pastel}
                onChange={(e) => setJobForm({ ...jobForm, pastel: e.target.value as PastelTheme })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm bg-white"
              >
                <option value="peach">Soft Peach</option>
                <option value="mint">Mint Green</option>
                <option value="lavender">Lavender</option>
                <option value="blue">Light Blue</option>
                <option value="pink">Soft Pink</option>
                <option value="gray">Warm Gray</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold mb-1">
                Required Skills (comma-separated)
              </label>
              <input
                type="text"
                value={jobForm.skillsText}
                onChange={(e) => setJobForm({ ...jobForm, skillsText: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">Job Description *</label>
            <textarea
              rows={3}
              value={jobForm.description}
              onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
              placeholder="Describe team mission, product impact, and technical scope..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">
                Responsibilities (one per line)
              </label>
              <textarea
                rows={3}
                value={jobForm.responsibilitiesText}
                onChange={(e) => setJobForm({ ...jobForm, responsibilitiesText: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Qualifications (one per line)
              </label>
              <textarea
                rows={3}
                value={jobForm.qualificationsText}
                onChange={(e) => setJobForm({ ...jobForm, qualificationsText: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-xs"
              />
            </div>
          </div>

          {postError && (
            <p className="text-xs font-bold text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
              {postError}
            </p>
          )}

          <button
            type="submit"
            className="px-6 py-3 rounded-full bg-[#151515] text-white text-xs font-bold hover:bg-[#30406B]"
          >
            Publish Job Listing Live
          </button>
        </form>
      )}

      {/* 4. MANAGE JOBS */}
      {tab === 'jobs' && (
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold">Manage Openings ({myJobs.length})</h2>
            <Link
              to="/dashboard/recruiter/post-job"
              className="px-4 py-2 rounded-full bg-[#151515] text-white text-xs font-bold"
            >
              + Post Job
            </Link>
          </div>
          <div className="space-y-3">
            {myJobs.map((j) => (
              <div
                key={j.id}
                className="p-4 rounded-2xl bg-[#F8F8F6] border border-[#E5E5E2] flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <Link
                      to={`/jobs/${j.id}`}
                      className="font-display text-base font-bold text-[#151515] hover:text-[#30406B]"
                    >
                      {j.title}
                    </Link>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        j.status === 'Active'
                          ? 'bg-[#CFF1E8] text-[#151515]'
                          : 'bg-[#F1F1EF] text-[#777777]'
                      }`}
                    >
                      {j.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#777777] mt-1">
                    {j.location} • {j.salaryLabel} • {j.applicantsCount} applicants
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      updateJobListing(j.id, {
                        status: j.status === 'Active' ? 'Paused' : 'Active',
                      })
                    }
                    className="px-3.5 py-1.5 rounded-full bg-white border border-[#E5E5E2] text-xs font-semibold"
                  >
                    {j.status === 'Active' ? 'Pause' : 'Activate'}
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteJobListing(j.id)}
                    className="px-3.5 py-1.5 rounded-full border border-red-200 bg-white text-red-600 text-xs font-semibold"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. APPLICATIONS */}
      {tab === 'applications' && (
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4">
          <h2 className="font-display text-lg font-bold">
            Candidate Applications ({applications.length})
          </h2>
          <div className="space-y-3">
            {applications.map((app) => (
              <div
                key={app.id}
                className="p-4 rounded-2xl bg-[#F8F8F6] border border-[#E5E5E2] flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-display text-base font-bold text-[#151515]">
                      {app.applicantName}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#E2F2FC] text-[#151515] text-[11px] font-bold">
                      {app.matchScore}% Match
                    </span>
                    <span className="text-xs text-[#777777]">{app.expectedCtc} • Notice {app.noticePeriod}</span>
                  </div>
                  <div className="text-xs font-medium text-[#30406B]">
                    Applied for: {app.jobTitle} ({app.companyName})
                  </div>
                  <p className="text-xs text-[#777777]">{app.coverNote}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <select
                    aria-label={`Stage for ${app.applicantName}`}
                    value={app.stage}
                    onChange={(e) =>
                      updateApplicationStage(app.id, e.target.value as ApplicationStage)
                    }
                    className="px-3 py-2 rounded-full border border-[#E5E5E2] bg-white text-xs font-bold"
                  >
                    {[...PIPELINE_STAGES, 'Rejected', 'Withdrawn'].map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => {
                      setIvForm((p) => ({ ...p, applicationId: app.id }));
                      setIvModalOpen(true);
                    }}
                    className="px-3.5 py-2 rounded-full bg-[#151515] text-white text-xs font-bold"
                  >
                    Schedule Interview
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. CANDIDATES DIRECTORY */}
      {tab === 'candidates' && (
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-display text-lg font-bold">Talent Directory</h2>
            <input
              type="text"
              value={candSearch}
              onChange={(e) => setCandSearch(e.target.value)}
              placeholder="Search skills, name, or city..."
              className="px-4 py-2 rounded-full border border-[#E5E5E2] bg-[#F8F8F6] text-xs outline-none w-full sm:w-64"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {usersDirectory
              .filter((u) => u.role === 'seeker')
              .filter((u) =>
                `${u.name} ${u.headline} ${u.skills.join(' ')} ${u.location}`
                  .toLowerCase()
                  .includes(candSearch.trim().toLowerCase())
              )
              .map((cand) => (
                <div
                  key={cand.id}
                  className="p-5 rounded-2xl bg-[#F8F8F6] border border-[#E5E5E2] flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold">{cand.name}</h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#E5E5E2] text-[11px] font-bold">
                        {cand.yearsOfExperience} yrs • ₹{cand.expectedSalaryLpa}L
                      </span>
                    </div>
                    <p className="text-xs text-[#30406B] font-medium mt-0.5">{cand.headline}</p>
                    <p className="text-xs text-[#777777] mt-1">{cand.location}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {cand.skills.map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-0.5 rounded-full bg-white border border-[#E5E5E2] text-[11px] font-medium"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      startConversation(
                        cand.name,
                        cand.headline,
                        recruiterCompany.name,
                        `Hi ${cand.name}, your background looks like a great fit for openings at ${recruiterCompany.name}. Are you open to a quick chat?`
                      );
                      navigate('/dashboard/recruiter/messages');
                    }}
                    className="w-full py-2 rounded-full bg-[#151515] text-white text-xs font-bold hover:bg-[#30406B]"
                  >
                    Message Candidate
                  </button>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* 7. ATS KANBAN PIPELINE */}
      {tab === 'pipeline' && (
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-5 overflow-x-auto">
          <div className="mb-4">
            <h2 className="font-display text-lg font-bold">ATS Pipeline Board</h2>
            <p className="text-xs text-[#777777]">
              Move applicants across stages — status updates sync immediately to each Job Seeker’s
              dashboard.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-6 gap-3 min-w-[960px]">
            {PIPELINE_STAGES.map((stage) => {
              const items = applications.filter((a) => a.stage === stage);
              return (
                <div
                  key={stage}
                  className="rounded-2xl bg-[#F8F8F6] border border-[#E5E5E2] p-3 flex flex-col gap-2.5 min-h-[360px]"
                >
                  <div className="flex items-center justify-between px-1">
                    <span className="text-xs font-bold text-[#151515]">{stage}</span>
                    <span className="px-2 py-0.5 rounded-full bg-white text-[11px] font-bold">
                      {items.length}
                    </span>
                  </div>
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 rounded-xl bg-white border border-[#E5E5E2] shadow-2xs space-y-2"
                    >
                      <div className="text-xs font-bold text-[#151515]">{item.applicantName}</div>
                      <div className="text-[11px] text-[#777777] line-clamp-1">
                        {item.jobTitle}
                      </div>
                      <div className="text-[10.5px] font-bold text-[#30406B]">
                        {item.matchScore}% Overlap
                      </div>
                      <select
                        aria-label={`Move ${item.applicantName}`}
                        value={item.stage}
                        onChange={(e) =>
                          updateApplicationStage(item.id, e.target.value as ApplicationStage)
                        }
                        className="w-full px-2 py-1 rounded-lg border border-[#E5E5E2] bg-[#F8F8F6] text-[11px] font-semibold"
                      >
                        {[...PIPELINE_STAGES, 'Rejected'].map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 8. INTERVIEWS */}
      {tab === 'interviews' && (
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold">Scheduled Interviews</h2>
            <button
              type="button"
              onClick={() => setIvModalOpen(true)}
              className="px-4 py-2 rounded-full bg-[#151515] text-white text-xs font-bold"
            >
              + Schedule Interview
            </button>
          </div>
          <div className="space-y-3">
            {interviews.map((iv) => (
              <div
                key={iv.id}
                className="p-4 rounded-2xl bg-[#F8F8F6] border border-[#E5E5E2] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="text-sm font-bold text-[#151515]">
                    {iv.candidateName} — {iv.jobTitle}
                  </div>
                  <div className="text-xs text-[#777777] mt-0.5">
                    {iv.round} • {iv.dateTime.replace('T', ' ')} IST • {iv.mode}
                  </div>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#CFF1E8] text-xs font-bold w-fit">
                  {iv.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 9. ANALYTICS */}
      {tab === 'analytics' && (
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-6">
          <h2 className="font-display text-lg font-bold">Employer Hiring Analytics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatCard label="Avg Match Quality" value="86%" hint="Deterministic skill score" pastel="mint" />
            <StatCard label="Median Offer CTC" value="₹24L" hint="Across active pipeline" pastel="blue" />
            <StatCard label="Avg Time-to-Shortlist" value="2.4 Days" hint="Simulated SLA benchmark" pastel="peach" />
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#777777] mb-3">
              Pipeline Distribution by Stage
            </h3>
            <svg viewBox="0 0 640 180" className="w-full h-48 bg-[#F8F8F6] rounded-2xl border border-[#E5E5E2] p-3">
              {stageCounts.map((st, idx) => {
                const barH = Math.max(18, st.count * 44);
                const x = 35 + idx * 98;
                const y = 135 - barH;
                return (
                  <g key={st.stage}>
                    <rect
                      x={x}
                      y={y}
                      width="56"
                      height={barH}
                      rx="10"
                      fill={idx % 2 === 0 ? '#30406B' : '#F1843B'}
                    />
                    <text
                      x={x + 28}
                      y={y - 6}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill="#151515"
                    >
                      {st.count}
                    </text>
                    <text
                      x={x + 28}
                      y="158"
                      textAnchor="middle"
                      fontSize="10"
                      fill="#777777"
                    >
                      {st.stage.split(' ')[0]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      )}

      {/* 10. MESSAGES */}
      {tab === 'messages' && <MessagesPanel />}

      {/* 11. SETTINGS */}
      {tab === 'settings' && <AccountSettingsPanel />}

      {/* Schedule Interview Modal */}
      <Modal
        open={ivModalOpen}
        onClose={() => setIvModalOpen(false)}
        title="Schedule Candidate Interview"
        subtitle="Creates an interview record and notifies the candidate instantly"
      >
        <form onSubmit={handleScheduleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1">Select Application</label>
            <select
              value={ivForm.applicationId}
              onChange={(e) => setIvForm({ ...ivForm, applicationId: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] bg-white text-sm"
            >
              {applications.map((a) => (
                <option key={a.id} value={a.id}>
                  {a.applicantName} — {a.jobTitle}
                </option>
              ))}
            </select>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold mb-1">Date &amp; Time</label>
              <input
                type="datetime-local"
                required
                value={ivForm.dateTime}
                onChange={(e) => setIvForm({ ...ivForm, dateTime: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Mode</label>
              <select
                value={ivForm.mode}
                onChange={(e) =>
                  setIvForm({
                    ...ivForm,
                    mode: e.target.value as 'Video Call' | 'On-site' | 'Phone Screen',
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] bg-white text-sm"
              >
                <option value="Video Call">Video Call</option>
                <option value="On-site">On-site</option>
                <option value="Phone Screen">Phone Screen</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Round Title</label>
            <input
              type="text"
              required
              value={ivForm.round}
              onChange={(e) => setIvForm({ ...ivForm, round: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1">Meeting Link or Venue</label>
            <input
              type="text"
              required
              value={ivForm.meetingLinkOrVenue}
              onChange={(e) => setIvForm({ ...ivForm, meetingLinkOrVenue: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIvModalOpen(false)}
              className="px-4 py-2 rounded-full border border-[#E5E5E2] text-xs font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-[#151515] text-white text-xs font-bold"
            >
              Confirm Interview
            </button>
          </div>
        </form>
      </Modal>
    </DashboardShell>
  );
};
