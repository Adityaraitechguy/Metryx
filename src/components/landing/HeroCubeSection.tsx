import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ShieldAlert, TrendingDown, Trophy } from 'lucide-react';
import { MarqueeStrip } from './MarqueeStrip';
import { SafeImage, SafeVideo } from '../SafeMedia';

const FACE_LABELS = [
  { idx: '01', name: 'MACRO SNAP' },
  { idx: '02', name: 'FORM AI' },
  { idx: '03', name: 'PR VAULT' },
  { idx: '04', name: 'SUPP RADAR' },
];

/* FACE 1: Overhead high-protein Indian & gym meal photo with floating macro pill overlay */
const FaceMacroBreakdown: React.FC = () => (
  <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[var(--bg-surface)]">
    <SafeImage
      src="/media/food/indian-meal-thali.jpg"
      alt="Overhead Indian grilled chicken, phulkas, dal tadka and cucumber salad"
      priority
      className="absolute inset-0 h-full w-full"
    />
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          'linear-gradient(180deg, rgba(12,14,16,0.72) 0%, rgba(12,14,16,0.12) 45%, rgba(12,14,16,0.88) 100%)',
      }}
    />

    <div className="relative z-10 flex items-center justify-between px-5 pt-5 sm:px-6">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--media-chip-bg)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#88D4B0] backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-[#6EC49C]" />
        01 · MACRO*AI SNAP
      </span>
      <span className="rounded-full bg-[var(--media-chip-bg)] px-2.5 py-1 text-[10px] font-bold text-[#F2F4F5] tabular-nums backdrop-blur-md">
        98.4% CONF · 2.8s
      </span>
    </div>

    <div className="relative z-10 px-5 pb-12 sm:px-6 sm:pb-14">
      <div className="rounded-xl border border-white/15 bg-[var(--media-chip-bg)] p-3.5 backdrop-blur-md">
        <div className="text-[10px] font-bold uppercase tracking-wider text-[#88D4B0]">
          200g Grilled Chicken · 3 Phulkas · Yellow Dal
        </div>
        <div className="mt-2 grid grid-cols-4 gap-2 border-t border-white/10 pt-2.5 tabular-nums text-[#F2F4F5]">
          <div>
            <div className="text-[9px] uppercase tracking-wider text-[#9AA3AB]">Kcal</div>
            <div className="text-base font-extrabold text-[#6EC49C]">854</div>
          </div>
          <div>
            <div className="text-[9px] uppercase tracking-wider text-[#9AA3AB]">Protein</div>
            <div className="text-base font-extrabold">84g</div>
          </div>
          <div>
            <div className="text-[9px] uppercase tracking-wider text-[#9AA3AB]">Carbs</div>
            <div className="text-base font-extrabold">87g</div>
          </div>
          <div>
            <div className="text-[9px] uppercase tracking-wider text-[#9AA3AB]">Fats</div>
            <div className="text-base font-extrabold">17g</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

