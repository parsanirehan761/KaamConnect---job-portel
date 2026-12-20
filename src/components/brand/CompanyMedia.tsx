import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Building2, MapPin, Star, Users } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { CompanyCoverBanner } from './Illustrations';
import { CompanyMark } from './KaamConnectLogo';
import type { Company } from '../../types';

interface LogoImageProps {
  company: Pick<
    Company,
    | 'id'
    | 'name'
    | 'companyLogo'
    | 'logoPattern'
    | 'brandPrimary'
    | 'brandSecondary'
    | 'brandText'
  >;
  size?: number;
  className?: string;
}

export const CompanyLogoImage: React.FC<LogoImageProps> = ({
  company,
  size = 44,
  className = '',
}) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed || !company.companyLogo) {
    return (
      <CompanyMark
        name={company.name}
        pattern={company.logoPattern}
        primary={company.brandPrimary}
        secondary={company.brandSecondary}
        textColor={company.brandText}
        size={size}
        className={className}
      />
    );
  }

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative shrink-0 rounded-xl overflow-hidden bg-[#F1F1EF] aspect-square shadow-xs ${className}`}
    >
      {!loaded && (
        <div
          className="absolute inset-0 bg-[#F1F1EF] animate-pulse"
          aria-hidden="true"
        />
      )}
      <img
        src={company.companyLogo}
        alt={`${company.name} logo`}
        width={size}
        height={size}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};

interface CoverImageProps {
  company: Pick<Company, 'id' | 'name' | 'companyCover' | 'coverVariant'>;
  className?: string;
  heightClass?: string;
}

export const CompanyCoverImage: React.FC<CoverImageProps> = ({
  company,
  className = '',
  heightClass = 'h-24',
}) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed || !company.companyCover) {
    return (
      <div className={`relative w-full overflow-hidden ${heightClass} ${className}`}>
        <CompanyCoverBanner variant={company.coverVariant} seed={company.name} />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#F1F1EF] ${heightClass} ${className}`}
    >
      {!loaded && (
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#F1F1EF] via-[#F8F8F6] to-[#F1F1EF] animate-pulse"
          aria-hidden="true"
        />
      )}
      <img
        src={company.companyCover}
        alt={`${company.name} brand cover banner`}
        width={960}
        height={240}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};

interface CompanyCardProps {
  company: Company;
  openCount: number;
  compact?: boolean;
}

export const CompanyCard: React.FC<CompanyCardProps> = React.memo(
  ({ company, openCount, compact = false }) => {
    const { followedCompanyIds, toggleFollowCompany } = usePortal();
    const followed = followedCompanyIds.includes(company.id);

    return (
      <article className="group bg-white border border-[#E5E5E2] hover:border-[#151515]/30 rounded-[24px] overflow-hidden flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
        <div>
          {/* Unique Industry Cover Banner */}
          <div className="relative">
            <CompanyCoverImage
              company={company}
              heightClass={compact ? 'h-24' : 'h-28 sm:h-32'}
            />
            <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-white/88 backdrop-blur-xs text-[#151515] text-[10px] font-bold border border-black/8">
              Demo Brand
            </span>
          </div>

          <div className="px-5 pb-5">
            {/* Overlapping Brand Logo + Demo Rating */}
            <div className="flex items-end justify-between -mt-7 relative z-10">
              <Link
                to={`/companies/${company.id}`}
                aria-label={`View ${company.name}`}
                className="p-1 rounded-2xl bg-white border border-[#E5E5E2] shadow-md group-hover:scale-[1.03] transition-transform"
              >
                <CompanyLogoImage company={company} size={compact ? 48 : 54} />
              </Link>

              <span
                title="Illustrative demo employer rating"
                className="px-2.5 py-1 rounded-full bg-[#F8F8F6] border border-[#E5E5E2] text-xs font-bold text-[#151515] inline-flex items-center gap-1 tabular-nums"
              >
                <Star className="w-3 h-3 fill-[#F1843B] text-[#F1843B]" />
                {company.rating.toFixed(1)}
              </span>
            </div>

            <Link
              to={`/companies/${company.id}`}
              className="block font-display text-[17px] font-bold text-[#151515] group-hover:text-[#30406B] transition-colors mt-3 truncate"
            >
              {company.name}
            </Link>
            <p className="text-xs text-[#777777] mt-1 line-clamp-2 leading-relaxed min-h-[38px]">
              {company.description}
            </p>

            {/* Metadata Pills */}
            <div className="mt-3.5 flex flex-wrap gap-1.5 text-[11px]">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F8F8F6] border border-[#E5E5E2] text-[#151515] font-semibold">
                <Building2 className="w-3 h-3 text-[#30406B]" />
                {company.industry}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F8F8F6] border border-[#E5E5E2] text-[#151515] font-medium">
                <MapPin className="w-3 h-3 text-[#30406B]" />
                {company.headquarters}
              </span>
              {!compact && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F8F8F6] border border-[#E5E5E2] text-[#151515] font-medium">
                  <Users className="w-3 h-3 text-[#30406B]" />
                  {company.size}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-3.5 border-t border-[#E5E5E2] bg-[#F8F8F6] flex items-center justify-between gap-2">
          <Link
            to={`/companies/${company.id}`}
            className="text-xs font-bold text-[#30406B] hover:underline tabular-nums"
          >
            {openCount} Open {openCount === 1 ? 'Position' : 'Positions'} →
          </Link>

          <button
            type="button"
            onClick={() => toggleFollowCompany(company.id, company.name)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
              followed
                ? 'bg-[#151515] text-white border-[#151515]'
                : 'bg-white text-[#151515] border-[#E5E5E2] hover:border-[#151515]'
            }`}
          >
            {followed ? 'Following ✓' : 'Follow'}
          </button>
        </div>
      </article>
    );
  }
);
