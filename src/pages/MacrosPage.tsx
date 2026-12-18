import React, { useState } from 'react';
import { Camera, Clock, Plus, SlidersHorizontal, Trash2, Type, X, Zap } from 'lucide-react';
import { useMetryx } from '../context/MetryxContext';
import { ONE_TAP_STAPLES } from '../services/macroAiService';
import { DisplayDivider } from '../components/DisplayDivider';
import { MacroRingCard } from '../components/macros/MacroRingCard';
import { MultimodalLogger } from '../components/macros/MultimodalLogger';
import { SevenDayChart } from '../components/macros/SevenDayChart';
import { SafeImage } from '../components/SafeMedia';
import type { DailyTargets } from '../types';

export const MacrosPage: React.FC = () => {
  const {
    meals,
    targets,
    waterLiters,
    todayTotals,
    addMeal,
    deleteMeal,
    addQuickStaple,
    adjustWater,
    updateTargets,
  } = useMetryx();

  const [showTargetsModal, setShowTargetsModal] = useState(false);
  const [draftTargets, setDraftTargets] = useState<DailyTargets>(targets);

  const handleSaveTargets = (e: React.FormEvent) => {
    e.preventDefault();
    updateTargets(draftTargets);
    setShowTargetsModal(false);
  };

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] pt-24 pb-28 md:pb-16 text-[var(--text-primary)]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-[var(--border-subtle)] pb-6">
          <DisplayDivider
            left="MACRO"
            right="AI"
            compact
            eyebrow="WORKSPACE 01 · INDIAN MESS + GLOBAL NUTRITION ENGINE"
          />

          <button
            type="button"
            onClick={() => {
              setDraftTargets(targets);
              setShowTargetsModal(true);
            }}
            className="inline-flex items-center gap-2 self-start sm:self-end rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-bold text-[var(--text-primary)] shadow-card hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>Edit Daily Targets</span>
          </button>
        </div>

        {/* Top 5-Card Macro + Water Strip */}
        <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <MacroRingCard
            label="Daily Calories"
            current={todayTotals.calories}
            target={targets.calories}
            unit=" kcal"
          />
          <MacroRingCard
            label="Protein"
            current={todayTotals.protein}
            target={targets.protein}
            unit="g"
          />
          <MacroRingCard
            label="Carbohydrates"
            current={todayTotals.carbs}
            target={targets.carbs}
            unit="g"
            softTone
          />
          <MacroRingCard
            label="Healthy Fats"
            current={todayTotals.fats}
            target={targets.fats}
            unit="g"
            softTone
          />
          <MacroRingCard
            label="Hydration"
            current={waterLiters}
            target={targets.waterLiters}
            unit="L"
            subText="±250ml quick log"
            onAdjust={adjustWater}
            adjustStep={0.25}
          />
        </section>

        {/* One-Tap Staples Bar with Food Thumbnails */}
        <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 shadow-card sm:p-5">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--accent)]">
              <Zap className="h-3.5 w-3.5" />
              <span>ONE-TAP STAPLES BAR · INSTANT LOG</span>
            </div>
            <span className="text-[11px] text-[var(--text-secondary)] hidden sm:inline">
              Click any daily repeat food to add immediately
            </span>
          </div>

          <div className="flex gap-2.5 overflow-x-auto pb-1 no-scrollbar">
            {ONE_TAP_STAPLES.map((staple) => (
              <button
                key={staple.id}
                type="button"
                onClick={() => addQuickStaple(staple)}
                className="group shrink-0 flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] pl-1.5 pr-3.5 py-1.5 text-left transition-all hover:border-[var(--accent)] hover:bg-[var(--accent-soft)]"
              >
                <div className="relative h-8 w-8 overflow-hidden rounded-full border border-[var(--border-subtle)] shrink-0">
                  <SafeImage
                    src={staple.thumbUrl}
                    alt={staple.label}
                    className="h-full w-full"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-[var(--accent)] text-[var(--accent-foreground)] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Plus className="h-3.5 w-3.5 stroke-[3]" />
                  </span>
                </div>
                <div className="leading-tight">
                  <div className="text-xs font-bold text-[var(--text-primary)]">{staple.label}</div>
                  <div className="text-[10px] text-[var(--text-secondary)] tabular-nums">
                    {staple.shortSpec}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Multimodal AI Logger */}
        <MultimodalLogger onLogMeal={addMeal} />

        {/* Bottom 2-Column Split: Daily Meal Log Timeline + 7-Day Consistency Chart */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-card sm:p-6">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <div>
                <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--accent)]">
                  TODAY’S TIMELINE
                </div>
                <h3 className="mt-1 text-lg font-extrabold text-[var(--text-primary)]">
                  Daily Meal Log ({meals.length})
                </h3>
              </div>
              <div className="text-right text-xs tabular-nums">
                <div className="font-extrabold text-[var(--accent)]">{todayTotals.calories} kcal</div>
                <div className="text-[var(--text-secondary)]">
                  {todayTotals.protein}g protein logged
                </div>
              </div>
            </div>

            {meals.length === 0 ? (
              <div className="py-12 text-center text-sm text-[var(--text-secondary)]">
                No meals logged yet today. Tap a staple above or snap your plate to start.
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {meals.map((meal) => (
                  <div
                    key={meal.id}
                    className="group rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3.5 sm:p-4 transition-colors hover:border-[var(--border-strong)]"
                  >
                    <div className="flex gap-3.5">
                      {/* Real Appetizing Meal Photo Thumbnail */}
                      <div className="h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                        <SafeImage
                          src={meal.imagePreview || '/media/food/indian-meal-thali.jpg'}
                          alt={meal.title}
                          fallbackLabel={meal.slot}
                          className="h-full w-full"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="rounded-md bg-[var(--accent-soft)] px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[var(--accent)]">
                                {meal.slot}
                              </span>
                              <span className="inline-flex items-center gap-1 text-[11px] text-[var(--text-secondary)] tabular-nums">
                                <Clock className="h-3 w-3" /> {meal.timestamp}
                              </span>
                              <span className="inline-flex items-center gap-1 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-0.5 text-[9px] font-bold uppercase text-[var(--text-secondary)]">
                                {meal.source === 'photo' ? (
                                  <Camera className="h-2.5 w-2.5 text-[var(--accent)]" />
                                ) : meal.source === 'staple' ? (
                                  <Zap className="h-2.5 w-2.5 text-[var(--accent)]" />
                                ) : (
                                  <Type className="h-2.5 w-2.5 text-[var(--accent)]" />
                                )}
                                {meal.source}
                              </span>
                            </div>
                            <div className="text-sm font-bold text-[var(--text-primary)]">
                              {meal.title}
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => deleteMeal(meal.id)}
                            aria-label={`Delete ${meal.title}`}
                            className="rounded-lg p-1.5 text-[var(--text-secondary)] opacity-75 hover:bg-[var(--bg-surface-hover)] hover:text-[var(--danger)] hover:opacity-100 transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {meal.items.map((item) => (
                            <span
                              key={item.id}
                              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)] tabular-nums"
                            >
                              {item.name} ·{' '}
                              <strong className="text-[var(--text-primary)]">{item.grams}g</strong>
                            </span>
                          ))}
                        </div>

                        <div className="mt-2.5 flex flex-wrap items-center gap-4 border-t border-[var(--border-subtle)] pt-2 text-xs tabular-nums">
                          <span className="font-extrabold text-[var(--accent)]">
                            {meal.totals.calories} kcal
                          </span>
                          <span className="text-[var(--text-primary)] font-semibold">
                            P {meal.totals.protein}g
                          </span>
                          <span className="text-[var(--text-secondary)]">C {meal.totals.carbs}g</span>
                          <span className="text-[var(--text-secondary)]">F {meal.totals.fats}g</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <SevenDayChart
              todayCalories={todayTotals.calories}
              todayProtein={todayTotals.protein}
              targetCalories={targets.calories}
              targetProtein={targets.protein}
            />
          </div>
        </section>
      </div>

      {/* Edit Targets Modal */}
      {showTargetsModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--media-scrim)] p-4 backdrop-blur-md"
          onClick={() => setShowTargetsModal(false)}
        >
          <form
            onSubmit={handleSaveTargets}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
              <h3 className="text-base font-extrabold uppercase tracking-tight text-[var(--text-primary)]">
                Daily Macro Targets
              </h3>
              <button
                type="button"
                onClick={() => setShowTargetsModal(false)}
                className="rounded-full border border-[var(--border-subtle)] p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 tabular-nums">
              {[
                { key: 'calories', label: 'Calories (kcal)', step: 50 },
                { key: 'protein', label: 'Protein (g)', step: 5 },
                { key: 'carbs', label: 'Carbs (g)', step: 5 },
                { key: 'fats', label: 'Fats (g)', step: 5 },
                { key: 'waterLiters', label: 'Water (L)', step: 0.25 },
              ].map((field) => (
                <label key={field.key} className="block space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                    {field.label}
                  </span>
                  <input
                    type="number"
                    step={field.step}
                    min={1}
                    value={draftTargets[field.key as keyof DailyTargets]}
                    onChange={(e) =>
                      setDraftTargets((prev) => ({
                        ...prev,
                        [field.key]: Number(e.target.value),
                      }))
                    }
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-sm font-bold text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </label>
              ))}
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-[var(--accent)] py-2.5 text-xs font-extrabold uppercase tracking-wider text-[var(--accent-foreground)] hover:bg-[var(--accent-hover)] transition-colors"
            >
              Save Targets
            </button>
          </form>
        </div>
      )}
    </main>
  );
};
