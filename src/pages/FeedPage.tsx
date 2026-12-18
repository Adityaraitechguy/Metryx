import React, { useMemo, useState } from 'react';
import { Award, CheckCircle2, Flame, Plus, Trophy } from 'lucide-react';
import { useMetryx } from '../context/MetryxContext';
import { WEEKLY_LEADERBOARD } from '../services/feedService';
import { DisplayDivider } from '../components/DisplayDivider';
import { FeedPostCard } from '../components/feed/FeedPostCard';
import { PostPRModal } from '../components/feed/PostPRModal';
import { CommentsDrawer } from '../components/feed/CommentsDrawer';
import { SafeImage } from '../components/SafeMedia';
import type { FeedCategory } from '../types';

const FILTER_PILLS: FeedCategory[] = ['All', 'PR Videos', 'Physique', 'Meals', 'Following'];

export const FeedPage: React.FC = () => {
  const { feedPosts, trophyLifts, toggleRespect, toggleBookmark, addComment } = useMetryx();

  const [activeFilter, setActiveFilter] = useState<FeedCategory>('All');
  const [postModalOpen, setPostModalOpen] = useState(false);
  const [commentPostId, setCommentPostId] = useState<string | null>(null);

  const filteredPosts = useMemo(() => {
    return feedPosts.filter((post) => {
      if (activeFilter === 'All') return true;
      if (activeFilter === 'Following') return post.isFollowing;
      return post.category === activeFilter;
    });
  }, [activeFilter, feedPosts]);

  const activeCommentPost = useMemo(
    () => feedPosts.find((p) => p.id === commentPostId) ?? null,
    [commentPostId, feedPosts]
  );

  const sbdTotal = useMemo(() => {
    return trophyLifts
      .filter((t) => t.exercise !== 'Overhead Press')
      .reduce((sum, t) => sum + t.est1RMKg, 0);
  }, [trophyLifts]);

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] pt-24 pb-28 md:pb-16 text-[var(--text-primary)]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between border-b border-[var(--border-subtle)] pb-6">
          <DisplayDivider
            left="PR"
            right="VAULT"
            compact
            eyebrow="WORKSPACE 02 · VERIFIED LIFTING FEED & STRENGTH TELEMETRY"
          />

          <button
            type="button"
            onClick={() => setPostModalOpen(true)}
            className="inline-flex items-center gap-2 self-start sm:self-end rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[var(--accent-foreground)] transition-transform hover:scale-[1.02] hover:bg-[var(--accent-hover)]"
          >
            <Plus className="h-4 w-4 stroke-[3]" />
            <span>Post Update / Log PR</span>
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {FILTER_PILLS.map((pill) => (
            <button
              key={pill}
              type="button"
              onClick={() => setActiveFilter(pill)}
              className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-bold transition-colors ${
                activeFilter === pill
                  ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
              }`}
            >
              {pill}
            </button>
          ))}
        </div>

        {/* Main 2-Column Editorial Feed + Right Sidebar */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <section className="lg:col-span-8 space-y-5">
            {filteredPosts.length === 0 ? (
              <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-16 text-center text-sm text-[var(--text-secondary)]">
                No posts match the{' '}
                <strong className="text-[var(--text-primary)]">{activeFilter}</strong> filter yet.
              </div>
            ) : (
              filteredPosts.map((post) => (
                <FeedPostCard
                  key={post.id}
                  post={post}
                  onRespect={toggleRespect}
                  onBookmark={toggleBookmark}
                  onOpenComments={(id) => setCommentPostId(id)}
                />
              ))
            )}
          </section>

          <aside className="lg:col-span-4 space-y-6">
            {/* Personal Trophy Case */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-card">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5">
                <div>
                  <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--accent)]">
                    <Trophy className="h-3.5 w-3.5" />
                    <span>PERSONAL TROPHY CASE</span>
                  </div>
                  <h3 className="mt-1 text-base font-extrabold text-[var(--text-primary)]">
                    All-Time Best Lifts
                  </h3>
                </div>
                <div className="text-right tabular-nums">
                  <div className="text-[9px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                    EST SBD TOTAL
                  </div>
                  <div className="text-lg font-black text-[var(--accent)]">{sbdTotal} KG</div>
                </div>
              </div>

              <div className="mt-3.5 space-y-2.5">
                {trophyLifts.map((t) => (
                  <div
                    key={t.exercise}
                    className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3 tabular-nums"
                  >
                    <div>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-primary)]">
                        <span>{t.exercise}</span>
                        {t.verified && <CheckCircle2 className="h-3 w-3 text-[var(--accent)]" />}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                        {t.weightKg} kg × {t.reps} · {t.achievedOn}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[9px] uppercase text-[var(--text-secondary)]">1RM</div>
                      <div className="text-base font-black text-[var(--accent)]">
                        {t.est1RMKg} kg
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly Community PR Leaderboard with Real Portrait Avatars */}
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-card">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5">
                <div>
                  <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--accent)]">
                    <Award className="h-3.5 w-3.5" />
                    <span>WEEKLY COMMUNITY</span>
                  </div>
                  <h3 className="mt-1 text-base font-extrabold text-[var(--text-primary)]">
                    PR Leaderboard
                  </h3>
                </div>
                <span className="rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[10px] font-extrabold text-[var(--accent)]">
                  DOTS RANKED
                </span>
              </div>

              <div className="mt-3.5 space-y-2">
                {WEEKLY_LEADERBOARD.map((entry) => (
                  <div
                    key={entry.handle}
                    className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2.5 tabular-nums"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[10px] font-black ${
                          entry.rank === 1
                            ? 'bg-[var(--accent)] text-[var(--accent-foreground)]'
                            : 'border border-[var(--border-subtle)] text-[var(--text-secondary)]'
                        }`}
                      >
                        0{entry.rank}
                      </span>
                      <div className="h-8 w-8 shrink-0 overflow-hidden rounded-full border border-[var(--border-subtle)]">
                        <SafeImage
                          src={entry.avatarUrl}
                          alt={entry.name}
                          className="h-full w-full"
                        />
                      </div>
                      <div>
                        <div className="text-xs font-extrabold text-[var(--text-primary)]">
                          {entry.name}
                        </div>
                        <div className="text-[10px] text-[var(--text-secondary)]">
                          {entry.lift} · {entry.city}
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="inline-flex items-center gap-1 text-xs font-black text-[var(--accent)]">
                        <Flame className="h-3 w-3" /> +{entry.weeklyGainKg}kg
                      </div>
                      <div className="text-[10px] text-[var(--text-secondary)]">
                        DOTS {entry.dotsScore}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>

      <PostPRModal open={postModalOpen} onClose={() => setPostModalOpen(false)} />
      <CommentsDrawer
        post={activeCommentPost}
        onClose={() => setCommentPostId(null)}
        onAddComment={addComment}
      />
    </main>
  );
};
