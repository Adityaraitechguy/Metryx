import React, { useMemo, useRef, useState } from 'react';
import {
  Camera,
  Check,
  Loader2,
  Sparkles,
  Trash2,
  Type,
  Upload,
} from 'lucide-react';
import {
  computeItemMacros,
  computeMealTotals,
  parseMealWithAI,
  PHOTO_SAMPLE_PRESETS,
} from '../../services/macroAiService';
import type { MealSlot, ParsedFoodItem } from '../../types';
import { SafeImage } from '../SafeMedia';

const EXAMPLE_PROMPTS = [
  '3 phulkas, 1 bowl dal, 200g grilled chicken breast, 1 scoop whey',
  '2 masala dosa, 1 bowl sambar, 4 boiled egg whites',
  '150g paneer bhurji, 2 phulkas, 150g greek yogurt',
  '80g oats, 1 scoop whey, 16g peanut butter, 1 banana',
];

const MEAL_SLOTS: MealSlot[] = [
  'Breakfast',
  'Lunch',
  'Pre-Workout',
  'Post-Workout',
  'Dinner',
  'Snack',
];

interface MultimodalLoggerProps {
  onLogMeal: (params: {
    slot: MealSlot;
    source: 'photo' | 'text';
    title: string;
    items: ParsedFoodItem[];
    imagePreview?: string;
  }) => void;
}

