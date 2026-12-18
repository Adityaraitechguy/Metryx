import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  Camera,
  CheckCircle2,
  Cpu,
  Film,
  Loader2,
  Play,
  RefreshCw,
  Upload,
} from 'lucide-react';
import { analyzeFormVideo, FORM_EXERCISES } from '../services/formCheckService';
import { DisplayDivider } from '../components/DisplayDivider';
import { PoseStudioCanvas } from '../components/form/PoseStudioCanvas';
import type { FormAnalysisReport, LiftType } from '../types';

export const FormAiPage: React.FC = () => {
  const [exercise, setExercise] = useState<LiftType>('Barbell Squat');
  const [inputMode, setInputMode] = useState<'sample' | 'upload' | 'webcam'>('sample');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadedVideoUrl, setUploadedVideoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<FormAnalysisReport | null>(null);
  const [seekTimestamp, setSeekTimestamp] = useState<number | null>(null);
  const [activeSec, setActiveSec] = useState<number>(0);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const runAnalysis = async (ex: LiftType, file: File | null) => {
    setLoading(true);
    try {
      const res = await analyzeFormVideo(file, ex);
      setReport(res);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    runAnalysis(exercise, inputMode === 'upload' ? uploadedFile : null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exercise]);

  const handleVideoUpload = (file?: File) => {
    if (!file) return;
    if (uploadedVideoUrl) URL.revokeObjectURL(uploadedVideoUrl);
    const url = URL.createObjectURL(file);
    setUploadedFile(file);
    setUploadedVideoUrl(url);
    setInputMode('upload');
    runAnalysis(exercise, file);
  };

  const handleLoadSample = (targetEx?: LiftType) => {
    const nextEx = targetEx ?? exercise;
    setExercise(nextEx);
    setInputMode('sample');
    runAnalysis(nextEx, null);
  };

  const scoreCircumference = 2 * Math.PI * 46;
  const scoreOffset = report
    ? scoreCircumference - (report.overallScore / 100) * scoreCircumference
    : scoreCircumference;

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] pt-24 pb-28 md:pb-16 text-[var(--text-primary)]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-[var(--border-subtle)] pb-6">
          <DisplayDivider
            left="FORM"
            right="AI"
            compact
            eyebrow="WORKSPACE 03 · 33-KEYPOINT MEDIAPIPE BIOMECHANICAL STUDIO"
          />

          <div className="inline-flex items-center gap-2 self-start sm:self-end rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[11px] font-bold text-[var(--text-secondary)] shadow-card">
            <Cpu className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>{report?.analyzedVia ?? 'MediaPipe-WASM + FastAPI /api/v1/form/analyze'}</span>
          </div>
        </div>

        {/* Exercise Selector + Sample Lift / Upload / Webcam Controls */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {FORM_EXERCISES.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => handleLoadSample(ex)}
                className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-bold transition-colors ${
                  exercise === ex
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {ex}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleLoadSample()}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                inputMode === 'sample'
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)]'
              }`}
            >
              <Film className="h-3.5 w-3.5" />
              <span>Load Sample Lift Video</span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="video/mp4,video/quicktime,video/webm,video/*"
              className="hidden"
              onChange={(e) => handleVideoUpload(e.target.files?.[0])}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                inputMode === 'upload'
                  ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)]'
              }`}
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Upload Lift Video</span>
            </button>

            <button
              type="button"
              onClick={() => setInputMode((m) => (m === 'webcam' ? 'sample' : 'webcam'))}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                inputMode === 'webcam'
                  ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)]'
              }`}
            >
              <Camera className="h-3.5 w-3.5" />
              <span>{inputMode === 'webcam' ? 'Stop Webcam' : 'Live Webcam'}</span>
            </button>

            <button
              type="button"
              onClick={() => runAnalysis(exercise, inputMode === 'upload' ? uploadedFile : null)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-bold text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              {loading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--accent)]" />
              ) : (
                <RefreshCw className="h-3.5 w-3.5" />
              )}
              <span>Re-Analyze</span>
            </button>
          </div>
        </div>

        {/* 2-Column Studio Grid */}
        {report && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* LEFT COLUMN: Video + 33-Keypoint Canvas Studio */}
            <div className="lg:col-span-7 space-y-5">
              <PoseStudioCanvas
                exercise={exercise}
                report={report}
                inputMode={inputMode}
                uploadedVideoUrl={uploadedVideoUrl}
                seekTimestamp={seekTimestamp}
                onSeekConsumed={() => setSeekTimestamp(null)}
                onTimeUpdate={setActiveSec}
              />

              {/* Biomechanical Fault Alerts with 2-Step Coaching Cues */}
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-card space-y-4">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                  <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--danger)]">
                    <AlertTriangle className="h-3.5 w-3.5" />
                    <span>BIOMECHANICAL FAULT ALERTS ({report.faults.length})</span>
                  </div>
                  <span className="text-[11px] text-[var(--text-secondary)]">
                    Click timestamp to inspect fault frame
                  </span>
                </div>

                {report.faults.map((fault) => (
                  <div
                    key={fault.id}
                    className="rounded-xl border border-[var(--danger-border)] bg-[var(--danger-soft)] p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-[var(--danger)] px-1.5 py-0.5 text-[9px] font-black uppercase text-[var(--danger-foreground)]">
                            {fault.severity}
                          </span>
                          <h4 className="text-sm font-extrabold text-[var(--text-primary)]">
                            {fault.title}
                          </h4>
                        </div>
                        <div className="mt-1 text-xs font-bold text-[var(--danger)] tabular-nums">
                          Delta: {fault.measuredDelta} · Landmarks [
                          {fault.affectedLandmarks.join(', ')}]
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSeekTimestamp(fault.timestampSec)}
                        className="inline-flex items-center gap-1 rounded-full border border-[var(--danger)] bg-[var(--bg-surface)] px-3 py-1 text-[11px] font-extrabold text-[var(--danger)] hover:bg-[var(--danger)] hover:text-[var(--danger-foreground)] transition-colors tabular-nums"
                      >
                        <Play className="h-3 w-3" />
                        <span>Jump {fault.timestampSec.toFixed(1)}s</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {fault.coachingCues.map((cue, idx) => (
                        <div
                          key={cue}
                          className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-xs leading-relaxed text-[var(--text-primary)]"
                        >
                          <span className="mb-1 block text-[10px] font-extrabold uppercase tracking-wider text-[var(--accent)]">
                            CUE STEP 0{idx + 1}
                          </span>
                          {cue}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT COLUMN: Giant Soft Sage Form Score + Rep-by-Rep Breakdown */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-card">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--accent)]">
                      OVERALL TECHNIQUE SCORE
                    </div>
                    <div className="mt-2 flex items-baseline gap-2 tabular-nums">
                      <span className="text-6xl sm:text-7xl font-black tracking-[-0.05em] text-[var(--accent)] leading-none">
                        {report.overallScore}
                      </span>
                      <span className="text-lg font-bold text-[var(--text-secondary)]">/ 100</span>
                    </div>
                    <div className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-[var(--accent)]">
                      <CheckCircle2 className="h-3 w-3" />
                      <span>{report.grade} EXECUTION</span>
                    </div>
                  </div>

                  <svg viewBox="0 0 110 110" className="h-28 w-28 -rotate-90 shrink-0">
                    <circle
                      cx="55"
                      cy="55"
                      r="46"
                      fill="none"
                      stroke="var(--ring-track)"
                      strokeWidth="7"
                    />
                    <circle
                      cx="55"
                      cy="55"
                      r="46"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="7"
                      strokeDasharray={scoreCircumference}
                      strokeDashoffset={scoreOffset}
                      strokeLinecap="round"
                      className="transition-[stroke-dashoffset] duration-700 ease-out"
                    />
                  </svg>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-[var(--border-subtle)] pt-5 tabular-nums">
                  {[
                    { label: 'ROM Depth', val: report.subMetrics.depth },
                    { label: 'L/R Symmetry', val: report.subMetrics.symmetry },
                    { label: 'Tempo Control', val: report.subMetrics.tempoControl },
                    { label: 'Bar Path Stack', val: report.subMetrics.barPath },
                  ].map((m) => (
                    <div
                      key={m.label}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3"
                    >
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="font-bold text-[var(--text-secondary)]">{m.label}</span>
                        <span className="font-extrabold text-[var(--text-primary)]">{m.val}%</span>
                      </div>
                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--ring-track)]">
                        <div
                          className="h-full rounded-full bg-[var(--accent)]"
                          style={{ width: `${m.val}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-card space-y-3">
                <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
                  <div>
                    <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--accent)]">
                      REP-BY-REP TELEMETRY
                    </div>
                    <h3 className="mt-0.5 text-base font-extrabold text-[var(--text-primary)]">
                      {report.reps.length} Reps Analyzed
                    </h3>
                  </div>
                  <span className="text-[10px] font-bold uppercase text-[var(--text-secondary)]">
                    Click rep to seek
                  </span>
                </div>

                <div className="space-y-2.5">
                  {report.reps.map((rep) => {
                    const isCurrent = activeSec >= rep.startSec && activeSec <= rep.endSec;
                    const isFault = rep.status === 'fault';
                    return (
                      <button
                        key={rep.repNumber}
                        type="button"
                        onClick={() => setSeekTimestamp(rep.peakSec)}
                        className={`w-full rounded-xl border p-3.5 text-left transition-all ${
                          isCurrent
                            ? isFault
                              ? 'border-[var(--danger)] bg-[var(--danger-soft)]'
                              : 'border-[var(--accent)] bg-[var(--accent-soft)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 tabular-nums">
                          <div className="flex items-center gap-2">
                            <span
                              className={`h-2 w-2 rounded-full ${
                                isFault ? 'bg-[var(--danger)]' : 'bg-[var(--accent)]'
                              }`}
                            />
                            <span className="text-xs font-black uppercase text-[var(--text-primary)]">
                              REP 0{rep.repNumber}
                            </span>
                            <span className="rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--text-secondary)]">
                              {rep.startSec.toFixed(1)}s – {rep.endSec.toFixed(1)}s
                            </span>
                          </div>

                          <span
                            className={`text-sm font-black ${
                              isFault ? 'text-[var(--danger)]' : 'text-[var(--accent)]'
                            }`}
                          >
                            {rep.score}
                          </span>
                        </div>

                        <div className="mt-2 grid grid-cols-3 gap-2 text-[11px] tabular-nums">
                          <div>
                            <span className="text-[var(--text-secondary)]">ROM </span>
                            <strong className="text-[var(--text-primary)]">{rep.romPercent}%</strong>
                          </div>
                          <div>
                            <span className="text-[var(--text-secondary)]">TEMPO </span>
                            <strong className="text-[var(--text-primary)]">{rep.tempo}</strong>
                          </div>
                          <div>
                            <span className="text-[var(--text-secondary)]">PEAK </span>
                            <strong className="text-[var(--accent)]">
                              {rep.peakSec.toFixed(1)}s →
                            </strong>
                          </div>
                        </div>

                        <p className="mt-2 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                          {rep.note}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
