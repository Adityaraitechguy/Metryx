import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

interface MetricSpec {
  targetNumber?: number;
  suffix?: string;
  staticDisplay?: string;
  label: string;
  detail: string;
  code: string;
}

const MetricCounter: React.FC<{ spec: MetricSpec }> = ({ spec }) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const prefersReduced = useReducedMotion();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!isInView || spec.targetNumber === undefined) return;
    if (prefersReduced) {
      setVal(spec.targetNumber);
      return;
    }

    const duration = 1100;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * spec.targetNumber!));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isInView, prefersReduced, spec.targetNumber]);

  return (
    <div
      ref={ref}
      className="group flex min-h-[240px] flex-col justify-between border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-7 shadow-card sm:p-9 transition-colors duration-300 hover:border-[var(--accent)]"
    >
      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--text-secondary)]">
        <span>{spec.code}</span>
        <span className="h-1.5 w-1.5 rounded-[2px] bg-[var(--accent)] opacity-55 group-hover:opacity-100 transition-opacity" />
      </div>

      <div className="my-6">
        <div className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-[-0.05em] text-[var(--accent)] tabular-nums leading-none">
          {spec.staticDisplay ? spec.staticDisplay : `${val}${spec.suffix ?? ''}`}
        </div>
        <div className="mt-4 text-base sm:text-lg font-extrabold tracking-tight text-[var(--text-primary)]">
          {spec.label}
        </div>
        <p className="mt-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">{spec.detail}</p>
      </div>
    </div>
  );
};

export const KeyMetricsSection: React.FC = () => {
  return (
    <section
      id="metrics"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 border-collapse">
          <div className="flex min-h-[240px] flex-col justify-between border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-7 sm:p-9">
            <span className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[var(--accent)]">
              * TELEMETRY BENCHMARKS
            </span>
            <div>
              <h2 className="text-5xl sm:text-6xl font-black uppercase tracking-[-0.04em] leading-[0.88] text-[var(--text-primary)]">
                KEY
                <br />
                <span className="text-[var(--text-secondary)]">/</span> METRICS
              </h2>
              <p className="mt-4 max-w-xs text-xs text-[var(--text-secondary)] leading-relaxed">
                Engineered for athletes who measure progression down to the gram, degree, and rupee.
              </p>
            </div>
          </div>

          <MetricCounter
            spec={{
              targetNumber: 3,
              suffix: 's',
              label: 'Avg Meal Log Time',
              detail: 'Snap a thali or type natural language for instant itemized macro splits.',
              code: 'METRIC // 01',
            }}
          />

          <div className="hidden md:flex min-h-[240px] flex-col justify-between border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-7 select-none">
            <div className="flex justify-between text-[10px] font-mono text-[var(--text-secondary)] opacity-35">
              <span>+</span>
              <span>+</span>
            </div>
            <div className="text-center text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--text-secondary)] opacity-40">
              ZERO GUESSWORK
            </div>
            <div className="flex justify-between text-[10px] font-mono text-[var(--text-secondary)] opacity-35">
              <span>+</span>
              <span>+</span>
            </div>
          </div>

          <MetricCounter
            spec={{
              targetNumber: 33,
              label: '3D Pose Landmarks Tracked',
              detail: 'Full MediaPipe skeletal topology from head and clavicle to heels and toes.',
              code: 'METRIC // 02',
            }}
          />

          <MetricCounter
            spec={{
              targetNumber: 60,
              suffix: 'fps',
              label: 'Frame-by-Frame Form Analysis',
              detail: 'Sub-rep tempo, ROM %, bar path deviation, and joint-fault alerts.',
              code: 'METRIC // 03',
            }}
          />

          <MetricCounter
            spec={{
              targetNumber: 50,
              suffix: '+',
              label: 'Supplement Retailers Scanned',
              detail: 'Live authenticity-checked feeds across Indian & global supplement stores.',
              code: 'METRIC // 04',
            }}
          />

          <div className="hidden md:flex min-h-[240px] flex-col justify-between border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-7 select-none">
            <div className="flex justify-between text-[10px] font-mono text-[var(--text-secondary)] opacity-35">
              <span>+</span>
              <span>+</span>
            </div>
            <div className="text-center text-[10px] font-bold uppercase tracking-[0.3em] text-[var(--text-secondary)] opacity-40">
              METRYX ENGINE V2.6
            </div>
            <div className="flex justify-between text-[10px] font-mono text-[var(--text-secondary)] opacity-35">
              <span>+</span>
              <span>+</span>
            </div>
          </div>

          <MetricCounter
            spec={{
              staticDisplay: '₹/g',
              label: 'Pure Protein Value Ranking',
              detail: 'Cuts through inflated MRP and scoop-size tricks to reveal real protein cost.',
              code: 'METRIC // 05',
            }}
          />

          <MetricCounter
            spec={{
              targetNumber: 100,
              suffix: '%',
              label: 'Indian & Global Food Support',
              detail: 'Tuned for hostel mess meals, phulkas, dal, paneer, biryani, and Western staples.',
              code: 'METRIC // 06',
            }}
          />
        </div>
      </div>
    </section>
  );
};
