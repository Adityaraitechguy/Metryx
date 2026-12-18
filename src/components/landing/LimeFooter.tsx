import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, X } from 'lucide-react';

type LegalDocKey = 'privacy' | 'terms' | 'api' | null;

/**
 * Full-bleed theme-aware Eucalyptus / Misty Sage Footer:
 * Dark Mode: #172620 deep eucalyptus forest with #E6F4ED text & subtle sage watermark
 * Light Mode: #DCECE4 soft misty sage with #121614 ink typography & subtle dark watermark
 */
export const LimeFooter: React.FC = () => {
  const [showEarlyForm, setShowEarlyForm] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [legalDoc, setLegalDoc] = useState<LegalDocKey>(null);

  const handleEarlySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
    setEmail('');
  };

  return (
    <>
      <footer
        data-cursor-theme="footer"
        className="relative overflow-hidden pt-16 sm:pt-24 transition-colors duration-200"
        style={{
          backgroundColor: 'var(--footer-bg)',
          color: 'var(--footer-text)',
        }}
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
          <div
            className="grid grid-cols-1 gap-10 pb-16 sm:grid-cols-2 lg:grid-cols-4 border-b"
            style={{ borderColor: 'var(--footer-border)' }}
          >
            {/* COL 1: CONTACT */}
            <div className="space-y-4">
              <div
                className="text-[11px] font-black uppercase tracking-[0.22em]"
                style={{ color: 'var(--footer-muted)' }}
              >
                CONTACT
              </div>
              <a
                href="mailto:hello@metryx.fit"
                className="block text-xl font-extrabold tracking-tight hover:underline"
              >
                hello@metryx.fit
              </a>

              {!showEarlyForm ? (
                <button
                  type="button"
                  onClick={() => {
                    setShowEarlyForm(true);
                    setSubmitted(false);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[var(--accent-foreground)] transition-transform hover:scale-[1.03] hover:bg-[var(--accent-hover)]"
                >
                  <span>Get Early Access</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              ) : submitted ? (
                <div
                  className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-extrabold"
                  style={{ borderColor: 'var(--footer-border)' }}
                >
                  <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>You’re on the METRYX Pro list.</span>
                </div>
              ) : (
                <form onSubmit={handleEarlySubmit} className="flex max-w-xs items-center gap-1.5">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="athlete@domain.com"
                    className="w-full rounded-full border bg-[var(--bg-elevated-pill)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)] focus:outline-none"
                    style={{ borderColor: 'var(--footer-border)' }}
                  />
                  <button
                    type="submit"
                    className="shrink-0 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-extrabold text-[var(--accent-foreground)]"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>

            {/* COL 2: MODULES */}
            <div className="space-y-3">
              <div
                className="text-[11px] font-black uppercase tracking-[0.22em]"
                style={{ color: 'var(--footer-muted)' }}
              >
                MODULES
              </div>
              <ul className="space-y-2 text-sm font-bold">
                <li>
                  <Link to="/app/macros" className="hover:underline">
                    Macros
                  </Link>
                </li>
                <li>
                  <Link to="/app/feed" className="hover:underline">
                    PR Vault
                  </Link>
                </li>
                <li>
                  <Link to="/app/form-ai" className="hover:underline">
                    Form AI
                  </Link>
                </li>
                <li>
                  <Link to="/app/supplements" className="hover:underline">
                    Supplements
                  </Link>
                </li>
              </ul>
            </div>

            {/* COL 3: LEGAL */}
            <div className="space-y-3">
              <div
                className="text-[11px] font-black uppercase tracking-[0.22em]"
                style={{ color: 'var(--footer-muted)' }}
              >
                LEGAL
              </div>
              <ul className="space-y-2 text-sm font-bold">
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalDoc('privacy')}
                    className="hover:underline"
                  >
                    Privacy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalDoc('terms')}
                    className="hover:underline"
                  >
                    Terms
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLegalDoc('api')}
                    className="hover:underline"
                  >
                    API
                  </button>
                </li>
              </ul>
            </div>

            {/* COL 4: SOCIALS */}
            <div className="space-y-3">
              <div
                className="text-[11px] font-black uppercase tracking-[0.22em]"
                style={{ color: 'var(--footer-muted)' }}
              >
                SOCIALS
              </div>
              <ul className="space-y-2 text-sm font-bold">
                {[
                  { label: 'X', href: 'https://x.com' },
                  { label: 'Instagram', href: 'https://instagram.com' },
                  { label: 'YouTube', href: 'https://youtube.com' },
                  { label: 'GitHub', href: 'https://github.com' },
                ].map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:underline"
                    >
                      <span>{s.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div
            className="flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between text-xs font-bold"
            style={{ color: 'var(--footer-muted)' }}
          >
            <div>© 2026 METRYX. All rights reserved.</div>
            <div className="uppercase tracking-[0.18em] text-[10px]">
              EVERY MACRO. EVERY REP. ZERO GUESSWORK.
            </div>
          </div>
        </div>

        {/* Giant Edge-to-Edge Subtle Watermark flush with bottom edge */}
        <div
          aria-hidden="true"
          className="w-full overflow-hidden select-none text-center leading-[0.75] -mb-[0.04em]"
        >
          <span
            className="block w-full font-black uppercase tracking-[-0.06em] text-[22.4vw]"
            style={{ color: 'var(--footer-watermark)' }}
          >
            METRYX
          </span>
        </div>
      </footer>

      {/* Editorial Modal for Privacy / Terms / API */}
      {legalDoc && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--media-scrim)] p-4 backdrop-blur-md"
          onClick={() => setLegalDoc(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 text-[var(--text-primary)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <h3 className="text-lg font-extrabold uppercase tracking-tight text-[var(--accent)]">
                {legalDoc === 'privacy'
                  ? 'METRYX Privacy Protocol'
                  : legalDoc === 'terms'
                  ? 'METRYX Terms of Use'
                  : 'METRYX Developer API'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                className="rounded-full border border-[var(--border-subtle)] p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {legalDoc === 'privacy' && (
                <>
                  <p>
                    Meal logs, PR records, and webcam pose frames are processed locally in your browser by default.
                    Video streams in Form AI never leave your device unless you explicitly configure a FastAPI analysis endpoint.
                  </p>
                  <p>
                    Zero third-party ad trackers. Your daily targets and meal history persist locally in browser storage and can be cleared anytime from the profile menu.
                  </p>
                </>
              )}
              {legalDoc === 'terms' && (
                <>
                  <p>
                    METRYX provides nutritional estimation, biomechanical pose analysis, and real-time supplement price aggregation for athletic training support.
                  </p>
                  <p>
                    Biomechanical cues are informational coaching aids and do not replace licensed physical therapy or medical supervision. Verify retailer coupons and authenticity seals before purchase.
                  </p>
                </>
              )}
              {legalDoc === 'api' && (
                <>
                  <p>Connect METRYX frontend services directly to your production endpoints via environment variables:</p>
                  <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3.5 font-mono text-xs text-[var(--accent)] space-y-1.5">
                    <div>VITE_GEMINI_API_KEY=...  # Multimodal Macro AI</div>
                    <div>VITE_FORM_API_URL=https://api.metryx.fit</div>
                    <div className="text-[var(--text-secondary)]">
                      POST /api/v1/form/analyze (video + exercise)
                    </div>
                    <div className="text-[var(--text-secondary)]">
                      GET  /api/v1/supplements/radar?sort=cost_per_g
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
