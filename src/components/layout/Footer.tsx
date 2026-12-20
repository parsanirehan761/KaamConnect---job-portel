import React from 'react';
import { Link } from 'react-router-dom';
import { KaamConnectLogo } from '../brand/KaamConnectLogo';

export const Footer: React.FC = () => (
  <footer className="bg-[#151515] text-white border-t border-white/10 mt-16 no-print">
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-3">
          <KaamConnectLogo variant="dark" showTagline />
          <p className="text-xs text-white/65 leading-relaxed max-w-xs">
            Enterprise recruitment workspace crafted for calm job discovery, transparent INR salary
            benchmarks, and unified Seeker, Recruiter, and Admin operations.
          </p>
        </div>

        <div>
          <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white/50 mb-3">
            Explore
          </h3>
          <ul className="space-y-2 text-xs text-white/80">
            <li><Link to="/" className="hover:text-[#8CCFF0] transition-colors">Find Jobs (315+ Demo Roles)</Link></li>
            <li><Link to="/companies" className="hover:text-[#8CCFF0] transition-colors">Companies Directory</Link></li>
            <li><Link to="/resources" className="hover:text-[#8CCFF0] transition-colors">Career Roadmaps & Salary Insights</Link></li>
            <li><Link to="/compare" className="hover:text-[#8CCFF0] transition-colors">Compare Jobs</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white/50 mb-3">
            Workspaces
          </h3>
          <ul className="space-y-2 text-xs text-white/80">
            <li><Link to="/dashboard/seeker" className="hover:text-[#8CCFF0] transition-colors">Job Seeker Dashboard</Link></li>
            <li><Link to="/dashboard/recruiter" className="hover:text-[#8CCFF0] transition-colors">Recruiter ATS & Hiring</Link></li>
            <li><Link to="/dashboard/admin" className="hover:text-[#8CCFF0] transition-colors">Admin Platform Operations</Link></li>
            <li><Link to="/community" className="hover:text-[#8CCFF0] transition-colors">Peer Community Forum</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white/50 mb-3">
            Transparency
          </h3>
          <p className="text-xs text-white/65 leading-relaxed">
            All listings, companies, and candidate profiles shown in this workspace are structured
            illustrative demo data for product evaluation, not verified live vacancies.
          </p>
          <Link
            to="/about"
            className="inline-block mt-3 text-xs font-semibold text-[#8CCFF0] hover:underline"
          >
            Read KaamConnect Architecture & Disclosure
          </Link>
        </div>
      </div>

      <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11.5px] text-white/55">
        <span>© 2026 KaamConnect — Find Your People. Build Your Future.</span>
        <span>Demo Platform • Built with React, TypeScript & Tailwind CSS</span>
      </div>
    </div>
  </footer>
);
