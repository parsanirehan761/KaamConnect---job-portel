import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { COMPANIES } from '../data/companies';
import { INITIAL_JOBS } from '../data/jobs';
import {
  buildInitialApplications,
  buildInitialInterviews,
  DEFAULT_ADMIN_PROFILE,
  DEFAULT_RECRUITER_PROFILE,
  DEFAULT_SEEKER_PROFILE,
  INITIAL_AUDIT_LOGS,
  INITIAL_COMMUNITY_POSTS,
  INITIAL_MESSAGES,
  INITIAL_NOTIFICATIONS,
  INITIAL_REPORTS,
  INITIAL_RESUMES,
  INITIAL_SAVED_SEARCHES,
  INITIAL_SUBSCRIPTIONS,
  INITIAL_USERS_DIRECTORY,
} from '../data/seedState';
import { computeDeterministicMatch, DEFAULT_FILTERS } from '../utils/matching';
import type {
  AppNotification,
  ApplicationStage,
  AuditLogEntry,
  CommunityPost,
  Company,
  EmployerSubscription,
  InterviewSchedule,
  JobApplication,
  JobListing,
  MessageThread,
  ModerationReport,
  ResumeData,
  SavedSearchAlert,
  SearchFilters,
  SortOption,
  UserProfile,
  UserRole,
} from '../types';

const STORAGE_KEY = 'kaamconnect_portal_v1';

interface PlatformSettings {
  showDemoBanner: boolean;
  autoFlagEnabled: boolean;
  aiEndpointConfigured: boolean;
  aiEndpointLabel: string;
}

export interface ToastItem {
  id: string;
  message: string;
  tone: 'success' | 'info' | 'warning';
}

interface PersistedSlice {
  currentUserId: string;
  isAuthenticated: boolean;
  preferredLocation: string;
  users: UserProfile[];
  companies: Company[];
  customJobs: JobListing[];
  jobOverrides: Record<string, Partial<JobListing>>;
  deletedJobIds: string[];
  savedJobIds: string[];
  followedCompanyIds: string[];
  compareJobIds: string[];
  recentSearches: string[];
  savedSearches: SavedSearchAlert[];
  resumes: ResumeData[];
  applications: JobApplication[];
  interviews: InterviewSchedule[];
  threads: MessageThread[];
  notifications: AppNotification[];
  communityPosts: CommunityPost[];
  reports: ModerationReport[];
  auditLogs: AuditLogEntry[];
  subscriptions: EmployerSubscription[];
  platformSettings: PlatformSettings;
}

const initialApps = buildInitialApplications(INITIAL_JOBS);
const initialInterviews = buildInitialInterviews(initialApps);

const DEFAULT_PERSISTED: PersistedSlice = {
  currentUserId: DEFAULT_SEEKER_PROFILE.id,
  isAuthenticated: true,
  preferredLocation: 'Bengaluru, KA',
  users: INITIAL_USERS_DIRECTORY,
  companies: COMPANIES,
  customJobs: [],
  jobOverrides: {},
  deletedJobIds: [],
  savedJobIds: [INITIAL_JOBS[0].id, INITIAL_JOBS[2].id, INITIAL_JOBS[6].id],
  followedCompanyIds: ['comp-pixelveda', 'comp-navapay'],
  compareJobIds: [],
  recentSearches: ['React Developer', 'UI/UX Designer'],
  savedSearches: INITIAL_SAVED_SEARCHES,
  resumes: INITIAL_RESUMES,
  applications: initialApps,
  interviews: initialInterviews,
  threads: INITIAL_MESSAGES,
  notifications: INITIAL_NOTIFICATIONS,
  communityPosts: INITIAL_COMMUNITY_POSTS,
  reports: INITIAL_REPORTS,
  auditLogs: INITIAL_AUDIT_LOGS,
  subscriptions: INITIAL_SUBSCRIPTIONS,
  platformSettings: {
    showDemoBanner: true,
    autoFlagEnabled: true,
    aiEndpointConfigured: false,
    aiEndpointLabel: 'Deterministic Matching Active (No external AI key connected)',
  },
};

