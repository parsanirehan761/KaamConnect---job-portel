import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Bell,
  Bookmark,
  Briefcase,
  Calendar,
  Download,
  FileText,
  LayoutDashboard,
  MessageSquare,
  Settings,
  Sparkles,
  User,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import {
  AccountSettingsPanel,
  DashboardShell,
  MessagesPanel,
  NotificationsPanel,
  StatCard,
  type DashNavItem,
} from '../../components/dashboard/DashboardShell';
import { JobCard } from '../../components/discovery/JobCard';
import { computeDeterministicMatch } from '../../utils/matching';
import { INDIAN_LOCATIONS } from '../../data/jobs';
import type { EducationLevel, ExperienceLevel } from '../../types';

export const SeekerDashboard: React.FC = () => {
  const { tab = '' } = useParams<{ tab?: string }>();
  const {
    currentUser,
    updateProfile,
    jobs,
    savedJobIds,
    applications,
    withdrawApplication,
    interviews,
    updateInterviewStatus,
    resumes,
    addOrUpdateResume,
    setPrimaryResume,
    threads,
    notifications,
    showToast,
  } = usePortal();

  const myApps = useMemo(
    () => applications.filter((a) => a.applicantId === currentUser.id),
    [applications, currentUser.id]
  );

  const savedJobs = useMemo(
    () => jobs.filter((j) => savedJobIds.includes(j.id)),
    [jobs, savedJobIds]
  );

  const recommendedJobs = useMemo(() => {
    return [...jobs]
      .map((j) => ({ job: j, match: computeDeterministicMatch(j, currentUser) }))
      .sort((a, b) => b.match.score - a.match.score)
      .slice(0, 9);
  }, [jobs, currentUser]);

  // Profile Editor state
  const [profileForm, setProfileForm] = useState({
    name: currentUser.name,
    headline: currentUser.headline,
    location: currentUser.location,
    experienceLevel: currentUser.experienceLevel,
    yearsOfExperience: currentUser.yearsOfExperience,
    expectedSalaryLpa: currentUser.expectedSalaryLpa,
    education: currentUser.education,
    bio: currentUser.bio,
    skillsText: currentUser.skills.join(', '),
  });

  const [appFilter, setAppFilter] = useState<string>('All');

  const navItems: DashNavItem[] = [
    { slug: '', label: 'Overview', Icon: LayoutDashboard },
    { slug: 'profile', label: 'My Profile', Icon: User },
    { slug: 'applications', label: 'My Applications', Icon: Briefcase, badge: myApps.length },
    { slug: 'saved', label: 'Saved Jobs', Icon: Bookmark, badge: savedJobs.length },
    { slug: 'resumes', label: 'Resume Manager', Icon: FileText },
    { slug: 'recommended', label: 'Recommended Jobs', Icon: Sparkles },
    { slug: 'interviews', label: 'Interviews', Icon: Calendar, badge: interviews.length },
    {
      slug: 'messages',
      label: 'Messages',
      Icon: MessageSquare,
      badge: threads.reduce((a, b) => a + b.unreadCount, 0),
    },
    {
      slug: 'notifications',
      label: 'Notifications',
      Icon: Bell,
      badge: notifications.filter((n) => !n.read).length,
    },
    { slug: 'settings', label: 'Settings', Icon: Settings },
  ];

  const downloadIcs = (intItem: (typeof interviews)[0]) => {
    const dt = intItem.dateTime.replace(/[-:]/g, '') + '00';
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//KaamConnect//Interview//EN',
      'BEGIN:VEVENT',
      `SUMMARY:${intItem.round} - ${intItem.jobTitle} (${intItem.companyName})`,
      `DTSTART:${dt}`,
      `DESCRIPTION:${intItem.notes} | Link: ${intItem.meetingLinkOrVenue}`,
      `LOCATION:${intItem.meetingLinkOrVenue}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kaamconnect-interview-${intItem.id}.ics`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Downloaded calendar invite (.ics)', 'success');
  };

  return (
    <DashboardShell
      requiredRole="seeker"
      title="Job Seeker Workspace"
      subtitle="Track applications, manage ATS resumes, explore matched roles, and prepare for interviews"
      basePath="/dashboard/seeker"
      navItems={navItems}
      activeSlug={tab}
    >
      {/* 1. OVERVIEW */}
      {tab === '' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <StatCard label="Active Applications" value={myApps.length} hint="Across demo employers" pastel="blue" />
            <StatCard label="Saved Shortlist" value={savedJobs.length} hint="Ready to review" pastel="peach" />
            <StatCard label="Scheduled Interviews" value={interviews.length} hint="Next up Dec 23" pastel="mint" />
            <StatCard
              label="Top Deterministic Fit"
              value={`${recommendedJobs[0]?.match.score ?? 85}%`}
              hint="Based on your profile skills"
              pastel="lavender"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold">Recent Applications</h2>
                <Link
                  to="/dashboard/seeker/applications"
                  className="text-xs font-bold text-[#30406B] hover:underline"
                >
                  View all →
                </Link>
              </div>
              <div className="space-y-2.5">
                {myApps.slice(0, 4).map((app) => (
                  <div
                    key={app.id}
                    className="p-3.5 rounded-2xl bg-[#F8F8F6] border border-[#E5E5E2] flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <Link
                        to={`/jobs/${app.jobId}`}
                        className="text-xs font-bold text-[#151515] hover:text-[#30406B] truncate block"
                      >
                        {app.jobTitle}
                      </Link>
                      <div className="text-[11px] text-[#777777]">
                        {app.companyName} • Applied {app.appliedAt}
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#E2F2FC] text-[#151515] text-[11px] font-bold shrink-0">
                      {app.stage}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold">Upcoming Interviews</h2>
                <Link
                  to="/dashboard/seeker/interviews"
                  className="text-xs font-bold text-[#30406B] hover:underline"
                >
                  Manage →
                </Link>
              </div>
              {interviews.map((iv) => (
                <div
                  key={iv.id}
                  className="p-4 rounded-2xl bg-[#CFF1E8]/45 border border-[#E5E5E2] space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#151515]">{iv.jobTitle}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white text-[10.5px] font-bold">
                      {iv.status}
                    </span>
                  </div>
                  <div className="text-xs text-[#151515]/80">
                    {iv.companyName} • {iv.round}
                  </div>
                  <div className="text-[11px] text-[#777777]">
                    {iv.dateTime.replace('T', ' ')} • {iv.mode}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. MY PROFILE */}
      {tab === 'profile' && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateProfile({
              name: profileForm.name.trim(),
              headline: profileForm.headline.trim(),
              location: profileForm.location,
              experienceLevel: profileForm.experienceLevel,
              yearsOfExperience: Number(profileForm.yearsOfExperience),
              expectedSalaryLpa: Number(profileForm.expectedSalaryLpa),
              education: profileForm.education,
              bio: profileForm.bio,
              skills: profileForm.skillsText
                .split(',')
                .map((s) => s.trim())
                .filter(Boolean),
            });
          }}
          className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4"
        >
          <h2 className="font-display text-lg font-bold text-[#151515]">
            Candidate Profile (Drives Role Fit Scores)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">Full Name</label>
              <input
                type="text"
                required
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Professional Headline</label>
              <input
                type="text"
                value={profileForm.headline}
                onChange={(e) => setProfileForm({ ...profileForm, headline: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">City / Location</label>
              <select
                value={profileForm.location}
                onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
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
              <label className="block text-xs font-semibold mb-1">Experience Level</label>
              <select
                value={profileForm.experienceLevel}
                onChange={(e) =>
                  setProfileForm({
                    ...profileForm,
                    experienceLevel: e.target.value as ExperienceLevel,
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm bg-white"
              >
                {(['Fresher', 'Junior', 'Mid-Level', 'Senior', 'Lead'] as const).map((lvl) => (
                  <option key={lvl} value={lvl}>
                    {lvl}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Years of Experience</label>
              <input
                type="number"
                min={0}
                max={35}
                value={profileForm.yearsOfExperience}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, yearsOfExperience: Number(e.target.value) })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Expected Salary (INR LPA)</label>
              <input
                type="number"
                min={2}
                max={100}
                value={profileForm.expectedSalaryLpa}
                onChange={(e) =>
                  setProfileForm({ ...profileForm, expectedSalaryLpa: Number(e.target.value) })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">Highest Education</label>
              <select
                value={profileForm.education}
                onChange={(e) =>
                  setProfileForm({
                    ...profileForm,
                    education: e.target.value as EducationLevel,
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm bg-white"
              >
                {(
                  [
                    'Any Graduate',
                    'B.Tech / B.E.',
                    'MCA / M.Tech',
                    'MBA / PGDM',
                    'Design / Arts Degree',
                    'PhD / Research',
                  ] as const
                ).map((ed) => (
                  <option key={ed} value={ed}>
                    {ed}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">
                Skills (comma-separated)
              </label>
              <input
                type="text"
                value={profileForm.skillsText}
                onChange={(e) => setProfileForm({ ...profileForm, skillsText: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">Bio</label>
            <textarea
              rows={3}
              value={profileForm.bio}
              onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 rounded-full bg-[#151515] text-white text-xs font-bold hover:bg-[#30406B]"
          >
            Save Profile Changes
          </button>
        </form>
      )}

      {/* 3. MY APPLICATIONS */}
      {tab === 'applications' && (
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-lg font-bold">
              My Applications ({myApps.length})
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Submitted', 'Shortlisted', 'Interview Scheduled', 'Withdrawn'].map(
                (st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setAppFilter(st)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                      appFilter === st
                        ? 'bg-[#151515] text-white border-[#151515]'
                        : 'bg-[#F8F8F6] text-[#151515] border-[#E5E5E2]'
                    }`}
                  >
                    {st}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="space-y-3">
            {myApps
              .filter((a) => appFilter === 'All' || a.stage === appFilter)
              .map((app) => (
                <div
                  key={app.id}
                  className="p-4 rounded-2xl bg-[#F8F8F6] border border-[#E5E5E2] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <Link
                        to={`/jobs/${app.jobId}`}
                        className="font-display text-base font-bold text-[#151515] hover:text-[#30406B]"
                      >
                        {app.jobTitle}
                      </Link>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#E2F2FC] text-[#151515] text-[11px] font-bold">
                        {app.stage}
                      </span>
                    </div>
                    <p className="text-xs text-[#777777] mt-1">
                      {app.companyName} • Resume: {app.resumeName} • Applied {app.appliedAt} • Match{' '}
                      {app.matchScore}%
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      to={`/jobs/${app.jobId}`}
                      className="px-3.5 py-1.5 rounded-full bg-white border border-[#E5E5E2] text-xs font-bold"
                    >
                      View Role
                    </Link>
                    {app.stage !== 'Withdrawn' && (
                      <button
                        type="button"
                        onClick={() => withdrawApplication(app.id)}
                        className="px-3.5 py-1.5 rounded-full border border-red-200 text-red-600 bg-white hover:bg-red-50 text-xs font-semibold"
                      >
                        Withdraw
                      </button>
                    )}
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* 4. SAVED JOBS */}
      {tab === 'saved' && (
        <div className="space-y-4">
          <div className="bg-white border border-[#E5E5E2] rounded-2xl px-5 py-3 flex items-center justify-between">
            <h2 className="font-display text-base font-bold">
              Bookmarked Roles ({savedJobs.length})
            </h2>
            <Link to="/" className="text-xs font-bold text-[#30406B] hover:underline">
              Discover more →
            </Link>
          </div>
          {savedJobs.length === 0 ? (
            <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-10 text-center text-sm text-[#777777]">
              No saved jobs yet. Click the bookmark icon on any job card to save it here.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {savedJobs.map((j) => (
                <JobCard key={j.id} job={j} viewMode="grid" />
              ))}
            </div>
          )}
        </div>
      )}

      {/* 5. RESUME MANAGER */}
      {tab === 'resumes' && (
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold">Resume Manager</h2>
              <p className="text-xs text-[#777777]">
                Upload PDF/DOCX resumes or launch the interactive ATS Resume Builder.
              </p>
            </div>
            <Link
              to="/resources?tab=resume"
              className="px-4 py-2 rounded-full bg-[#151515] text-white text-xs font-bold hover:bg-[#30406B]"
            >
              Open Resume Builder →
            </Link>
          </div>

          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              const base = resumes[0];
              const created = {
                ...base,
                id: `res-${Date.now()}`,
                fileName: file.name,
                updatedAt: new Date().toISOString().slice(0, 10),
                isPrimary: true,
              };
              addOrUpdateResume(created);
              setPrimaryResume(created.id);
            }}
            className="w-full text-xs text-[#777777] file:mr-3 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-[#E2F2FC] file:text-[#151515]"
          />

          <div className="space-y-3">
            {resumes.map((r) => (
              <div
                key={r.id}
                className="p-4 rounded-2xl bg-[#F8F8F6] border border-[#E5E5E2] flex items-center justify-between gap-4"
              >
                <div>
                  <div className="text-sm font-bold text-[#151515]">{r.fileName}</div>
                  <div className="text-xs text-[#777777]">Last updated {r.updatedAt}</div>
                </div>
                <button
                  type="button"
                  onClick={() => setPrimaryResume(r.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold ${
                    r.isPrimary
                      ? 'bg-[#CFF1E8] text-[#151515]'
                      : 'bg-white border border-[#E5E5E2]'
                  }`}
                >
                  {r.isPrimary ? 'Primary Resume ✓' : 'Set as Primary'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 6. RECOMMENDED JOBS */}
      {tab === 'recommended' && (
        <div className="space-y-4">
          <div className="bg-white border border-[#E5E5E2] rounded-2xl px-5 py-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="font-display text-base font-bold">
                Recommended Roles (Deterministic Skill &amp; Level Ranking)
              </h2>
              <p className="text-xs text-[#777777]">
                Ranked using explicit overlap with your skills ({currentUser.skills.join(', ')}).
              </p>
            </div>
            <Link
              to="/dashboard/seeker/profile"
              className="text-xs font-bold text-[#30406B] hover:underline"
            >
              Tune Profile Skills →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {recommendedJobs.map(({ job }) => (
              <JobCard key={job.id} job={job} viewMode="grid" />
            ))}
          </div>
        </div>
      )}

      {/* 7. INTERVIEWS */}
      {tab === 'interviews' && (
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4">
          <h2 className="font-display text-lg font-bold">Scheduled Interviews</h2>
          <div className="space-y-3">
            {interviews.map((iv) => (
              <div
                key={iv.id}
                className="p-5 rounded-2xl bg-[#F8F8F6] border border-[#E5E5E2] flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-display text-base font-bold text-[#151515]">
                      {iv.jobTitle}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#CFF1E8] text-[#151515] text-[11px] font-bold">
                      {iv.status}
                    </span>
                  </div>
                  <div className="text-xs text-[#151515]/80">
                    {iv.companyName} • {iv.round} • Interviewer: {iv.interviewerName}
                  </div>
                  <div className="text-xs text-[#777777]">
                    {iv.dateTime.replace('T', ' ')} IST • {iv.mode} ({iv.meetingLinkOrVenue})
                  </div>
                  <p className="text-xs text-[#30406B] pt-1">{iv.notes}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => updateInterviewStatus(iv.id, 'Confirmed')}
                    className="px-3.5 py-2 rounded-full bg-[#151515] text-white text-xs font-bold"
                  >
                    Confirm
                  </button>
                  <button
                    type="button"
                    onClick={() => updateInterviewStatus(iv.id, 'Reschedule Requested')}
                    className="px-3.5 py-2 rounded-full bg-white border border-[#E5E5E2] text-xs font-semibold"
                  >
                    Request Reschedule
                  </button>
                  <button
                    type="button"
                    onClick={() => downloadIcs(iv)}
                    className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#E2F2FC] text-[#151515] text-xs font-bold"
                  >
                    <Download className="w-3.5 h-3.5" /> .ICS
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 8. MESSAGES */}
      {tab === 'messages' && <MessagesPanel />}

      {/* 9. NOTIFICATIONS */}
      {tab === 'notifications' && <NotificationsPanel />}

      {/* 10. SETTINGS */}
      {tab === 'settings' && <AccountSettingsPanel />}
    </DashboardShell>
  );
};
