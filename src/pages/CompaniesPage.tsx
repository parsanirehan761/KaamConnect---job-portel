import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  Globe,
  MapPin,
  MessageSquare,
  Search,
  Star,
  Users,
} from 'lucide-react';
import { usePortal } from '../context/PortalContext';
import { ALL_INDUSTRIES } from '../data/jobs';
import { CompanyMark } from '../components/brand/KaamConnectLogo';
import { CompanyCoverBanner } from '../components/brand/Illustrations';
import { JobCard } from '../components/discovery/JobCard';

export const CompaniesPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const {
    companies,
    companyById,
    jobs,
    followedCompanyIds,
    toggleFollowCompany,
    startConversation,
    currentUser,
  } = usePortal();

  const [query, setQuery] = useState('');
  const [industry, setIndustry] = useState('');
  const [sizeFilter, setSizeFilter] = useState('');

  const jobCountByCompany = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const j of jobs) counts[j.companyId] = (counts[j.companyId] ?? 0) + 1;
    return counts;
  }, [jobs]);

  const filteredCompanies = useMemo(() => {
    const q = query.trim().toLowerCase();
    return companies.filter((c) => {
      if (
        q &&
        !`${c.name} ${c.tagline} ${c.headquarters} ${c.industry}`.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (industry && c.industry !== industry) return false;
      if (sizeFilter && c.size !== sizeFilter) return false;
      return true;
    });
  }, [companies, query, industry, sizeFilter]);

  if (id) {
    const company = companyById[id];
    if (!company) {
      return (
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <h1 className="font-display text-2xl font-bold">Company not found</h1>
          <Link
            to="/companies"
            className="inline-flex items-center gap-2 mt-4 px-5 py-2.5 rounded-full bg-[#151515] text-white text-xs font-bold"
          >
            <ArrowLeft className="w-4 h-4" /> All Companies
          </Link>
        </div>
      );
    }

    const companyJobs = jobs.filter((j) => j.companyId === company.id);
    const isFollowed = followedCompanyIds.includes(company.id);

    const handleContact = () => {
      startConversation(
        `${company.name} Talent Team`,
        'Recruiting Partner',
        company.name,
        `Hello ${company.name} team, I'd love to learn more about upcoming engineering & product openings.`
      );
      navigate(
        currentUser.role === 'recruiter'
          ? '/dashboard/recruiter/messages'
          : currentUser.role === 'admin'
            ? '/dashboard/admin/messages'
            : '/dashboard/seeker/messages'
      );
    };

    return (
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 animate-kc-fade">
        <Link
          to="/companies"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#777777] hover:text-[#151515] mb-4"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Companies Directory
        </Link>

        <div className="bg-white border border-[#E5E5E2] rounded-[26px] overflow-hidden">
          <div className="h-40 sm:h-48 relative">
            <CompanyCoverBanner variant={company.coverVariant} seed={company.name} />
            <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#151515]/85 text-white text-[11px] font-semibold">
              Demo Employer Profile
            </span>
          </div>
          <div className="px-6 sm:px-8 pb-7">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 -mt-9 relative z-10">
              <div className="flex items-end gap-4">
                <div className="p-1.5 rounded-2xl bg-white border border-[#E5E5E2] shadow-md">
                  <CompanyMark
                    name={company.name}
                    pattern={company.logoPattern}
                    primary={company.brandPrimary}
                    secondary={company.brandSecondary}
                    textColor={company.brandText}
                    size={72}
                  />
                </div>
                <div className="pb-1">
                  <div className="flex items-center gap-2">
                    <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#151515]">
                      {company.name}
                    </h1>
                    {company.verified && (
                      <CheckCircle2 className="w-5 h-5 text-[#30406B]" aria-label="Verified demo profile" />
                    )}
                  </div>
                  <p className="text-sm text-[#777777] mt-0.5">{company.tagline}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => toggleFollowCompany(company.id, company.name)}
                  className={`px-5 py-2.5 rounded-full text-xs font-bold border transition-colors ${
                    isFollowed
                      ? 'bg-[#151515] text-white border-[#151515]'
                      : 'bg-white text-[#151515] border-[#E5E5E2] hover:border-[#151515]'
                  }`}
                >
                  {isFollowed ? 'Following ✓' : 'Follow Company'}
                </button>
                <button
                  type="button"
                  onClick={handleContact}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#30406B] text-white text-xs font-bold hover:bg-[#151515] transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  Message Talent Team
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6 pt-6 border-t border-[#E5E5E2]">
              <div className="lg:col-span-2 space-y-5">
                <div>
                  <h2 className="font-display text-base font-bold text-[#151515] mb-2">About</h2>
                  <p className="text-sm text-[#151515]/85 leading-relaxed">{company.description}</p>
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#151515] mb-2">
                    Culture &amp; Values
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {company.culture.map((trait) => (
                      <span
                        key={trait}
                        className="px-3.5 py-1.5 rounded-full bg-[#F8F8F6] border border-[#E5E5E2] text-xs font-semibold text-[#151515]"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-[#151515] mb-2">
                    Employee Benefits
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {company.benefits.map((b) => (
                      <div
                        key={b}
                        className="px-3.5 py-2.5 rounded-xl bg-[#CFF1E8]/45 border border-[#E5E5E2] text-xs font-medium text-[#151515]"
                      >
                        {b}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-[#F8F8F6] border border-[#E5E5E2] rounded-2xl p-5 space-y-3 h-fit">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#777777]">Demo Rating</span>
                  <span className="font-bold text-[#151515] inline-flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-[#F1843B] text-[#F1843B]" />
                    {company.rating} / 5.0
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#777777]">Headquarters</span>
                  <span className="font-semibold text-[#151515]">{company.headquarters}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#777777]">Company Size</span>
                  <span className="font-semibold text-[#151515]">{company.size}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#777777]">Industry</span>
                  <span className="font-semibold text-[#151515]">{company.industry}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#777777]">Founded</span>
                  <span className="font-semibold text-[#151515]">{company.founded}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#777777]">Website (Demo)</span>
                  <span className="font-semibold text-[#30406B] inline-flex items-center gap-1">
                    <Globe className="w-3 h-3" />
                    {company.website}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="mt-8">
          <h2 className="font-display text-xl font-bold text-[#151515] mb-4">
            Open Demo Roles at {company.name} ({companyJobs.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {companyJobs.map((job) => (
              <JobCard key={job.id} job={job} viewMode="grid" />
            ))}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="animate-kc-fade">
      {/* Dark Directory Header */}
      <section className="bg-[#151515] text-white py-10 border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl sm:text-4xl font-bold">
            Explore {companies.length} Demo Employers
          </h1>
          <p className="text-sm text-white/70 mt-2 max-w-2xl">
            Every organization below features an original KaamConnect visual identity, culture
            profile, and illustrative openings across India &amp; remote teams.
          </p>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-3">
            <div className="md:col-span-2 flex items-center bg-[#202020] border border-white/15 rounded-full px-4 py-2.5">
              <Search className="w-4 h-4 text-[#8CCFF0] mr-2.5 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search company, city, or mission..."
                className="w-full bg-transparent text-sm text-white placeholder:text-white/45 outline-none"
              />
            </div>

            <select
              aria-label="Filter by industry"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="bg-[#202020] border border-white/15 rounded-full px-4 py-2.5 text-xs font-medium text-white outline-none [&>option]:text-[#151515]"
            >
              <option value="">All Industries</option>
              {ALL_INDUSTRIES.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by company size"
              value={sizeFilter}
              onChange={(e) => setSizeFilter(e.target.value)}
              className="bg-[#202020] border border-white/15 rounded-full px-4 py-2.5 text-xs font-medium text-white outline-none [&>option]:text-[#151515]"
            >
              <option value="">All Company Sizes</option>
              <option value="Startup (1-50)">Startup (1-50)</option>
              <option value="Growth (51-250)">Growth (51-250)</option>
              <option value="Mid-Market (251-1000)">Mid-Market (251-1000)</option>
              <option value="Enterprise (1000+)">Enterprise (1000+)</option>
            </select>
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCompanies.map((c) => {
            const count = jobCountByCompany[c.id] ?? 0;
            const followed = followedCompanyIds.includes(c.id);
            return (
              <article
                key={c.id}
                className="bg-white border border-[#E5E5E2] hover:border-[#151515]/30 rounded-[24px] overflow-hidden flex flex-col justify-between transition-all hover:shadow-md"
              >
                <div>
                  <div className="h-20 relative">
                    <CompanyCoverBanner variant={c.coverVariant} seed={c.name} />
                  </div>
                  <div className="px-5 pb-5">
                    <div className="flex items-end justify-between -mt-6 relative z-10">
                      <div className="p-1 rounded-2xl bg-white border border-[#E5E5E2] shadow-xs">
                        <CompanyMark
                          name={c.name}
                          pattern={c.logoPattern}
                          primary={c.brandPrimary}
                          secondary={c.brandSecondary}
                          textColor={c.brandText}
                          size={48}
                        />
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-[#F8F8F6] border border-[#E5E5E2] text-xs font-bold inline-flex items-center gap-1">
                        <Star className="w-3 h-3 fill-[#F1843B] text-[#F1843B]" />
                        {c.rating}
                      </span>
                    </div>

                    <Link
                      to={`/companies/${c.id}`}
                      className="block font-display text-lg font-bold text-[#151515] hover:text-[#30406B] mt-3"
                    >
                      {c.name}
                    </Link>
                    <p className="text-xs text-[#777777] mt-1 line-clamp-2">{c.tagline}</p>

                    <div className="mt-4 flex flex-wrap gap-2 text-[11px] text-[#777777]">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F8F8F6] border border-[#E5E5E2] text-[#151515] font-medium">
                        <Building2 className="w-3 h-3 text-[#30406B]" />
                        {c.industry}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F8F8F6] border border-[#E5E5E2] text-[#151515] font-medium">
                        <MapPin className="w-3 h-3 text-[#30406B]" />
                        {c.headquarters}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F8F8F6] border border-[#E5E5E2] text-[#151515] font-medium">
                        <Users className="w-3 h-3 text-[#30406B]" />
                        {c.size}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-5 py-3.5 border-t border-[#E5E5E2] bg-[#F8F8F6] flex items-center justify-between gap-2">
                  <Link
                    to={`/companies/${c.id}`}
                    className="text-xs font-bold text-[#30406B] hover:underline tabular-nums"
                  >
                    {count} Open {count === 1 ? 'Role' : 'Roles'} →
                  </Link>
                  <button
                    type="button"
                    onClick={() => toggleFollowCompany(c.id, c.name)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                      followed
                        ? 'bg-[#151515] text-white border-[#151515]'
                        : 'bg-white text-[#151515] border-[#E5E5E2] hover:border-[#151515]'
                    }`}
                  >
                    {followed ? 'Following' : 'Follow'}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
