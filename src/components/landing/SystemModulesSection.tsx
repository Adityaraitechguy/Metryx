import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, ScanLine, ShoppingBag, Trophy, Utensils } from 'lucide-react';
import { DisplayDivider } from '../DisplayDivider';
import { SafeImage, SafeVideo } from '../SafeMedia';

interface ModuleDeepDive {
  id: string;
  num: string;
  dividerLeft: string;
  dividerRight: string;
  title: string;
  summary: string;
  to: string;
  icon: React.FC<{ className?: string }>;
  media: {
    type: 'image' | 'video';
    src: string;
    poster?: string;
    alt: string;
    caption: string;
  };
  highlights: string[];
  telemetry: Array<{ k: string; v: string }>;
}

const MODULES: ModuleDeepDive[] = [
  {
    id: 'module-macros',
    num: '01',
    dividerLeft: 'MACRO',
    dividerRight: 'AI',
    title: 'AI Photo & Natural Language Macro Tracker',
    summary:
      'Built specifically for how athletes actually eat — from Indian phulkas, yellow dal, and grilled chicken breast to rolled oats and whey isolate. Adjust portions with live gram sliders or tap repeat staples in one click.',
    to: '/app/macros',
    icon: Utensils,
    media: {
      type: 'image',
      src: '/media/food/indian-meal-thali.jpg',
      alt: 'High-protein Indian meal plate with grilled chicken, phulkas, and yellow dal',
      caption: 'LIVE MEAL SCAN · 854 KCAL · 84G PROTEIN',
    },
    highlights: [
      'Gemini Vision-ready plate scanner + Indian & global NLP food parser',
      'Live gram sliders recalculate calories, protein, carbs, and fats instantly',
      'One-tap staples bar for Boiled Egg, Whey, Soya Isolate, Paneer & Chicken',
      '7-day Calorie & Protein consistency telemetry with water tracking',
    ],
    telemetry: [
      { k: 'AVG LOG SPEED', v: '2.8s' },
      { k: 'INDIAN MESS DB', v: 'VERIFIED' },
      { k: 'STAPLES BAR', v: '1-TAP' },
    ],
  },
  {
    id: 'module-pr-vault',
    num: '02',
    dividerLeft: 'PR',
    dividerRight: 'VAULT',
    title: 'Gym Social & Verified PR Video Community',
    summary:
      'Cut out fluff and influencer noise. Upload raw lifting sets, calculate projected 1RMs automatically using the Epley formula, earn Respects from lifters who actually move iron, and track your all-time SBD Trophy Case.',
    to: '/app/feed',
    icon: Trophy,
    media: {
      type: 'video',
      src: '/media/videos/deadlift.mp4',
      poster: '/media/gym/deadlift-poster.jpg',
      alt: 'Barbell deadlift PR video clip',
      caption: 'EPLEY VERIFIED · DEADLIFT 180 KG × 3 · EST 1RM 198 KG',
    },
    highlights: [
      'Auto-muted vertical PR video cards with Soft Sage scrubbers',
      'Live Epley 1RM verification badges (e.g. SQUAT 140 KG × 5 · EST 1RM 163 KG)',
      'Personal SBD Trophy Case + Weekly Community PR Leaderboard',
      'Filter across PR Videos, Physique check-ins, Meals, and Following',
    ],
    telemetry: [
      { k: '1RM ENGINE', v: 'EPLEY' },
      { k: 'VIDEO FEED', v: 'RAW HD' },
      { k: 'LEADERBOARD', v: 'WEEKLY' },
    ],
  },
  {
    id: 'module-form-ai',
    num: '03',
    dividerLeft: 'FORM',
    dividerRight: 'AI',
    title: '33-Keypoint Biomechanical Form Checker',
    summary:
      'Upload a lift clip or load a sample gym lift video. METRYX renders a synchronized 33-point MediaPipe pose skeleton over your set, flagging knee valgus, lumbar flexion, and bar drift in Soft Coral with actionable 2-step coaching cues.',
    to: '/app/form-ai',
    icon: ScanLine,
    media: {
      type: 'video',
      src: '/media/videos/squat.mp4',
      poster: '/media/gym/squat-poster.jpg',
      alt: 'Gym squat biomechanical video clip',
      caption: '33 LANDMARKS · KNEE 86° · HIP 74° · FORM SCORE 87',
    },
    highlights: [
      'Real-time 33-keypoint canvas skeleton synced at 60fps with slow-mo controls',
      'Live Knee°, Hip°, and Torso° angle HUD + vertical bar path deviation trace',
      'Rep-by-rep breakdown with ROM %, tempo, and clickable timestamp jumps',
      'Soft Coral joint fault alerts paired with 2-step biomechanical cues',
    ],
    telemetry: [
      { k: 'KEYPOINTS', v: '33 LANDMARKS' },
      { k: 'LIFTS', v: '6 COMPOUNDS' },
      { k: 'BACKEND HOOK', v: 'FASTAPI ML' },
    ],
  },
  {
    id: 'module-supplements',
    num: '04',
    dividerLeft: 'SUPP',
    dividerRight: 'RADAR',
    title: 'Live Supplement Price & ₹/g Protein Radar',
    summary:
      'Stop overpaying for flashy tubs with tiny protein yields. Compare live prices across Amazon, Flipkart, HealthKart, Nutrabay, Hyugalife, and Brand Official — ranked ruthlessly by lowest ₹ per gram of pure protein.',
    to: '/app/supplements',
    icon: ShoppingBag,
    media: {
      type: 'image',
      src: '/media/supplements/whey-concentrate-tub.jpg',
      alt: 'Minimalist studio photograph of whey protein tub',
      caption: 'LIVE RADAR · ₹1,749 LOWEST · ₹2.31 / g PURE PROTEIN',
    },
    highlights: [
      'Default ranking by lowest ₹/g pure protein (plus Lowest Price & Biggest Drop)',
      'Live 6-store comparison drawer with stock status and verified coupon notes',
      '30-day price history sparklines so you never buy before a flash drop',
      'Lab purity badges (Trustified, Labdoor A+, Eurofins) + price-drop alerts',
    ],
    telemetry: [
      { k: 'STORES LIVE', v: '6 MAJOR' },
      { k: 'DEFAULT SORT', v: '₹/g PROTEIN' },
      { k: 'PRICE HISTORY', v: '30 DAYS' },
    ],
  },
];

