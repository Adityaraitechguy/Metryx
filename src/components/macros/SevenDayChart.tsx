import React, { useState } from 'react';
import { SEVEN_DAY_HISTORY } from '../../services/macroAiService';

interface SevenDayChartProps {
  todayCalories: number;
  todayProtein: number;
  targetCalories: number;
  targetProtein: number;
}

export const SevenDayChart: React.FC<SevenDayChartProps> = ({
  todayCalories,
  todayProtein,
  targetCalories,
  targetProtein,
}) => {
  const [metric, setMetric] = useState<'calories' | 'protein'>('calories');
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const data = SEVEN_DAY_HISTORY.map((entry, idx) =>
    idx === SEVEN_DAY_HISTORY.length - 1
      ? {
          ...entry,
          calories: todayCalories,
          protein: Math.round(todayProtein),
          targetCalories,
          targetProtein,
        }
      : {
          ...entry,
          targetCalories,
          targetProtein,
        }
  );

  const maxVal =
    metric === 'calories'
      ? Math.max(targetCalories * 1.25, ...data.map((d) => d.calories), 2800)
      : Math.max(targetProtein * 1.25, ...data.map((d) => d.protein), 210);

  const targetVal = metric === 'calories' ? targetCalories : targetProtein;
  const targetYPercent = 100 - (targetVal / maxVal) * 100;

  const avg = Math.round(
    data.reduce((sum, d) => sum + (metric === 'calories' ? d.calories : d.protein), 0) /
      data.length
  );

  const daysHit = data.filter((d) =>
    metric === 'calories'
      ? Math.abs(d.calories - d.targetCalories) <= d.targetCalories * 0.1
      : d.protein >= d.targetProtein * 0.92
  ).length;

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-card sm:p-6 flex flex-col justify-between">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--accent)]">
            7-DAY CONSISTENCY TELEMETRY
          </div>
          <h3 className="mt-1 text-lg font-extrabold text-[var(--text-primary)]">
            Weekly {metric === 'calories' ? 'Calorie' : 'Protein'} Adherence
          </h3>
        </div>

        <div className="inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-1">
          <button
            type="button"
            onClick={() => setMetric('calories')}
            className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
              metric === 'calories'
                ? 'bg-[var(--accent)] text-[var(--accent-foreground)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            Calories
          </button>
          <button
            type="button"
            onClick={() => setMetric('protein')}
            className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
              metric === 'protein'
                ? 'bg-[var(--accent)] text-[var(--accent-foreground)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            Protein (g)
          </button>
        </div>
      </div>

      <div className="relative mt-8 h-52 select-none">
        <div
          className="pointer-events-none absolute left-0 right-0 z-10 border-t border-dashed border-[var(--accent-border)]"
          style={{ top: `${targetYPercent}%` }}
        >
          <span className="absolute -top-4 right-0 rounded bg-[var(--bg-surface)] px-1.5 py-0.5 text-[9px] font-bold text-[var(--accent)] tabular-nums">
            TARGET {targetVal}
            {metric === 'calories' ? ' kcal' : 'g'}
          </span>
        </div>

        <div className="grid h-full grid-cols-7 items-end gap-2 sm:gap-3 pt-4">
          {data.map((d, i) => {
            const val = metric === 'calories' ? d.calories : d.protein;
            const heightPct = Math.max(6, Math.min(100, (val / maxVal) * 100));
            const isToday = i === data.length - 1;
            const onTarget =
              metric === 'calories'
                ? val >= d.targetCalories * 0.9
                : val >= d.targetProtein * 0.92;
            const isHovered = hoverIdx === i;

            return (
              <div
                key={d.day}
                onMouseEnter={() => setHoverIdx(i)}
                onMouseLeave={() => setHoverIdx(null)}
                className="relative flex h-full flex-col items-center justify-end"
              >
                {isHovered && (
                  <div className="absolute -top-9 z-20 whitespace-nowrap rounded-lg border border-[var(--accent-border)] bg-[var(--bg-surface)] px-2 py-1 text-[10px] font-extrabold text-[var(--text-primary)] shadow-lg tabular-nums">
                    {val}
                    {metric === 'calories' ? ' kcal' : 'g'}
                  </div>
                )}

                <div className="flex h-full w-full items-end justify-center">
                  <div
                    className={`w-full max-w-[34px] rounded-t-md transition-all duration-500 ${
                      isToday
                        ? 'bg-[var(--accent)]'
                        : onTarget
                        ? 'bg-[var(--accent-bar)] hover:bg-[var(--accent)]'
                        : 'bg-[var(--border-strong)] hover:bg-[var(--accent-bar)]'
                    }`}
                    style={{ height: `${heightPct}%` }}
                  />
                </div>

                <div className="mt-2 text-center">
                  <div
                    className={`text-[10px] font-extrabold tabular-nums ${
                      isToday ? 'text-[var(--accent)]' : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {d.day}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3 border-t border-[var(--border-subtle)] pt-4 text-xs tabular-nums">
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
            7D Average
          </div>
          <div className="mt-0.5 text-base font-extrabold text-[var(--text-primary)]">
            {avg}
            <span className="text-[11px] font-semibold text-[var(--text-secondary)] ml-0.5">
              {metric === 'calories' ? 'kcal' : 'g'}
            </span>
          </div>
        </div>
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
            Target Hit
          </div>
          <div className="mt-0.5 text-base font-extrabold text-[var(--accent)]">
            {daysHit} / 7 days
          </div>
        </div>
        <div>
          <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
            Active Streak
          </div>
          <div className="mt-0.5 text-base font-extrabold text-[var(--text-primary)]">12 Days</div>
        </div>
      </div>
    </div>
  );
};
