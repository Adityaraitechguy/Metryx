import React, { useEffect, useRef, useState } from 'react';
import {
  Camera,
  Eye,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Video,
} from 'lucide-react';
import {
  computeSimulatedPoseFrame,
  POSE_CONNECTIONS,
} from '../../services/formCheckService';
import { useTheme } from '../../context/ThemeContext';
import type { FormAnalysisReport, JointAngles, LiftType } from '../../types';

interface PoseStudioCanvasProps {
  exercise: LiftType;
  report: FormAnalysisReport;
  inputMode: 'sample' | 'upload' | 'webcam';
  uploadedVideoUrl: string | null;
  seekTimestamp: number | null;
  onSeekConsumed: () => void;
  onTimeUpdate?: (sec: number) => void;
}

export const PoseStudioCanvas: React.FC<PoseStudioCanvasProps> = ({
  exercise,
  report,
  inputMode,
  uploadedVideoUrl,
  seekTimestamp,
  onSeekConsumed,
  onTimeUpdate,
}) => {
  const { isDark } = useTheme();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const timeRef = useRef<number>(0);
  const barTrailRef = useRef<Array<{ x: number; y: number }>>([]);

  const [isPlaying, setIsPlaying] = useState(true);
  const [playbackRate, setPlaybackRate] = useState<0.25 | 0.5 | 1>(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [showSkeleton, setShowSkeleton] = useState(true);
  const [showAngles, setShowAngles] = useState(true);
  const [showBarPath, setShowBarPath] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const [webcamError, setWebcamError] = useState<string | null>(null);
  const [liveAngles, setLiveAngles] = useState<JointAngles>({
    kneeDeg: 170,
    hipDeg: 168,
    torsoDeg: 12,
    barDriftCm: 0.6,
  });
  const [livePhase, setLivePhase] = useState<string>('ECCENTRIC');
  const [faultActive, setFaultActive] = useState<boolean>(false);

  const activeVideoSrc =
    inputMode === 'upload' && uploadedVideoUrl
      ? uploadedVideoUrl
      : inputMode === 'sample'
      ? report.sampleVideoUrl
      : undefined;

  useEffect(() => {
    barTrailRef.current = [];
    timeRef.current = 0;
    setCurrentTime(0);
    setVideoReady(false);
  }, [exercise, report.id, inputMode, uploadedVideoUrl]);

  useEffect(() => {
    if (seekTimestamp === null) return;
    timeRef.current = seekTimestamp;
    setCurrentTime(seekTimestamp);
    if (videoRef.current && inputMode !== 'webcam' && videoRef.current.duration) {
      videoRef.current.currentTime = seekTimestamp % videoRef.current.duration;
    }
    onSeekConsumed();
  }, [seekTimestamp, inputMode, onSeekConsumed]);

  // Manage live webcam stream when webcam mode selected
  useEffect(() => {
    let stream: MediaStream | null = null;
    setWebcamError(null);

    if (inputMode === 'webcam') {
      if (!navigator.mediaDevices?.getUserMedia) {
        setWebcamError(
          'Webcam API not available in this browser. Running 33-point skeleton over dark studio grid.'
        );
        return;
      }

      navigator.mediaDevices
        .getUserMedia({ video: { facingMode: 'user', width: 960, height: 540 }, audio: false })
        .then((s) => {
          stream = s;
          if (videoRef.current) {
            videoRef.current.srcObject = s;
            videoRef.current.play().catch(() => {});
            setVideoReady(true);
          }
        })
        .catch(() => {
          setWebcamError(
            'Camera access declined or unavailable — showing live 33-keypoint pose HUD over calibration grid.'
          );
        });
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
      }
      if (videoRef.current && inputMode === 'webcam') {
        videoRef.current.srcObject = null;
      }
    };
  }, [inputMode]);

  // Sync sample or uploaded video playback state
  useEffect(() => {
    if (inputMode === 'webcam' || !videoRef.current) return;
    const vid = videoRef.current;
    vid.playbackRate = playbackRate;
    if (isPlaying) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [inputMode, isPlaying, playbackRate, activeVideoSrc]);

  // 60fps Synchronized 33-Keypoint Soft Sage / Soft Coral Pose Overlay
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Soft Muted Sage & Soft Coral colors calibrated for video overlay legibility
    const sageBone = isDark ? '#6EC49C' : '#2A7F5E';
    const sageNode = isDark ? '#88D4B0' : '#6EC49C';
    const coralFault = isDark ? '#E06C75' : '#C84B55';
    const pathStroke = isDark ? 'rgba(136, 212, 176, 0.7)' : 'rgba(110, 196, 156, 0.85)';

    let rafId = 0;
    let lastTs = performance.now();
    let hudThrottle = 0;

    const renderFrame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;

      if (isPlaying) {
        timeRef.current = (timeRef.current + dt * playbackRate) % report.durationSec;
      }

      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Subtle calibration plumb line & framing reticle over the live video
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = 'rgba(110, 196, 156, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(w * 0.495, 22);
      ctx.lineTo(w * 0.495, h * 0.92);
      ctx.stroke();
      ctx.setLineDash([]);

      const frame = computeSimulatedPoseFrame(exercise, timeRef.current, report);

      if (frame.barPosition && isPlaying) {
        barTrailRef.current.push({
          x: frame.barPosition.x * w,
          y: frame.barPosition.y * h,
        });
        if (barTrailRef.current.length > 70) {
          barTrailRef.current.shift();
        }
      }

      // Draw Bar Path Trace
      if (showBarPath && barTrailRef.current.length > 2) {
        ctx.beginPath();
        ctx.strokeStyle =
          frame.activeFaultLandmarks.size > 0 ? 'rgba(224, 108, 117, 0.82)' : pathStroke;
        ctx.lineWidth = 2.5;
        barTrailRef.current.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.stroke();
      }

      // Draw 33-Keypoint Pose Skeleton
      if (showSkeleton) {
        POSE_CONNECTIONS.forEach(([aIdx, bIdx]) => {
          const a = frame.landmarks[aIdx];
          const b = frame.landmarks[bIdx];
          if (!a || !b) return;
          const isFaultEdge =
            frame.activeFaultLandmarks.has(aIdx) || frame.activeFaultLandmarks.has(bIdx);

          // Soft dark halo behind line so skeleton stays ultra-readable over bright or dark video frames
          ctx.strokeStyle = 'rgba(12, 14, 16, 0.55)';
          ctx.lineWidth = isFaultEdge ? 5.5 : aIdx <= 10 ? 2.4 : 4.5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(a.x * w, a.y * h);
          ctx.lineTo(b.x * w, b.y * h);
          ctx.stroke();

          ctx.strokeStyle = isFaultEdge ? coralFault : '#6EC49C';
          ctx.lineWidth = isFaultEdge ? 3.2 : aIdx <= 10 ? 1.2 : 2.5;
          ctx.beginPath();
          ctx.moveTo(a.x * w, a.y * h);
          ctx.lineTo(b.x * w, b.y * h);
          ctx.stroke();
        });

        frame.landmarks.forEach((lm) => {
          const x = lm.x * w;
          const y = lm.y * h;
          const isFault = frame.activeFaultLandmarks.has(lm.id);
          const isMajor = [11, 12, 13, 14, 15, 16, 23, 24, 25, 26, 27, 28].includes(lm.id);

          if (isFault && isMajor) {
            const pulse = 10 + Math.sin(now * 0.01) * 3.5;
            ctx.fillStyle = 'rgba(224, 108, 117, 0.28)';
            ctx.beginPath();
            ctx.arc(x, y, pulse, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = coralFault;
            ctx.lineWidth = 1.6;
            ctx.stroke();
          }

          ctx.fillStyle = isFault ? coralFault : isMajor ? '#6EC49C' : sageNode;
          ctx.beginPath();
          ctx.arc(x, y, isMajor ? 4.6 : 2.4, 0, Math.PI * 2);
          ctx.fill();

          if (isMajor) {
            ctx.strokeStyle = '#0C0E10';
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        });
      }

      // Translucent Rounded Pill Angle Labels
      if (showAngles) {
        const knee = frame.landmarks[25];
        const hip = frame.landmarks[23];
        const shoulder = frame.landmarks[11];

        const drawPill = (x: number, y: number, text: string, isDanger: boolean) => {
          ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
          const textW = ctx.measureText(text).width;
          const padX = 9;
          const boxW = textW + padX * 2;
          const boxH = 22;
          const bx = Math.min(w - boxW - 10, Math.max(8, x));
          const by = Math.min(h - boxH - 8, Math.max(10, y - 14));

          ctx.fillStyle = 'rgba(12, 14, 16, 0.78)';
          ctx.beginPath();
          ctx.roundRect(bx, by, boxW, boxH, 999);
          ctx.fill();

          ctx.strokeStyle = isDanger ? coralFault : sageBone;
          ctx.lineWidth = 1.2;
          ctx.stroke();

          ctx.fillStyle = isDanger ? '#F4A6AC' : '#B7E6CF';
          ctx.fillText(text, bx + padX, by + 15);
        };

        drawPill(
          knee.x * w + 14,
          knee.y * h + 4,
          `KNEE ${frame.angles.kneeDeg}°`,
          frame.activeFaultLandmarks.has(25)
        );
        drawPill(
          hip.x * w - 82,
          hip.y * h + 4,
          `HIP ${frame.angles.hipDeg}°`,
          frame.activeFaultLandmarks.has(23)
        );
        drawPill(
          shoulder.x * w + 16,
          shoulder.y * h - 8,
          `TORSO ${frame.angles.torsoDeg}°`,
          frame.activeFaultLandmarks.has(11)
        );
      }

      hudThrottle += dt;
      if (hudThrottle > 0.065) {
        hudThrottle = 0;
        setCurrentTime(timeRef.current);
        setLiveAngles(frame.angles);
        setLivePhase(frame.phase);
        setFaultActive(frame.activeFaultLandmarks.size > 0);
        onTimeUpdate?.(timeRef.current);
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);
    return () => cancelAnimationFrame(rafId);
  }, [
    exercise,
    report,
    isDark,
    isPlaying,
    playbackRate,
    showSkeleton,
    showAngles,
    showBarPath,
    onTimeUpdate,
  ]);

  const handleScrub = (sec: number) => {
    const clamped = Math.max(0, Math.min(report.durationSec, sec));
    timeRef.current = clamped;
    setCurrentTime(clamped);
    if (inputMode !== 'webcam' && videoRef.current && videoRef.current.duration) {
      videoRef.current.currentTime = clamped % videoRef.current.duration;
    }
  };

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-card overflow-hidden">
      {/* Studio Video + Pose Canvas Viewport */}
      <div className="relative aspect-[16/10] w-full bg-[#0C0E10] overflow-hidden">
        {!videoReady && !webcamError && (
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[#0C0E10]/40 backdrop-blur-[1px]">
            <span className="h-6 w-6 animate-spin rounded-full border-2 border-[#6EC49C] border-t-transparent" />
          </div>
        )}

        <video
          ref={videoRef}
          src={activeVideoSrc}
          poster={inputMode === 'sample' ? report.samplePosterUrl : undefined}
          autoPlay
          loop={inputMode !== 'webcam'}
          muted
          playsInline
          preload="metadata"
          onCanPlay={() => setVideoReady(true)}
          onLoadedData={() => setVideoReady(true)}
          className="absolute inset-0 h-full w-full object-cover opacity-85"
        />

        {/* Subtle dark film vignette so skeleton & pills stay effortlessly readable */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at center, rgba(12,14,16,0.12) 0%, rgba(12,14,16,0.52) 100%)',
          }}
        />

        {/* Synchronized 33-Point Pose Overlay Canvas */}
        <canvas
          ref={canvasRef}
          width={800}
          height={500}
          className="relative z-10 h-full w-full block"
        />

        {/* Top-Left Telemetry Strip */}
        <div className="pointer-events-none absolute left-3 top-3 z-20 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#6EC49C]/50 bg-[var(--media-chip-bg)] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#88D4B0] backdrop-blur-md tabular-nums">
            <span className="h-1.5 w-1.5 rounded-full bg-[#6EC49C] animate-pulse" />
            33 LANDMARKS · {report.fps} FPS
          </span>
          <span className="rounded-full border border-white/15 bg-[var(--media-chip-bg)] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#F2F4F5] backdrop-blur-md">
            PHASE: {livePhase}
          </span>
          {faultActive && (
            <span className="rounded-full border border-[#E06C75] bg-[#E06C75]/25 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#F4A6AC] backdrop-blur-md">
              FAULT DETECTED
            </span>
          )}
        </div>

        {/* Top-Right Source Indicator */}
        <div className="pointer-events-none absolute right-3 top-3 z-20 hidden sm:flex items-center gap-1.5 rounded-full border border-white/15 bg-[var(--media-chip-bg)] px-2.5 py-1 text-[10px] font-bold text-[#F2F4F5] backdrop-blur-md">
          {inputMode === 'webcam' ? (
            <Camera className="h-3 w-3 text-[#6EC49C]" />
          ) : (
            <Video className="h-3 w-3 text-[#6EC49C]" />
          )}
          <span className="max-w-[180px] truncate">{report.sourceName}</span>
        </div>

        {webcamError && (
          <div className="absolute bottom-3 left-3 right-3 z-20 rounded-xl border border-[#E06C75]/60 bg-[var(--media-chip-bg)] px-3.5 py-2 text-[11px] font-medium text-[#F2F4F5] backdrop-blur-md">
            {webcamError}
          </div>
        )}
      </div>

      {/* Live Joint Angle Readouts Strip */}
      <div className="grid grid-cols-4 gap-px bg-[var(--border-subtle)] border-y border-[var(--border-subtle)] tabular-nums">
        {[
          { label: 'KNEE ANGLE', val: `${liveAngles.kneeDeg}°` },
          { label: 'HIP ANGLE', val: `${liveAngles.hipDeg}°` },
          { label: 'TORSO LEAN', val: `${liveAngles.torsoDeg}°` },
          { label: 'BAR DRIFT', val: `±${liveAngles.barDriftCm}cm` },
        ].map((item) => (
          <div key={item.label} className="bg-[var(--bg-primary)] px-3 py-2.5 text-center sm:text-left">
            <div className="text-[9px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
              {item.label}
            </div>
            <div
              className={`mt-0.5 text-base sm:text-lg font-black ${
                faultActive && item.label !== 'BAR DRIFT'
                  ? 'text-[var(--danger)]'
                  : 'text-[var(--accent)]'
              }`}
            >
              {item.val}
            </div>
          </div>
        ))}
      </div>

      {/* Playback & Timeline Scrubber */}
      <div className="p-4 space-y-3 bg-[var(--bg-surface)]">
        <div className="space-y-1.5">
          <div className="relative h-3 w-full rounded-full bg-[var(--ring-track)] overflow-hidden">
            {report.faults.map((f) => {
              const leftPct = (f.timestampSec / report.durationSec) * 100;
              const widthPct = Math.max(
                4,
                ((f.endSec - f.timestampSec) / report.durationSec) * 100
              );
              return (
                <div
                  key={f.id}
                  title={`Fault: ${f.title}`}
                  className="absolute inset-y-0 bg-[var(--danger-bar)]"
                  style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                />
              );
            })}
            <div
              className="absolute inset-y-0 left-0 bg-[var(--accent)]"
              style={{ width: `${(currentTime / report.durationSec) * 100}%` }}
            />
            <input
              type="range"
              min={0}
              max={report.durationSec}
              step={0.05}
              value={currentTime}
              onChange={(e) => handleScrub(Number(e.target.value))}
              aria-label="Form timeline scrubber"
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          </div>
          <div className="flex items-center justify-between text-[10px] font-bold text-[var(--text-secondary)] tabular-nums">
            <span>{currentTime.toFixed(2)}s</span>
            <span className="text-[var(--danger)]">■ CORAL BANDS = DETECTED FAULTS</span>
            <span>{report.durationSec.toFixed(1)}s</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleScrub(currentTime - 0.15)}
              aria-label="Step back"
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <SkipBack className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-extrabold text-[var(--accent-foreground)] hover:bg-[var(--accent-hover)] transition-colors"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
            <button
              type="button"
              onClick={() => handleScrub(currentTime + 0.15)}
              aria-label="Step forward"
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <SkipForward className="h-3.5 w-3.5" />
            </button>

            <div className="ml-1 inline-flex rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-0.5 tabular-nums">
              {([0.25, 0.5, 1] as const).map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => setPlaybackRate(rate)}
                  className={`rounded-md px-2 py-1 text-[10px] font-extrabold transition-colors ${
                    playbackRate === rate
                      ? 'bg-[var(--accent)] text-[var(--accent-foreground)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { label: 'Skeleton', active: showSkeleton, toggle: () => setShowSkeleton((s) => !s) },
              { label: 'Angles', active: showAngles, toggle: () => setShowAngles((s) => !s) },
              { label: 'Bar Path', active: showBarPath, toggle: () => setShowBarPath((s) => !s) },
            ].map((layer) => (
              <button
                key={layer.label}
                type="button"
                onClick={layer.toggle}
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-bold transition-colors ${
                  layer.active
                    ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)]'
                }`}
              >
                <Eye className="h-3 w-3" />
                <span>{layer.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
