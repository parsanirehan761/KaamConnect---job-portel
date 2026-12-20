export type UserRole = 'seeker' | 'recruiter' | 'admin';

export type PastelTheme = 'peach' | 'mint' | 'lavender' | 'blue' | 'pink' | 'gray';

export type WorkMode = 'Remote' | 'Hybrid' | 'On-site';

export type EmploymentType =
  | 'Full-time'
  | 'Part-time'
  | 'Contract'
  | 'Internship'
  | 'Freelance';

export type WorkingSchedule =
  | 'Full day'
  | 'Flexible hours'
  | 'Shift work'
  | 'Project-based';

export type ExperienceLevel =
  | 'Fresher'
  | 'Junior'
  | 'Mid-Level'
  | 'Senior'
  | 'Lead';

export type CompanySize =
  | 'Startup (1-50)'
  | 'Growth (51-250)'
  | 'Mid-Market (251-1000)'
  | 'Enterprise (1000+)';

export type EducationLevel =
  | 'Any Graduate'
  | 'B.Tech / B.E.'
  | 'MCA / M.Tech'
  | 'MBA / PGDM'
  | 'Design / Arts Degree'
  | 'PhD / Research';

export type JobCategory =
  | 'Software Development'
  | 'Frontend Development'
  | 'Backend Development'
  | 'Full Stack'
  | 'Java Development'
  | 'Python Development'
  | 'Artificial Intelligence'
  | 'Machine Learning'
  | 'Data Science'
  | 'Cybersecurity'
  | 'Cloud Computing'
  | 'DevOps'
  | 'UI/UX Design'
  | 'Product Management'
  | 'Digital Marketing'
  | 'Finance'
  | 'HR'
  | 'Sales'
  | 'Business Development'
  | 'Healthcare'
  | 'Education'
  | 'Engineering'
  | 'Operations'
  | 'Customer Support'
  | 'Internships'
  | 'Government Jobs';

export type LogoPattern =
  | 'orbit'
  | 'prism'
  | 'hex'
  | 'ribbon'
  | 'grid'
  | 'arc'
  | 'spark'
  | 'layers'
  | 'shield'
  | 'wave'
  | 'node'
  | 'crest';

export interface Company {
  id: string;
  companyId: string;
  name: string;
  companyName: string;
  tagline: string;
  industry: string;
  size: CompanySize;
  companySize: CompanySize;
  headquarters: string;
  location: string;
  founded: number;
  website: string;
  description: string;
  culture: string[];
  benefits: string[];
  rating: number;
  verified: boolean;
  isDemo: boolean;
  logoPattern: LogoPattern;
  brandPrimary: string;
  brandSecondary: string;
  brandColor: string;
  brandText: string;
  coverVariant: PastelTheme;
  companyLogo: string;
  companyCover: string;
  companyAvatar: string;
  openPositions: number;
}

export interface JobListing {
  id: string;
  title: string;
  companyId: string;
  companyName: string;
  category: JobCategory;
  industry: string;
  description: string;
  responsibilities: string[];
  qualifications: string[];
  benefits: string[];
  skills: string[];
  location: string;
  workMode: WorkMode;
  employmentType: EmploymentType;
  workingSchedule: WorkingSchedule;
  experienceLevel: ExperienceLevel;
  experienceYears: string;
  education: EducationLevel;
  companySize: CompanySize;
  salaryMinLpa: number;
  salaryMaxLpa: number;
  salaryLabel: string;
  isStipend?: boolean;
  postedDate: string; // ISO YYYY-MM-DD
  postedDaysAgo: number;
  deadline: string; // ISO YYYY-MM-DD
  applicantsCount: number;
  pastel: PastelTheme;
  featured?: boolean;
  status: 'Active' | 'Paused' | 'Closed' | 'Flagged';
  isDemo: boolean;
}

export interface SearchFilters {
  query: string;
  location: string;
  experienceLevels: ExperienceLevel[];
  employmentTypes: EmploymentType[];
  workingSchedules: WorkingSchedule[];
  workModes: WorkMode[];
  categories: JobCategory[];
  industries: string[];
  skills: string[];
  educations: EducationLevel[];
  companySizes: CompanySize[];
  salaryMinLpa: number;
  salaryMaxLpa: number;
  postedWithinDays: number | null; // 1, 3, 7, 30, or null
}

