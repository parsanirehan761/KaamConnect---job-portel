import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { PortalProvider } from './context/PortalContext';
import { AppErrorBoundary, JobCardSkeleton, ToastHost } from './components/common/UIPrimitives';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { AuthModal } from './components/layout/AuthModal';
import { FindJobsPage } from './pages/FindJobsPage';

// Route-level code splitting for fast initial LCP
const JobDetailsPage = lazy(() =>
  import('./pages/JobDetailsPage').then((m) => ({ default: m.JobDetailsPage }))
);
const CompaniesPage = lazy(() =>
  import('./pages/CompaniesPage').then((m) => ({ default: m.CompaniesPage }))
);
const ResourcesPage = lazy(() =>
  import('./pages/ResourcesPage').then((m) => ({ default: m.ResourcesPage }))
);
const CompareJobsPage = lazy(() =>
  import('./pages/CompareJobsPage').then((m) => ({ default: m.CompareJobsPage }))
);
const CommunityPage = lazy(() =>
  import('./pages/CommunityPage').then((m) => ({ default: m.CommunityPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const SeekerDashboard = lazy(() =>
  import('./pages/dashboards/SeekerDashboard').then((m) => ({ default: m.SeekerDashboard }))
);
const RecruiterDashboard = lazy(() =>
  import('./pages/dashboards/RecruiterDashboard').then((m) => ({ default: m.RecruiterDashboard }))
);
const AdminDashboard = lazy(() =>
  import('./pages/dashboards/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
  return null;
};

const RouteLoadingFallback: React.FC = () => (
  <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-3 gap-4">
    <JobCardSkeleton />
    <JobCardSkeleton />
    <JobCardSkeleton />
  </div>
);

export const App: React.FC = () => {
  return (
    <AppErrorBoundary>
      <BrowserRouter>
        <PortalProvider>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-[#F8F8F6] text-[#151515]">
            <Navbar />
            <main className="flex-1">
              <Suspense fallback={<RouteLoadingFallback />}>
                <Routes>
                  <Route path="/" element={<FindJobsPage />} />
                  <Route path="/jobs" element={<Navigate to="/" replace />} />
                  <Route path="/jobs/:id" element={<JobDetailsPage />} />
                  <Route path="/companies" element={<CompaniesPage />} />
                  <Route path="/companies/:id" element={<CompaniesPage />} />
                  <Route path="/resources" element={<ResourcesPage />} />
                  <Route path="/compare" element={<CompareJobsPage />} />
                  <Route path="/community" element={<CommunityPage />} />
                  <Route path="/about" element={<AboutPage />} />

                  <Route path="/dashboard/seeker" element={<SeekerDashboard />} />
                  <Route path="/dashboard/seeker/:tab" element={<SeekerDashboard />} />

                  <Route path="/dashboard/recruiter" element={<RecruiterDashboard />} />
                  <Route path="/dashboard/recruiter/:tab" element={<RecruiterDashboard />} />

                  <Route path="/dashboard/admin" element={<AdminDashboard />} />
                  <Route path="/dashboard/admin/:tab" element={<AdminDashboard />} />

                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Suspense>
            </main>
            <Footer />
            <AuthModal />
            <ToastHost />
          </div>
        </PortalProvider>
      </BrowserRouter>
    </AppErrorBoundary>
  );
};

export default App;
