import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  Bell,
  Bookmark,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  GitCompareArrows,
  LayoutDashboard,
  LogIn,
  LogOut,
  MapPin,
  Menu,
  MessageSquare,
  Settings,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { INDIAN_LOCATIONS } from '../../data/jobs';
import { KaamConnectLogo, UserAvatar } from '../brand/KaamConnectLogo';
import type { UserRole } from '../../types';

const NAV_ITEMS = [
  { label: 'Find Jobs', to: '/' },
  { label: 'Companies', to: '/companies' },
  { label: 'Career Resources', to: '/resources' },
  { label: 'Community', to: '/community' },
  { label: 'About', to: '/about' },
];

export const Navbar: React.FC = () => {
  const {
    currentUser,
    isAuthenticated,
    switchDemoRole,
    signOut,
    setAuthModalOpen,
    preferredLocation,
    setPreferredLocation,
    setFilters,
    savedJobIds,
    compareJobIds,
    threads,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
  } = usePortal();

  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'location' | 'notifications' | 'messages' | 'profile' | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  const unreadNotifications = notifications.filter((n) => !n.read).length;
  const unreadMessages = threads.reduce((acc, t) => acc + t.unreadCount, 0);

  const dashboardBase =
    currentUser.role === 'recruiter'
      ? '/dashboard/recruiter'
      : currentUser.role === 'admin'
        ? '/dashboard/admin'
        : '/dashboard/seeker';

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  const handleSelectLocation = (loc: string) => {
    setPreferredLocation(loc);
    setFilters((prev) => ({
      ...prev,
      location: loc === 'All India' ? '' : loc,
    }));
    setOpenMenu(null);
  };

  const handleRoleSwitch = (role: UserRole) => {
    switchDemoRole(role);
    setOpenMenu(null);
    setMobileOpen(false);
    navigate(
      role === 'recruiter'
        ? '/dashboard/recruiter'
        : role === 'admin'
          ? '/dashboard/admin'
          : '/dashboard/seeker'
    );
  };

  const roleBadgeLabel =
    currentUser.role === 'recruiter'
      ? 'Recruiter'
      : currentUser.role === 'admin'
        ? 'Admin'
        : 'Job Seeker';

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 bg-[#151515] text-white border-b border-white/10 no-print"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-[68px] flex items-center justify-between gap-4">
        {/* Left: Custom Logo */}
        <Link
          to="/"
          className="shrink-0 focus-visible:outline-white rounded-xl"
          aria-label="KaamConnect Home"
        >
          <KaamConnectLogo variant="dark" />
        </Link>

        {/* Center Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative px-3.5 py-2 text-[13.5px] font-medium rounded-full transition-all duration-200 ${
                  isActive
                    ? 'text-white bg-white/12'
                    : 'text-white/72 hover:text-white hover:bg-white/6'
                }`
              }
            >
              {({ isActive }) => (
                <span className="inline-flex items-center gap-1.5">
                  {item.label}
                  {isActive && (
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#F1843B]"
                      aria-hidden="true"
                    />
                  )}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Utility Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* Location Indicator */}
          <div className="relative hidden md:block">
            <button
              type="button"
              onClick={() => setOpenMenu((m) => (m === 'location' ? null : 'location'))}
              aria-expanded={openMenu === 'location'}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/8 hover:bg-white/14 border border-white/10 text-xs font-medium text-white/90 transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#8CCFF0]" />
              <span className="max-w-[110px] truncate">{preferredLocation}</span>
              <ChevronDown className="w-3 h-3 text-white/60" />
            </button>

            {openMenu === 'location' && (
              <div className="animate-kc-fade absolute right-0 mt-2 w-60 bg-white text-[#151515] rounded-2xl border border-[#E5E5E2] shadow-xl py-2 z-50">
                <div className="px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#777777]">
                  Select Active Region
                </div>
                {['All India', ...INDIAN_LOCATIONS].map((loc) => (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => handleSelectLocation(loc)}
                    className="w-full px-3.5 py-2 text-left text-xs font-medium flex items-center justify-between hover:bg-[#F8F8F6] transition-colors"
                  >
                    <span>{loc}</span>
                    {preferredLocation === loc && (
                      <Check className="w-3.5 h-3.5 text-[#F1843B]" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Compare Shortcut if items active */}
          {compareJobIds.length > 0 && (
            <Link
              to="/compare"
              title="Compare selected jobs"
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#30406B] text-white text-xs font-semibold hover:bg-[#3d528a] transition-colors"
            >
              <GitCompareArrows className="w-3.5 h-3.5 text-[#8CCFF0]" />
              <span>{compareJobIds.length}</span>
            </Link>
          )}

          {/* Messages */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu((m) => (m === 'messages' ? null : 'messages'))}
              aria-label="Messages"
              aria-expanded={openMenu === 'messages'}
              className="relative p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            >
              <MessageSquare className="w-[18px] h-[18px]" />
              {unreadMessages > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#8CCFF0] text-[#151515] text-[10px] font-bold flex items-center justify-center">
                  {unreadMessages}
                </span>
              )}
            </button>

            {openMenu === 'messages' && (
              <div className="animate-kc-fade absolute right-0 mt-2 w-80 bg-white text-[#151515] rounded-2xl border border-[#E5E5E2] shadow-xl overflow-hidden z-50">
                <div className="px-4 py-3 border-b border-[#E5E5E2] bg-[#F8F8F6] flex items-center justify-between">
                  <span className="font-display text-sm font-bold">Messages</span>
                  <Link
                    to={`${dashboardBase}/messages`}
                    onClick={() => setOpenMenu(null)}
                    className="text-xs font-semibold text-[#30406B] hover:underline"
                  >
                    Open Inbox
                  </Link>
                </div>
                <div className="divide-y divide-[#E5E5E2] max-h-72 overflow-y-auto">
                  {threads.map((t) => {
                    const last = t.messages[t.messages.length - 1];
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          setOpenMenu(null);
                          navigate(`${dashboardBase}/messages`);
                        }}
                        className="w-full p-3.5 text-left hover:bg-[#F8F8F6] flex items-start gap-3 transition-colors"
                      >
                        <UserAvatar name={t.participantName} variant={t.avatarVariant} size={34} />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold truncate">{t.participantName}</span>
                            {t.unreadCount > 0 && (
                              <span className="w-2 h-2 rounded-full bg-[#F1843B] shrink-0" />
                            )}
                          </div>
                          <div className="text-[11px] text-[#777777] truncate">{t.companyName}</div>
                          <p className="text-xs text-[#151515]/80 truncate mt-1">{last?.body}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Notifications */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu((m) => (m === 'notifications' ? null : 'notifications'))}
              aria-label="Notifications"
              aria-expanded={openMenu === 'notifications'}
              className="relative p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Bell className="w-[18px] h-[18px]" />
              {unreadNotifications > 0 && (
                <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 rounded-full bg-[#F1843B] text-white text-[10px] font-bold flex items-center justify-center">
                  {unreadNotifications}
                </span>
              )}
            </button>

            {openMenu === 'notifications' && (
              <div className="animate-kc-fade absolute right-0 mt-2 w-80 sm:w-96 bg-white text-[#151515] rounded-2xl border border-[#E5E5E2] shadow-xl overflow-hidden z-50">
                <div className="px-4 py-3 border-b border-[#E5E5E2] bg-[#F8F8F6] flex items-center justify-between">
                  <span className="font-display text-sm font-bold">Notifications</span>
                  <button
                    type="button"
                    onClick={markAllNotificationsRead}
                    className="text-xs font-semibold text-[#30406B] hover:underline"
                  >
                    Mark all read
                  </button>
                </div>
                <div className="divide-y divide-[#E5E5E2] max-h-80 overflow-y-auto">
                  {notifications.slice(0, 6).map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => {
                        markNotificationRead(n.id);
                        setOpenMenu(null);
                        if (n.link) navigate(n.link);
                      }}
                      className={`w-full p-3.5 text-left hover:bg-[#F8F8F6] transition-colors flex items-start gap-2.5 ${
                        !n.read ? 'bg-[#E2F2FC]/35' : ''
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                          !n.read ? 'bg-[#F1843B]' : 'bg-[#E5E5E2]'
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-semibold text-[#151515]">{n.title}</div>
                        <div className="text-xs text-[#777777] mt-0.5 leading-snug">
                          {n.description}
                        </div>
                        <div className="text-[10.5px] text-[#777777] mt-1">{n.createdAt}</div>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="px-4 py-2.5 bg-[#F8F8F6] border-t border-[#E5E5E2] text-center">
                  <Link
                    to={`${dashboardBase}/notifications`}
                    onClick={() => setOpenMenu(null)}
                    className="text-xs font-semibold text-[#30406B] hover:underline"
                  >
                    View Notification Center
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Settings Quick Link */}
          <Link
            to={`${dashboardBase}/settings`}
            aria-label="Settings"
            title="Account & Workspace Settings"
            className="hidden sm:inline-flex p-2 rounded-full text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <Settings className="w-[18px] h-[18px]" />
          </Link>

          {/* Profile Menu / Auth */}
          {isAuthenticated ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenMenu((m) => (m === 'profile' ? null : 'profile'))}
                aria-expanded={openMenu === 'profile'}
                aria-label="User profile menu"
                className="flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-full bg-white/10 hover:bg-white/16 border border-white/12 transition-colors"
              >
                <UserAvatar name={currentUser.name} variant={currentUser.avatarVariant} size={30} />
                <div className="hidden sm:flex flex-col items-start leading-tight text-left">
                  <span className="text-xs font-semibold text-white max-w-[105px] truncate">
                    {currentUser.name}
                  </span>
                  <span className="text-[10px] font-medium text-[#8CCFF0]">{roleBadgeLabel}</span>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-white/60" />
              </button>

              {openMenu === 'profile' && (
                <div className="animate-kc-fade absolute right-0 mt-2 w-72 bg-white text-[#151515] rounded-2xl border border-[#E5E5E2] shadow-2xl overflow-hidden z-50">
                  <div className="p-4 bg-[#F8F8F6] border-b border-[#E5E5E2] flex items-center gap-3">
                    <UserAvatar name={currentUser.name} variant={currentUser.avatarVariant} size={42} />
                    <div className="min-w-0">
                      <div className="text-sm font-bold truncate">{currentUser.name}</div>
                      <div className="text-xs text-[#777777] truncate">{currentUser.email}</div>
                      <span className="inline-block mt-1 px-2 py-0.5 rounded-full text-[10.5px] font-semibold bg-[#30406B] text-white">
                        {roleBadgeLabel} Workspace
                      </span>
                    </div>
                  </div>

                  {/* Role Switcher */}
                  <div className="p-3 border-b border-[#E5E5E2]">
                    <div className="text-[10.5px] font-semibold uppercase tracking-wider text-[#777777] px-1 mb-2">
                      Switch Demo Role
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(
                        [
                          { role: 'seeker', label: 'Seeker', Icon: UserCheck },
                          { role: 'recruiter', label: 'Recruiter', Icon: BriefcaseBusiness },
                          { role: 'admin', label: 'Admin', Icon: ShieldCheck },
                        ] as const
                      ).map(({ role, label, Icon }) => {
                        const active = currentUser.role === role;
                        return (
                          <button
                            key={role}
                            type="button"
                            onClick={() => handleRoleSwitch(role)}
                            className={`flex flex-col items-center gap-1 py-2 px-1.5 rounded-xl text-[11px] font-semibold border transition-all ${
                              active
                                ? 'bg-[#151515] text-white border-[#151515]'
                                : 'bg-[#F8F8F6] text-[#151515] border-[#E5E5E2] hover:border-[#30406B]'
                            }`}
                          >
                            <Icon className={`w-3.5 h-3.5 ${active ? 'text-[#F1843B]' : 'text-[#30406B]'}`} />
                            <span>{label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Menu links */}
                  <div className="p-2 text-xs font-medium">
                    <Link
                      to={dashboardBase}
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#F8F8F6]"
                    >
                      <span className="flex items-center gap-2.5">
                        <LayoutDashboard className="w-4 h-4 text-[#30406B]" />
                        {roleBadgeLabel} Dashboard
                      </span>
                    </Link>
                    <Link
                      to="/dashboard/seeker/saved"
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#F8F8F6]"
                    >
                      <span className="flex items-center gap-2.5">
                        <Bookmark className="w-4 h-4 text-[#F1843B]" />
                        Saved Jobs
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#F1F1EF] text-[11px] font-bold">
                        {savedJobIds.length}
                      </span>
                    </Link>
                    <Link
                      to="/compare"
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-[#F8F8F6]"
                    >
                      <span className="flex items-center gap-2.5">
                        <GitCompareArrows className="w-4 h-4 text-[#30406B]" />
                        Compare Jobs
                      </span>
                      <span className="px-2 py-0.5 rounded-full bg-[#F1F1EF] text-[11px] font-bold">
                        {compareJobIds.length}/3
                      </span>
                    </Link>
                    <Link
                      to={`${dashboardBase}/settings`}
                      onClick={() => setOpenMenu(null)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#F8F8F6]"
                    >
                      <Settings className="w-4 h-4 text-[#777777]" />
                      Settings
                    </Link>
                    <hr className="my-1.5 border-[#E5E5E2]" />
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        setAuthModalOpen(true);
                      }}
                      className="w-full text-left flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#F8F8F6] text-[#30406B]"
                    >
                      <LogIn className="w-4 h-4" />
                      Switch / Create Account
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        signOut();
                      }}
                      className="w-full text-left flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#F8F8F6] text-red-600"
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setAuthModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#8CCFF0] text-[#151515] text-xs font-bold hover:bg-white transition-colors"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 rounded-full text-white/85 hover:bg-white/10"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#151515] px-4 py-4 space-y-3 animate-kc-fade">
          <div className="grid grid-cols-1 gap-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3.5 py-2.5 rounded-xl text-sm font-medium ${
                    isActive ? 'bg-white/12 text-white' : 'text-white/75 hover:bg-white/6'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <div className="pt-2 border-t border-white/10">
            <div className="text-[11px] uppercase tracking-wider text-white/50 mb-2">
              Dashboard Role
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(['seeker', 'recruiter', 'admin'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => handleRoleSwitch(r)}
                  className={`py-2 rounded-xl text-xs font-semibold capitalize border ${
                    currentUser.role === r
                      ? 'bg-[#8CCFF0] text-[#151515] border-[#8CCFF0]'
                      : 'bg-white/5 text-white border-white/15'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
