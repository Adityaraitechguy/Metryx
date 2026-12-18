import React, { Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { MetryxProvider } from './context/MetryxContext';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { MobileBottomBar } from './components/MobileBottomBar';
import { ToastBanner } from './components/ToastBanner';
import { LandingPage } from './pages/LandingPage';

const MacrosPage = React.lazy(() =>
  import('./pages/MacrosPage').then((m) => ({ default: m.MacrosPage }))
);
const FeedPage = React.lazy(() =>
  import('./pages/FeedPage').then((m) => ({ default: m.FeedPage }))
);
const FormAiPage = React.lazy(() =>
  import('./pages/FormAiPage').then((m) => ({ default: m.FormAiPage }))
);
const SupplementsPage = React.lazy(() =>
  import('./pages/SupplementsPage').then((m) => ({ default: m.SupplementsPage }))
);

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
};

const WorkspaceFallback: React.FC = () => (
  <div className="flex min-h-screen items-center justify-center bg-[var(--bg-primary)] text-[var(--text-primary)]">
    <div className="flex items-center gap-3 rounded-full border border-[var(--accent-border)] bg-[var(--bg-surface)] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.2em] text-[var(--accent)] shadow-card">
      <span className="h-2 w-2 rounded-full bg-[var(--accent)] animate-pulse" />
      <span>LOADING METRYX NODE</span>
    </div>
  </div>
);

export const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <MetryxProvider>
          <BrowserRouter>
            <ScrollToTop />
            <CustomCursor />
            <Navbar />
            <Suspense fallback={<WorkspaceFallback />}>
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/app" element={<Navigate to="/app/macros" replace />} />
                <Route path="/app/macros" element={<MacrosPage />} />
                <Route path="/app/feed" element={<FeedPage />} />
                <Route path="/app/form-ai" element={<FormAiPage />} />
                <Route path="/app/supplements" element={<SupplementsPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
            <MobileBottomBar />
            <ToastBanner />
          </BrowserRouter>
        </MetryxProvider>
      </ThemeProvider>
    </MotionConfig>
  );
};

export default App;