/* FACE 2: Muted looping gym squat video overlaid with Soft Sage SVG pose skeleton vectors */
const FaceFormSkeleton: React.FC = () => (
  <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[var(--bg-surface)]">
    <SafeVideo
      src="/media/videos/squat.mp4"
      poster="/media/gym/squat-poster.jpg"
      alt="Gym squat biomechanical form analysis video"
      className="absolute inset-0 h-full w-full"
    />
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          'linear-gradient(180deg, rgba(12,14,16,0.72) 0%, rgba(12,14,16,0.22) 45%, rgba(12,14,16,0.88) 100%)',
      }}
    />

    {/* Soft Sage SVG Pose Skeleton Overlay */}
    <svg
      viewBox="0 0 260 220"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 h-full w-full opacity-95"
    >
      <line
        x1="136"
        y1="26"
        x2="136"
        y2="180"
        stroke="rgba(110,196,156,0.45)"
        strokeDasharray="4 4"
        strokeWidth="1.2"
      />
      <g stroke="#6EC49C" strokeWidth="2.4" strokeLinecap="round">
        <line x1="140" y1="54" x2="134" y2="78" />
        <line x1="134" y1="78" x2="104" y2="118" />
        <line x1="104" y1="118" x2="148" y2="134" />
        <line x1="134" y1="78" x2="164" y2="96" />
        <line x1="164" y1="96" x2="188" y2="98" />
      </g>
      <line x1="148" y1="134" x2="136" y2="174" stroke="#E06C75" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="148" cy="134" r="9" fill="rgba(224,108,117,0.25)" stroke="#E06C75" strokeWidth="1.4" />
      {[
        [140, 54, '#6EC49C'],
        [134, 78, '#6EC49C'],
        [104, 118, '#6EC49C'],
        [148, 134, '#E06C75'],
        [136, 174, '#6EC49C'],
      ].map(([cx, cy, color], idx) => (
        <circle
          key={idx}
          cx={cx as number}
          cy={cy as number}
          r="4"
          fill={color as string}
          stroke="#0C0E10"
          strokeWidth="1.2"
        />
      ))}
    </svg>

    <div className="relative z-20 flex items-center justify-between px-5 pt-5 sm:px-6">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6EC49C]/50 bg-[var(--media-chip-bg)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#88D4B0] backdrop-blur-md">
        02 · FORM*AI 33-PT
      </span>
      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--media-chip-bg)] px-2.5 py-1 text-[10px] font-bold text-[#E06C75] backdrop-blur-md">
        <ShieldAlert className="h-3 w-3" /> KNEE VALGUS +6°
      </span>
    </div>

    <div className="relative z-20 px-5 pb-12 sm:px-6 sm:pb-14">
      <div className="flex items-end justify-between rounded-xl border border-white/15 bg-[var(--media-chip-bg)] px-3.5 py-3 backdrop-blur-md tabular-nums text-[#F2F4F5]">
        <div>
          <div className="text-[9px] uppercase tracking-wider text-[#9AA3AB]">
            33 Landmarks · 60fps Live
          </div>
          <div className="mt-0.5 text-xs font-bold">Knee 86° · Hip 74° · Torso 42°</div>
        </div>
        <div className="text-right">
          <div className="text-[9px] uppercase tracking-wider text-[#9AA3AB]">Score</div>
          <div className="text-2xl font-extrabold leading-none text-[#6EC49C]">91</div>
        </div>
      </div>
    </div>
  </div>
);

/* FACE 3: Real athletic barbell deadlift looping video clip with 180 KG x 3 PR overlay card */
const FacePRVault: React.FC = () => (
  <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[var(--bg-surface)]">
    <SafeVideo
      src="/media/videos/deadlift.mp4"
      poster="/media/gym/deadlift-poster.jpg"
      alt="Verified 180kg barbell deadlift PR video"
      className="absolute inset-0 h-full w-full"
    />
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          'linear-gradient(180deg, rgba(12,14,16,0.7) 0%, rgba(12,14,16,0.18) 45%, rgba(12,14,16,0.9) 100%)',
      }}
    />

    <div className="relative z-10 flex items-center justify-between px-5 pt-5 sm:px-6">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6EC49C] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#0B1510]">
        <Trophy className="h-3 w-3" /> VERIFIED PR
      </span>
      <span className="rounded-full bg-[var(--media-chip-bg)] px-2.5 py-1 text-[10px] font-bold text-[#F2F4F5] backdrop-blur-md">
        @meera.barbell
      </span>
    </div>

    <div className="relative z-10 px-5 pb-12 sm:px-6 sm:pb-14">
      <div className="rounded-xl border border-white/15 bg-[var(--media-chip-bg)] p-3.5 backdrop-blur-md text-[#F2F4F5] tabular-nums">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#88D4B0]">
            CONVENTIONAL DEADLIFT
          </span>
          <span className="text-[10px] font-bold text-[#9AA3AB]">RPE 9.0</span>
        </div>
        <div className="mt-1 flex items-baseline justify-between">
          <div className="text-2xl sm:text-3xl font-black tracking-tight">
            180<span className="ml-1 text-sm font-bold text-[#9AA3AB]">KG</span>
            <span className="mx-1.5 text-[#6EC49C]">×</span>3
          </div>
          <span className="rounded-md bg-[#6EC49C]/20 px-2 py-0.5 text-[11px] font-extrabold text-[#88D4B0]">
            EST 1RM 198 KG
          </span>
        </div>
        <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#F2F4F5]/20">
          <div className="h-full w-[72%] rounded-full bg-[#6EC49C]" />
        </div>
      </div>
    </div>
  </div>
);

