import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Moon, ScanLine, ShoppingBag, Sun, Trophy, Utensils } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const MOBILE_TABS = [
  { to: '/app/macros', label: 'Macros', icon: Utensils },
  { to: '/app/feed', label: 'PR Vault', icon: Trophy },
  { to: '/app/form-ai', label: 'Form AI', icon: ScanLine },
  { to: '/app/supplements', label: 'Supps', icon: ShoppingBag },
];

export const MobileBottomBar: React.FC = () => {
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();
  if (!location.pathname.startsWith('/app')) return null;

  return (
    <nav
      aria-label="Mobile Workspace Switcher"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated-pill)] backdrop-blur-lg md:hidden"
    >
      <div className="grid grid-cols-5 px-2 py-2">
        {MOBILE_TABS.map(({ to, label, icon: Icon }) => {
          const isActive = location.pathname === to;
          return (
            <Link
              key={to}
              to={to}
              className={`flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[10px] font-bold tracking-tight transition-colors ${
                isActive
                  ? 'text-[var(--accent)] bg-[var(--accent-soft)]'
                  : 'text-[var(--text-secondary)]'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{label}</span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          className="flex flex-col items-center justify-center gap-1 rounded-xl py-1.5 text-[10px] font-bold tracking-tight text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          <span>{isDark ? 'Light' : 'Dark'}</span>
        </button>
      </div>
    </nav>
  );
};