export type SortOption =
  | 'relevance'
  | 'newest'
  | 'salary-desc'
  | 'salary-asc'
  | 'deadline';

export interface ResumeData {
  id: string;
  fileName: string;
  updatedAt: string;
  isPrimary: boolean;
  summary: string;
  experience: Array<{
    id: string;
    role: string;
    company: string;
    period: string;
    highlights: string;
  }>;
  education: Array<{
    id: string;
    degree: string;
    institution: string;
    year: string;
  }>;
  projects: Array<{
    id: string;
    name: string;
    stack: string;
    summary: string;
  }>;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  headline: string;
  location: string;
  experienceLevel: ExperienceLevel;
  yearsOfExperience: number;
  skills: string[];
  education: EducationLevel;
  preferredWorkModes: WorkMode[];
  expectedSalaryLpa: number;
  bio: string;
  avatarVariant: 'aurora' | 'cobalt' | 'terracotta' | 'sage' | 'plum';
  companyId?: string; // for recruiter
  status: 'Active' | 'Suspended';
  verified: boolean;
}

export type ApplicationStage =
  | 'Submitted'
  | 'Under Review'
  | 'Shortlisted'
  | 'Interview Scheduled'
  | 'Offer Extended'
  | 'Hired'
  | 'Withdrawn'
  | 'Rejected';

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  companyId: string;
  applicantId: string;
  applicantName: string;
  applicantEmail: string;
  applicantHeadline: string;
  applicantSkills: string[];
  resumeName: string;
  coverNote: string;
  expectedCtc: string;
  noticePeriod: string;
  portfolioUrl: string;
  appliedAt: string;
  stage: ApplicationStage;
  matchScore: number;
}

export interface InterviewSchedule {
  id: string;
  applicationId: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  candidateName: string;
  interviewerName: string;
  dateTime: string;
  mode: 'Video Call' | 'On-site' | 'Phone Screen';
  meetingLinkOrVenue: string;
  round: string;
  status: 'Confirmed' | 'Pending' | 'Reschedule Requested' | 'Completed';
  notes: string;
}

export interface MessageThread {
  id: string;
  participantName: string;
  participantRole: string;
  companyName: string;
  jobTitle?: string;
  unreadCount: number;
  avatarVariant: UserProfile['avatarVariant'];
  messages: Array<{
    id: string;
    sender: 'me' | 'them';
    senderName: string;
    body: string;
    timestamp: string;
  }>;
}

export interface AppNotification {
  id: string;
  title: string;
  description: string;
  category: 'application' | 'interview' | 'alert' | 'system';
  createdAt: string;
  read: boolean;
  link?: string;
}

export interface SavedSearchAlert {
  id: string;
  name: string;
  query: string;
  location: string;
  minSalaryLpa: number;
  frequency: 'Instant' | 'Daily' | 'Weekly';
  active: boolean;
  createdAt: string;
}

export interface CommunityPost {
  id: string;
  authorName: string;
  authorRole: string;
  topic: 'Interview Prep' | 'Salary & Offers' | 'Resume Reviews' | 'Career Switch';
  title: string;
  body: string;
  createdAt: string;
  upvotes: number;
  upvotedByMe?: boolean;
  comments: Array<{
    id: string;
    authorName: string;
    body: string;
    createdAt: string;
  }>;
}

export interface ModerationReport {
  id: string;
  targetType: 'Job' | 'Company' | 'User';
  targetId: string;
  targetTitle: string;
  reason: string;
  reportedBy: string;
  createdAt: string;
  status: 'Open' | 'Resolved' | 'Dismissed';
}

export interface AuditLogEntry {
  id: string;
  actor: string;
  role: UserRole;
  action: string;
  target: string;
  timestamp: string;
}

export interface EmployerSubscription {
  id: string;
  companyId: string;
  companyName: string;
  plan: 'Starter' | 'Growth Enterprise' | 'Scale Custom';
  monthlyInr: number;
  seats: number;
  activeJobsLimit: number;
  status: 'Active' | 'Trial' | 'Paused';
  renewalDate: string;
}
