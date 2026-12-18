import React from 'react';

const ITEMS = [
  'AI MACRO SNAP',
  'PR VIDEO VAULT',
  'BIOMECHANICAL FORM AI',
  'LOWEST SUPP PRICES',
];

export const MarqueeStrip: React.FC = () => {
  const repeated = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS];

  return (
    <div className="w-full overflow-hidden border-y border-[var(--border-subtle)] bg-[var(--bg-elevated-pill)] py-2.5 select-none">
      <div className="animate-metryx-marquee flex items-center whitespace-nowrap">
        {[0, 1].map((trackIdx) => (
          <div key={trackIdx} className="flex items-center shrink-0">
            {repeated.map((label, idx) => (
              <span
                key={`${trackIdx}-${idx}`}
                className="inline-flex items-center text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--text-primary)]"
              >
                <span className="px-4 sm:px-6">{label}</span>
                <span className="text-[var(--accent)] font-black text-sm">+</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
