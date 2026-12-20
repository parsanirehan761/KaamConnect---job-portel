import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Activity,
  BarChart3,
  Briefcase,
  Building2,
  CreditCard,
  Flag,
  FolderTree,
  LayoutDashboard,
  ScrollText,
  Settings,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import {
  DashboardShell,
  StatCard,
  type DashNavItem,
} from '../../components/dashboard/DashboardShell';
import { JOB_CATEGORIES } from '../../data/jobs';
import type { UserRole } from '../../types';

export const AdminDashboard: React.FC = () => {
  const { tab = '' } = useParams<{ tab?: string }>();
  const {
    usersDirectory,
    updateDirectoryUser,
    companies,
    updateCompanyProfile,
    allJobsIncludingInactive,
    updateJobListing,
    deleteJobListing,
    applications,
    reports,
    resolveReport,
    subscriptions,
    updateSubscription,
    auditLogs,
    platformSettings,
    updatePlatformSettings,
    resetDemoWorkspace,
  } = usePortal();

  const [jobQuery, setJobQuery] = useState('');
  const [auditQuery, setAuditQuery] = useState('');

  const openReportsCount = reports.filter((r) => r.status === 'Open').length;

  const navItems: DashNavItem[] = [
    { slug: '', label: 'Platform Overview', Icon: LayoutDashboard },
    { slug: 'users', label: 'Users', Icon: Users, badge: usersDirectory.length },
    { slug: 'companies', label: 'Companies', Icon: Building2, badge: companies.length },
    { slug: 'jobs', label: 'Jobs', Icon: Briefcase, badge: allJobsIncludingInactive.length },
    { slug: 'applications', label: 'Applications', Icon: Activity, badge: applications.length },
    { slug: 'categories', label: 'Categories', Icon: FolderTree },
    { slug: 'reports', label: 'Reports', Icon: Flag, badge: openReportsCount },
    { slug: 'moderation', label: 'Moderation', Icon: ShieldAlert },
    { slug: 'subscriptions', label: 'Subscriptions', Icon: CreditCard },
    { slug: 'analytics', label: 'Analytics', Icon: BarChart3 },
    { slug: 'audit-logs', label: 'Audit Logs', Icon: ScrollText },
    { slug: 'settings', label: 'Settings', Icon: Settings },
  ];

  const categoryStats = useMemo(() => {
    return JOB_CATEGORIES.map((cat) => {
      const list = allJobsIncludingInactive.filter((j) => j.category === cat);
      const avgMax = list.length
        ? Math.round(list.reduce((a, b) => a + b.salaryMaxLpa, 0) / list.length)
        : 0;
      return { category: cat, count: list.length, avgMax };
    });
  }, [allJobsIncludingInactive]);

  const totalMrr = subscriptions
    .filter((s) => s.status === 'Active')
    .reduce((acc, s) => acc + s.monthlyInr, 0);

  return (
    <DashboardShell
      requiredRole="admin"
      title="Admin Operations Console"
      subtitle="Govern users, employers, job listings, categories, moderation reports, subscriptions, and audit trails"
      basePath="/dashboard/admin"
      navItems={navItems}
      activeSlug={tab}
    >
      {/* 1. OVERVIEW */}
      {tab === '' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <StatCard
              label="Total Jobs in Catalog"
              value={allJobsIncludingInactive.length}
              hint={`${allJobsIncludingInactive.filter((j) => j.status === 'Active').length} active`}
              pastel="blue"
            />
            <StatCard label="Registered Demo Companies" value={companies.length} hint="All verified" pastel="mint" />
            <StatCard
              label="Open Moderation Reports"
              value={openReportsCount}
              hint="Requires review"
              pastel="peach"
            />
            <StatCard
              label="Demo Employer MRR"
              value={`₹${totalMrr.toLocaleString('en-IN')}`}
              hint={`${subscriptions.length} employer plans`}
              pastel="lavender"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold">Recent Audit Activity</h2>
                <Link
                  to="/dashboard/admin/audit-logs"
                  className="text-xs font-bold text-[#30406B] hover:underline"
                >
                  Full Log →
                </Link>
              </div>
              {auditLogs.slice(0, 5).map((log) => (
                <div
                  key={log.id}
                  className="p-3 rounded-2xl bg-[#F8F8F6] border border-[#E5E5E2] text-xs"
                >
                  <div className="font-bold text-[#151515]">
                    {log.actor} ({log.role}) — {log.action}
                  </div>
                  <div className="text-[#777777] mt-0.5">
                    {log.target} • {log.timestamp}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold">Moderation Queue</h2>
                <Link
                  to="/dashboard/admin/reports"
                  className="text-xs font-bold text-[#30406B] hover:underline"
                >
                  Review All →
                </Link>
              </div>
              {reports.slice(0, 4).map((rep) => (
                <div
                  key={rep.id}
                  className="p-3 rounded-2xl bg-[#F9DCC9]/45 border border-[#E5E5E2] flex items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <div className="font-bold text-[#151515] truncate">{rep.targetTitle}</div>
                    <div className="text-[#777777] truncate">{rep.reason}</div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-white text-[11px] font-bold shrink-0">
                    {rep.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. USERS */}
      {tab === 'users' && (
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 overflow-x-auto">
          <h2 className="font-display text-lg font-bold mb-4">
            Users Directory ({usersDirectory.length})
          </h2>
          <table className="w-full text-left text-xs border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b border-[#E5E5E2] text-[#777777]">
                <th className="py-3 pr-4">User</th>
                <th className="py-3 pr-4">Role</th>
                <th className="py-3 pr-4">Location</th>
                <th className="py-3 pr-4">Status</th>
                <th className="py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5E2]">
              {usersDirectory.map((u) => (
                <tr key={u.id}>
                  <td className="py-3 pr-4">
                    <div className="font-bold text-[#151515]">{u.name}</div>
                    <div className="text-[#777777]">{u.email}</div>
                  </td>
                  <td className="py-3 pr-4">
                    <select
                      aria-label={`Role for ${u.name}`}
                      value={u.role}
                      onChange={(e) =>
                        updateDirectoryUser(u.id, { role: e.target.value as UserRole })
                      }
                      className="px-2.5 py-1 rounded-lg border border-[#E5E5E2] bg-[#F8F8F6] font-semibold"
                    >
                      <option value="seeker">Seeker</option>
                      <option value="recruiter">Recruiter</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td className="py-3 pr-4 text-[#151515]">{u.location}</td>
                  <td className="py-3 pr-4">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-bold ${
                        u.status === 'Active'
                          ? 'bg-[#CFF1E8] text-[#151515]'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {u.status}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    <button
                      type="button"
                      onClick={() =>
                        updateDirectoryUser(u.id, {
                          status: u.status === 'Active' ? 'Suspended' : 'Active',
                        })
                      }
                      className="px-3 py-1 rounded-full border border-[#E5E5E2] font-semibold hover:border-[#151515]"
                    >
                      {u.status === 'Active' ? 'Suspend' : 'Reactivate'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* 3. COMPANIES */}
      {tab === 'companies' && (
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4">
          <h2 className="font-display text-lg font-bold">
            Employers &amp; Verification ({companies.length})
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {companies.map((c) => (
              <div
                key={c.id}
                className="p-4 rounded-2xl bg-[#F8F8F6] border border-[#E5E5E2] flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <Link
                    to={`/companies/${c.id}`}
                    className="font-display text-sm font-bold text-[#151515] hover:text-[#30406B]"
                  >
                    {c.name}
                  </Link>
                  <div className="text-xs text-[#777777] truncate">
                    {c.industry} • {c.headquarters} • {c.size}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => updateCompanyProfile(c.id, { verified: !c.verified })}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 ${
                    c.verified
                      ? 'bg-[#CFF1E8] text-[#151515]'
                      : 'bg-white border border-[#E5E5E2]'
                  }`}
                >
                  {c.verified ? 'Verified ✓' : 'Verify'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. JOBS */}
      {tab === 'jobs' && (
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-display text-lg font-bold">
              All Platform Jobs ({allJobsIncludingInactive.length})
            </h2>
            <input
              type="text"
              value={jobQuery}
              onChange={(e) => setJobQuery(e.target.value)}
              placeholder="Filter jobs by title or company..."
              className="px-4 py-2 rounded-full border border-[#E5E5E2] bg-[#F8F8F6] text-xs outline-none w-full sm:w-64"
            />
          </div>
          <div className="space-y-2.5 max-h-[560px] overflow-y-auto pr-1">
            {allJobsIncludingInactive
              .filter((j) =>
                `${j.title} ${j.companyName} ${j.category}`
                  .toLowerCase()
                  .includes(jobQuery.trim().toLowerCase())
              )
              .slice(0, 60)
              .map((j) => (
                <div
                  key={j.id}
                  className="p-3.5 rounded-2xl bg-[#F8F8F6] border border-[#E5E5E2] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0">
                    <Link
                      to={`/jobs/${j.id}`}
                      className="font-bold text-[#151515] hover:text-[#30406B]"
                    >
                      {j.title}
                    </Link>
                    <span className="ml-2 text-[#777777]">({j.companyName})</span>
                    <div className="text-[11px] text-[#777777]">
                      {j.category} • {j.location} • {j.salaryLabel}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      aria-label={`Status for ${j.title}`}
                      value={j.status}
                      onChange={(e) =>
                        updateJobListing(j.id, {
                          status: e.target.value as typeof j.status,
                        })
                      }
                      className="px-2.5 py-1 rounded-full border border-[#E5E5E2] bg-white font-semibold"
                    >
                      <option value="Active">Active</option>
                      <option value="Paused">Paused</option>
                      <option value="Flagged">Flagged</option>
                      <option value="Closed">Closed</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => deleteJobListing(j.id)}
                      className="px-3 py-1 rounded-full border border-red-200 text-red-600 bg-white font-semibold"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* 5. APPLICATIONS */}
      {tab === 'applications' && (
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-3">
          <h2 className="font-display text-lg font-bold">
            Global Applications Monitor ({applications.length})
          </h2>
          {applications.map((a) => (
            <div
              key={a.id}
              className="p-4 rounded-2xl bg-[#F8F8F6] border border-[#E5E5E2] flex flex-wrap items-center justify-between gap-3 text-xs"
            >
              <div>
                <span className="font-bold text-[#151515]">{a.applicantName}</span> →{' '}
                <span className="font-semibold text-[#30406B]">{a.jobTitle}</span> ({a.companyName})
                <div className="text-[#777777]">Applied {a.appliedAt} • Fit {a.matchScore}%</div>
              </div>
              <span className="px-3 py-1 rounded-full bg-[#E2F2FC] font-bold">{a.stage}</span>
            </div>
          ))}
        </div>
      )}

      {/* 6. CATEGORIES */}
      {tab === 'categories' && (
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4">
          <h2 className="font-display text-lg font-bold">
            26 Managed Job Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {categoryStats.map((cat) => (
              <div
                key={cat.category}
                className="p-4 rounded-2xl bg-[#F8F8F6] border border-[#E5E5E2] flex items-center justify-between"
              >
                <div>
                  <div className="text-xs font-bold text-[#151515]">{cat.category}</div>
                  <div className="text-[11px] text-[#777777]">Avg Peak ₹{cat.avgMax}L</div>
                </div>
                <span className="px-3 py-1 rounded-full bg-white border border-[#E5E5E2] text-xs font-bold tabular-nums">
                  {cat.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7. REPORTS */}
      {tab === 'reports' && (
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4">
          <h2 className="font-display text-lg font-bold">Reports &amp; Trust Queue</h2>
          <div className="space-y-3">
            {reports.map((rep) => (
              <div
                key={rep.id}
                className="p-4 rounded-2xl bg-[#F8F8F6] border border-[#E5E5E2] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full bg-[#E5DDF7] text-[10.5px] font-bold">
                      {rep.targetType}
                    </span>
                    <span className="font-bold text-sm text-[#151515]">{rep.targetTitle}</span>
                    <span className="px-2 py-0.5 rounded-full bg-white border border-[#E5E5E2] text-[10.5px] font-bold">
                      {rep.status}
                    </span>
                  </div>
                  <p className="text-xs text-[#777777] mt-1">
                    {rep.reason} • Reported by {rep.reportedBy} ({rep.createdAt})
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => resolveReport(rep.id, 'Resolved')}
                    className="px-3.5 py-1.5 rounded-full bg-[#151515] text-white text-xs font-bold"
                  >
                    Resolve
                  </button>
                  <button
                    type="button"
                    onClick={() => resolveReport(rep.id, 'Dismissed')}
                    className="px-3.5 py-1.5 rounded-full bg-white border border-[#E5E5E2] text-xs font-semibold"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 8. MODERATION */}
      {tab === 'moderation' && (
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4">
          <h2 className="font-display text-lg font-bold">Content Moderation Queue</h2>
          <p className="text-xs text-[#777777]">
            Flagged job postings and unverified company entities appear below for immediate triage.
          </p>
          {allJobsIncludingInactive.filter((j) => j.status === 'Flagged').length === 0 ? (
            <div className="p-6 rounded-2xl bg-[#CFF1E8]/45 border border-[#E5E5E2] text-xs font-semibold text-[#151515]">
              Zero flagged listings right now. All active listings pass automated demo hygiene checks.
            </div>
          ) : (
            allJobsIncludingInactive
              .filter((j) => j.status === 'Flagged')
              .map((j) => (
                <div
                  key={j.id}
                  className="p-4 rounded-2xl bg-[#F9DCC9]/45 border border-[#E5E5E2] flex items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <div className="font-bold">{j.title}</div>
                    <div className="text-[#777777]">{j.companyName}</div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => updateJobListing(j.id, { status: 'Active' })}
                      className="px-3.5 py-1.5 rounded-full bg-[#151515] text-white font-bold"
                    >
                      Approve
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteJobListing(j.id)}
                      className="px-3.5 py-1.5 rounded-full bg-white border border-red-200 text-red-600 font-bold"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
          )}
        </div>
      )}

      {/* 9. SUBSCRIPTIONS */}
      {tab === 'subscriptions' && (
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold">Employer Subscriptions (Demo)</h2>
            <span className="px-3.5 py-1.5 rounded-full bg-[#CFF1E8] text-xs font-bold tabular-nums">
              Active MRR: ₹{totalMrr.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="space-y-3">
            {subscriptions.map((sub) => (
              <div
                key={sub.id}
                className="p-4 rounded-2xl bg-[#F8F8F6] border border-[#E5E5E2] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div>
                  <div className="font-bold text-sm text-[#151515]">{sub.companyName}</div>
                  <div className="text-[#777777] mt-0.5">
                    {sub.plan} • ₹{sub.monthlyInr.toLocaleString('en-IN')}/mo • {sub.seats} seats •
                    Renews {sub.renewalDate}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <select
                    aria-label={`Plan for ${sub.companyName}`}
                    value={sub.plan}
                    onChange={(e) =>
                      updateSubscription(sub.id, {
                        plan: e.target.value as typeof sub.plan,
                        monthlyInr:
                          e.target.value === 'Scale Custom'
                            ? 49999
                            : e.target.value === 'Growth Enterprise'
                              ? 18999
                              : 6999,
                      })
                    }
                    className="px-3 py-1.5 rounded-full border border-[#E5E5E2] bg-white font-semibold"
                  >
                    <option value="Starter">Starter</option>
                    <option value="Growth Enterprise">Growth Enterprise</option>
                    <option value="Scale Custom">Scale Custom</option>
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      updateSubscription(sub.id, {
                        status: sub.status === 'Active' ? 'Paused' : 'Active',
                      })
                    }
                    className="px-3.5 py-1.5 rounded-full bg-[#151515] text-white font-bold"
                  >
                    {sub.status}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 10. ANALYTICS */}
      {tab === 'analytics' && (
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-6">
          <h2 className="font-display text-lg font-bold">Platform Analytics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <StatCard label="Categories Active" value={JOB_CATEGORIES.length} pastel="blue" />
            <StatCard label="Verified Employers" value={companies.filter((c) => c.verified).length} pastel="mint" />
            <StatCard label="Audit Events Logged" value={auditLogs.length} pastel="lavender" />
          </div>
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#777777] mb-3">
              Top Categories by Average Peak Salary (LPA)
            </h3>
            <div className="space-y-2.5">
              {[...categoryStats]
                .sort((a, b) => b.avgMax - a.avgMax)
                .slice(0, 8)
                .map((c) => (
                  <div key={c.category} className="grid grid-cols-12 items-center gap-3 text-xs">
                    <span className="col-span-4 font-semibold truncate">{c.category}</span>
                    <div className="col-span-6 h-3 rounded-full bg-[#F1F1EF] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#30406B]"
                        style={{ width: `${Math.min(100, (c.avgMax / 65) * 100)}%` }}
                      />
                    </div>
                    <span className="col-span-2 text-right font-bold tabular-nums">
                      ₹{c.avgMax}L
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}

      {/* 11. AUDIT LOGS */}
      {tab === 'audit-logs' && (
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-display text-lg font-bold">Audit Logs ({auditLogs.length})</h2>
            <input
              type="text"
              value={auditQuery}
              onChange={(e) => setAuditQuery(e.target.value)}
              placeholder="Search actor, action, or target..."
              className="px-4 py-2 rounded-full border border-[#E5E5E2] bg-[#F8F8F6] text-xs outline-none w-full sm:w-64"
            />
          </div>
          <div className="space-y-2">
            {auditLogs
              .filter((l) =>
                `${l.actor} ${l.action} ${l.target}`
                  .toLowerCase()
                  .includes(auditQuery.trim().toLowerCase())
              )
              .map((log) => (
                <div
                  key={log.id}
                  className="p-3.5 rounded-xl bg-[#F8F8F6] border border-[#E5E5E2] flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <div>
                    <span className="font-bold text-[#151515]">{log.actor}</span>{' '}
                    <span className="px-2 py-0.5 rounded-full bg-white border border-[#E5E5E2] text-[10px] font-bold uppercase mx-1">
                      {log.role}
                    </span>
                    <span className="text-[#30406B] font-semibold">{log.action}</span> —{' '}
                    <span className="text-[#777777]">{log.target}</span>
                  </div>
                  <span className="text-[11px] text-[#777777] tabular-nums">{log.timestamp}</span>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* 12. PLATFORM SETTINGS */}
      {tab === 'settings' && (
        <div className="bg-white border border-[#E5E5E2] rounded-[24px] p-6 space-y-5 max-w-2xl">
          <h2 className="font-display text-lg font-bold">Platform Governance &amp; Controls</h2>
          <label className="flex items-center justify-between p-4 rounded-2xl bg-[#F8F8F6] border border-[#E5E5E2] text-xs font-semibold cursor-pointer">
            <div>
              <div>Display Illustrative Demo Banner</div>
              <div className="text-[#777777] font-normal mt-0.5">
                Transparently identifies demo catalog listings across Find Jobs
              </div>
            </div>
            <input
              type="checkbox"
              checked={platformSettings.showDemoBanner}
              onChange={(e) =>
                updatePlatformSettings({ showDemoBanner: e.target.checked })
              }
              className="accent-[#151515]"
            />
          </label>

          <label className="flex items-center justify-between p-4 rounded-2xl bg-[#F8F8F6] border border-[#E5E5E2] text-xs font-semibold cursor-pointer">
            <div>
              <div>Automated Keyword Moderation Guardrails</div>
              <div className="text-[#777777] font-normal mt-0.5">
                Automatically routes suspicious job postings to Moderation queue
              </div>
            </div>
            <input
              type="checkbox"
              checked={platformSettings.autoFlagEnabled}
              onChange={(e) =>
                updatePlatformSettings({ autoFlagEnabled: e.target.checked })
              }
              className="accent-[#151515]"
            />
          </label>

          <div className="p-4 rounded-2xl bg-[#E2F2FC]/45 border border-[#8CCFF0] text-xs space-y-1">
            <div className="font-bold text-[#151515]">AI Integration Status</div>
            <div className="text-[#30406B]">{platformSettings.aiEndpointLabel}</div>
          </div>

          <button
            type="button"
            onClick={resetDemoWorkspace}
            className="px-5 py-2.5 rounded-full border border-red-300 bg-red-50 text-red-700 text-xs font-bold hover:bg-red-100"
          >
            Reset Entire Demo Platform State
          </button>
        </div>
      )}
    </DashboardShell>
  );
};
