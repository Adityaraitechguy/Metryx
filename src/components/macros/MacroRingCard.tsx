import React from 'react';
import { Minus, Plus } from 'lucide-react';

interface MacroRingCardProps {
  label: string;
  current: number;
  target: number;
  unit: string;
  softTone?: boolean;
  subText?: string;
  onAdjust?: (delta: number) => void;
  adjustStep?: number;
}

export const MacroRingCard: React.FC<MacroRingCardProps> = ({
  label,
  current,
  target,
  unit,
  softTone = false,
  subText,
  onAdjust,
  adjustStep = 0.25,
}) => {
  const pct = target > 0 ? Math.min(100, Math.round((current / target) * 100)) : 0;
  const overTarget = current > target;
  const remaining = Math.max(0, Number((target - current).toFixed(1)));

  const r = 24;
  const circumference = 2 * Math.PI * r;
  const dashOffset = circumference - (pct / 100) * circumference;
  const strokeColor = softTone ? 'var(--accent-hover)' : 'var(--accent)';

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 shadow-card sm:p-5 flex flex-col justify-between transition-colors hover:border-[var(--border-strong)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
            {label}
          </div>
          <div className="mt-2 flex items-baseline gap-1 tabular-nums">
            <span className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--text-primary)]">
              {Number.isInteger(current) ? current.toLocaleString() : current.toFixed(1)}
            </span>
            <span className="text-xs font-bold text-[var(--text-secondary)]">
              / {target}
              {unit}
            </span>
          </div>
        </div>

        <div className="relative h-14 w-14 shrink-0">
          <svg viewBox="0 0 60 60" className="h-14 w-14 -rotate-90">
            <circle
              cx="30"
              cy="30"
              r={r}
              fill="none"
              stroke="var(--ring-track)"
              strokeWidth="4.5"
            />
            <circle
              cx="30"
              cy="30"
              r={r}
              fill="none"
              stroke={strokeColor}
              strokeWidth="4.5"
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
              className="transition-[stroke-dashoffset] duration-500 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center text-[10px] font-extrabold text-[var(--accent)] tabular-nums">
            {pct}%
          </div>
        </div>
      </div>

      <div className="mt-4">
        <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--ring-track)]">
          <div
            className="h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${pct}%`, backgroundColor: strokeColor }}
          />
        </div>

        <div className="mt-2.5 flex items-center justify-between text-[11px] tabular-nums">
          <span className="text-[var(--text-secondary)]">
            {subText ?? (overTarget ? 'Target hit' : `${remaining}${unit} left`)}
          </span>

          {onAdjust && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => onAdjust(-adjustStep)}
                aria-label={`Decrease ${label}`}
                className="flex h-6 w-6 items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
              >
                <Minus className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => onAdjust(adjustStep)}
                aria-label={`Increase ${label}`}
                className="flex h-6 w-6 items-center justify-center rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)] transition-colors"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
