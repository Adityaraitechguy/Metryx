import React, { useState } from 'react';
import { Image as ImageIcon, Trophy, Upload, X } from 'lucide-react';
import { calculateEpley1RM } from '../../services/feedService';
import { useMetryx, type NewPostPayload } from '../../context/MetryxContext';
import type { LiftType } from '../../types';

const PR_EXERCISES: LiftType[] = [
  'Barbell Squat',
  'Deadlift',
  'Bench Press',
  'Overhead Press',
];

interface PostPRModalProps {
  open: boolean;
  onClose: () => void;
}

export const PostPRModal: React.FC<PostPRModalProps> = ({ open, onClose }) => {
  const { createPost, todayTotals } = useMetryx();

  const [category, setCategory] = useState<'PR Videos' | 'Physique' | 'Meals'>('PR Videos');
  const [caption, setCaption] = useState('');

  // PR fields
  const [exercise, setExercise] = useState<LiftType>('Barbell Squat');
  const [weightKg, setWeightKg] = useState(145);
  const [reps, setReps] = useState(5);
  const [rpe, setRpe] = useState(8.5);
  const [videoUrl, setVideoUrl] = useState<string | undefined>(undefined);
  const [videoName, setVideoName] = useState<string>('');

  // Photo upload preview for Physique / Meals
  const [photoUrl, setPhotoUrl] = useState<string | undefined>(undefined);
  const [photoName, setPhotoName] = useState<string>('');

  // Physique fields
  const [bodyweightKg, setBodyweightKg] = useState(74.8);
  const [bodyFatEst, setBodyFatEst] = useState('11.5%');
  const [phase, setPhase] = useState<'Lean Bulk' | 'Cut' | 'Recomp' | 'Prep'>('Recomp');
  const [weeksIn, setWeeksIn] = useState(8);

  if (!open) return null;

  const est1RM = calculateEpley1RM(weightKg, reps);

  const handleVideoFile = (file?: File) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setVideoUrl(url);
    setVideoName(file.name);
  };

  const handlePhotoFile = (file?: File) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPhotoUrl(url);
    setPhotoName(file.name);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: NewPostPayload = {
      category,
      caption:
        caption.trim() ||
        (category === 'PR Videos'
          ? `Logged ${exercise} ${weightKg}kg × ${reps} (Est 1RM ${est1RM}kg) on METRYX.`
          : category === 'Meals'
          ? `Today's METRYX macros locked in at ${todayTotals.calories} kcal and ${Math.round(todayTotals.protein)}g protein.`
          : `Week ${weeksIn} ${phase} check-in at ${bodyweightKg}kg.`),
    };

    if (category === 'PR Videos') {
      payload.pr = { exercise, weightKg, reps, rpe, videoUrl };
    } else if (category === 'Physique') {
      payload.physique = { bodyweightKg, bodyFatEst, phase, weeksIn, photoUrl };
    } else {
      payload.mealShare = {
        calories: todayTotals.calories || 720,
        protein: Math.round(todayTotals.protein) || 68,
        carbs: Math.round(todayTotals.carbs) || 74,
        fats: Math.round(todayTotals.fats) || 18,
        dishes: ['Logged via METRYX Macro AI', 'Verified Daily Intake'],
        photoUrl,
      };
    }

    createPost(payload);
    setCaption('');
    setVideoUrl(undefined);
    setVideoName('');
    setPhotoUrl(undefined);
    setPhotoName('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--media-scrim)] p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-5 max-h-[90vh] overflow-y-auto shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
          <div>
            <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--accent)]">
              PR*VAULT PUBLISHER
            </div>
            <h3 className="mt-0.5 text-lg font-extrabold text-[var(--text-primary)]">
              Post Update / Log PR
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[var(--border-subtle)] p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Category Switcher */}
        <div className="grid grid-cols-3 gap-2">
          {(['PR Videos', 'Physique', 'Meals'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-xl border py-2 text-xs font-extrabold transition-colors ${
                category === cat
                  ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {category === 'PR Videos' && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <label className="col-span-2 space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  Compound Lift
                </span>
                <select
                  value={exercise}
                  onChange={(e) => setExercise(e.target.value as LiftType)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2.5 text-sm font-bold text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                >
                  {PR_EXERCISES.map((ex) => (
                    <option key={ex} value={ex}>
                      {ex}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  Weight (KG)
                </span>
                <input
                  type="number"
                  min={20}
                  max={450}
                  step={2.5}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2.5 text-sm font-bold text-[var(--text-primary)] tabular-nums focus:border-[var(--accent)] focus:outline-none"
                />
              </label>

              <label className="space-y-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                  Reps Completed
                </span>
                <input
                  type="number"
                  min={1}
                  max={20}
                  value={reps}
                  onChange={(e) => setReps(Number(e.target.value))}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2.5 text-sm font-bold text-[var(--text-primary)] tabular-nums focus:border-[var(--accent)] focus:outline-none"
                />
              </label>
            </div>

            <div className="flex items-center justify-between rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] px-4 py-3 tabular-nums">
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--accent)]">
                <Trophy className="h-4 w-4" />
                <span>EPLEY PROJECTED 1RM</span>
              </div>
              <div className="text-xl font-black text-[var(--accent)]">{est1RM} KG</div>
            </div>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-3 text-xs hover:border-[var(--accent)]">
              <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                <Upload className="h-4 w-4 text-[var(--accent)]" />
                <span className="truncate max-w-[240px]">
                  {videoName || 'Upload lift video (MP4/MOV/WebM) — live preview'}
                </span>
              </span>
              <input
                type="file"
                accept="video/*"
                className="hidden"
                onChange={(e) => handleVideoFile(e.target.files?.[0])}
              />
              <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--accent)]">
                Browse
              </span>
            </label>

            {videoUrl && (
              <div className="overflow-hidden rounded-xl border border-[var(--accent-border)] bg-[#0C0E10]">
                <video
                  src={videoUrl}
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="aspect-video w-full object-cover"
                />
              </div>
            )}
          </div>
        )}

        {category === 'Physique' && (
          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3 tabular-nums">
              <label className="space-y-1">
                <span className="text-[10px] font-bold uppercase text-[var(--text-secondary)]">
                  Bodyweight (KG)
                </span>
                <input
                  type="number"
                  step={0.1}
                  value={bodyweightKg}
                  onChange={(e) => setBodyweightKg(Number(e.target.value))}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm font-bold text-[var(--text-primary)]"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[10px] font-bold uppercase text-[var(--text-secondary)]">
                  Est. Body Fat
                </span>
                <input
                  type="text"
                  value={bodyFatEst}
                  onChange={(e) => setBodyFatEst(e.target.value)}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm font-bold text-[var(--text-primary)]"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[10px] font-bold uppercase text-[var(--text-secondary)]">
                  Phase
                </span>
                <select
                  value={phase}
                  onChange={(e) =>
                    setPhase(e.target.value as 'Lean Bulk' | 'Cut' | 'Recomp' | 'Prep')
                  }
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm font-bold text-[var(--text-primary)]"
                >
                  <option value="Cut">Cut</option>
                  <option value="Lean Bulk">Lean Bulk</option>
                  <option value="Recomp">Recomp</option>
                  <option value="Prep">Prep</option>
                </select>
              </label>
              <label className="space-y-1">
                <span className="text-[10px] font-bold uppercase text-[var(--text-secondary)]">
                  Week #
                </span>
                <input
                  type="number"
                  min={1}
                  value={weeksIn}
                  onChange={(e) => setWeeksIn(Number(e.target.value))}
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm font-bold text-[var(--text-primary)]"
                />
              </label>
            </div>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-3 text-xs hover:border-[var(--accent)]">
              <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                <ImageIcon className="h-4 w-4 text-[var(--accent)]" />
                <span className="truncate max-w-[240px]">
                  {photoName || 'Attach check-in photo (JPG/PNG) — live preview'}
                </span>
              </span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handlePhotoFile(e.target.files?.[0])}
              />
              <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--accent)]">
                Browse
              </span>
            </label>

            {photoUrl && (
              <img
                src={photoUrl}
                alt="Check-in preview"
                className="aspect-video w-full rounded-xl border border-[var(--accent-border)] object-cover"
              />
            )}
          </div>
        )}

        {category === 'Meals' && (
          <div className="space-y-3">
            <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--bg-primary)] p-4 text-xs tabular-nums">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--accent)]">
                AUTO-SYNCED FROM TODAY’S MACRO TRACKER
              </div>
              <div className="mt-2 flex items-center gap-4 text-sm font-extrabold text-[var(--text-primary)]">
                <span className="text-[var(--accent)]">{todayTotals.calories} kcal</span>
                <span>{Math.round(todayTotals.protein)}g P</span>
                <span>{Math.round(todayTotals.carbs)}g C</span>
                <span>{Math.round(todayTotals.fats)}g F</span>
              </div>
            </div>

            <label className="flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-primary)] px-4 py-3 text-xs hover:border-[var(--accent)]">
              <span className="flex items-center gap-2 text-[var(--text-secondary)]">
                <ImageIcon className="h-4 w-4 text-[var(--accent)]" />
                <span className="truncate max-w-[240px]">
                  {photoName || 'Attach meal photo (JPG/PNG) — live preview'}
                </span>
              </span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => handlePhotoFile(e.target.files?.[0])}
              />
              <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--accent)]">
                Browse
              </span>
            </label>

            {photoUrl && (
              <img
                src={photoUrl}
                alt="Meal share preview"
                className="aspect-video w-full rounded-xl border border-[var(--accent-border)] object-cover"
              />
            )}
          </div>
        )}

        <label className="block space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
            Training Notes / Caption
          </span>
          <textarea
            rows={3}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Share cue takeaways, bar speed, or diet tweaks..."
            className="w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)] focus:outline-none"
          />
        </label>

        <button
          type="submit"
          className="w-full rounded-full bg-[var(--accent)] py-3 text-xs font-extrabold uppercase tracking-wider text-[var(--accent-foreground)] hover:bg-[var(--accent-hover)] transition-colors"
        >
          Publish to PR Vault
        </button>
      </form>
    </div>
  );
};