export const SystemModulesSection: React.FC = () => {
  return (
    <section className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)]">
      <div className="mx-auto max-w-[1440px] px-5 pt-24 pb-12 sm:px-8">
        <DisplayDivider
          left="SYSTEM"
          right="MODULES"
          eyebrow="DEEP-DIVE STACK"
          subtitle="Every module operates standalone or feeds telemetry across your entire training OS."
        />
      </div>

      <div className="mx-auto max-w-[1440px] px-5 pb-28 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Sticky Left Column */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 space-y-6">
              <div className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[var(--accent)]">
                * ARCHITECTURE INDEX
              </div>
              <h3 className="text-5xl sm:text-6xl font-black uppercase tracking-[-0.04em] leading-[0.9] text-[var(--text-primary)]">
                MODULES
              </h3>
              <p className="max-w-xs text-sm text-[var(--text-secondary)] leading-relaxed">
                Click any system node to inspect its architecture or jump straight into the live workspace.
              </p>

              <div className="space-y-2 border-t border-[var(--border-subtle)] pt-6">
                {MODULES.map((m) => (
                  <a
                    key={m.id}
                    href={`#${m.id}`}
                    className="group flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-xs font-bold shadow-card transition-colors hover:border-[var(--accent)]"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[var(--accent)]">{m.num}</span>
                      <span className="uppercase tracking-wider text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                        {m.dividerLeft}*{m.dividerRight}
                      </span>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Scrolling Right Column Deep-Dives (01–04) with Real Media Strips */}
          <div className="lg:col-span-8 space-y-8">
            {MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <article
                  key={mod.id}
                  id={mod.id}
                  className="scroll-mt-28 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-card transition-colors hover:border-[var(--border-strong)]"
                >
                  {/* Real Editorial Media Banner with Theme-Safe Gradient Scrim */}
                  <div className="relative h-56 sm:h-64 w-full overflow-hidden border-b border-[var(--border-subtle)]">
                    {mod.media.type === 'video' ? (
                      <SafeVideo
                        src={mod.media.src}
                        poster={mod.media.poster ?? ''}
                        alt={mod.media.alt}
                        className="h-full w-full"
                      />
                    ) : (
                      <SafeImage
                        src={mod.media.src}
                        alt={mod.media.alt}
                        className="h-full w-full"
                      />
                    )}
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(180deg, rgba(12,14,16,0.18) 0%, rgba(12,14,16,0.72) 100%)',
                      }}
                    />
                    <div className="absolute bottom-3.5 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full bg-[var(--media-chip-bg)] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#88D4B0] backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#6EC49C]" />
                        {mod.media.caption}
                      </span>
                      <span className="rounded-full bg-[var(--media-chip-bg)] px-2.5 py-1 text-[10px] font-bold text-[#F2F4F5] backdrop-blur-md tabular-nums">
                        NODE {mod.num}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <div>
                          <div className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[var(--accent)] tabular-nums">
                            MODULE {mod.num}
                          </div>
                          <div className="text-2xl sm:text-3xl font-black uppercase tracking-[-0.04em] text-[var(--text-primary)]">
                            {mod.dividerLeft}
                            <span className="text-[var(--accent)]">*</span>
                            {mod.dividerRight}
                          </div>
                        </div>
                      </div>

                      <Link
                        to={mod.to}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[var(--text-primary)] transition-all hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-foreground)]"
                      >
                        <span>Open Workspace</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <h4 className="mt-5 text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
                      {mod.title}
                    </h4>
                    <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                      {mod.summary}
                    </p>

                    <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {mod.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3.5 text-xs leading-relaxed text-[var(--text-primary)]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 grid grid-cols-3 gap-2 border-t border-[var(--border-subtle)] pt-5 tabular-nums">
                      {mod.telemetry.map((t) => (
                        <div key={t.k}>
                          <div className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                            {t.k}
                          </div>
                          <div className="mt-1 text-sm sm:text-base font-extrabold text-[var(--accent)]">
                            {t.v}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {/* Centered High-Impact Conversion Callout */}
      <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] py-28 sm:py-36 px-5 text-center">
        <div className="mx-auto max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[var(--accent)]">
            <span>ZERO GUESSWORK</span>
            <span>·</span>
            <span>FULL ACCESS</span>
          </div>

          <h2 className="mt-8 font-black uppercase tracking-[-0.045em] leading-[0.88] text-[var(--text-primary)] text-[clamp(3.2rem,10vw,8.5rem)]">
            TRAIN SMARTER
          </h2>

          <p className="mt-5 text-base sm:text-xl font-medium text-[var(--text-secondary)]">
            Your Entire Gym Stack in One Place
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/app/macros"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-8 py-4 text-sm sm:text-base font-extrabold tracking-tight text-[var(--accent-foreground)] shadow-lg transition-all duration-200 hover:scale-[1.03] hover:bg-[var(--accent-hover)]"
            >
              <span>Enter METRYX Free</span>
              <ArrowUpRight className="h-4 w-4 stroke-[2.5]" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
