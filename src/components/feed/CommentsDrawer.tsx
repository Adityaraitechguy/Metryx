import React, { useState } from 'react';
import { Send, X } from 'lucide-react';
import type { FeedPost } from '../../types';
import { SafeImage } from '../SafeMedia';

interface CommentsDrawerProps {
  post: FeedPost | null;
  onClose: () => void;
  onAddComment: (postId: string, text: string) => void;
}

export const CommentsDrawer: React.FC<CommentsDrawerProps> = ({
  post,
  onClose,
  onAddComment,
}) => {
  const [draft, setDraft] = useState('');

  if (!post) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    onAddComment(post.id, draft);
    setDraft('');
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex justify-end bg-[var(--media-scrim)] backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-md flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 overflow-hidden rounded-full border border-[var(--accent-border)]">
              <SafeImage src={post.avatarUrl} alt={post.authorName} className="h-full w-full" />
            </div>
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--accent)]">
                LIFTER NOTES ({post.comments.length})
              </div>
              <div className="text-sm font-extrabold text-[var(--text-primary)]">
                {post.authorName} · {post.authorHandle}
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[var(--border-subtle)] p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {post.comments.length === 0 ? (
            <div className="py-12 text-center text-xs text-[var(--text-secondary)]">
              No comments yet. Drop technique praise or cues below.
            </div>
          ) : (
            post.comments.map((c) => (
              <div
                key={c.id}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-6 w-6 overflow-hidden rounded-full border border-[var(--accent-border)]">
                      <SafeImage
                        src={c.avatarUrl}
                        alt={c.authorName}
                        fallbackLabel={c.avatarInitials}
                        className="h-full w-full"
                      />
                    </div>
                    <span className="text-xs font-bold text-[var(--text-primary)]">
                      {c.authorName}
                    </span>
                    <span className="text-[10px] text-[var(--text-secondary)]">
                      {c.authorHandle}
                    </span>
                  </div>
                  <span className="text-[10px] text-[var(--text-secondary)]">{c.createdAt}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-primary)]">{c.text}</p>
              </div>
            ))
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="border-t border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4 flex items-center gap-2"
        >
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Drop a spot or cue..."
            className="flex-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)] focus:outline-none"
          />
          <button
            type="submit"
            disabled={!draft.trim()}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-foreground)] hover:bg-[var(--accent-hover)] disabled:opacity-40 transition-colors"
            aria-label="Send comment"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
