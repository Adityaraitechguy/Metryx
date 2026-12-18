import React, { useState } from 'react';
import { ImageOff, Play } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackLabel?: string;
  fit?: 'cover' | 'contain';
  priority?: boolean;
}

/**
 * Reliable theme-aware image component with object-cover/contain, lazy loading below the fold,
 * smooth fade-in, and automatic onError fallback so a broken image icon can never appear.
 */
export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  fallbackLabel,
  fit = 'cover',
  priority = false,
  className = '',
  ...rest
}) => {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[var(--accent-soft)] via-[var(--bg-surface)] to-[var(--bg-surface-hover)] text-[var(--text-secondary)] ${className}`}
      >
        <ImageOff className="h-5 w-5 text-[var(--accent)] opacity-75" />
        {fallbackLabel && (
          <span className="px-3 text-center text-[10px] font-bold uppercase tracking-wider">
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={() => setLoaded(true)}
      onError={() => setFailed(true)}
      className={`${fit === 'contain' ? 'object-contain' : 'object-cover'} transition-opacity duration-300 ${
        loaded ? 'opacity-100' : 'opacity-85'
      } ${className}`}
      {...rest}
    />
  );
};

interface SafeVideoProps {
  src: string;
  poster: string;
  alt: string;
  className?: string;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  controls?: boolean;
  videoRef?: React.RefObject<HTMLVideoElement | null>;
  onTimeUpdate?: React.ReactEventHandler<HTMLVideoElement>;
  onLoadedMetadata?: React.ReactEventHandler<HTMLVideoElement>;
}

/**
 * Reliable HTML5 <video> component always configured with playsInline, muted, loop,
 * matching poster image, smooth loading indicator, and graceful poster fallback if offline.
 */
export const SafeVideo: React.FC<SafeVideoProps> = ({
  src,
  poster,
  alt,
  className = '',
  autoPlay = true,
  muted = true,
  loop = true,
  controls = false,
  videoRef,
  onTimeUpdate,
  onLoadedMetadata,
}) => {
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);

  if (failed || !src) {
    return (
      <div className={`relative overflow-hidden bg-[var(--bg-surface)] ${className}`}>
        <SafeImage src={poster} alt={alt} className="h-full w-full" fallbackLabel={alt} />
        <div className="pointer-events-none absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-[var(--media-chip-bg)] px-2 py-0.5 text-[10px] font-bold text-[var(--media-chip-text)]">
          <Play className="h-2.5 w-2.5" /> PREVIEW
        </div>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[var(--bg-surface)] ${className}`}>
      {!ready && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[var(--bg-elevated-pill)] backdrop-blur-[1px]">
          <span className="h-5 w-5 animate-spin rounded-full border-2 border-[var(--accent)] border-t-transparent" />
        </div>
      )}
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay={autoPlay}
        muted={muted}
        loop={loop}
        playsInline
        controls={controls}
        preload="metadata"
        onCanPlay={() => setReady(true)}
        onLoadedData={() => setReady(true)}
        onLoadedMetadata={onLoadedMetadata}
        onTimeUpdate={onTimeUpdate}
        onError={() => setFailed(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
};
