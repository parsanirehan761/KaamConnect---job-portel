import React from 'react';
import type { LogoPattern, UserProfile } from '../../types';

interface LogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  compact?: boolean;
  className?: string;
}

export const KaamConnectLogo: React.FC<LogoProps> = ({
  variant = 'light',
  showTagline = false,
  compact = false,
  className = '',
}) => {
  const isDarkBg = variant === 'dark';
  const primaryFill = isDarkBg ? '#FFFFFF' : '#151515';
  const ribbonFill = isDarkBg ? '#8CCFF0' : '#30406B';
  const textColor = isDarkBg ? 'text-white' : 'text-[#151515]';
  const subColor = isDarkBg ? 'text-white/60' : 'text-[#777777]';

  return (
    <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        <rect
          width="64"
          height="64"
          rx="16"
          fill={isDarkBg ? '#232323' : '#151515'}
          stroke={isDarkBg ? 'rgba(255,255,255,0.14)' : 'transparent'}
          strokeWidth="2"
        />
        <rect x="16" y="14" width="8" height="36" rx="4" fill={isDarkBg ? '#FFFFFF' : '#FFFFFF'} />
        <path
          d="M27 32L43.5 15.5C45.06 13.94 47.59 13.94 49.15 15.5C50.71 17.06 50.71 19.59 49.15 21.15L36.3 34L49.15 46.85C50.71 48.41 50.71 50.94 49.15 52.5C47.59 54.06 45.06 54.06 43.5 52.5L27 36C25.9 34.9 25.9 33.1 27 32Z"
          fill={isDarkBg ? ribbonFill : '#8CCFF0'}
        />
        <circle cx="29" cy="34" r="4.5" fill="#F1843B" />
      </svg>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span className={`font-display text-[19px] font-bold tracking-tight ${textColor}`}>
            Kaam<span style={{ color: isDarkBg ? '#8CCFF0' : '#30406B' }}>Connect</span>
          </span>
          {showTagline ? (
            <span className={`text-[10.5px] font-medium tracking-wide mt-0.5 ${subColor}`}>
              Find Your People. Build Your Future.
            </span>
          ) : null}
        </div>
      )}
      {compact && (
        <span className="sr-only">
          KaamConnect — {primaryFill}
        </span>
      )}
    </div>
  );
};

interface CompanyMarkProps {
  name: string;
  pattern: LogoPattern;
  primary: string;
  secondary: string;
  textColor?: string;
  size?: number;
  className?: string;
}

/**
 * Generates a distinct, custom geometric SVG brand mark for every company
 * so no two companies ever share a repeated generic logo.
 */