function loadInitialState(): PersistedSlice {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED;
    const parsed = JSON.parse(raw) as Partial<PersistedSlice>;
    return {
      ...DEFAULT_PERSISTED,
      ...parsed,
      platformSettings: {
        ...DEFAULT_PERSISTED.platformSettings,
        ...(parsed.platformSettings ?? {}),
      },
    };
  } catch {
    return DEFAULT_PERSISTED;
  }
}

interface ApplyPayload {
  job: JobListing;
  resumeName: string;
  coverNote: string;
  expectedCtc: string;
  noticePeriod: string;
  portfolioUrl: string;
}

interface PortalContextValue {
  // User & Auth
  currentUser: UserProfile;
  isAuthenticated: boolean;
  switchDemoRole: (role: UserRole) => void;
  signInWithCredentials: (email: string, role?: UserRole) => { ok: boolean; error?: string };
  registerUser: (name: string, email: string, role: UserRole, headline: string) => void;
  signOut: () => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  authModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;

  // Location & Filters
  preferredLocation: string;
  setPreferredLocation: (loc: string) => void;
  filters: SearchFilters;
  setFilters: React.Dispatch<React.SetStateAction<SearchFilters>>;
  resetFilters: () => void;
  sortBy: SortOption;
  setSortBy: (s: SortOption) => void;
  recentSearches: string[];
  recordSearchTerm: (term: string) => void;

  // Catalog
  jobs: JobListing[];
  allJobsIncludingInactive: JobListing[];
  companies: Company[];
  companyById: Record<string, Company>;

  // Saved / Follow / Compare
  savedJobIds: string[];
  toggleSaveJob: (jobId: string, title?: string) => void;
  followedCompanyIds: string[];
  toggleFollowCompany: (companyId: string, companyName?: string) => void;
  compareJobIds: string[];
  toggleCompareJob: (jobId: string, title?: string) => void;
  clearCompareJobs: () => void;

  // Applications & Interviews
  applications: JobApplication[];
  submitApplication: (payload: ApplyPayload) => void;
  withdrawApplication: (appId: string) => void;
  updateApplicationStage: (appId: string, stage: ApplicationStage) => void;
  interviews: InterviewSchedule[];
  scheduleInterview: (item: Omit<InterviewSchedule, 'id'>) => void;
  updateInterviewStatus: (id: string, status: InterviewSchedule['status']) => void;

  // Resumes & Saved Alerts
  resumes: ResumeData[];
  addOrUpdateResume: (resume: ResumeData) => void;
  setPrimaryResume: (id: string) => void;
  savedSearches: SavedSearchAlert[];
  addSavedSearch: (alert: Omit<SavedSearchAlert, 'id' | 'createdAt'>) => void;
  toggleSavedSearch: (id: string) => void;
  deleteSavedSearch: (id: string) => void;

