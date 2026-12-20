import React from 'react';
import type { PastelTheme } from '../../types';

export const SidebarPromoIllustration: React.FC = () => (
  <svg
    viewBox="0 0 260 112"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-24 select-none"
    aria-hidden="true"
  >
    <rect x="6" y="10" width="248" height="92" rx="14" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.09)" />
    <path d="M26 78C64 26 116 92 168 38C194 12 222 46 238 28" stroke="#8CCFF0" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="4 4" />
    <circle cx="48" cy="56" r="16" fill="#30406B" stroke="#8CCFF0" strokeWidth="1.5" />
    <circle cx="48" cy="56" r="5" fill="#F1843B" />
    <circle cx="132" cy="64" r="19" fill="#1F1F1F" stroke="#F9DCC9" strokeWidth="1.5" />
    <path d="M126 64L130.5 68.5L139 60" stroke="#CFF1E8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="212" cy="40" r="15" fill="#2A2A2A" stroke="#E5DDF7" strokeWidth="1.5" />
    <rect x="206" y="34" width="12" height="12" rx="3" fill="#8CCFF0" />
    <circle cx="90" cy="30" r="4" fill="#F1843B" />
    <circle cx="176" cy="80" r="4" fill="#CFF1E8" />
  </svg>
);

const COVER_BG: Record<PastelTheme, { bg: string; shape1: string; shape2: string; stroke: string }> = {
  peach: { bg: '#F9DCC9', shape1: '#F1843B', shape2: '#30406B', stroke: '#151515' },
  mint: { bg: '#CFF1E8', shape1: '#30406B', shape2: '#8CCFF0', stroke: '#151515' },
  lavender: { bg: '#E5DDF7', shape1: '#30406B', shape2: '#F1843B', stroke: '#151515' },
  blue: { bg: '#E2F2FC', shape1: '#30406B', shape2: '#8CCFF0', stroke: '#151515' },
  pink: { bg: '#F7DFED', shape1: '#F1843B', shape2: '#30406B', stroke: '#151515' },
  gray: { bg: '#F1F1EF', shape1: '#151515', shape2: '#8CCFF0', stroke: '#777777' },
};

export const CompanyCoverBanner: React.FC<{ variant: PastelTheme; seed: string }> = ({
  variant,
  seed,
}) => {
  const palette = COVER_BG[variant] ?? COVER_BG.blue;
  const shift = (seed.charCodeAt(0) || 65) % 40;

  return (
    <svg
      viewBox="0 0 960 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
      className="w-full h-full"
      aria-hidden="true"
    >
      <rect width="960" height="180" fill={palette.bg} />
      <circle cx={780 - shift * 2} cy={40 + shift} r="130" fill={palette.shape2} fillOpacity="0.16" />
      <circle cx={880 - shift} cy={145} r="85" fill={palette.shape1} fillOpacity="0.18" />
      <path
        d={`M0 ${130 - shift / 2} C 220 ${40 + shift}, 460 ${170 - shift}, 960 ${65 + shift / 2}`}
        stroke={palette.stroke}
        strokeOpacity="0.12"
        strokeWidth="2"
      />
      <path
        d={`M0 ${160 - shift / 3} C 260 ${95 + shift / 2}, 580 30, 960 ${125 - shift / 2}`}
        stroke={palette.shape1}
        strokeOpacity="0.22"
        strokeWidth="2.5"
        strokeDasharray="8 6"
      />
      <rect x={60 + shift} y="34" width="18" height="18" rx="5" fill={palette.shape2} fillOpacity="0.22" />
      <circle cx={190 + shift * 2} cy="126" r="7" fill={palette.shape1} fillOpacity="0.35" />
    </svg>
  );
};

export const EmptySearchIllustration: React.FC = () => (
  <svg
    width="136"
    height="104"
    viewBox="0 0 136 104"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <rect x="12" y="14" width="88" height="62" rx="14" fill="#F1F1EF" stroke="#E5E5E2" strokeWidth="2" />
    <rect x="24" y="28" width="44" height="8" rx="4" fill="#E5E5E2" />
    <rect x="24" y="44" width="60" height="8" rx="4" fill="#E5E5E2" />
    <circle cx="96" cy="64" r="24" fill="#FFFFFF" stroke="#151515" strokeWidth="2.5" />
    <path d="M114 82L126 94" stroke="#F1843B" strokeWidth="4" strokeLinecap="round" />
    <path d="M89 58L103 70M103 58L89 70" stroke="#30406B" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const HeroEditorialGraphic: React.FC = () => (
  <svg
    viewBox="0 0 380 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-auto"
    aria-hidden="true"
  >
    <rect x="16" y="14" width="164" height="92" rx="18" fill="#F9DCC9" stroke="#E5E5E2" />
    <rect x="30" y="30" width="28" height="28" rx="8" fill="#151515" />
    <circle cx="44" cy="44" r="6" fill="#F1843B" />
    <rect x="68" y="32" width="82" height="9" rx="4.5" fill="#151515" fillOpacity="0.82" />
    <rect x="68" y="48" width="54" height="7" rx="3.5" fill="#151515" fillOpacity="0.35" />
    <rect x="30" y="72" width="64" height="20" rx="10" fill="#FFFFFF" />
    <rect x="102" y="72" width="60" height="20" rx="10" fill="#FFFFFF" />

    <rect x="196" y="28" width="168" height="92" rx="18" fill="#CFF1E8" stroke="#E5E5E2" />
    <rect x="210" y="44" width="28" height="28" rx="8" fill="#30406B" />
    <rect x="248" y="46" width="86" height="9" rx="4.5" fill="#151515" fillOpacity="0.82" />
    <rect x="248" y="62" width="60" height="7" rx="3.5" fill="#151515" fillOpacity="0.35" />
    <rect x="210" y="86" width="76" height="20" rx="10" fill="#FFFFFF" />
    <rect x="294" y="86" width="52" height="20" rx="10" fill="#151515" />

    <rect x="86" y="114" width="196" height="94" rx="18" fill="#E5DDF7" stroke="#E5E5E2" />
    <rect x="102" y="130" width="32" height="32" rx="9" fill="#151515" />
    <path d="M112 146L117 151L126 141" stroke="#8CCFF0" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="146" y="134" width="110" height="10" rx="5" fill="#151515" fillOpacity="0.85" />
    <rect x="146" y="152" width="78" height="7" rx="3.5" fill="#151515" fillOpacity="0.35" />
    <rect x="102" y="174" width="90" height="20" rx="10" fill="#FFFFFF" />
    <rect x="200" y="174" width="66" height="20" rx="10" fill="#30406B" />
  </svg>
);
