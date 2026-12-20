import React, { useState } from 'react';
import { BriefcaseBusiness, ShieldCheck, UserCheck } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';
import { Modal } from '../common/UIPrimitives';
import type { UserRole } from '../../types';

export const AuthModal: React.FC = () => {
  const {
    authModalOpen,
    setAuthModalOpen,
    signInWithCredentials,
    registerUser,
    switchDemoRole,
  } = usePortal();

  const [tab, setTab] = useState<'signin' | 'register'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [headline, setHeadline] = useState('');
  const [role, setRole] = useState<UserRole>('seeker');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !email.includes('@')) {
      setError('Enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (tab === 'signin') {
      const res = signInWithCredentials(email, role);
      if (!res.ok) {
        setError(res.error ?? 'Could not sign in.');
        return;
      }
      setAuthModalOpen(false);
    } else {
      if (name.trim().length < 2) {
        setError('Please enter your full name.');
        return;
      }
      registerUser(name, email, role, headline);
      setAuthModalOpen(false);
    }
  };

  const quickDemo = (targetRole: UserRole) => {
    switchDemoRole(targetRole);
    setAuthModalOpen(false);
  };

  return (
    <Modal
      open={authModalOpen}
      onClose={() => setAuthModalOpen(false)}
      title="KaamConnect Account Access"
      subtitle="Sign in with a role workspace or create a local demo profile"
      maxWidthClass="max-w-lg"
    >
      <div className="space-y-5">
        {/* One-Click Role Launchers */}
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#777777] mb-2.5">
            Instant Demo Role Switch
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => quickDemo('seeker')}
              className="p-3 rounded-2xl border border-[#E5E5E2] bg-[#E2F2FC]/45 hover:border-[#30406B] text-left transition-all"
            >
              <UserCheck className="w-4 h-4 text-[#30406B] mb-1.5" />
              <div className="text-xs font-bold text-[#151515]">Job Seeker</div>
              <div className="text-[11px] text-[#777777]">Aarav Mehta</div>
            </button>
            <button
              type="button"
              onClick={() => quickDemo('recruiter')}
              className="p-3 rounded-2xl border border-[#E5E5E2] bg-[#F9DCC9]/50 hover:border-[#F1843B] text-left transition-all"
            >
              <BriefcaseBusiness className="w-4 h-4 text-[#F1843B] mb-1.5" />
              <div className="text-xs font-bold text-[#151515]">Recruiter</div>
              <div className="text-[11px] text-[#777777]">Priya Nair</div>
            </button>
            <button
              type="button"
              onClick={() => quickDemo('admin')}
              className="p-3 rounded-2xl border border-[#E5E5E2] bg-[#E5DDF7]/50 hover:border-[#30406B] text-left transition-all"
            >
              <ShieldCheck className="w-4 h-4 text-[#30406B] mb-1.5" />
              <div className="text-xs font-bold text-[#151515]">Admin</div>
              <div className="text-[11px] text-[#777777]">Rohan Kapoor</div>
            </button>
          </div>
        </div>

        <div className="flex rounded-full bg-[#F1F1EF] p-1">
          <button
            type="button"
            onClick={() => {
              setTab('signin');
              setError('');
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-full transition-colors ${
              tab === 'signin' ? 'bg-[#151515] text-white' : 'text-[#777777] hover:text-[#151515]'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('register');
              setError('');
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-full transition-colors ${
              tab === 'register' ? 'bg-[#151515] text-white' : 'text-[#777777] hover:text-[#151515]'
            }`}
          >
            Create Account
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
          {tab === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-[#151515] mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Neha Kulkarni"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] bg-white text-sm focus:border-[#30406B] outline-none"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#151515] mb-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.in"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] bg-white text-sm focus:border-[#30406B] outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#151515] mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] bg-white text-sm focus:border-[#30406B] outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#151515] mb-1">Account Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] bg-white text-sm focus:border-[#30406B] outline-none"
            >
              <option value="seeker">Job Seeker</option>
              <option value="recruiter">Recruiter / Employer</option>
              <option value="admin">Platform Admin</option>
            </select>
          </div>

          {tab === 'register' && (
            <div>
              <label className="block text-xs font-semibold text-[#151515] mb-1">
                Professional Headline
              </label>
              <input
                type="text"
                value={headline}
                onChange={(e) => setHeadline(e.target.value)}
                placeholder="e.g., Full Stack React & Node Engineer"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5E5E2] bg-white text-sm focus:border-[#30406B] outline-none"
              />
            </div>
          )}

          {error && (
            <p className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-full bg-[#151515] text-white text-sm font-bold hover:bg-[#30406B] transition-colors"
          >
            {tab === 'signin' ? 'Sign In to Workspace' : 'Create Local Account'}
          </button>
        </form>
      </div>
    </Modal>
  );
};
