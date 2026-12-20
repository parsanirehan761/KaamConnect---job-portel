import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Info, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { HeroEditorialGraphic } from '../components/brand/Illustrations';
import { KaamConnectLogo } from '../components/brand/KaamConnectLogo';
import { usePortal } from '../context/PortalContext';

const PALETTE_SWATCHES = [
  { name: 'Deep Black', hex: '#151515', role: 'Header & Core Actions' },
  { name: 'Warm White', hex: '#F8F8F6', role: 'Primary Workspace' },
  { name: 'Royal Blue', hex: '#30406B', role: 'Primary Interactive' },
  { name: 'Fresh Sky Blue', hex: '#8CCFF0', role: 'Dark Accent & Highlights' },
  { name: 'Orange Accent', hex: '#F1843B', role: 'Selected & Active States' },
  { name: 'Soft Peach', hex: '#F9DCC9', role: 'Job Card Surface' },
  { name: 'Mint Green', hex: '#CFF1E8', role: 'Job Card Surface' },
  { name: 'Lavender', hex: '#E5DDF7', role: 'Job Card Surface' },
  { name: 'Soft Pink', hex: '#F7DFED', role: 'Job Card Surface' },
];

export const AboutPage: React.FC = () => {
  const { jobs, companies, showToast } = usePortal();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleContact = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.includes('@') || message.trim().length < 10) return;
    setSent(true);
    showToast('Inquiry received (local demo simulation)', 'success');
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="animate-kc-fade">
      <section className="bg-[#151515] text-white py-12 border-b border-white/10">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <KaamConnectLogo variant="dark" showTagline />
            <h1 className="font-display text-3xl sm:text-5xl font-bold leading-tight pt-2">
              Find Your People.
              <br />
              <span className="text-[#8CCFF0]">Build Your Future.</span>
            </h1>
            <p className="text-sm sm:text-base text-white/75 max-w-xl leading-relaxed">
              KaamConnect is an enterprise recruitment platform designed to bring calm clarity,
              structured Indian INR compensation transparency, and connected Seeker–Recruiter–Admin
              workflows together.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/"
                className="px-6 py-3 rounded-full bg-[#8CCFF0] text-[#151515] text-xs font-bold hover:bg-white transition-colors"
              >
                Explore {jobs.length} Demo Roles
              </Link>
              <Link
                to="/dashboard/recruiter"
                className="px-6 py-3 rounded-full bg-white/10 text-white text-xs font-bold hover:bg-white/20 transition-colors"
              >
                Try Recruiter ATS
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <HeroEditorialGraphic />
          </div>
        </div>
      </section>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        {/* Transparent Demo Data & AI Notice */}
        <section className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E2F2FC] text-[#151515] text-xs font-bold">
              <Info className="w-3.5 h-3.5 text-[#30406B]" />
              Demo Dataset Disclosure
            </div>
            <h2 className="font-display text-xl font-bold text-[#151515]">
              Illustrative Listings, Not Live External Vacancies
            </h2>
            <p className="text-xs sm:text-sm text-[#777777] leading-relaxed">
              All {jobs.length} openings and {companies.length} employer brands seeded in KaamConnect
              are structured demo entries created for product evaluation and workflow testing. Roles
              created by Recruiters inside this session persist locally in your browser.
            </p>
          </div>
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F9DCC9] text-[#151515] text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#F1843B]" />
              Honest Matching Logic
            </div>
            <h2 className="font-display text-xl font-bold text-[#151515]">
              Deterministic Matching &amp; Skill Overlap
            </h2>
            <p className="text-xs sm:text-sm text-[#777777] leading-relaxed">
              Profile Fit scores and Skill Gap percentages are computed deterministically from
              explicit skill tags, experience level, location, and CTC alignment — never overstated
              as external generative AI unless an actual AI endpoint is configured.
            </p>
          </div>
        </section>

        {/* Enterprise Workspaces */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              title: 'Job Seeker Workspace',
              Icon: Users,
              bg: 'bg-[#CFF1E8]/50',
              bullets: [
                '315+ filterable demo roles & pastel cards',
                'Interactive ATS Resume Builder & PDF print',
                'Live application tracker & interview calendar',
              ],
              to: '/dashboard/seeker',
            },
            {
              title: 'Recruiter & Employer ATS',
              Icon: CheckCircle2,
              bg: 'bg-[#E2F2FC]/55',
              bullets: [
                'Publish new roles directly into Find Jobs',
                'Kanban ATS pipeline synced with candidates',
                'Schedule interviews & view hiring funnel charts',
              ],
              to: '/dashboard/recruiter',
            },
            {
              title: 'Platform Admin Operations',
              Icon: ShieldCheck,
              bg: 'bg-[#E5DDF7]/55',
              bullets: [
                'Verify companies, moderate reports & jobs',
                'Manage 26 categories & employer subscriptions',
                'Full audit log tracking & workspace controls',
              ],
              to: '/dashboard/admin',
            },
          ].map(({ title, Icon, bg, bullets, to }) => (
            <div
              key={title}
              className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 flex flex-col justify-between"
            >
              <div>
                <div className={`w-10 h-10 rounded-2xl ${bg} flex items-center justify-center mb-4`}>
                  <Icon className="w-5 h-5 text-[#151515]" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#151515]">{title}</h3>
                <ul className="mt-3 space-y-2 text-xs text-[#777777]">
                  {bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#30406B] mt-1.5 shrink-0" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to={to}
                className="mt-5 inline-flex items-center justify-center py-2.5 rounded-full bg-[#151515] text-white text-xs font-bold hover:bg-[#30406B] transition-colors"
              >
                Open Workspace →
              </Link>
            </div>
          ))}
        </section>

        {/* KaamConnect Design System */}
        <section className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 sm:p-8">
          <h2 className="font-display text-xl font-bold text-[#151515] mb-4">
            KaamConnect Color &amp; Design System
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-3">
            {PALETTE_SWATCHES.map((s) => (
              <div key={s.name} className="border border-[#E5E5E2] rounded-2xl p-2.5 bg-[#F8F8F6]">
                <div
                  className="h-12 rounded-xl border border-black/10 mb-2"
                  style={{ backgroundColor: s.hex }}
                />
                <div className="text-[11px] font-bold text-[#151515]">{s.name}</div>
                <div className="text-[10px] font-mono text-[#777777]">{s.hex}</div>
                <div className="text-[10px] text-[#777777] mt-0.5">{s.role}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact Form */}
        <section className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 sm:p-8 max-w-2xl">
          <h2 className="font-display text-xl font-bold text-[#151515] mb-1">
            Contact KaamConnect Team
          </h2>
          <p className="text-xs text-[#777777] mb-4">
            Have feedback on this demo recruitment platform? Send a test message below.
          </p>
          {sent && (
            <div className="mb-4 px-4 py-3 rounded-xl bg-[#CFF1E8] text-[#151515] text-xs font-semibold">
              Thanks for your note! Message logged in this demo session.
            </div>
          )}
          <form onSubmit={handleContact} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Name"
                className="px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm outline-none focus:border-[#30406B]"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.in"
                className="px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm outline-none focus:border-[#30406B]"
              />
            </div>
            <textarea
              rows={3}
              required
              minLength={10}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your feedback or enterprise inquiry..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm outline-none focus:border-[#30406B]"
            />
            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-[#151515] text-white text-xs font-bold hover:bg-[#30406B] transition-colors"
            >
              Send Message
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};
