import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { DisplayDivider } from '../DisplayDivider';

interface DrumPanel {
  num: string;
  eyebrow: string;
  line1: string;
  line2: string;
  to: string;
  tag: string;
}

const DRUM_PANELS: DrumPanel[] = [
  {
    num: '01',
    eyebrow: 'AI MACRO ENGINE',
    line1: 'Snap a plate or type a meal to get exact calories,',
    line2: 'protein, carbs, and fats in seconds.',
    to: '/app/macros',
    tag: 'INDIAN MESS + GLOBAL DB',
  },
  {
    num: '02',
    eyebrow: 'PR & GYM SOCIAL',
    line1: 'Drop raw lifting clips, auto-tag verified 1RM milestones,',
    line2: 'and train alongside serious lifters.',
    to: '/app/feed',
    tag: 'EPLEY 1RM VERIFIED',
  },
  {
    num: '03',
    eyebrow: 'BIOMECHANICAL FORM AI',
    line1: 'Upload any lift to map 33 body landmarks,',
    line2: 'flag joint breakdowns, and fix technique immediately.',
    to: '/app/form-ai',
    tag: '60FPS POSE SKELETON',
  },
  {
    num: '04',
    eyebrow: 'SUPPLEMENT RADAR',
    line1: 'Track live prices across top stores and sort',
    line2: 'by lowest cost per gram of pure protein.',
    to: '/app/supplements',
    tag: 'RANKED BY ₹/g PROTEIN',
  },
];

export const RotatingDrumSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 26,
    mass: 0.45,
  });

  const rotateX = useTransform(smoothProgress, [0, 1], [0, 270]);
  const indexProgress = useTransform(smoothProgress, [0, 0.33, 0.66, 1], [0, 1, 2, 3]);

  React.useEffect(() => {
    return indexProgress.on('change', (v) => {
      setActiveIndex(Math.min(3, Math.max(0, Math.round(v))));
    });
  }, [indexProgress]);

  return (
    <section id="metryx-os" className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]">
      <div className="mx-auto max-w-[1440px] px-5 pt-20 pb-8 sm:px-8">
        <DisplayDivider
          left="METRYX"
          right="OS"
          eyebrow="UNIFIED PERFORMANCE ARCHITECTURE"
          subtitle="Four specialized fitness intelligence systems unified into one calm, zero-friction cockpit."
        />
      </div>

      {prefersReduced ? (
        <div className="mx-auto max-w-[1440px] space-y-4 px-5 pb-20 sm:px-8">
          {DRUM_PANELS.map((panel) => (
            <div
              key={panel.num}
              className="flex flex-col justify-between gap-6 border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 shadow-card md:flex-row md:items-center"
            >
              <div className="max-w-2xl">
                <div className="text-xs font-extrabold uppercase tracking-[0.22em] text-[var(--accent)]">
                  {panel.num} — {panel.eyebrow}
                </div>
                <p className="mt-4 text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)] leading-tight">
                  {panel.line1} {panel.line2}
                </p>
              </div>
              <div className="outline-numeral text-7xl sm:text-8xl leading-none">{panel.num}</div>
            </div>
          ))}
        </div>
      ) : (
        <div ref={containerRef} className="relative h-[300vh]">
          <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden px-5 sm:px-8">
            <div className="mx-auto w-full max-w-[1440px]">
              <div className="mb-6 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--text-secondary)] tabular-nums">
                <span>SCROLL TO ROTATE SYSTEM DRUM</span>
                <span className="text-[var(--accent)]">
                  ACTIVE NODE · 0{activeIndex + 1} / 04
                </span>
              </div>

              <div
                className="relative mx-auto w-[92%] sm:w-[90%] max-w-[1240px]"
                style={
                  {
                    '--drum-h': 'clamp(260px, 38vh, 360px)',
                    height: 'var(--drum-h)',
                    perspective: '1800px',
                  } as React.CSSProperties
                }
              >
                <motion.div
                  className="relative h-full w-full"
                  style={{
                    transformStyle: 'preserve-3d',
                    rotateX,
                  }}
                >
                  {DRUM_PANELS.map((panel, idx) => (
                    <div
                      key={panel.num}
                      className="absolute inset-0 flex flex-col justify-between border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-7 shadow-card sm:px-10 sm:py-10 md:flex-row md:items-center"
                      style={{
                        transform: `rotateX(${-idx * 90}deg) translateZ(calc(var(--drum-h) / 2))`,
                        backfaceVisibility: 'hidden',
                      }}
                    >
                      <div className="max-w-3xl">
                        <div className="flex flex-wrap items-center gap-3">
                          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-[0.22em] text-[var(--accent)]">
                            {panel.eyebrow}
                          </span>
                          <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                            {panel.tag}
                          </span>
                        </div>

                        <h3 className="mt-4 sm:mt-5 text-xl sm:text-3xl lg:text-4xl font-extrabold tracking-[-0.03em] text-[var(--text-primary)] leading-[1.15]">
                          {panel.line1}
                          <br className="hidden sm:inline" /> {panel.line2}
                        </h3>

                        <Link
                          to={panel.to}
                          className="mt-5 inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-[0.16em] text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
                        >
                          <span>Enter Workspace</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </div>

                      <div className="mt-2 md:mt-0 text-right">
                        <div className="outline-numeral text-[5.5rem] sm:text-[8.5rem] lg:text-[11.5rem] leading-[0.8]">
                          {panel.num}
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </div>

              <div className="mt-8 grid grid-cols-4 gap-2">
                {DRUM_PANELS.map((panel, idx) => (
                  <div key={panel.num} className="space-y-1.5">
                    <div className="h-[2px] w-full bg-[var(--border-subtle)] overflow-hidden">
                      <div
                        className="h-full bg-[var(--accent)] transition-all duration-300"
                        style={{ width: idx <= activeIndex ? '100%' : '0%' }}
                      />
                    </div>
                    <div
                      className={`text-[10px] font-bold uppercase tracking-widest tabular-nums transition-colors ${
                        idx === activeIndex
                          ? 'text-[var(--accent)]'
                          : 'text-[var(--text-secondary)] opacity-65'
                      }`}
                    >
                      {panel.num} · {panel.eyebrow}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