  // Messages & Notifications
  threads: MessageThread[];
  sendMessage: (threadId: string, body: string) => void;
  startConversation: (participantName: string, participantRole: string, companyName: string, initialText: string, jobTitle?: string) => string;
  markThreadRead: (threadId: string) => void;
  notifications: AppNotification[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;

  // Community
  communityPosts: CommunityPost[];
  createCommunityPost: (post: Pick<CommunityPost, 'title' | 'body' | 'topic'>) => void;
  toggleUpvotePost: (postId: string) => void;
  addCommentToPost: (postId: string, body: string) => void;

  // Recruiter & Admin Management
  createJobPosting: (job: Omit<JobListing, 'id' | 'postedDate' | 'postedDaysAgo' | 'applicantsCount' | 'isDemo'>) => JobListing;
  updateJobListing: (jobId: string, patch: Partial<JobListing>) => void;
  deleteJobListing: (jobId: string) => void;
  updateCompanyProfile: (companyId: string, patch: Partial<Company>) => void;
  usersDirectory: UserProfile[];
  updateDirectoryUser: (userId: string, patch: Partial<UserProfile>) => void;
  reports: ModerationReport[];
  submitReport: (report: Omit<ModerationReport, 'id' | 'createdAt' | 'status'>) => void;
  resolveReport: (id: string, status: ModerationReport['status']) => void;
  auditLogs: AuditLogEntry[];
  subscriptions: EmployerSubscription[];
  updateSubscription: (id: string, patch: Partial<EmployerSubscription>) => void;
  platformSettings: PlatformSettings;
  updatePlatformSettings: (patch: Partial<PlatformSettings>) => void;
  resetDemoWorkspace: () => void;

  // Toasts
  toasts: ToastItem[];
  showToast: (message: string, tone?: ToastItem['tone']) => void;
  dismissToast: (id: string) => void;
}

const PortalContext = createContext<PortalContextValue | null>(null);

export const PortalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedSlice>(loadInitialState);
  const [filters, setFilters] = useState<SearchFilters>(DEFAULT_FILTERS);
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [state]);

  const showToast = useCallback((message: string, tone: ToastItem['tone'] = 'success') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-3), { id, message, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushAudit = useCallback(
    (prev: PersistedSlice, action: string, target: string, actorOverride?: UserProfile): AuditLogEntry[] => {
      const actor =
        actorOverride ??
        prev.users.find((u) => u.id === prev.currentUserId) ??
        DEFAULT_SEEKER_PROFILE;
      const entry: AuditLogEntry = {
        id: `aud-${Date.now()}`,
        actor: actor.name,
        role: actor.role,
        action,
        target,
        timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
      };
      return [entry, ...prev.auditLogs].slice(0, 60);
    },
    []
  );

  const currentUser = useMemo(() => {
    return (
      state.users.find((u) => u.id === state.currentUserId) ?? DEFAULT_SEEKER_PROFILE
    );
  }, [state.users, state.currentUserId]);

  const allJobsIncludingInactive = useMemo(() => {
    const deletedSet = new Set(state.deletedJobIds);
    const mergedBase = INITIAL_JOBS.filter((j) => !deletedSet.has(j.id)).map((j) => ({
      ...j,
      ...(state.jobOverrides[j.id] ?? {}),
    }));
    const customMapped = state.customJobs
      .filter((j) => !deletedSet.has(j.id))
      .map((j) => ({
        ...j,
        ...(state.jobOverrides[j.id] ?? {}),
      }));
    return [...customMapped, ...mergedBase];
  }, [state.customJobs, state.jobOverrides, state.deletedJobIds]);

  const jobs = useMemo(
    () => allJobsIncludingInactive.filter((j) => j.status === 'Active'),
    [allJobsIncludingInactive]
  );

  const companyById = useMemo(
    () => Object.fromEntries(state.companies.map((c) => [c.id, c])),
    [state.companies]
  );

  const switchDemoRole = useCallback(
    (role: UserRole) => {
      const targetId =
        role === 'seeker'
          ? DEFAULT_SEEKER_PROFILE.id
          : role === 'recruiter'
            ? DEFAULT_RECRUITER_PROFILE.id
            : DEFAULT_ADMIN_PROFILE.id;
      setState((prev) => ({
        ...prev,
        currentUserId: targetId,
        isAuthenticated: true,
      }));
      const label = role === 'seeker' ? 'Job Seeker' : role === 'recruiter' ? 'Recruiter' : 'Admin';
      showToast(`Switched active workspace to ${label} view`, 'info');
    },
    [showToast]
  );

  const signInWithCredentials = useCallback(
    (email: string, role?: UserRole) => {
      const normalized = email.trim().toLowerCase();
      if (!normalized || !normalized.includes('@')) {
        return { ok: false, error: 'Please enter a valid email address.' };
      }
      const existing = state.users.find((u) => u.email.toLowerCase() === normalized);
      if (existing) {
        if (existing.status === 'Suspended') {
          return { ok: false, error: 'This demo account is currently suspended by Admin.' };
        }
        setState((prev) => ({
          ...prev,
          currentUserId: existing.id,
          isAuthenticated: true,
        }));
        showToast(`Welcome back, ${existing.name}`, 'success');
        return { ok: true };
      }

      const fallbackRole = role ?? 'seeker';
      const target =
        fallbackRole === 'recruiter'
          ? DEFAULT_RECRUITER_PROFILE
          : fallbackRole === 'admin'
            ? DEFAULT_ADMIN_PROFILE
            : DEFAULT_SEEKER_PROFILE;
      setState((prev) => ({
        ...prev,
        currentUserId: target.id,
        isAuthenticated: true,
      }));
      showToast(`Signed in to ${target.name} (${fallbackRole}) demo workspace`, 'success');
      return { ok: true };
    },
    [state.users, showToast]
  );

  const registerUser = useCallback(
    (name: string, email: string, role: UserRole, headline: string) => {
      const newUser: UserProfile = {
        id: `user-${Date.now()}`,
        name: name.trim(),
        email: email.trim(),
        role,
        headline: headline.trim() || (role === 'recruiter' ? 'Hiring Lead' : 'Software Professional'),
        location: state.preferredLocation,
        experienceLevel: 'Mid-Level',
        yearsOfExperience: 3,
        skills: role === 'seeker' ? ['React', 'TypeScript', 'SQL'] : ['Tech Hiring', 'ATS'],
        education: 'B.Tech / B.E.',
        preferredWorkModes: ['Hybrid', 'Remote'],
        expectedSalaryLpa: 18,
        bio: `Joined KaamConnect as ${role}.`,
        avatarVariant: role === 'recruiter' ? 'terracotta' : role === 'admin' ? 'plum' : 'aurora',
        companyId: role === 'recruiter' ? 'comp-pixelveda' : undefined,
        status: 'Active',
        verified: true,
      };
      setState((prev) => ({
        ...prev,
        users: [newUser, ...prev.users],
        currentUserId: newUser.id,
        isAuthenticated: true,
        auditLogs: pushAudit(prev, 'Registered new account', `${newUser.name} (${role})`, newUser),
      }));
      showToast(`Account created! Welcome to KaamConnect, ${newUser.name}`, 'success');
    },
    [state.preferredLocation, pushAudit, showToast]
  );

  const signOut = useCallback(() => {
    setState((prev) => ({ ...prev, isAuthenticated: false }));
    showToast('Signed out of active session', 'info');
  }, [showToast]);

  const updateProfile = useCallback(
    (patch: Partial<UserProfile>) => {
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) => (u.id === prev.currentUserId ? { ...u, ...patch } : u)),
      }));
      showToast('Profile saved and matching scores refreshed', 'success');
    },
    [showToast]
  );

  const setPreferredLocation = useCallback((loc: string) => {
    setState((prev) => ({ ...prev, preferredLocation: loc }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
  }, []);

  const recordSearchTerm = useCallback((term: string) => {
    const clean = term.trim();
    if (!clean || clean.length < 2) return;
    setState((prev) => {
      const next = [clean, ...prev.recentSearches.filter((r) => r.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
      return { ...prev, recentSearches: next };
    });
  }, []);

  const toggleSaveJob = useCallback(
    (jobId: string, title?: string) => {
      setState((prev) => {
        const exists = prev.savedJobIds.includes(jobId);
        const savedJobIds = exists
          ? prev.savedJobIds.filter((id) => id !== jobId)
          : [jobId, ...prev.savedJobIds];
        return { ...prev, savedJobIds };
      });
      const already = state.savedJobIds.includes(jobId);
      showToast(
        already
          ? `Removed ${title ? `"${title}"` : 'job'} from Saved Jobs`
          : `Saved ${title ? `"${title}"` : 'job'} to your shortlist`,
        already ? 'info' : 'success'
      );
    },
    [state.savedJobIds, showToast]
  );

  const toggleFollowCompany = useCallback(
    (companyId: string, companyName?: string) => {
      const already = state.followedCompanyIds.includes(companyId);
      setState((prev) => ({
        ...prev,
        followedCompanyIds: already
          ? prev.followedCompanyIds.filter((id) => id !== companyId)
          : [companyId, ...prev.followedCompanyIds],
      }));
      showToast(
        already
          ? `Unfollowed ${companyName ?? 'company'}`
          : `Following ${companyName ?? 'company'} for new role updates`,
        already ? 'info' : 'success'
      );
    },
    [state.followedCompanyIds, showToast]
  );

  const toggleCompareJob = useCallback(
    (jobId: string, title?: string) => {
      const already = state.compareJobIds.includes(jobId);
      if (!already && state.compareJobIds.length >= 3) {
        showToast('You can compare up to 3 jobs side by side. Remove one first.', 'warning');
        return;
      }
      setState((prev) => ({
        ...prev,
        compareJobIds: already
          ? prev.compareJobIds.filter((id) => id !== jobId)
          : [...prev.compareJobIds, jobId],
      }));
      showToast(
        already
          ? `Removed ${title ?? 'job'} from comparison`
          : `Added ${title ?? 'job'} to Compare tray`,
        'info'
      );
    },
    [state.compareJobIds, showToast]
  );

  const clearCompareJobs = useCallback(() => {
    setState((prev) => ({ ...prev, compareJobIds: [] }));
  }, []);

  const submitApplication = useCallback(
    (payload: ApplyPayload) => {
      const match = computeDeterministicMatch(payload.job, currentUser);
      const newApp: JobApplication = {
        id: `app-${Date.now()}`,
        jobId: payload.job.id,
        jobTitle: payload.job.title,
        companyName: payload.job.companyName,
        companyId: payload.job.companyId,
        applicantId: currentUser.id,
        applicantName: currentUser.name,
        applicantEmail: currentUser.email,
        applicantHeadline: currentUser.headline,
        applicantSkills: currentUser.skills,
        resumeName: payload.resumeName,
        coverNote: payload.coverNote,
        expectedCtc: payload.expectedCtc,
        noticePeriod: payload.noticePeriod,
        portfolioUrl: payload.portfolioUrl,
        appliedAt: new Date().toISOString().slice(0, 10),
        stage: 'Submitted',
        matchScore: match.score,
      };

      const notif: AppNotification = {
        id: `notif-${Date.now()}`,
        title: `Application submitted to ${payload.job.companyName}`,
        description: `Applied for ${payload.job.title} using ${payload.resumeName}.`,
        category: 'application',
        createdAt: 'Just now',
        read: false,
        link: '/dashboard/seeker/applications',
      };

      setState((prev) => ({
        ...prev,
        applications: [newApp, ...prev.applications],
        notifications: [notif, ...prev.notifications],
        jobOverrides: {
          ...prev.jobOverrides,
          [payload.job.id]: {
            ...(prev.jobOverrides[payload.job.id] ?? {}),
            applicantsCount: payload.job.applicantsCount + 1,
          },
        },
      }));
      showToast(`Application submitted for ${payload.job.title}`, 'success');
    },
    [currentUser, showToast]
  );

  const withdrawApplication = useCallback(
    (appId: string) => {
      setState((prev) => ({
        ...prev,
        applications: prev.applications.map((a) =>
          a.id === appId ? { ...a, stage: 'Withdrawn' } : a
        ),
      }));
      showToast('Application withdrawn', 'info');
    },
    [showToast]
  );

  const updateApplicationStage = useCallback(
    (appId: string, stage: ApplicationStage) => {
      setState((prev) => {
        const target = prev.applications.find((a) => a.id === appId);
        const notif: AppNotification | null = target
          ? {
              id: `notif-${Date.now()}`,
              title: `Application moved to ${stage}`,
              description: `${target.jobTitle} at ${target.companyName} updated to ${stage}.`,
              category: 'application',
              createdAt: 'Just now',
              read: false,
              link: '/dashboard/seeker/applications',
            }
          : null;
        return {
          ...prev,
          applications: prev.applications.map((a) =>
            a.id === appId ? { ...a, stage } : a
          ),
          notifications: notif ? [notif, ...prev.notifications] : prev.notifications,
          auditLogs: target
            ? pushAudit(prev, `Moved candidate to ${stage}`, `${target.applicantName} (${target.jobTitle})`)
            : prev.auditLogs,
        };
      });
      showToast(`Candidate stage updated to ${stage}`, 'success');
    },
    [pushAudit, showToast]
  );

  const scheduleInterview = useCallback(
    (item: Omit<InterviewSchedule, 'id'>) => {
      const created: InterviewSchedule = { ...item, id: `int-${Date.now()}` };
      const notif: AppNotification = {
        id: `notif-${Date.now()}`,
        title: `Interview Scheduled: ${item.jobTitle}`,
        description: `${item.round} with ${item.companyName} on ${item.dateTime.replace('T', ' ')}.`,
        category: 'interview',
        createdAt: 'Just now',
        read: false,
        link: '/dashboard/seeker/interviews',
      };
      setState((prev) => ({
        ...prev,
        interviews: [created, ...prev.interviews],
        applications: prev.applications.map((a) =>
          a.id === item.applicationId ? { ...a, stage: 'Interview Scheduled' } : a
        ),
        notifications: [notif, ...prev.notifications],
        auditLogs: pushAudit(prev, 'Scheduled interview', `${item.candidateName} — ${item.jobTitle}`),
      }));
      showToast(`Interview scheduled with ${item.candidateName}`, 'success');
    },
    [pushAudit, showToast]
  );

  const updateInterviewStatus = useCallback(
    (id: string, status: InterviewSchedule['status']) => {
      setState((prev) => ({
        ...prev,
        interviews: prev.interviews.map((i) => (i.id === id ? { ...i, status } : i)),
      }));
      showToast(`Interview status set to ${status}`, 'success');
    },
    [showToast]
  );

  const addOrUpdateResume = useCallback(
    (resume: ResumeData) => {
      setState((prev) => {
        const exists = prev.resumes.some((r) => r.id === resume.id);
        const updatedList = exists
          ? prev.resumes.map((r) => (r.id === resume.id ? resume : r))
          : [resume, ...prev.resumes];
        return { ...prev, resumes: updatedList };
      });
      showToast('Resume saved to Resume Manager', 'success');
    },
    [showToast]
  );

  const setPrimaryResume = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        resumes: prev.resumes.map((r) => ({ ...r, isPrimary: r.id === id })),
      }));
      showToast('Primary resume updated', 'success');
    },
    [showToast]
  );

  const addSavedSearch = useCallback(
    (alert: Omit<SavedSearchAlert, 'id' | 'createdAt'>) => {
      const created: SavedSearchAlert = {
        ...alert,
        id: `alert-${Date.now()}`,
        createdAt: new Date().toISOString().slice(0, 10),
      };
      setState((prev) => ({ ...prev, savedSearches: [created, ...prev.savedSearches] }));
      showToast(`Job alert "${created.name}" created`, 'success');
    },
    [showToast]
  );

  const toggleSavedSearch = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      savedSearches: prev.savedSearches.map((s) =>
        s.id === id ? { ...s, active: !s.active } : s
      ),
    }));
  }, []);

  const deleteSavedSearch = useCallback(
    (id: string) => {
      setState((prev) => ({
        ...prev,
        savedSearches: prev.savedSearches.filter((s) => s.id !== id),
      }));
      showToast('Saved search alert removed', 'info');
    },
    [showToast]
  );

  const sendMessage = useCallback(
    (threadId: string, body: string) => {
      const clean = body.trim();
      if (!clean) return;
      setState((prev) => ({
        ...prev,
        threads: prev.threads.map((t) =>
          t.id === threadId
            ? {
                ...t,
                messages: [
                  ...t.messages,
                  {
                    id: `m-${Date.now()}`,
                    sender: 'me',
                    senderName: currentUser.name,
                    body: clean,
                    timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
                  },
                ],
              }
            : t
        ),
      }));
    },
    [currentUser.name]
  );

  const startConversation = useCallback(
    (
      participantName: string,
      participantRole: string,
      companyName: string,
      initialText: string,
      jobTitle?: string
    ) => {
      const existing = state.threads.find(
        (t) => t.participantName.toLowerCase() === participantName.toLowerCase()
      );
      if (existing) {
        sendMessage(existing.id, initialText);
        showToast(`Message sent to ${participantName}`, 'success');
        return existing.id;
      }
      const id = `msg-thread-${Date.now()}`;
      const created: MessageThread = {
        id,
        participantName,
        participantRole,
        companyName,
        jobTitle,
        unreadCount: 0,
        avatarVariant: 'aurora',
        messages: [
          {
            id: `m-${Date.now()}`,
            sender: 'me',
            senderName: currentUser.name,
            body: initialText,
            timestamp: new Date().toISOString().slice(0, 16).replace('T', ' '),
          },
        ],
      };
      setState((prev) => ({ ...prev, threads: [created, ...prev.threads] }));
      showToast(`Started conversation with ${participantName}`, 'success');
      return id;
    },
    [state.threads, currentUser.name, sendMessage, showToast]
  );

  const markThreadRead = useCallback((threadId: string) => {
    setState((prev) => ({
      ...prev,
      threads: prev.threads.map((t) => (t.id === threadId ? { ...t, unreadCount: 0 } : t)),
    }));
  }, []);

  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    }));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
    showToast('All notifications marked as read', 'info');
  }, [showToast]);

  const createCommunityPost = useCallback(
    (post: Pick<CommunityPost, 'title' | 'body' | 'topic'>) => {
      const created: CommunityPost = {
        id: `post-${Date.now()}`,
        authorName: currentUser.name,
        authorRole: `${currentUser.headline.split('(')[0].trim()} • ${currentUser.location.split(',')[0]}`,
        topic: post.topic,
        title: post.title.trim(),
        body: post.body.trim(),
        createdAt: new Date().toISOString().slice(0, 10),
        upvotes: 1,
        upvotedByMe: true,
        comments: [],
      };
      setState((prev) => ({ ...prev, communityPosts: [created, ...prev.communityPosts] }));
      showToast('Discussion published to Community', 'success');
    },
    [currentUser, showToast]
  );

  const toggleUpvotePost = useCallback((postId: string) => {
    setState((prev) => ({
      ...prev,
      communityPosts: prev.communityPosts.map((p) =>
        p.id === postId
          ? {
              ...p,
              upvotedByMe: !p.upvotedByMe,
              upvotes: p.upvotedByMe ? Math.max(0, p.upvotes - 1) : p.upvotes + 1,
            }
          : p
      ),
    }));
  }, []);

  const addCommentToPost = useCallback(
    (postId: string, body: string) => {
      const clean = body.trim();
      if (!clean) return;
      setState((prev) => ({
        ...prev,
        communityPosts: prev.communityPosts.map((p) =>
          p.id === postId
            ? {
                ...p,
                comments: [
                  ...p.comments,
                  {
                    id: `c-${Date.now()}`,
                    authorName: currentUser.name,
                    body: clean,
                    createdAt: new Date().toISOString().slice(0, 10),
                  },
                ],
              }
            : p
        ),
      }));
    },
    [currentUser.name]
  );

  const createJobPosting = useCallback(
    (job: Omit<JobListing, 'id' | 'postedDate' | 'postedDaysAgo' | 'applicantsCount' | 'isDemo'>) => {
      const created: JobListing = {
        ...job,
        id: `kc-job-custom-${Date.now()}`,
        postedDate: new Date().toISOString().slice(0, 10),
        postedDaysAgo: 0,
        applicantsCount: 0,
        isDemo: true,
      };
      setState((prev) => ({
        ...prev,
        customJobs: [created, ...prev.customJobs],
        auditLogs: pushAudit(prev, 'Published new job listing', `${created.title} (${created.companyName})`),
      }));
      showToast(`Job "${created.title}" published live to Find Jobs!`, 'success');
      return created;
    },
    [pushAudit, showToast]
  );

  const updateJobListing = useCallback(
    (jobId: string, patch: Partial<JobListing>) => {
      setState((prev) => ({
        ...prev,
        jobOverrides: {
          ...prev.jobOverrides,
          [jobId]: { ...(prev.jobOverrides[jobId] ?? {}), ...patch },
        },
        auditLogs: pushAudit(prev, 'Updated job listing', `${jobId} (${Object.keys(patch).join(', ')})`),
      }));
      showToast('Job listing updated', 'success');
    },
    [pushAudit, showToast]
  );

  const deleteJobListing = useCallback(
    (jobId: string) => {
      setState((prev) => ({
        ...prev,
        deletedJobIds: [...prev.deletedJobIds, jobId],
        auditLogs: pushAudit(prev, 'Removed job listing', jobId),
      }));
      showToast('Job listing removed from catalog', 'info');
    },
    [pushAudit, showToast]
  );

  const updateCompanyProfile = useCallback(
    (companyId: string, patch: Partial<Company>) => {
      setState((prev) => ({
        ...prev,
        companies: prev.companies.map((c) => (c.id === companyId ? { ...c, ...patch } : c)),
        auditLogs: pushAudit(prev, 'Updated company profile', companyId),
      }));
      showToast('Company profile updated', 'success');
    },
    [pushAudit, showToast]
  );

  const updateDirectoryUser = useCallback(
    (userId: string, patch: Partial<UserProfile>) => {
      setState((prev) => ({
        ...prev,
        users: prev.users.map((u) => (u.id === userId ? { ...u, ...patch } : u)),
        auditLogs: pushAudit(prev, 'Updated user account', `${userId} (${Object.keys(patch).join(', ')})`),
      }));
      showToast('User account updated', 'success');
    },
    [pushAudit, showToast]
  );

  const submitReport = useCallback(
    (report: Omit<ModerationReport, 'id' | 'createdAt' | 'status'>) => {
      const created: ModerationReport = {
        ...report,
        id: `rep-${Date.now()}`,
        createdAt: new Date().toISOString().slice(0, 10),
        status: 'Open',
      };
      setState((prev) => ({
        ...prev,
        reports: [created, ...prev.reports],
        auditLogs: pushAudit(prev, 'Submitted moderation report', report.targetTitle),
      }));
      showToast('Report submitted to Trust & Safety queue', 'info');
    },
    [pushAudit, showToast]
  );

  const resolveReport = useCallback(
    (id: string, status: ModerationReport['status']) => {
      setState((prev) => ({
        ...prev,
        reports: prev.reports.map((r) => (r.id === id ? { ...r, status } : r)),
        auditLogs: pushAudit(prev, `Marked report ${status}`, id),
      }));
      showToast(`Report marked as ${status}`, 'success');
    },
    [pushAudit, showToast]
  );

  const updateSubscription = useCallback(
    (id: string, patch: Partial<EmployerSubscription>) => {
      setState((prev) => ({
        ...prev,
        subscriptions: prev.subscriptions.map((s) => (s.id === id ? { ...s, ...patch } : s)),
        auditLogs: pushAudit(prev, 'Modified employer subscription', id),
      }));
      showToast('Employer subscription updated', 'success');
    },
    [pushAudit, showToast]
  );

  const updatePlatformSettings = useCallback(
    (patch: Partial<PlatformSettings>) => {
      setState((prev) => ({
        ...prev,
        platformSettings: { ...prev.platformSettings, ...patch },
        auditLogs: pushAudit(prev, 'Updated platform settings', Object.keys(patch).join(', ')),
      }));
      showToast('Platform settings saved', 'success');
    },
    [pushAudit, showToast]
  );

  const resetDemoWorkspace = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setState(DEFAULT_PERSISTED);
    setFilters(DEFAULT_FILTERS);
    showToast('Workspace reset to fresh KaamConnect demo defaults', 'info');
  }, [showToast]);

  const value: PortalContextValue = {
    currentUser,
    isAuthenticated: state.isAuthenticated,
    switchDemoRole,
    signInWithCredentials,
    registerUser,
    signOut,
    updateProfile,
    authModalOpen,
    setAuthModalOpen,
    preferredLocation: state.preferredLocation,
    setPreferredLocation,
    filters,
    setFilters,
    resetFilters,
    sortBy,
    setSortBy,
    recentSearches: state.recentSearches,
    recordSearchTerm,
    jobs,
    allJobsIncludingInactive,
    companies: state.companies,
    companyById,
    savedJobIds: state.savedJobIds,
    toggleSaveJob,
    followedCompanyIds: state.followedCompanyIds,
    toggleFollowCompany,
    compareJobIds: state.compareJobIds,
    toggleCompareJob,
    clearCompareJobs,
    applications: state.applications,
    submitApplication,
    withdrawApplication,
    updateApplicationStage,
    interviews: state.interviews,
    scheduleInterview,
    updateInterviewStatus,
    resumes: state.resumes,
    addOrUpdateResume,
    setPrimaryResume,
    savedSearches: state.savedSearches,
    addSavedSearch,
    toggleSavedSearch,
    deleteSavedSearch,
    threads: state.threads,
    sendMessage,
    startConversation,
    markThreadRead,
    notifications: state.notifications,
    markNotificationRead,
    markAllNotificationsRead,
    communityPosts: state.communityPosts,
    createCommunityPost,
    toggleUpvotePost,
    addCommentToPost,
    createJobPosting,
    updateJobListing,
    deleteJobListing,
    updateCompanyProfile,
    usersDirectory: state.users,
    updateDirectoryUser,
    reports: state.reports,
    submitReport,
    resolveReport,
    auditLogs: state.auditLogs,
    subscriptions: state.subscriptions,
    updateSubscription,
    platformSettings: state.platformSettings,
    updatePlatformSettings,
    resetDemoWorkspace,
    toasts,
    showToast,
    dismissToast,
  };

  return <PortalContext.Provider value={value}>{children}</PortalContext.Provider>;
};

export function usePortal(): PortalContextValue {
  const ctx = useContext(PortalContext);
  if (!ctx) throw new Error('usePortal must be used inside PortalProvider');
  return ctx;
}
