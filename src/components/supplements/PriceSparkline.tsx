import React, { useId, useState } from 'react';
import type { PricePoint } from '../../types';

interface PriceSparklineProps {
  points: PricePoint[];
  height?: number;
  interactive?: boolean;
}

export const PriceSparkline: React.FC<PriceSparklineProps> = ({
  points,
  height = 42,
  interactive = false,
}) => {
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const gradId = useId();

  if (points.length < 2) return null;

  const width = 260;
  const padX = 8;
  const padY = 8;

  const prices = points.map((p) => p.priceInr);
  const minP = Math.min(...prices);
  const maxP = Math.max(...prices);
  const range = Math.max(1, maxP - minP);

  const coords = points.map((p, i) => {
    const x = padX + (i / (points.length - 1)) * (width - padX * 2);
    const y = padY + (1 - (p.priceInr - minP) / range) * (height - padY * 2);
    return { x, y, ...p };
  });

  const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x} ${c.y}`).join(' ');
  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${height} L ${coords[0].x} ${height} Z`;

  const activePoint = hoverIdx !== null ? coords[hoverIdx] : coords[coords.length - 1];

  return (
    <div className="w-full">
      {interactive && (
        <div className="mb-2 flex items-center justify-between text-[11px] tabular-nums">
          <span className="text-[var(--text-secondary)]">
            30D Range:{' '}
            <strong className="text-[var(--text-primary)]">₹{minP.toLocaleString()}</strong> – ₹
            {maxP.toLocaleString()}
          </span>
          <span className="font-extrabold text-[var(--accent)]">
            {activePoint.dayLabel}: ₹{activePoint.priceInr.toLocaleString()}
          </span>
        </div>
      )}

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full overflow-visible"
        style={{ height }}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.24" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path d={areaPath} fill={`url(#${gradId})`} />
        <path
          d={linePath}
          fill="none"
          stroke="var(--accent)"
          strokeWidth={interactive ? 2.2 : 1.7}
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {coords.map((c, i) => {
          const isLast = i === coords.length - 1;
          const isHovered = hoverIdx === i;
          return (
            <g
              key={c.dayLabel}
              onMouseEnter={interactive ? () => setHoverIdx(i) : undefined}
              onMouseLeave={interactive ? () => setHoverIdx(null) : undefined}
              className={interactive ? 'cursor-pointer' : ''}
            >
              {interactive && <circle cx={c.x} cy={c.y} r="10" fill="transparent" />}
              {(isLast || isHovered) && (
                <circle
                  cx={c.x}
                  cy={c.y}
                  r={isHovered ? 4.5 : 3.2}
                  fill="var(--accent)"
                  stroke="var(--bg-surface)"
                  strokeWidth="1.2"
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};