/* FACE 4: Clean studio whey supplement tub photography with soft-sage price comparison badge */
const FaceSuppDeal: React.FC = () => (
  <div className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#ECEFE9]">
    <SafeImage
      src="/media/supplements/whey-isolate-tub.jpg"
      alt="Studio whey protein tub for supplement price radar"
      fit="cover"
      className="absolute inset-0 h-full w-full"
    />
    <div
      className="pointer-events-none absolute inset-0"
      style={{
        background:
          'linear-gradient(180deg, rgba(12,14,16,0.52) 0%, rgba(12,14,16,0.04) 45%, rgba(12,14,16,0.82) 100%)',
      }}
    />

    <div className="relative z-10 flex items-center justify-between px-5 pt-5 sm:px-6">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--media-chip-bg)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#88D4B0] backdrop-blur-md">
        04 · SUPP*RADAR
      </span>
      <span className="inline-flex items-center gap-1 rounded-full bg-[var(--media-chip-bg)] px-2.5 py-1 text-[10px] font-bold text-[#88D4B0] backdrop-blur-md">
        <TrendingDown className="h-3 w-3" /> -14% 30D LOW
      </span>
    </div>

    <div className="relative z-10 px-5 pb-12 sm:px-6 sm:pb-14">
      <div className="rounded-xl border border-white/15 bg-[var(--media-chip-bg)] p-3.5 backdrop-blur-md text-[#F2F4F5] tabular-nums">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-[9px] font-bold uppercase tracking-widest text-[#9AA3AB]">
              AVVATAR · 1 KG · 26G PRO/SCOOP
            </div>
            <div className="text-sm font-extrabold">100% Performance Whey</div>
          </div>
          <CheckCircle2 className="h-4 w-4 text-[#6EC49C] shrink-0" />
        </div>
        <div className="mt-2.5 flex items-center justify-between rounded-lg bg-[#6EC49C] px-3 py-2 text-[#0B1510]">
          <div>
            <div className="text-[9px] font-extrabold uppercase tracking-wider opacity-80">
              HYUGALIFE · LOWEST LIVE
            </div>
            <div className="text-base font-black leading-tight">₹1,849</div>
          </div>
          <div className="text-right">
            <div className="text-[9px] font-extrabold uppercase tracking-wider opacity-80">
              PURE PROTEIN
            </div>
            <div className="text-sm font-black">₹2.45 / g</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export const HeroCubeSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [manualFace, setManualFace] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.45,
  });

  const scrollRotateY = useTransform(smoothProgress, [0, 1], [0, -270]);
  const activeIndexValue = useTransform(smoothProgress, [0, 0.33, 0.66, 1], [0, 1, 2, 3]);
  const [activeScrollFace, setActiveScrollFace] = useState(0);

  React.useEffect(() => {
    return activeIndexValue.on('change', (v) => {
      const rounded = Math.min(3, Math.max(0, Math.round(v)));
      setActiveScrollFace(rounded);
    });
  }, [activeIndexValue]);

  const currentFace = manualFace ?? activeScrollFace;

  return (
    <section
      id="hero"
      ref={sectionRef}
      className={`relative bg-[var(--bg-primary)] ${prefersReduced ? 'min-h-screen' : 'h-[260vh]'}`}
    >
      <div className="sticky top-0 flex min-h-screen flex-col justify-between overflow-x-clip pt-[76px]">
        <MarqueeStrip />

        {/* Center Stage: Giant Theme-Aware METRYX Watermark + 3D Rotating Cube */}
        <div className="relative flex flex-1 items-center justify-center px-4 py-8 sm:py-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-center overflow-hidden select-none"
          >
            <span
              className="w-full text-center font-black uppercase leading-[0.82] tracking-[-0.06em] text-[22.2vw]"
              style={{ color: 'var(--watermark-hero)' }}
            >
              METRYX
            </span>
          </div>

          <div className="relative z-20 flex flex-col items-center">
            <div
              className="relative"
              style={
                {
                  '--cube-size': 'min(440px, 82vw)',
                  width: 'var(--cube-size)',
                  height: 'var(--cube-size)',
                  perspective: '1200px',
                } as React.CSSProperties
              }
            >
              <div className="pointer-events-none absolute -inset-2 z-30 border border-[var(--accent-border)] rounded-sm" />

              {prefersReduced || manualFace !== null ? (
                <motion.div
                  animate={{ rotateY: -(currentFace * 90) }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="relative h-full w-full"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {[
                    { rot: 0, el: <FaceMacroBreakdown /> },
                    { rot: 90, el: <FaceFormSkeleton /> },
                    { rot: 180, el: <FacePRVault /> },
                    { rot: 270, el: <FaceSuppDeal /> },
                  ].map((face, i) => (
                    <div
                      key={i}
                      className="absolute inset-0 border border-[var(--accent)] bg-[var(--bg-surface)] shadow-2xl"
                      style={{
                        transform: `rotateY(${face.rot}deg) translateZ(calc(var(--cube-size) / 2))`,
                        backfaceVisibility: 'hidden',
                      }}
                    >
                      {face.el}
                    </div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  className="relative h-full w-full"
                  style={{
                    transformStyle: 'preserve-3d',
                    rotateY: scrollRotateY,
                  }}
                >
                  {[
                    { rot: 0, el: <FaceMacroBreakdown /> },
                    { rot: 90, el: <FaceFormSkeleton /> },
                    { rot: 180, el: <FacePRVault /> },
                    { rot: 270, el: <FaceSuppDeal /> },
                  ].map((face, i) => (
                    <div
                      key={i}
                      className="absolute inset-0 border border-[var(--accent)] bg-[var(--bg-surface)] shadow-2xl"
                      style={{
                        transform: `rotateY(${face.rot}deg) translateZ(calc(var(--cube-size) / 2))`,
                        backfaceVisibility: 'hidden',
                      }}
                    >
                      {face.el}
                    </div>
                  ))}
                </motion.div>
              )}

              {/* Overlapping Bottom-Center Muted Sage Pill CTA */}
              <Link
                to="/app/macros"
                className="absolute -bottom-7 left-1/2 z-40 -translate-x-1/2 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[var(--accent)] px-7 py-3 text-sm font-extrabold tracking-tight text-[var(--accent-foreground)] shadow-xl transition-all duration-200 hover:scale-105 hover:bg-[var(--accent-hover)]"
              >
                <span>Launch METRYX</span>
                <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
              </Link>
            </div>

            {/* Interactive face-step tabs */}
            <div className="mt-12 flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated-pill)] px-2 py-1 backdrop-blur-md shadow-card">
              {FACE_LABELS.map((f, idx) => {
                const isActive = currentFace === idx;
                return (
                  <button
                    key={f.idx}
                    type="button"
                    onClick={() => setManualFace((prev) => (prev === idx ? null : idx))}
                    className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition-colors tabular-nums ${
                      isActive
                        ? 'bg-[var(--accent)] text-[var(--accent-foreground)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {f.idx} <span className="hidden sm:inline">{f.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Editorial Copy & Metadata Bar */}
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-4 px-5 pb-6 sm:flex-row sm:items-end sm:justify-between sm:px-8">
          <p className="max-w-xs text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
            Snap your meal for instant macros, verify your lifting form frame-by-frame, share PR
            clips, and lock the lowest supplement price on the internet.
          </p>

          <div className="text-left sm:text-right font-bold uppercase tracking-[0.18em] text-[10px] sm:text-xs tabular-nums">
            <div className="text-[var(--accent)]">*ESTABLISHED — 2026</div>
            <div className="mt-0.5 text-[var(--text-primary)]">EVERY MACRO. EVERY REP.</div>
          </div>
        </div>
      </div>
    </section>
  );
};