export const MultimodalLogger: React.FC<MultimodalLoggerProps> = ({ onLogMeal }) => {
  const [mode, setMode] = useState<'text' | 'photo'>('text');
  const [textInput, setTextInput] = useState(
    '3 phulkas, 1 bowl dal, 200g grilled chicken breast, 1 scoop whey'
  );
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const [loading, setLoading] = useState(false);
  const [engineLabel, setEngineLabel] = useState<string>('');
  const [latencyMs, setLatencyMs] = useState<number | null>(null);
  const [parsedItems, setParsedItems] = useState<ParsedFoodItem[]>([]);
  const [slot, setSlot] = useState<MealSlot>('Lunch');

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const liveTotals = useMemo(() => computeMealTotals(parsedItems), [parsedItems]);
  const activePreset = PHOTO_SAMPLE_PRESETS.find((p) => p.id === selectedPresetId);

  const handleParseText = async (overrideText?: string) => {
    const query = (overrideText ?? textInput).trim();
    if (!query) return;
    setLoading(true);
    try {
      const res = await parseMealWithAI({ text: query });
      setParsedItems(res.items);
      setEngineLabel(res.engine);
      setLatencyMs(res.latencyMs);
    } finally {
      setLoading(false);
    }
  };

  const handleFileSelect = async (file: File) => {
    setUploadedFile(file);
    setSelectedPresetId(null);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') setImagePreviewUrl(reader.result);
    };
    reader.readAsDataURL(file);

    setLoading(true);
    try {
      const res = await parseMealWithAI({ imageFile: file });
      setParsedItems(res.items);
      setEngineLabel(res.engine);
      setLatencyMs(res.latencyMs);
    } finally {
      setLoading(false);
    }
  };

  const handlePresetScan = async (presetId: string) => {
    setMode('photo');
    setSelectedPresetId(presetId);
    setUploadedFile(null);
    setImagePreviewUrl(null);
    setLoading(true);
    try {
      const res = await parseMealWithAI({ samplePresetId: presetId });
      setParsedItems(res.items);
      setEngineLabel(res.engine);
      setLatencyMs(res.latencyMs);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateGrams = (id: string, grams: number) => {
    setParsedItems((prev) => prev.map((item) => (item.id === id ? { ...item, grams } : item)));
  };

  const handleRemoveItem = (id: string) => {
    setParsedItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleCommitMeal = () => {
    if (parsedItems.length === 0) return;
    const title =
      parsedItems.length === 1
        ? parsedItems[0].name
        : `${parsedItems[0].name} + ${parsedItems.length - 1} more`;

    onLogMeal({
      slot,
      source: mode,
      title,
      items: parsedItems,
      imagePreview: imagePreviewUrl ?? activePreset?.photoUrl ?? '/media/food/indian-meal-thali.jpg',
    });
    setParsedItems([]);
  };

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-card sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[var(--border-subtle)] pb-4">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--accent)]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>MULTIMODAL AI MEAL LOGGER · GEMINI-READY</span>
          </div>
          <h3 className="mt-1 text-lg sm:text-xl font-extrabold tracking-tight text-[var(--text-primary)]">
            Snap a Plate or Describe Your Meal
          </h3>
        </div>

        <div className="inline-flex rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-1 self-start">
          <button
            type="button"
            onClick={() => setMode('text')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
              mode === 'text'
                ? 'bg-[var(--accent)] text-[var(--accent-foreground)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Type className="h-3.5 w-3.5" />
            <span>Natural Text</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('photo')}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
              mode === 'photo'
                ? 'bg-[var(--accent)] text-[var(--accent-foreground)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Camera className="h-3.5 w-3.5" />
            <span>Food Photo</span>
          </button>
        </div>
      </div>

      {mode === 'text' ? (
        <div className="mt-5 space-y-3">
          <div className="relative">
            <textarea
              rows={3}
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder='e.g. "3 phulkas, 1 bowl dal, 200g grilled chicken breast, 1 scoop whey"'
              className="w-full resize-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)] focus:outline-none"
            />
            <button
              type="button"
              onClick={() => handleParseText()}
              disabled={loading || !textInput.trim()}
              className="mt-2 sm:mt-0 sm:absolute sm:bottom-3 sm:right-3 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2 text-xs font-extrabold uppercase tracking-wider text-[var(--accent-foreground)] transition-all hover:bg-[var(--accent-hover)] disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Parsing...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Analyze Macros</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
              TRY:
            </span>
            {EXAMPLE_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => {
                  setTextInput(prompt);
                  handleParseText(prompt);
                }}
                className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)] transition-colors text-left"
              >
                {prompt.length > 44 ? `${prompt.slice(0, 44)}…` : prompt}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              const file = e.dataTransfer.files?.[0];
              if (file) handleFileSelect(file);
            }}
            className={`relative overflow-hidden rounded-xl border border-dashed p-5 sm:p-6 text-center transition-colors ${
              isDragging
                ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                : 'border-[var(--border-strong)] bg-[var(--bg-primary)] hover:border-[var(--accent)]'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFileSelect(file);
              }}
            />

            {imagePreviewUrl ? (
              <div className="relative mx-auto max-h-64 max-w-lg overflow-hidden rounded-xl border border-[var(--accent-border)]">
                <img
                  src={imagePreviewUrl}
                  alt="Uploaded meal preview"
                  className="mx-auto max-h-64 w-full object-cover"
                />
                {loading && (
                  <div className="absolute inset-0 bg-[var(--media-scrim)]">
                    <div className="animate-scan-beam h-0.5 w-full bg-[var(--accent)]" />
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-2.5 left-2.5 rounded-full bg-[var(--media-chip-bg)] px-3 py-1 text-[10px] font-bold text-[#F2F4F5] border border-white/15 backdrop-blur-md hover:border-[var(--accent)]"
                >
                  {uploadedFile?.name ?? 'Meal Photo'} · Replace
                </button>
              </div>
            ) : activePreset ? (
              <div className="relative mx-auto aspect-[16/10] max-w-lg overflow-hidden rounded-xl border border-[var(--accent)]">
                <SafeImage
                  src={activePreset.photoUrl}
                  alt={activePreset.label}
                  className="h-full w-full"
                />
                {loading && (
                  <div className="absolute inset-0 z-20 bg-[var(--media-scrim)]">
                    <div className="animate-scan-beam h-0.5 w-full bg-[#6EC49C]" />
                  </div>
                )}
                {activePreset.zones.map((z) => (
                  <div
                    key={z.label}
                    className="pointer-events-none absolute rounded-md border border-[#6EC49C] bg-[#6EC49C]/15 p-1 text-left"
                    style={{
                      left: `${z.x}%`,
                      top: `${z.y}%`,
                      width: `${z.w}%`,
                      height: `${z.h}%`,
                    }}
                  >
                    <span className="inline-block rounded bg-[var(--media-chip-bg)] px-1.5 py-0.5 text-[9px] font-extrabold text-[#88D4B0]">
                      {z.label}
                    </span>
                  </div>
                ))}
                <div className="absolute bottom-2.5 right-2.5 rounded-full bg-[var(--media-chip-bg)] px-2.5 py-1 text-[9px] font-extrabold text-[#88D4B0] backdrop-blur-md">
                  {activePreset.accentLabel}
                </div>
              </div>
            ) : (
              <div className="py-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Upload className="h-5 w-5" />
                </div>
                <div className="mt-3 text-sm font-bold text-[var(--text-primary)]">
                  Drop a meal photo here or upload from your device
                </div>
                <p className="mt-1 text-xs text-[var(--text-secondary)]">
                  Supports Indian thalis, mess plates, bowls, and nutrition labels (JPG / PNG / WebP)
                </p>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-bold text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
                  >
                    <Upload className="h-3.5 w-3.5" />
                    <span>Upload Photo</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handlePresetScan(PHOTO_SAMPLE_PRESETS[0].id)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-extrabold text-[var(--accent-foreground)] hover:bg-[var(--accent-hover)] transition-colors"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Try Sample Meal Photo</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Real Sample Photo Presets with Thumbnails */}
          <div>
            <div className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
              OR TEST WITH SAMPLE PLATED MEALS
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {PHOTO_SAMPLE_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handlePresetScan(preset.id)}
                  className={`flex items-center gap-3 rounded-xl border p-2.5 text-left transition-colors ${
                    selectedPresetId === preset.id
                      ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <SafeImage
                    src={preset.photoUrl}
                    alt={preset.label}
                    className="h-12 w-12 shrink-0 rounded-lg"
                  />
                  <div className="min-w-0">
                    <div className="truncate text-xs font-extrabold text-[var(--text-primary)]">
                      {preset.label}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[var(--text-secondary)] line-clamp-1">
                      {preset.subtitle}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Parsed Results with Live Editable Gram Sliders */}
      {parsedItems.length > 0 && (
        <div className="mt-6 rounded-xl border border-[var(--accent-border)] bg-[var(--bg-primary)] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
              <span className="text-xs font-extrabold uppercase tracking-wider text-[var(--accent)]">
                {parsedItems.length} Foods Identified
              </span>
              {engineLabel && (
                <span className="hidden sm:inline text-[10px] text-[var(--text-secondary)]">
                  · {engineLabel} {latencyMs ? `(${latencyMs}ms)` : ''}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                SLOT:
              </span>
              <select
                value={slot}
                onChange={(e) => setSlot(e.target.value as MealSlot)}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs font-bold text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
              >
                {MEAL_SLOTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-3 space-y-3">
            {parsedItems.map((item) => {
              const m = computeItemMacros(item);
              const maxGrams = Math.max(400, Math.round(item.baseGrams * 2.5));
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-[var(--text-primary)]">
                          {item.name}
                        </span>
                        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[var(--accent)]">
                          {item.origin}
                        </span>
                      </div>
                      <div className="mt-0.5 text-[11px] text-[var(--text-secondary)] tabular-nums">
                        {m.calories} kcal ·{' '}
                        <span className="text-[var(--accent)] font-bold">{m.protein}g P</span> ·{' '}
                        {m.carbs}g C · {m.fats}g F
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="rounded-md border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2 py-0.5 text-xs font-extrabold text-[var(--accent)] tabular-nums">
                        {item.grams}g
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(item.id)}
                        aria-label={`Remove ${item.name}`}
                        className="rounded-md p-1 text-[var(--text-secondary)] hover:text-[var(--danger)] transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-3">
                    <span className="text-[10px] font-bold text-[var(--text-secondary)] tabular-nums">
                      10g
                    </span>
                    <input
                      type="range"
                      min={10}
                      max={maxGrams}
                      step={5}
                      value={item.grams}
                      onChange={(e) => handleUpdateGrams(item.id, Number(e.target.value))}
                      className="metryx-slider w-full"
                    />
                    <span className="text-[10px] font-bold text-[var(--text-secondary)] tabular-nums">
                      {maxGrams}g
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 flex flex-col gap-4 border-t border-[var(--border-subtle)] pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="grid grid-cols-4 gap-4 tabular-nums">
              <div>
                <div className="text-[9px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                  Total Kcal
                </div>
                <div className="text-lg font-black text-[var(--accent)]">{liveTotals.calories}</div>
              </div>
              <div>
                <div className="text-[9px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                  Protein
                </div>
                <div className="text-lg font-black text-[var(--text-primary)]">
                  {liveTotals.protein}g
                </div>
              </div>
              <div>
                <div className="text-[9px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                  Carbs
                </div>
                <div className="text-lg font-black text-[var(--text-primary)]">
                  {liveTotals.carbs}g
                </div>
              </div>
              <div>
                <div className="text-[9px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                  Fats
                </div>
                <div className="text-lg font-black text-[var(--text-primary)]">
                  {liveTotals.fats}g
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCommitMeal}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-[var(--accent-foreground)] transition-transform hover:scale-[1.02] hover:bg-[var(--accent-hover)]"
            >
              <Check className="h-4 w-4 stroke-[2.5]" />
              <span>Log to Today’s Macros</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
