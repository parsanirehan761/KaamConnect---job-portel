import React, { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Bell,
  CheckCircle2,
  Compass,
  Download,
  FileText,
  IndianRupee,
  Layers,
  Plus,
  Printer,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { INDIAN_LOCATIONS, JOB_CATEGORIES, POPULAR_SKILLS } from '../data/jobs';
import type { JobCategory } from '../types';

interface RoadmapTrack {
  id: string;
  title: string;
  category: JobCategory;
  summary: string;
  stages: Array<{
    level: string;
    salaryRange: string;
    milestones: string[];
  }>;
}

const ROADMAPS: RoadmapTrack[] = [
  {
    id: 'fe',
    title: 'Frontend & Design Systems Engineer',
    category: 'Frontend Development',
    summary: 'From accessible semantic React foundations to multi-app design systems and Core Web Vitals leadership.',
    stages: [
      {
        level: 'Junior (0–2 yrs)',
        salaryRange: '₹6L – ₹12L',
        milestones: ['Semantic HTML5 & WCAG Keyboard Flows', 'TypeScript + React Hooks', 'Tailwind CSS & Responsive Grids'],
      },
      {
        level: 'Mid-Level (2–5 yrs)',
        salaryRange: '₹14L – ₹24L',
        milestones: ['Component Library & Design Tokens', 'Client State & Caching Architecture', 'Playwright / Testing Library Suites'],
      },
      {
        level: 'Senior / Staff (5+ yrs)',
        salaryRange: '₹26L – ₹52L',
        milestones: ['LCP/INP/CLS Profiling & Code Splitting', 'Monorepo Build Tooling (Vite)', 'Cross-org UI Governance'],
      },
    ],
  },
  {
    id: 'be',
    title: 'Backend & Distributed Systems',
    category: 'Backend Development',
    summary: 'Progress from clean REST APIs and SQL indexing to idempotent high-throughput ledgers and multi-region failover.',
    stages: [
      {
        level: 'Junior (0–2 yrs)',
        salaryRange: '₹7L – ₹14L',
        milestones: ['Node.js / Java / Python APIs', 'PostgreSQL Joins & Indexing', 'Docker & Git CI Basics'],
      },
      {
        level: 'Mid-Level (2–5 yrs)',
        salaryRange: '₹15L – ₹26L',
        milestones: ['Redis Caching & Rate Limiting', 'Kafka Event Streams & Retries', 'Observability & Tracing'],
      },
      {
        level: 'Senior / Principal (5+ yrs)',
        salaryRange: '₹28L – ₹62L',
        milestones: ['Idempotent Ledgers & Sharding', 'Multi-AZ Disaster Recovery', 'Service Mesh & Security Reviews'],
      },
    ],
  },
  {
    id: 'ai',
    title: 'Applied AI & Machine Learning Engineer',
    category: 'Artificial Intelligence',
    summary: 'Move from strong Python & statistics to grounded retrieval systems, benchmark harnesses, and low-latency GPU serving.',
    stages: [
      {
        level: 'Associate (0–2 yrs)',
        salaryRange: '₹9L – ₹16L',
        milestones: ['Python, NumPy, Pandas, SQL', 'Scikit-learn & PyTorch Basics', 'Evaluation Dataset Hygiene'],
      },
      {
        level: 'Mid-Level (2–5 yrs)',
        salaryRange: '₹18L – ₹32L',
        milestones: ['Fine-tuning & Embeddings Retrieval', 'Offline/Online A/B Eval Harnesses', 'FastAPI Model Serving'],
      },
      {
        level: 'Senior / Lead (5+ yrs)',
        salaryRange: '₹32L – ₹58L',
        milestones: ['vLLM / TensorRT Quantization', 'Guardrails, Privacy & Red Teaming', 'Domain Cost-Latency Optimization'],
      },
    ],
  },
  {
    id: 'ux',
    title: 'UI/UX Product Designer',
    category: 'UI/UX Design',
    summary: 'Grow from sharp Figma visual execution into user research synthesis, inclusive design tokens, and product strategy.',
    stages: [
      {
        level: 'Junior (0–2 yrs)',
        salaryRange: '₹6L – ₹11L',
        milestones: ['Auto-Layout & Interactive Prototypes', 'Typography & Visual Hierarchy', 'Design QA with Engineers'],
      },
      {
        level: 'Mid-Level (2–5 yrs)',
        salaryRange: '₹12L – ₹22L',
        milestones: ['Moderated Usability Studies', 'Multi-Theme Figma Variable Systems', 'WCAG Contrast & Screen Reader Specs'],
      },
      {
        level: 'Lead / Principal (5+ yrs)',
        salaryRange: '₹24L – ₹48L',
        milestones: ['Complex Enterprise Workflow IA', 'Cross-Product Design Systems Governance', 'Product Strategy Alignment'],
      },
    ],
  },
];

type TabKey = 'roadmaps' | 'skills' | 'salary' | 'resume' | 'alerts';

export const ResourcesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const {
    jobs,
    currentUser,
    updateProfile,
    resumes,
    addOrUpdateResume,
    setPrimaryResume,
    savedSearches,
    addSavedSearch,
    toggleSavedSearch,
    deleteSavedSearch,
    setFilters,
    showToast,
  } = usePortal();

  const initialTab = (searchParams.get('tab') as TabKey) || 'roadmaps';
  const [activeTab, setActiveTab] = useState<TabKey>(initialTab);

  // Roadmap milestone checklist state (local UI checkable)
  const [completedMilestones, setCompletedMilestones] = useState<string[]>([
    'Semantic HTML5 & WCAG Keyboard Flows',
    'TypeScript + React Hooks',
  ]);

  // Skill Gap Analyzer state
  const [targetCategory, setTargetCategory] = useState<JobCategory>('Frontend Development');
  const [customSkillInput, setCustomSkillInput] = useState('');

  // Salary Insights state
  const [salaryCity, setSalaryCity] = useState('');

  // Resume Builder state
  const activeResume = resumes.find((r) => r.isPrimary) ?? resumes[0];
  const [resumeDraft, setResumeDraft] = useState(activeResume);
  const [newSkillChip, setNewSkillChip] = useState('');

  // Saved alert form
  const [alertName, setAlertName] = useState('');
  const [alertQuery, setAlertQuery] = useState('');
  const [alertLocation, setAlertLocation] = useState('Bengaluru, KA');
  const [alertMinLpa, setAlertMinLpa] = useState(15);
  const [alertFreq, setAlertFreq] = useState<'Instant' | 'Daily' | 'Weekly'>('Daily');

  const switchTab = (t: TabKey) => {
    setActiveTab(t);
    setSearchParams({ tab: t });
  };

  // Skill gap deterministic computation across catalog jobs in targetCategory
  const skillGapReport = useMemo(() => {
    const catJobs = jobs.filter((j) => j.category === targetCategory);
    const freqMap: Record<string, number> = {};
    for (const j of catJobs) {
      for (const s of j.skills) {
        freqMap[s] = (freqMap[s] ?? 0) + 1;
      }
    }
    const topRequired = Object.entries(freqMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([skill, count]) => ({
        skill,
        count,
        pct: Math.round((count / Math.max(1, catJobs.length)) * 100),
        have: currentUser.skills.some(
          (us) =>
            us.toLowerCase() === skill.toLowerCase() ||
            skill.toLowerCase().includes(us.toLowerCase())
        ),
      }));

    const matched = topRequired.filter((x) => x.have);
    const missing = topRequired.filter((x) => !x.have);
    const readiness = topRequired.length
      ? Math.round((matched.length / topRequired.length) * 100)
      : 0;

    return { catJobsCount: catJobs.length, topRequired, matched, missing, readiness };
  }, [jobs, targetCategory, currentUser.skills]);

  // Salary benchmarks aggregated directly from live catalog
  const salaryStats = useMemo(() => {
    const scoped = salaryCity
      ? jobs.filter((j) => j.location === salaryCity)
      : jobs;

    return JOB_CATEGORIES.map((cat) => {
      const list = scoped.filter((j) => j.category === cat);
      if (list.length === 0) return null;
      const avgMin = Math.round(
        list.reduce((a, b) => a + b.salaryMinLpa, 0) / list.length
      );
      const avgMax = Math.round(
        list.reduce((a, b) => a + b.salaryMaxLpa, 0) / list.length
      );
      const peak = Math.max(...list.map((j) => j.salaryMaxLpa));
      return { category: cat, count: list.length, avgMin, avgMax, peak };
    })
      .filter((x): x is NonNullable<typeof x> => Boolean(x))
      .sort((a, b) => b.avgMax - a.avgMax);
  }, [jobs, salaryCity]);

  const handleAddSkillToProfile = (skill: string) => {
    const clean = skill.trim();
    if (!clean) return;
    if (!currentUser.skills.some((s) => s.toLowerCase() === clean.toLowerCase())) {
      updateProfile({ skills: [...currentUser.skills, clean] });
    }
    setCustomSkillInput('');
    setNewSkillChip('');
  };

  const handleRemoveSkill = (skill: string) => {
    updateProfile({ skills: currentUser.skills.filter((s) => s !== skill) });
  };

  const handleExportTxtResume = () => {
    const content = [
      `${currentUser.name.toUpperCase()}`,
      `${currentUser.headline} | ${currentUser.location} | ${currentUser.email}`,
      '',
      'SUMMARY',
      resumeDraft.summary,
      '',
      `SKILLS: ${currentUser.skills.join(', ')}`,
      '',
      'EXPERIENCE',
      ...resumeDraft.experience.map(
        (e) => `- ${e.role} at ${e.company} (${e.period})\n  ${e.highlights}`
      ),
      '',
      'EDUCATION',
      ...resumeDraft.education.map((ed) => `- ${ed.degree}, ${ed.institution} (${ed.year})`),
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentUser.name.replace(/\s+/g, '_')}_KaamConnect_Resume.txt`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Exported ATS plain-text resume', 'success');
  };

  return (
    <div className="animate-kc-fade">
      {/* Header Banner */}
      <section className="bg-[#151515] text-white py-10 border-b border-white/10 no-print">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#8CCFF0] text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#F1843B]" />
            Career Intelligence Suite
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">
            Career Resources &amp; Planning Tools
          </h1>
          <p className="text-sm text-white/70 mt-2 max-w-2xl">
            Structured career roadmaps, deterministic skill-gap overlap against our 315+ role
            catalog, INR salary benchmarks, ATS resume builder, and job alert automation.
          </p>

          {/* Navigation Tabs */}
          <div className="mt-6 flex flex-wrap gap-2">
            {(
              [
                { key: 'roadmaps', label: 'Career Roadmaps', Icon: Compass },
                { key: 'skills', label: 'Skill Gap Analysis', Icon: Layers },
                { key: 'salary', label: 'INR Salary Insights', Icon: IndianRupee },
                { key: 'resume', label: 'Resume Builder & Upload', Icon: FileText },
                { key: 'alerts', label: 'Saved Searches & Alerts', Icon: Bell },
              ] as const
            ).map(({ key, label, Icon }) => {
              const active = activeTab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => switchTab(key)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold transition-colors ${
                    active
                      ? 'bg-[#8CCFF0] text-[#151515]'
                      : 'bg-white/10 text-white/85 hover:bg-white/18'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* TAB 1: CAREER ROADMAPS */}
        {activeTab === 'roadmaps' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {ROADMAPS.map((track) => (
              <div
                key={track.id}
                className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="px-2.5 py-1 rounded-full bg-[#E2F2FC] text-[#151515] text-[11px] font-bold">
                      {track.category}
                    </span>
                    <h2 className="font-display text-xl font-bold text-[#151515] mt-2">
                      {track.title}
                    </h2>
                    <p className="text-xs text-[#777777] mt-1">{track.summary}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFilters((p) => ({ ...p, categories: [track.category] }));
                      navigate('/');
                    }}
                    className="shrink-0 px-3.5 py-2 rounded-full bg-[#151515] text-white text-xs font-bold hover:bg-[#30406B] transition-colors"
                  >
                    Open Roles →
                  </button>
                </div>

                <div className="space-y-3">
                  {track.stages.map((st) => (
                    <div
                      key={st.level}
                      className="p-4 rounded-2xl bg-[#F8F8F6] border border-[#E5E5E2]"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-bold text-[#151515]">{st.level}</span>
                        <span className="text-xs font-bold text-[#30406B] tabular-nums">
                          {st.salaryRange}
                        </span>
                      </div>
                      <div className="space-y-1.5">
                        {st.milestones.map((ms) => {
                          const done = completedMilestones.includes(ms);
                          return (
                            <label
                              key={ms}
                              className="flex items-center gap-2 text-xs text-[#151515]/85 cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                checked={done}
                                onChange={() =>
                                  setCompletedMilestones((prev) =>
                                    prev.includes(ms)
                                      ? prev.filter((x) => x !== ms)
                                      : [...prev, ms]
                                  )
                                }
                                className="accent-[#30406B] rounded"
                              />
                              <span className={done ? 'line-through text-[#777777]' : ''}>
                                {ms}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: DETERMINISTIC SKILL GAP ANALYZER */}
        {activeTab === 'skills' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-5">
              <div>
                <span className="px-2.5 py-1 rounded-full bg-[#F1F1EF] text-[#151515] text-[11px] font-bold">
                  Deterministic Skill Overlap
                </span>
                <h2 className="font-display text-lg font-bold text-[#151515] mt-2">
                  Target Role &amp; Your Stack
                </h2>
                <p className="text-xs text-[#777777] mt-1">
                  Transparent rule-based comparison against actual skill frequencies across our{' '}
                  {jobs.length}-role demo dataset.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#151515] mb-1">
                  Select Target Category
                </label>
                <select
                  value={targetCategory}
                  onChange={(e) => setTargetCategory(e.target.value as JobCategory)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] bg-[#F8F8F6] text-xs font-semibold outline-none focus:border-[#30406B]"
                >
                  {JOB_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#151515] mb-2">
                  Your Active Skills ({currentUser.skills.length})
                </label>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {currentUser.skills.map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#151515] text-white text-xs font-medium"
                    >
                      {s}
                      <button
                        type="button"
                        onClick={() => handleRemoveSkill(s)}
                        aria-label={`Remove ${s}`}
                        className="text-white/60 hover:text-white ml-0.5"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customSkillInput}
                    onChange={(e) => setCustomSkillInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddSkillToProfile(customSkillInput);
                      }
                    }}
                    placeholder="Add a skill (e.g., Kafka)"
                    className="flex-1 px-3 py-2 rounded-xl border border-[#E5E5E2] text-xs outline-none focus:border-[#30406B]"
                  />
                  <button
                    type="button"
                    onClick={() => handleAddSkillToProfile(customSkillInput)}
                    className="px-4 py-2 rounded-xl bg-[#30406B] text-white text-xs font-bold"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E5E2]">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#151515]">
                    {targetCategory} Readiness
                  </h3>
                  <p className="text-xs text-[#777777] mt-0.5">
                    Analyzed across {skillGapReport.catJobsCount} active demo openings
                  </p>
                </div>
                <div className="px-5 py-3 rounded-2xl bg-[#151515] text-white text-center">
                  <div className="font-display text-2xl font-bold tabular-nums text-[#8CCFF0]">
                    {skillGapReport.readiness}%
                  </div>
                  <div className="text-[10.5px] text-white/70">Skill Overlap</div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-4 rounded-2xl bg-[#CFF1E8]/45 border border-[#E5E5E2]">
                  <h4 className="font-display text-sm font-bold text-[#151515] mb-3 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#151515]" />
                    Matched Core Skills ({skillGapReport.matched.length})
                  </h4>
                  <div className="space-y-2">
                    {skillGapReport.matched.length === 0 ? (
                      <p className="text-xs text-[#777777]">
                        No direct overlap yet — add skills on the left or learn from the priority
                        list.
                      </p>
                    ) : (
                      skillGapReport.matched.map((item) => (
                        <div
                          key={item.skill}
                          className="flex items-center justify-between text-xs bg-white px-3 py-2 rounded-xl border border-[#E5E5E2]"
                        >
                          <span className="font-semibold text-[#151515]">{item.skill}</span>
                          <span className="text-[#777777] tabular-nums">
                            In {item.pct}% of roles
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#F9DCC9]/45 border border-[#E5E5E2]">
                  <h4 className="font-display text-sm font-bold text-[#151515] mb-3">
                    Priority Skills to Build ({skillGapReport.missing.length})
                  </h4>
                  <div className="space-y-2">
                    {skillGapReport.missing.map((item) => (
                      <div
                        key={item.skill}
                        className="flex items-center justify-between text-xs bg-white px-3 py-2 rounded-xl border border-[#E5E5E2]"
                      >
                        <div>
                          <span className="font-semibold text-[#151515]">{item.skill}</span>
                          <span className="text-[#777777] ml-2 tabular-nums">({item.pct}%)</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleAddSkillToProfile(item.skill)}
                          className="text-[11px] font-bold text-[#30406B] hover:underline"
                        >
                          + Mark Known
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setFilters((p) => ({ ...p, categories: [targetCategory] }));
                    navigate('/');
                  }}
                  className="px-5 py-2.5 rounded-full bg-[#151515] text-white text-xs font-bold hover:bg-[#30406B] transition-colors"
                >
                  Explore {targetCategory} Jobs →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SALARY INSIGHTS */}
        {activeTab === 'salary' && (
          <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5E5E2]">
              <div>
                <h2 className="font-display text-xl font-bold text-[#151515]">
                  Indian &amp; Remote Salary Benchmarks (INR LPA)
                </h2>
                <p className="text-xs text-[#777777] mt-0.5">
                  Live minimum-to-maximum compensation aggregates computed directly from our
                  illustrative catalog.
                </p>
              </div>
              <select
                aria-label="Filter salary insights by city"
                value={salaryCity}
                onChange={(e) => setSalaryCity(e.target.value)}
                className="px-4 py-2 rounded-full border border-[#E5E5E2] bg-[#F8F8F6] text-xs font-semibold outline-none"
              >
                <option value="">All Locations ({jobs.length} roles)</option>
                {INDIAN_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-3">
              {salaryStats.map((row) => {
                const maxScale = 65;
                const leftPct = Math.min(90, (row.avgMin / maxScale) * 100);
                const widthPct = Math.max(8, ((row.avgMax - row.avgMin) / maxScale) * 100);
                return (
                  <div
                    key={row.category}
                    className="grid grid-cols-1 md:grid-cols-12 items-center gap-3 p-3 rounded-2xl hover:bg-[#F8F8F6] transition-colors"
                  >
                    <div className="md:col-span-4">
                      <div className="text-xs font-bold text-[#151515]">{row.category}</div>
                      <div className="text-[11px] text-[#777777]">{row.count} demo openings</div>
                    </div>
                    <div className="md:col-span-5">
                      <div className="h-3.5 rounded-full bg-[#F1F1EF] relative overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#30406B]"
                          style={{ marginLeft: `${leftPct}%`, width: `${widthPct}%` }}
                        />
                      </div>
                    </div>
                    <div className="md:col-span-3 md:text-right text-xs font-bold text-[#151515] tabular-nums">
                      Avg ₹{row.avgMin}L – ₹{row.avgMax}L{' '}
                      <span className="text-[#777777] font-normal">(Peak ₹{row.peak}L)</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 4: RESUME BUILDER & UPLOAD */}
        {activeTab === 'resume' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-5 no-print">
              <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#151515]">
                  Upload or Switch Stored Resumes
                </h2>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const created = {
                      ...resumeDraft,
                      id: `res-${Date.now()}`,
                      fileName: file.name,
                      updatedAt: new Date().toISOString().slice(0, 10),
                      isPrimary: true,
                    };
                    addOrUpdateResume(created);
                    setPrimaryResume(created.id);
                    setResumeDraft(created);
                  }}
                  className="w-full text-xs text-[#777777] file:mr-3 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-bold file:bg-[#151515] file:text-white hover:file:bg-[#30406B]"
                />
                <div className="space-y-2">
                  {resumes.map((r) => (
                    <div
                      key={r.id}
                      className="flex items-center justify-between p-3 rounded-xl bg-[#F8F8F6] border border-[#E5E5E2] text-xs"
                    >
                      <div>
                        <div className="font-bold text-[#151515]">{r.fileName}</div>
                        <div className="text-[11px] text-[#777777]">Updated {r.updatedAt}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setPrimaryResume(r.id);
                          setResumeDraft(r);
                        }}
                        className={`px-3 py-1 rounded-full font-bold ${
                          r.isPrimary
                            ? 'bg-[#CFF1E8] text-[#151515]'
                            : 'bg-white border border-[#E5E5E2]'
                        }`}
                      >
                        {r.isPrimary ? 'Primary' : 'Use'}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4">
                <h2 className="font-display text-lg font-bold text-[#151515]">
                  Resume Content Editor
                </h2>
                <div>
                  <label className="block text-xs font-semibold mb-1">Professional Summary</label>
                  <textarea
                    rows={3}
                    value={resumeDraft.summary}
                    onChange={(e) => setResumeDraft({ ...resumeDraft, summary: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-[#E5E5E2] text-xs outline-none focus:border-[#30406B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Add Skill Chip</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={newSkillChip}
                      onChange={(e) => setNewSkillChip(e.target.value)}
                      placeholder={POPULAR_SKILLS.slice(0, 3).join(', ')}
                      className="flex-1 px-3 py-2 rounded-xl border border-[#E5E5E2] text-xs outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => handleAddSkillToProfile(newSkillChip)}
                      className="px-4 py-2 rounded-xl bg-[#30406B] text-white text-xs font-bold"
                    >
                      Add
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">Experience Entries</span>
                    <button
                      type="button"
                      onClick={() =>
                        setResumeDraft({
                          ...resumeDraft,
                          experience: [
                            ...resumeDraft.experience,
                            {
                              id: `exp-${Date.now()}`,
                              role: 'Software Engineer',
                              company: 'New Company',
                              period: '2024 – Present',
                              highlights: 'Delivered key feature milestones and improved reliability.',
                            },
                          ],
                        })
                      }
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#30406B]"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Role
                    </button>
                  </div>
                  {resumeDraft.experience.map((exp, idx) => (
                    <div key={exp.id} className="p-3 rounded-xl bg-[#F8F8F6] border border-[#E5E5E2] space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={exp.role}
                          onChange={(e) => {
                            const next = [...resumeDraft.experience];
                            next[idx] = { ...exp, role: e.target.value };
                            setResumeDraft({ ...resumeDraft, experience: next });
                          }}
                          className="px-2.5 py-1.5 rounded-lg border border-[#E5E5E2] bg-white text-xs font-semibold"
                        />
                        <input
                          type="text"
                          value={exp.company}
                          onChange={(e) => {
                            const next = [...resumeDraft.experience];
                            next[idx] = { ...exp, company: e.target.value };
                            setResumeDraft({ ...resumeDraft, experience: next });
                          }}
                          className="px-2.5 py-1.5 rounded-lg border border-[#E5E5E2] bg-white text-xs"
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={exp.highlights}
                        onChange={(e) => {
                          const next = [...resumeDraft.experience];
                          next[idx] = { ...exp, highlights: e.target.value };
                          setResumeDraft({ ...resumeDraft, experience: next });
                        }}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-[#E5E5E2] bg-white text-xs"
                      />
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    addOrUpdateResume({
                      ...resumeDraft,
                      updatedAt: new Date().toISOString().slice(0, 10),
                    })
                  }
                  className="w-full py-2.5 rounded-full bg-[#151515] text-white text-xs font-bold hover:bg-[#30406B] transition-colors"
                >
                  Save Resume Draft
                </button>
              </div>
            </div>

            {/* Live ATS A4 Resume Preview */}
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between mb-3 no-print">
                <span className="text-xs font-semibold text-[#777777]">
                  Live ATS-Friendly Preview
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleExportTxtResume}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#E5E5E2] text-xs font-bold hover:border-[#151515]"
                  >
                    <Download className="w-3.5 h-3.5" /> Export .TXT
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#151515] text-white text-xs font-bold"
                  >
                    <Printer className="w-3.5 h-3.5" /> Print / Save PDF
                  </button>
                </div>
              </div>

              <div className="bg-white border border-[#E5E5E2] rounded-[20px] p-8 sm:p-10 shadow-sm space-y-6">
                <header className="border-b-2 border-[#151515] pb-4">
                  <h2 className="font-display text-2xl font-bold text-[#151515]">
                    {currentUser.name}
                  </h2>
                  <p className="text-sm font-semibold text-[#30406B] mt-0.5">
                    {currentUser.headline}
                  </p>
                  <p className="text-xs text-[#777777] mt-1">
                    {currentUser.location} • {currentUser.email} • {currentUser.yearsOfExperience} yrs
                    experience
                  </p>
                </header>

                <section>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#30406B] mb-1.5">
                    Professional Summary
                  </h3>
                  <p className="text-xs text-[#151515]/85 leading-relaxed">{resumeDraft.summary}</p>
                </section>

                <section>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#30406B] mb-2">
                    Core Skills
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {currentUser.skills.map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-md bg-[#F8F8F6] border border-[#E5E5E2] text-[11px] font-semibold"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </section>

                <section>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#30406B] mb-2.5">
                    Experience
                  </h3>
                  <div className="space-y-3">
                    {resumeDraft.experience.map((exp) => (
                      <div key={exp.id}>
                        <div className="flex items-center justify-between text-xs font-bold">
                          <span>
                            {exp.role} — {exp.company}
                          </span>
                          <span className="text-[#777777] font-medium">{exp.period}</span>
                        </div>
                        <p className="text-xs text-[#151515]/80 mt-1 leading-relaxed">
                          {exp.highlights}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#30406B] mb-2">
                    Education &amp; Projects
                  </h3>
                  {resumeDraft.education.map((ed) => (
                    <div key={ed.id} className="text-xs text-[#151515] font-medium">
                      {ed.degree} — {ed.institution} ({ed.year})
                    </div>
                  ))}
                  {resumeDraft.projects.map((pr) => (
                    <div key={pr.id} className="text-xs text-[#151515]/85 mt-1.5">
                      <strong>{pr.name}</strong> ({pr.stack}): {pr.summary}
                    </div>
                  ))}
                </section>
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: SAVED SEARCHES & JOB ALERTS */}
        {activeTab === 'alerts' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!alertName.trim()) return;
                addSavedSearch({
                  name: alertName.trim(),
                  query: alertQuery.trim(),
                  location: alertLocation,
                  minSalaryLpa: alertMinLpa,
                  frequency: alertFreq,
                  active: true,
                });
                setAlertName('');
                setAlertQuery('');
              }}
              className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4 h-fit"
            >
              <h2 className="font-display text-lg font-bold text-[#151515]">
                Create Custom Job Alert
              </h2>
              <div>
                <label className="block text-xs font-semibold mb-1">Alert Name *</label>
                <input
                  type="text"
                  required
                  value={alertName}
                  onChange={(e) => setAlertName(e.target.value)}
                  placeholder="e.g., Remote Java Lead ₹30L+"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-xs outline-none focus:border-[#30406B]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Keywords / Role</label>
                <input
                  type="text"
                  value={alertQuery}
                  onChange={(e) => setAlertQuery(e.target.value)}
                  placeholder="e.g., Java Spring Boot"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-xs outline-none focus:border-[#30406B]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1">Location</label>
                  <select
                    value={alertLocation}
                    onChange={(e) => setAlertLocation(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#E5E5E2] text-xs bg-white"
                  >
                    <option value="">All Locations</option>
                    {INDIAN_LOCATIONS.map((l) => (
                      <option key={l} value={l}>
                        {l}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">Min Salary (LPA)</label>
                  <input
                    type="number"
                    min={0}
                    max={60}
                    value={alertMinLpa}
                    onChange={(e) => setAlertMinLpa(Number(e.target.value))}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#E5E5E2] text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">Digest Cadence</label>
                <select
                  value={alertFreq}
                  onChange={(e) =>
                    setAlertFreq(e.target.value as 'Instant' | 'Daily' | 'Weekly')
                  }
                  className="w-full px-3 py-2.5 rounded-xl border border-[#E5E5E2] text-xs bg-white"
                >
                  <option value="Instant">Instant</option>
                  <option value="Daily">Daily</option>
                  <option value="Weekly">Weekly</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-2.5 rounded-full bg-[#151515] text-white text-xs font-bold hover:bg-[#30406B] transition-colors"
              >
                Save Alert
              </button>
            </form>

            <div className="lg:col-span-2 space-y-3">
              {savedSearches.map((alert) => (
                <div
                  key={alert.id}
                  className="bg-white border border-[#E5E5E2] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-display text-base font-bold text-[#151515]">
                        {alert.name}
                      </h3>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10.5px] font-bold ${
                          alert.active
                            ? 'bg-[#CFF1E8] text-[#151515]'
                            : 'bg-[#F1F1EF] text-[#777777]'
                        }`}
                      >
                        {alert.active ? alert.frequency : 'Paused'}
                      </span>
                    </div>
                    <p className="text-xs text-[#777777] mt-1">
                      Query: “{alert.query || 'All'}” • Location: {alert.location || 'Pan-India'} •
                      Min ₹{alert.minSalaryLpa}L
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setFilters((p) => ({
                          ...p,
                          query: alert.query,
                          location: alert.location === 'Remote / India' ? '' : alert.location,
                          salaryMinLpa: alert.minSalaryLpa,
                        }));
                        navigate('/');
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#151515] text-white text-xs font-bold hover:bg-[#30406B]"
                    >
                      <Search className="w-3.5 h-3.5" /> Run Search
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleSavedSearch(alert.id)}
                      className="px-3 py-2 rounded-full border border-[#E5E5E2] text-xs font-semibold hover:border-[#151515]"
                    >
                      {alert.active ? 'Pause' : 'Resume'}
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteSavedSearch(alert.id)}
                      aria-label="Delete alert"
                      className="p-2 rounded-full border border-[#E5E5E2] text-[#777777] hover:text-red-600"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
