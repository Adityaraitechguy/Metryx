import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowUpRight,
  Flame,
  Home,
  Moon,
  RotateCcw,
  ScanLine,
  ShoppingBag,
  Sparkles,
  Sun,
  Trophy,
  Utensils,
} from 'lucide-react';
import { useMetryx } from '../context/MetryxContext';
import { useTheme } from '../context/ThemeContext';
import { SafeImage } from './SafeMedia';

interface LandingNavItem {
  id: string;
  label: string;
}

const LANDING_ITEMS: LandingNavItem[] = [
  { id: 'hero', label: 'Home' },
  { id: 'module-macros', label: 'Macros' },
  { id: 'module-form-ai', label: 'Form AI' },
  { id: 'module-pr-vault', label: 'PR Vault' },
  { id: 'module-supplements', label: 'Supplements' },
];

const APP_ROUTES = [
  { to: '/app/macros', label: 'Macros', icon: Utensils },
  { to: '/app/feed', label: 'PR Vault', icon: Trophy },
  { to: '/app/form-ai', label: 'Form AI', icon: ScanLine },
  { to: '/app/supplements', label: 'Supplements', icon: ShoppingBag },
];

const MiniRing: React.FC<{
  percent: number;
  valueLabel: string;
  unit: string;
  soft?: boolean;
}> = ({ percent, valueLabel, unit, soft = false }) => {
  const clamped = Math.max(0, Math.min(100, percent));
  const r = 11;
  const c = 2 * Math.PI * r;
  const offset = c - (clamped / 100) * c;

  return (
    <div className="flex items-center gap-2">
      <svg width="28" height="28" viewBox="0 0 28 28" className="-rotate-90 shrink-0">
        <circle
          cx="14"
          cy="14"
          r={r}
          fill="none"
          stroke="var(--ring-track)"
          strokeWidth="2.5"
        />
        <circle
          cx="14"
          cy="14"
          r={r}
          fill="none"
          stroke={soft ? 'var(--accent-hover)' : 'var(--accent)'}
          strokeWidth="2.5"
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-[stroke-dashoffset] duration-500 ease-out"
        />
      </svg>
      <div className="leading-none">
        <div className="text-[11px] font-bold tracking-tight text-[var(--text-primary)] tabular-nums">
          {valueLabel}
        </div>
        <div className="text-[9px] font-medium uppercase tracking-wider text-[var(--text-secondary)]">
          {unit}
        </div>
      </div>
    </div>
  );
};

