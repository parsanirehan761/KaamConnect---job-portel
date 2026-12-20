import React, { useEffect } from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { usePortal } from '../../context/PortalContext';

export class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F8F8F6] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#E5E5E2] rounded-2xl p-8 text-center shadow-sm">
            <div className="w-12 h-12 rounded-2xl bg-[#F9DCC9] text-[#151515] flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h1 className="font-display text-xl font-bold text-[#151515] mb-2">
              Something went wrong
            </h1>
            <p className="text-sm text-[#777777] mb-5">
              {this.state.message || 'An unexpected interface error occurred.'}
            </p>
            <button
              type="button"
              onClick={() => window.location.assign('/')}
              className="px-5 py-2.5 rounded-full bg-[#151515] text-white text-sm font-semibold hover:bg-[#30406B] transition-colors"
            >
              Return to KaamConnect Home
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export const ToastHost: React.FC = () => {
  const { toasts, dismissToast } = usePortal();
  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0 no-print"
      aria-live="polite"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className="pointer-events-auto animate-kc-fade flex items-center gap-3 bg-[#151515] text-white px-4 py-3 rounded-2xl shadow-lg border border-white/10"
        >
          {t.tone === 'success' && <CheckCircle2 className="w-4 h-4 text-[#CFF1E8] shrink-0" />}
          {t.tone === 'info' && <Info className="w-4 h-4 text-[#8CCFF0] shrink-0" />}
          {t.tone === 'warning' && <AlertCircle className="w-4 h-4 text-[#F1843B] shrink-0" />}
          <span className="text-xs sm:text-sm font-medium flex-1 leading-snug">{t.message}</span>
          <button
            type="button"
            onClick={() => dismissToast(t.id)}
            aria-label="Dismiss notification"
            className="text-white/60 hover:text-white p-1 rounded-lg transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidthClass?: string;
  children: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({
  open,
  onClose,
  title,
  subtitle,
  maxWidthClass = 'max-w-xl',
  children,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className={`animate-kc-modal bg-white border border-[#E5E5E2] rounded-3xl w-full ${maxWidthClass} max-h-[90vh] overflow-hidden shadow-2xl flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-[#E5E5E2] bg-[#F8F8F6]">
          <div>
            <h2 className="font-display text-lg font-bold text-[#151515]">{title}</h2>
            {subtitle && <p className="text-xs text-[#777777] mt-0.5">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-2 rounded-full text-[#777777] hover:text-[#151515] hover:bg-[#E5E5E2]/60 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="overflow-y-auto p-6">{children}</div>
      </div>
    </div>
  );
};

export const JobCardSkeleton: React.FC = () => (
  <div className="rounded-[22px] border border-[#E5E5E2] bg-white p-2 animate-pulse">
    <div className="rounded-[16px] bg-[#F1F1EF] p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div className="h-6 w-24 rounded-full bg-white/80" />
        <div className="h-8 w-8 rounded-full bg-white/80" />
      </div>
      <div className="flex items-center gap-3">
        <div className="w-11 h-11 rounded-xl bg-white/80" />
        <div className="space-y-2 flex-1">
          <div className="h-3 w-28 rounded bg-white/80" />
          <div className="h-4 w-44 rounded bg-white/80" />
        </div>
      </div>
      <div className="flex gap-2">
        <div className="h-6 w-16 rounded-full bg-white/70" />
        <div className="h-6 w-20 rounded-full bg-white/70" />
        <div className="h-6 w-16 rounded-full bg-white/70" />
      </div>
    </div>
    <div className="px-3 py-3 flex items-center justify-between">
      <div className="space-y-1.5">
        <div className="h-4 w-24 rounded bg-[#F1F1EF]" />
        <div className="h-3 w-20 rounded bg-[#F1F1EF]" />
      </div>
      <div className="h-9 w-20 rounded-full bg-[#F1F1EF]" />
    </div>
  </div>
);
