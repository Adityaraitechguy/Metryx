import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import type { PRMeta } from '../../types';
import { SafeImage } from '../SafeMedia';

interface LiftVideoCanvasProps {
  pr: PRMeta;
}

/**
 * Real HTML5 Gym PR Video Player:
 * Renders real looping gym lifting clips (`playsInline`, `muted`, `loop`, matching `poster`),
 * custom play/pause toggle, mute/unmute toggle, Soft Sage progress scrubber, and verified PR badge.
 */
export const LiftVideoCanvas: React.FC<LiftVideoCanvasProps> = ({ pr }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || failed) return;
    vid.muted = isMuted;
    if (isPlaying) {
      vid.play().catch(() => {});
    } else {
      vid.pause();
    }
  }, [isPlaying, isMuted, failed, pr.videoUrl]);

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const vid = videoRef.current;
    if (!vid || !vid.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    vid.currentTime = ratio * vid.duration;
    setProgress(ratio);
  };

  return (
    <div className="relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#0C0E10]">
      {failed ? (
        <div className="aspect-[16/10] w-full">
          <SafeImage
            src={pr.posterUrl}
            alt={`${pr.exercise} ${pr.weightKg}kg PR`}
            className="h-full w-full"
          />
        </div>
      ) : (
        <div className="relative aspect-[16/10] w-full">
          {!ready && (
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[#0C0E10]/35 backdrop-blur-[1px]">
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-[#6EC49C] border-t-transparent" />
            </div>
          )}
          <video
            ref={videoRef}
            src={pr.videoUrl}
            poster={pr.posterUrl}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            preload="metadata"
            onCanPlay={() => setReady(true)}
            onLoadedData={() => setReady(true)}
            onError={() => setFailed(true)}
            onTimeUpdate={(e) => {
              const v = e.currentTarget;
              if (v.duration) setProgress(v.currentTime / v.duration);
            }}
            className="h-full w-full object-cover"
          />
        </div>
      )}

      {/* Subtle Bottom Legibility Scrim */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
        style={{
          background:
            'linear-gradient(180deg, rgba(12,14,16,0) 0%, rgba(12,14,16,0.88) 100%)',
        }}
      />

      {/* Soft Sage Verified PR Badge */}
      <div className="absolute left-3 bottom-12 z-10 inline-flex flex-wrap items-center gap-1.5 rounded-lg bg-[#6EC49C] px-3 py-1.5 text-[11px] font-black uppercase tracking-tight text-[#0B1510] shadow-lg tabular-nums">
        <span>NEW PR</span>
        <span>•</span>
        <span>
          {pr.exercise.replace('Barbell ', '').toUpperCase()} {pr.weightKg} KG × {pr.reps}
        </span>
        <span>•</span>
        <span>EST 1RM {pr.est1RMKg} KG</span>
      </div>

      {/* Top-Right RPE Tag */}
      <div className="pointer-events-none absolute right-3 top-3 z-10 rounded-full bg-[var(--media-chip-bg)] px-2.5 py-1 text-[10px] font-extrabold text-[#F2F4F5] backdrop-blur-md tabular-nums">
        RPE {pr.rpe} · HD
      </div>

      {/* Bottom Transport Controls + Soft Sage Scrubber */}
      {!failed && (
        <div className="absolute inset-x-0 bottom-0 z-10 px-3 pb-2.5 pt-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-label={isPlaying ? 'Pause clip' : 'Play clip'}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F2F4F5]/15 text-[#F2F4F5] backdrop-blur-md hover:bg-[#6EC49C] hover:text-[#0B1510] transition-colors"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            </button>

            <div
              role="slider"
              aria-label="Video playback progress"
              aria-valuenow={Math.round(progress * 100)}
              aria-valuemin={0}
              aria-valuemax={100}
              tabIndex={0}
              onClick={handleSeek}
              className="relative h-2 flex-1 cursor-pointer rounded-full bg-[#F2F4F5]/25 overflow-hidden"
            >
              <div
                className="h-full bg-[#6EC49C] transition-[width] duration-75"
                style={{ width: `${Math.round(progress * 100)}%` }}
              />
            </div>

            <button
              type="button"
              onClick={() => setIsMuted((m) => !m)}
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F2F4F5]/15 text-[#F2F4F5] backdrop-blur-md hover:text-[#88D4B0] transition-colors"
            >
              {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
