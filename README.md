# METRYX — Every Macro. Every Rep. Zero Guesswork.

An all-in-one fitness operating system combining an editorial 3D scroll-choreographed landing page with four integrated training workspaces, a calm Muted Sage / Eucalyptus Light & Dark theme system, and real fitness/nutrition photography and gym lifting video clips.

## Modules

1. **AI Daily Macro Tracker (`/app/macros`)** — Photo snap & natural-language macro parser tuned for Indian daily/mess meals and global foods, live editable gram sliders, one-tap staples bar, water logging, and 7-day Calorie & Protein consistency chart.
2. **PR Vault & Gym Social Feed (`/app/feed`)** — Auto-muted HTML5 PR video cards with Soft Sage scrubbers, live Epley 1RM verification badges, `Spot / Respect` reactions, slide-over comments drawer, Personal SBD Trophy Case, and Weekly Community PR Leaderboard.
3. **AI Exercise Form Checker (`/app/form-ai`)** — Preloaded looping sample lift videos (Squat, Deadlift, Bench Press, Push-Up, Bicep Curl, Overhead Press), local video upload, and webcam studio with a synchronized 33-keypoint MediaPipe pose skeleton overlay, live Knee/Hip/Torso angle HUD, rep-by-rep breakdown, and 2-step coaching cues.
4. **Supplement Price Radar (`/app/supplements`)** — Live multi-store supplement price comparison across Amazon, Flipkart, HealthKart, Nutrabay, Hyugalife, and Brand Official, ranked by lowest `₹/g` of pure protein with 30-day price history sparklines and drop alerts.

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS (semantic `:root` Light Mode & `.dark` Softened Obsidian theme tokens)
- Framer Motion + Lenis smooth scroll
- Lucide React icons

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Optional API Configuration

Copy `.env.example` to `.env` to wire live AI & ML endpoints (built-in deterministic fallbacks work out of the box when omitted):

```env
VITE_GEMINI_API_KEY=
VITE_FORM_API_URL=
```(Demo Site)
