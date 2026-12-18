import React from 'react';
import {
  Bookmark,
  CheckCircle2,
  Flame,
  MapPin,
  MessageSquare,
  Scale,
  Utensils,
} from 'lucide-react';
import type { FeedPost } from '../../types';
import { LiftVideoCanvas } from './LiftVideoCanvas';
import { SafeImage } from '../SafeMedia';

interface FeedPostCardProps {
  post: FeedPost;
  onRespect: (postId: string) => void;
  onBookmark: (postId: string) => void;
  onOpenComments: (postId: string) => void;
}

export const FeedPostCard: React.FC<FeedPostCardProps> = ({
  post,
  onRespect,
  onBookmark,
  onOpenComments,
}) => {
  return (
    <article className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 shadow-card sm:p-6 transition-colors hover:border-[var(--border-strong)]">
      {/* Author Header with Real Athletic Portrait Avatar */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[var(--accent-border)] bg-[var(--bg-primary)]">
            <SafeImage
              src={post.avatarUrl}
              alt={post.authorName}
              fallbackLabel={post.avatarInitials}
              className="h-full w-full"
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-extrabold text-[var(--text-primary)]">
                {post.authorName}
              </span>
              {post.pr?.verified && <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent)]" />}
              <span className="text-xs text-[var(--text-secondary)]">{post.authorHandle}</span>
            </div>
            <div className="mt-0.5 flex items-center gap-2 text-[11px] text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" /> {post.location}
              </span>
              <span>·</span>
              <span>{post.createdAt}</span>
            </div>
          </div>
        </div>

        <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[var(--accent)]">
          {post.category}
        </span>
      </div>

      {/* Caption */}
      <p className="mt-4 text-sm leading-relaxed text-[var(--text-primary)]">{post.caption}</p>

      {/* Media / Telemetry Body */}
      <div className="mt-4">
        {post.pr && <LiftVideoCanvas pr={post.pr} />}

        {post.mealShare && (
          <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <SafeImage
                src={post.mealShare.photoUrl}
                alt="High-protein meal plate"
                className="h-full w-full"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(12,14,16,0) 0%, rgba(12,14,16,0.85) 100%)',
                }}
              />
              <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--media-chip-bg)] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#88D4B0] backdrop-blur-md">
                <Utensils className="h-3 w-3" /> MACRO*AI VERIFIED PLATE
              </div>
              <div className="absolute inset-x-3 bottom-3 grid grid-cols-4 gap-2 rounded-lg border border-white/15 bg-[var(--media-chip-bg)] px-3 py-2 text-[#F2F4F5] backdrop-blur-md tabular-nums">
                <div>
                  <div className="text-[9px] text-[#9AA3AB] uppercase">Kcal</div>
                  <div className="text-base font-black text-[#6EC49C]">
                    {post.mealShare.calories}
                  </div>
                </div>
                <div>
                  <div className="text-[9px] text-[#9AA3AB] uppercase">Protein</div>
                  <div className="text-base font-black">{post.mealShare.protein}g</div>
                </div>
                <div>
                  <div className="text-[9px] text-[#9AA3AB] uppercase">Carbs</div>
                  <div className="text-base font-black">{post.mealShare.carbs}g</div>
                </div>
                <div>
                  <div className="text-[9px] text-[#9AA3AB] uppercase">Fats</div>
                  <div className="text-base font-black">{post.mealShare.fats}g</div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 p-3.5">
              {post.mealShare.dishes.map((dish) => (
                <span
                  key={dish}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)]"
                >
                  {dish}
                </span>
              ))}
            </div>
          </div>
        )}

        {post.physique && (
          <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
            <div className="relative aspect-[16/11] w-full overflow-hidden">
              <SafeImage
                src={post.physique.photoUrl}
                alt={`${post.authorName} physique progress`}
                className="h-full w-full object-top"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-28"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(12,14,16,0) 0%, rgba(12,14,16,0.88) 100%)',
                }}
              />
              <div className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--media-chip-bg)] px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#88D4B0] backdrop-blur-md">
                <Scale className="h-3 w-3" /> {post.physique.phase.toUpperCase()} · WEEK{' '}
                {post.physique.weeksIn}
              </div>

              <div className="absolute inset-x-3 bottom-3 grid grid-cols-3 gap-3 rounded-lg border border-white/15 bg-[var(--media-chip-bg)] px-4 py-2.5 text-[#F2F4F5] backdrop-blur-md tabular-nums">
                <div>
                  <div className="text-[9px] uppercase tracking-wider text-[#9AA3AB]">Weight</div>
                  <div className="text-lg font-black">
                    {post.physique.bodyweightKg}
                    <span className="ml-0.5 text-[10px] font-bold text-[#9AA3AB]">KG</span>
                  </div>
                </div>
                <div>
                  <div className="text-[9px] uppercase tracking-wider text-[#9AA3AB]">
                    Est. Body Fat
                  </div>
                  <div className="text-lg font-black text-[#6EC49C]">
                    {post.physique.bodyFatEst}
                  </div>
                </div>
                <div>
                  <div className="text-[9px] uppercase tracking-wider text-[#9AA3AB]">Block</div>
                  <div className="text-lg font-black">W{post.physique.weeksIn}</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onRespect(post.id)}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-extrabold transition-all tabular-nums ${
              post.hasRespected
                ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]'
                : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
            }`}
          >
            <Flame className="h-3.5 w-3.5" />
            <span>Spot / Respect</span>
            <span className="opacity-85">{post.respects}</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenComments(post.id)}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3.5 py-1.5 text-xs font-bold text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors tabular-nums"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>{post.comments.length}</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => onBookmark(post.id)}
          aria-label="Save post"
          className={`rounded-full border p-2 transition-colors ${
            post.bookmarked
              ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
              : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          <Bookmark className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
};
