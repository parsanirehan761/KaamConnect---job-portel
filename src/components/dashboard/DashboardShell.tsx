import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Bell,
  CheckCheck,
  Lock,
  RotateCcw,
  Send,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { UserAvatar } from '../brand/KaamConnectLogo';
import type { UserRole } from '../../types';

export interface DashNavItem {
  slug: string;
  label: string;
  Icon: LucideIcon;
  badge?: number;
}

interface DashboardShellProps {
  requiredRole: UserRole;
  title: string;
  subtitle: string;
  basePath: string;
  navItems: DashNavItem[];
  activeSlug: string;
  children: React.ReactNode;
}

export const DashboardShell: React.FC<DashboardShellProps> = ({
  requiredRole,
  title,
  subtitle,
  basePath,
  navItems,
  activeSlug,
  children,
}) => {
  const { currentUser, isAuthenticated, switchDemoRole, setAuthModalOpen } = usePortal();

  if (!isAuthenticated) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-8 space-y-4">
          <Lock className="w-10 h-10 text-[#30406B] mx-auto" />
          <h1 className="font-display text-2xl font-bold text-[#151515]">Sign in required</h1>
          <p className="text-sm text-[#777777]">
            Sign in or select a demo role to access the {title}.
          </p>
          <button
            type="button"
            onClick={() => setAuthModalOpen(true)}
            className="px-6 py-2.5 rounded-full bg-[#151515] text-white text-xs font-bold"
          >
            Open Sign In
          </button>
        </div>
      </div>
    );
  }

  if (currentUser.role !== requiredRole) {
    const reqLabel =
      requiredRole === 'recruiter'
        ? 'Recruiter'
        : requiredRole === 'admin'
          ? 'Admin'
          : 'Job Seeker';
    return (
      <div className="max-w-xl mx-auto px-4 py-16">
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#F9DCC9] flex items-center justify-center mx-auto">
            <ShieldCheck className="w-6 h-6 text-[#151515]" />
          </div>
          <h1 className="font-display text-2xl font-bold text-[#151515]">
            {reqLabel} Role Permission Required
          </h1>
          <p className="text-sm text-[#777777]">
            You are currently signed in as <strong>{currentUser.name}</strong> (
            <span className="capitalize">{currentUser.role}</span>). Switch to the{' '}
            <strong>{reqLabel}</strong> workspace to enter this dashboard.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => switchDemoRole(requiredRole)}
              className="px-5 py-2.5 rounded-full bg-[#151515] text-white text-xs font-bold hover:bg-[#30406B] transition-colors"
            >
              Switch to {reqLabel} Workspace
            </button>
            <Link
              to="/"
              className="px-5 py-2.5 rounded-full border border-[#E5E5E2] text-xs font-semibold text-[#151515]"
            >
              Back to Find Jobs
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 animate-kc-fade">
      {/* Mobile / Tablet horizontal nav */}
      <div className="lg:hidden mb-4 flex gap-1.5 overflow-x-auto pb-2">
        {navItems.map(({ slug, label, Icon, badge }) => {
          const to = slug ? `${basePath}/${slug}` : basePath;
          const isActive = activeSlug === slug;
          return (
            <NavLink
              key={slug || 'root'}
              to={to}
              end={!slug}
              className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold border transition-colors ${
                isActive
                  ? 'bg-[#151515] text-white border-[#151515]'
                  : 'bg-white text-[#151515] border-[#E5E5E2]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
              {badge !== undefined && badge > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-[#F1843B] text-white text-[10px]">
                  {badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-start">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block w-64 shrink-0 bg-white border border-[#E5E5E2] rounded-[24px] p-4 sticky top-[88px]">
          <div className="flex items-center gap-3 p-2.5 mb-3 rounded-2xl bg-[#F8F8F6] border border-[#E5E5E2]">
            <UserAvatar name={currentUser.name} variant={currentUser.avatarVariant} size={40} />
            <div className="min-w-0">
              <div className="text-xs font-bold text-[#151515] truncate">{currentUser.name}</div>
              <div className="text-[11px] text-[#30406B] font-semibold capitalize">
                {title}
              </div>
            </div>
          </div>

          <nav className="space-y-1" aria-label={`${title} navigation`}>
            {navItems.map(({ slug, label, Icon, badge }) => {
              const to = slug ? `${basePath}/${slug}` : basePath;
              const isActive = activeSlug === slug;
              return (
                <NavLink
                  key={slug || 'root'}
                  to={to}
                  end={!slug}
                  className={`flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#151515] text-white'
                      : 'text-[#151515]/80 hover:bg-[#F8F8F6] hover:text-[#151515]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon
                      className={`w-4 h-4 ${isActive ? 'text-[#8CCFF0]' : 'text-[#30406B]'}`}
                    />
                    {label}
                  </span>
                  {badge !== undefined && badge > 0 && (
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        isActive ? 'bg-[#F1843B] text-white' : 'bg-[#F1F1EF] text-[#151515]'
                      }`}
                    >
                      {badge}
                    </span>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </aside>

        {/* Main Workspace Panel */}
        <div className="flex-1 min-w-0 w-full space-y-5">
          <div className="bg-white border border-[#E5E5E2] rounded-[24px] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h1 className="font-display text-2xl font-bold text-[#151515]">{title}</h1>
              <p className="text-xs text-[#777777] mt-0.5">{subtitle}</p>
            </div>
            <Link
              to="/"
              className="px-4 py-2 rounded-full border border-[#E5E5E2] hover:border-[#151515] text-xs font-bold text-[#151515] w-fit transition-colors"
            >
              Browse Find Jobs →
            </Link>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
};

export const StatCard: React.FC<{
  label: string;
  value: string | number;
  hint?: string;
  pastel?: 'peach' | 'mint' | 'lavender' | 'blue' | 'pink' | 'gray';
}> = ({ label, value, hint, pastel = 'gray' }) => {
  const bg =
    pastel === 'peach'
      ? 'bg-[#F9DCC9]/55'
      : pastel === 'mint'
        ? 'bg-[#CFF1E8]/60'
        : pastel === 'lavender'
          ? 'bg-[#E5DDF7]/60'
          : pastel === 'blue'
            ? 'bg-[#E2F2FC]/65'
            : pastel === 'pink'
              ? 'bg-[#F7DFED]/60'
              : 'bg-white';

  return (
    <div className={`${bg} border border-[#E5E5E2] rounded-2xl p-5`}>
      <div className="text-xs font-semibold text-[#777777]">{label}</div>
      <div className="font-display text-2xl sm:text-3xl font-bold text-[#151515] mt-1 tabular-nums">
        {value}
      </div>
      {hint && <div className="text-[11px] text-[#777777] mt-1">{hint}</div>}
    </div>
  );
};

export const MessagesPanel: React.FC = () => {
  const { threads, sendMessage, markThreadRead } = usePortal();
  const [selectedId, setSelectedId] = useState(threads[0]?.id ?? '');
  const [draft, setDraft] = useState('');

  const activeThread = threads.find((t) => t.id === selectedId) ?? threads[0];

  return (
    <div className="bg-white border border-[#E5E5E2] rounded-[24px] overflow-hidden grid grid-cols-1 md:grid-cols-12 min-h-[480px]">
      <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-[#E5E5E2] bg-[#F8F8F6] divide-y divide-[#E5E5E2]">
        <div className="p-4 font-display text-sm font-bold text-[#151515]">
          Conversations ({threads.length})
        </div>
        {threads.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setSelectedId(t.id);
              markThreadRead(t.id);
            }}
            className={`w-full p-4 text-left flex items-start gap-3 transition-colors ${
              activeThread?.id === t.id ? 'bg-white' : 'hover:bg-white/60'
            }`}
          >
            <UserAvatar name={t.participantName} variant={t.avatarVariant} size={36} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[#151515] truncate">
                  {t.participantName}
                </span>
                {t.unreadCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-[#F1843B] text-white text-[10px] font-bold">
                    {t.unreadCount}
                  </span>
                )}
              </div>
              <div className="text-[11px] text-[#777777] truncate">
                {t.companyName}
              </div>
              <p className="text-xs text-[#151515]/75 truncate mt-1">
                {t.messages[t.messages.length - 1]?.body}
              </p>
            </div>
          </button>
        ))}
      </div>

      <div className="md:col-span-8 flex flex-col justify-between">
        {activeThread ? (
          <>
            <div className="px-5 py-4 border-b border-[#E5E5E2] flex items-center justify-between">
              <div>
                <div className="font-display text-sm font-bold text-[#151515]">
                  {activeThread.participantName}
                </div>
                <div className="text-xs text-[#777777]">
                  {activeThread.participantRole} • {activeThread.companyName}
                  {activeThread.jobTitle ? ` • ${activeThread.jobTitle}` : ''}
                </div>
              </div>
            </div>

            <div className="p-5 space-y-3 flex-1 overflow-y-auto max-h-[340px]">
              {activeThread.messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.sender === 'me' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-xs leading-relaxed ${
                      m.sender === 'me'
                        ? 'bg-[#151515] text-white'
                        : 'bg-[#F1F1EF] text-[#151515]'
                    }`}
                  >
                    {m.body}
                  </div>
                  <span className="text-[10px] text-[#777777] mt-1 px-1">
                    {m.senderName} • {m.timestamp}
                  </span>
                </div>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!draft.trim()) return;
                sendMessage(activeThread.id, draft);
                setDraft('');
              }}
              className="p-4 border-t border-[#E5E5E2] bg-[#F8F8F6] flex gap-2"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={`Reply to ${activeThread.participantName}...`}
                className="flex-1 px-4 py-2.5 rounded-full border border-[#E5E5E2] bg-white text-xs outline-none focus:border-[#30406B]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#151515] text-white text-xs font-bold hover:bg-[#30406B]"
              >
                <Send className="w-3.5 h-3.5" /> Send
              </button>
            </form>
          </>
        ) : (
          <div className="p-10 text-center text-xs text-[#777777]">Select a conversation</div>
        )}
      </div>
    </div>
  );
};

export const NotificationsPanel: React.FC = () => {
  const { notifications, markNotificationRead, markAllNotificationsRead } = usePortal();
  const [filter, setFilter] = useState<'all' | 'unread'>('all');
  const list = filter === 'unread' ? notifications.filter((n) => !n.read) : notifications;

  return (
    <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E5E5E2]">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-[#30406B]" />
          <h2 className="font-display text-lg font-bold">Notification Center</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded-full text-xs font-bold ${
              filter === 'all' ? 'bg-[#151515] text-white' : 'bg-[#F1F1EF] text-[#151515]'
            }`}
          >
            All ({notifications.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('unread')}
            className={`px-3 py-1 rounded-full text-xs font-bold ${
              filter === 'unread' ? 'bg-[#F1843B] text-white' : 'bg-[#F1F1EF] text-[#151515]'
            }`}
          >
            Unread ({notifications.filter((n) => !n.read).length})
          </button>
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full border border-[#E5E5E2] text-xs font-semibold hover:border-[#151515]"
          >
            <CheckCheck className="w-3.5 h-3.5" /> Mark all read
          </button>
        </div>
      </div>

      <div className="space-y-2.5">
        {list.map((n) => (
          <div
            key={n.id}
            className={`p-4 rounded-2xl border flex items-start justify-between gap-4 ${
              n.read ? 'bg-white border-[#E5E5E2]' : 'bg-[#E2F2FC]/40 border-[#8CCFF0]'
            }`}
          >
            <div>
              <div className="text-xs font-bold text-[#151515]">{n.title}</div>
              <div className="text-xs text-[#777777] mt-0.5">{n.description}</div>
              <div className="text-[11px] text-[#777777] mt-1">{n.createdAt}</div>
            </div>
            {!n.read && (
              <button
                type="button"
                onClick={() => markNotificationRead(n.id)}
                className="px-3 py-1 rounded-full bg-[#151515] text-white text-[11px] font-bold shrink-0"
              >
                Mark Read
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export const AccountSettingsPanel: React.FC = () => {
  const { currentUser, updateProfile, resetDemoWorkspace, showToast } = usePortal();
  const [name, setName] = useState(currentUser.name);
  const [location, setLocation] = useState(currentUser.location);
  const [emailDigest, setEmailDigest] = useState(true);
  const [profilePublic, setProfilePublic] = useState(true);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          updateProfile({ name, location });
        }}
        className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4"
      >
        <h2 className="font-display text-lg font-bold text-[#151515]">Account Preferences</h2>
        <div>
          <label className="block text-xs font-semibold mb-1">Display Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1">Primary Location</label>
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] text-sm"
          />
        </div>
        <label className="flex items-center justify-between p-3 rounded-xl bg-[#F8F8F6] border border-[#E5E5E2] text-xs font-medium cursor-pointer">
          <span>Receive Job &amp; Interview Digest Alerts</span>
          <input
            type="checkbox"
            checked={emailDigest}
            onChange={(e) => {
              setEmailDigest(e.target.checked);
              showToast('Notification preference updated', 'info');
            }}
            className="accent-[#151515]"
          />
        </label>
        <label className="flex items-center justify-between p-3 rounded-xl bg-[#F8F8F6] border border-[#E5E5E2] text-xs font-medium cursor-pointer">
          <span>Visible in Recruiter Talent Directory</span>
          <input
            type="checkbox"
            checked={profilePublic}
            onChange={(e) => {
              setProfilePublic(e.target.checked);
              showToast('Visibility preference updated', 'info');
            }}
            className="accent-[#151515]"
          />
        </label>
        <button
          type="submit"
          className="px-6 py-2.5 rounded-full bg-[#151515] text-white text-xs font-bold hover:bg-[#30406B]"
        >
          Save Account Settings
        </button>
      </form>

      <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4 h-fit">
        <h2 className="font-display text-lg font-bold text-[#151515]">Demo Workspace Data</h2>
        <p className="text-xs text-[#777777] leading-relaxed">
          Your applications, custom job postings, saved bookmarks, and ATS changes are stored locally
          in this browser. Resetting restores the original KaamConnect demo dataset cleanly.
        </p>
        <button
          type="button"
          onClick={resetDemoWorkspace}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-red-300 text-red-700 bg-red-50 hover:bg-red-100 text-xs font-bold transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset All Demo Data
        </button>
      </div>
    </div>
  );
};