export const Navbar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { todayTotals, targets, user, resetDemoData } = useMetryx();
  const { isDark, toggleTheme } = useTheme();

  const isAppMode = location.pathname.startsWith('/app');
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    if (isAppMode) return;

    const handleScroll = () => {
      const scrollY = window.scrollY + window.innerHeight * 0.35;
      const sectionOrder = [
        'hero',
        'metryx-os',
        'metrics',
        'module-macros',
        'module-pr-vault',
        'module-form-ai',
        'module-supplements',
      ];

      let current = 'hero';
      for (const id of sectionOrder) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }

      if (current === 'metryx-os' || current === 'metrics') {
        setActiveSection('hero');
      } else {
        setActiveSection(current);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isAppMode]);

  useEffect(() => {
    setProfileOpen(false);
  }, [location.pathname]);

  const scrollToSection = (id: string) => {
    if (id === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const calPct = Math.round((todayTotals.calories / Math.max(1, targets.calories)) * 100);
  const proPct = Math.round((todayTotals.protein / Math.max(1, targets.protein)) * 100);

  return (
    <header className="fixed left-0 right-0 top-5 z-50 flex justify-center px-3 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated-pill)] px-3 py-2 backdrop-blur-md max-w-[96vw] transition-colors duration-200"
        style={{ boxShadow: 'var(--shadow-nav)' }}
      >
        {/* Brand Badge */}
        <Link
          to="/"
          className="flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-extrabold tracking-[-0.03em] text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
        >
          <span className="inline-block h-2.5 w-2.5 rounded-[3px] bg-[var(--accent)]" />
          <span>METRYX</span>
        </Link>

        <div className="h-4 w-px bg-[var(--border-subtle)] hidden sm:block" />

        {!isAppMode ? (
          /* ================= LANDING MODE ================= */
          <>
            <div className="hidden md:flex items-center gap-1">
              {LANDING_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-tight transition-all duration-200 ${
                      isActive
                        ? 'border border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'border border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Theme Toggle Pill */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            <Link
              to="/app/macros"
              className="ml-0.5 inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-extrabold tracking-tight text-[var(--accent-foreground)] transition-colors duration-200 hover:bg-[var(--accent-hover)]"
            >
              <span>Launch METRYX</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </>
        ) : (
          /* ================= APP MODE ================= */
          <>
            <div className="hidden md:flex items-center gap-1">
              {APP_ROUTES.map(({ to, label, icon: Icon }) => {
                const isActive = location.pathname === to;
                return (
                  <Link
                    key={to}
                    to={to}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold tracking-tight transition-all duration-200 ${
                      isActive
                        ? 'bg-[var(--accent)] text-[var(--accent-foreground)]'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>{label}</span>
                  </Link>
                );
              })}
            </div>

            <div className="h-4 w-px bg-[var(--border-subtle)] hidden lg:block" />

            {/* Live Calorie & Protein Mini-Ring Readout */}
            <Link
              to="/app/macros"
              title="Today's Live Calorie & Protein Intake"
              className="hidden sm:flex items-center gap-3 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 hover:border-[var(--accent)] transition-colors"
            >
              <MiniRing percent={calPct} valueLabel={`${todayTotals.calories}`} unit="kcal" />
              <div className="h-5 w-px bg-[var(--border-subtle)]" />
              <MiniRing
                percent={proPct}
                valueLabel={`${Math.round(todayTotals.protein)}g`}
                unit="prot"
                soft
              />
            </Link>

            {/* Theme Toggle Button */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>

            {/* User Profile Avatar & Popover */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen((o) => !o)}
                className="flex h-8 w-8 overflow-hidden rounded-full border border-[var(--accent)] bg-[var(--bg-surface)] transition-transform hover:scale-105"
                aria-label="User Profile Menu"
              >
                <SafeImage
                  src={user.avatarUrl}
                  alt={user.name}
                  priority
                  className="h-full w-full"
                />
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-3 w-64 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 shadow-2xl">
                  <div className="flex items-center gap-2.5 border-b border-[var(--border-subtle)] pb-2.5">
                    <div className="h-9 w-9 overflow-hidden rounded-full border border-[var(--accent)] shrink-0">
                      <SafeImage src={user.avatarUrl} alt={user.name} className="h-full w-full" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="truncate text-sm font-bold text-[var(--text-primary)]">
                          {user.name}
                        </span>
                        <span className="rounded-full bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--accent)]">
                          PRO OS
                        </span>
                      </div>
                      <div className="truncate text-xs text-[var(--text-secondary)]">
                        {user.handle} · {user.city}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 py-2.5 border-b border-[var(--border-subtle)] text-xs tabular-nums">
                    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2">
                      <div className="text-[10px] text-[var(--text-secondary)] uppercase flex items-center gap-1">
                        <Flame className="h-3 w-3 text-[var(--accent)]" /> Calories
                      </div>
                      <div className="mt-0.5 font-bold text-[var(--text-primary)]">
                        {todayTotals.calories} / {targets.calories}
                      </div>
                    </div>
                    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2">
                      <div className="text-[10px] text-[var(--text-secondary)] uppercase flex items-center gap-1">
                        <Activity className="h-3 w-3 text-[var(--accent)]" /> Protein
                      </div>
                      <div className="mt-0.5 font-bold text-[var(--text-primary)]">
                        {Math.round(todayTotals.protein)}g / {targets.protein}g
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 space-y-1">
                    <button
                      type="button"
                      onClick={() => navigate('/')}
                      className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      <Home className="h-3.5 w-3.5" />
                      <span>Editorial Landing Page</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate('/app/macros')}
                      className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
                      <span>Edit Daily Targets</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        resetDemoData();
                        setProfileOpen(false);
                      }}
                      className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-[var(--text-secondary)] hover:bg-[var(--bg-surface-hover)] hover:text-[var(--danger)] transition-colors"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Reset Demo Data</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </nav>
    </header>
  );
};