export const CompanyMark: React.FC<CompanyMarkProps> = ({
  name,
  pattern,
  primary,
  secondary,
  textColor = '#FFFFFF',
  size = 44,
  className = '',
}) => {
  const initials = name
    .split(/[\s&-]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 rounded-xl shadow-xs ${className}`}
      role="img"
      aria-label={`${name} logo`}
    >
      <rect width="48" height="48" rx="12" fill={primary} />

      {pattern === 'orbit' && (
        <>
          <circle cx="24" cy="24" r="14" stroke={secondary} strokeWidth="2.4" strokeDasharray="5 3" />
          <circle cx="35" cy="14" r="3.5" fill={secondary} />
        </>
      )}
      {pattern === 'prism' && (
        <polygon points="24,6 41,38 7,38" fill={secondary} fillOpacity="0.22" stroke={secondary} strokeWidth="1.8" />
      )}
      {pattern === 'hex' && (
        <polygon
          points="24,5 39,14 39,34 24,43 9,34 9,14"
          fill={secondary}
          fillOpacity="0.18"
          stroke={secondary}
          strokeWidth="1.8"
        />
      )}
      {pattern === 'ribbon' && (
        <path d="M6 34C14 20 34 28 42 14" stroke={secondary} strokeWidth="5" strokeLinecap="round" strokeOpacity="0.35" />
      )}
      {pattern === 'grid' && (
        <>
          <rect x="8" y="8" width="14" height="14" rx="4" fill={secondary} fillOpacity="0.24" />
          <rect x="26" y="26" width="14" height="14" rx="4" fill={secondary} fillOpacity="0.32" />
        </>
      )}
      {pattern === 'arc' && (
        <>
          <path d="M10 35A16 16 0 0 1 38 35" stroke={secondary} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="24" cy="13" r="3" fill={secondary} />
        </>
      )}
      {pattern === 'spark' && (
        <path
          d="M24 6L27.8 18.2L40 22L27.8 25.8L24 38L20.2 25.8L8 22L20.2 18.2L24 6Z"
          fill={secondary}
          fillOpacity="0.25"
        />
      )}
      {pattern === 'layers' && (
        <>
          <rect x="7" y="10" width="34" height="7" rx="3.5" fill={secondary} fillOpacity="0.25" />
          <rect x="7" y="31" width="34" height="7" rx="3.5" fill={secondary} fillOpacity="0.25" />
        </>
      )}
      {pattern === 'shield' && (
        <path
          d="M24 6L38 11.5V23.5C38 32.5 31.8 39.2 24 42C16.2 39.2 10 32.5 10 23.5V11.5L24 6Z"
          fill={secondary}
          fillOpacity="0.2"
          stroke={secondary}
          strokeWidth="1.6"
        />
      )}
      {pattern === 'wave' && (
        <path
          d="M4 30C10 22 18 36 24 26C30 16 38 30 44 22"
          stroke={secondary}
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeOpacity="0.4"
        />
      )}
      {pattern === 'node' && (
        <>
          <line x1="12" y1="12" x2="36" y2="36" stroke={secondary} strokeWidth="2.4" strokeOpacity="0.4" />
          <circle cx="12" cy="12" r="3.5" fill={secondary} />
          <circle cx="36" cy="36" r="3.5" fill={secondary} />
        </>
      )}
      {pattern === 'crest' && (
        <rect
          x="7"
          y="7"
          width="34"
          height="34"
          rx="9"
          stroke={secondary}
          strokeWidth="2.2"
          strokeDasharray="6 4"
        />
      )}

      <text
        x="24"
        y="25.5"
        textAnchor="middle"
        dominantBaseline="central"
        fill={textColor}
        fontSize="15.5"
        fontWeight="700"
        fontFamily="Space Grotesk, Plus Jakarta Sans, sans-serif"
        letterSpacing="-0.03em"
      >
        {initials}
      </text>
    </svg>
  );
};

interface AvatarProps {
  name: string;
  variant?: UserProfile['avatarVariant'];
  size?: number;
  className?: string;
}

const AVATAR_COLORS: Record<UserProfile['avatarVariant'], { bg: string; accent: string; fg: string }> = {
  aurora: { bg: '#E2F2FC', accent: '#30406B', fg: '#151515' },
  cobalt: { bg: '#30406B', accent: '#8CCFF0', fg: '#FFFFFF' },
  terracotta: { bg: '#F9DCC9', accent: '#F1843B', fg: '#151515' },
  sage: { bg: '#CFF1E8', accent: '#151515', fg: '#151515' },
  plum: { bg: '#E5DDF7', accent: '#30406B', fg: '#151515' },
};

export const UserAvatar: React.FC<AvatarProps> = ({
  name,
  variant = 'aurora',
  size = 36,
  className = '',
}) => {
  const palette = AVATAR_COLORS[variant] ?? AVATAR_COLORS.aurora;
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 rounded-full ring-1 ring-black/10 ${className}`}
      role="img"
      aria-label={name}
    >
      <circle cx="20" cy="20" r="20" fill={palette.bg} />
      <circle cx="20" cy="20" r="16.5" stroke={palette.accent} strokeOpacity="0.24" strokeWidth="1.5" />
      <text
        x="20"
        y="21"
        textAnchor="middle"
        dominantBaseline="central"
        fill={palette.fg}
        fontSize="13.5"
        fontWeight="700"
        fontFamily="Plus Jakarta Sans, Inter, sans-serif"
      >
        {initials || 'KC'}
      </text>
    </svg>
  );
};
