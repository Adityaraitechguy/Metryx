import React from 'react';

interface DisplayDividerProps {
  left: string;
  right: string;
  eyebrow?: string;
  subtitle?: string;
  compact?: boolean;
  className?: string;
}

export const DisplayDivider: React.FC<DisplayDividerProps> = ({
  left,
  right,
  eyebrow,
  subtitle,
  compact = false,
  className = '',
}) => {
  return (
    <div className={`w-full overflow-hidden ${className}`}>
      {eyebrow && (
        <div className="mb-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--accent)]">
          <span className="inline-block h-1.5 w-1.5 rounded-[2px] bg-[var(--accent)]" />
          <span>{eyebrow}</span>
        </div>
      )}

      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <h2
          className={
            compact
              ? 'font-extrabold uppercase tracking-[-0.04em] leading-[0.9] text-[var(--text-primary)] text-[clamp(2.2rem,5.5vw,4.5rem)]'
              : 'display-divider text-[var(--text-primary)]'
          }
        >
          <span>{left}</span>
          <span className="text-[var(--accent)] mx-[0.02em]">*</span>
          <span>{right}</span>
        </h2>

        {subtitle && (
          <p className="max-w-xs text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed md:text-right pb-1">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};
