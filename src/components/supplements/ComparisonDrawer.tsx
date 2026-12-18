import React from 'react';
import { Bell, BellRing, CheckCircle2, ExternalLink, ShieldCheck, X } from 'lucide-react';
import type { EnrichedSupplement } from '../../types';
import { STORE_BADGE_MAP } from '../../services/supplementPriceService';
import { PriceSparkline } from './PriceSparkline';
import { SafeImage } from '../SafeMedia';

interface ComparisonDrawerProps {
  product: EnrichedSupplement | null;
  alertArmed: boolean;
  onToggleAlert: (id: string, name: string) => void;
  onClose: () => void;
}

export const ComparisonDrawer: React.FC<ComparisonDrawerProps> = ({
  product,
  alertArmed,
  onToggleAlert,
  onClose,
}) => {
  if (!product) return null;

  const sortedListings = [...product.listings].sort((a, b) => {
    if (a.inStock === 'Out of Stock' && b.inStock !== 'Out of Stock') return 1;
    if (b.inStock === 'Out of Stock' && a.inStock !== 'Out of Stock') return -1;
    return a.priceInr - b.priceInr;
  });

  const bestSavingsVsMrp = Math.round(
    ((product.bestListing.mrpInr - product.bestPriceInr) / product.bestListing.mrpInr) * 100
  );

  return (
    <div
      className="fixed inset-0 z-[100] flex justify-end bg-[var(--media-scrim)] backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-2xl flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl"
      >
        {/* Top Drawer Header with Studio Product Thumbnail */}
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] px-5 py-5 sm:px-6">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#ECEFE9] dark:bg-[#1B2024]">
              <SafeImage
                src={product.imageUrl}
                alt={product.name}
                fit="contain"
                className="h-full w-full p-1"
              />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--accent)]">
                <span>{product.brand}</span>
                <span>·</span>
                <span>{product.category}</span>
                <span>·</span>
                <span>{product.labBadge}</span>
              </div>
              <h3 className="mt-1 truncate text-lg sm:text-xl font-extrabold tracking-tight text-[var(--text-primary)]">
                {product.name}
              </h3>
              <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                {product.packSizeLabel} · {product.flavor} · {product.activeDoseLabel}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison drawer"
            className="rounded-full border border-[var(--border-subtle)] p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Drawer Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 tabular-nums">
            <div className="rounded-xl border border-[var(--accent-border)] bg-[var(--accent-soft)] p-3.5">
              <div className="text-[9px] font-extrabold uppercase tracking-wider text-[var(--accent)]">
                Best Live Price
              </div>
              <div className="mt-1 text-xl font-black text-[var(--accent)]">
                ₹{product.bestPriceInr.toLocaleString()}
              </div>
              <div className="text-[10px] font-bold text-[var(--text-primary)]">
                {product.bestListing.store}
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3.5">
              <div className="text-[9px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                {product.costPerGramProteinInr !== null ? 'Pure Protein Cost' : 'Cost / Serving'}
              </div>
              <div className="mt-1 text-xl font-black text-[var(--text-primary)]">
                {product.costPerGramProteinInr !== null
                  ? `₹${product.costPerGramProteinInr.toFixed(2)}/g`
                  : `₹${product.costPerServingInr}`}
              </div>
              <div className="text-[10px] text-[var(--text-secondary)]">
                {product.totalPureProteinG > 0
                  ? `${product.totalPureProteinG}g pure in tub`
                  : `${product.servings} total servings`}
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3.5">
              <div className="text-[9px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                Off MRP
              </div>
              <div className="mt-1 text-xl font-black text-[var(--text-primary)]">
                -{bestSavingsVsMrp}%
              </div>
              <div className="text-[10px] text-[var(--text-secondary)]">
                MRP ₹{product.bestListing.mrpInr.toLocaleString()}
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-3.5">
              <div className="text-[9px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                Purity Index
              </div>
              <div className="mt-1 text-xl font-black text-[var(--accent)]">
                {product.purityPercent}%
              </div>
              <div className="text-[10px] text-[var(--text-secondary)]">{product.labBadge}</div>
            </div>
          </div>

          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--accent)]">
                30-DAY PRICE HISTORY RADAR
              </span>
              <button
                type="button"
                onClick={() => onToggleAlert(product.id, `${product.brand} ${product.name}`)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-extrabold transition-colors ${
                  alertArmed
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                }`}
              >
                {alertArmed ? <BellRing className="h-3 w-3" /> : <Bell className="h-3 w-3" />}
                <span>{alertArmed ? 'Drop Alert Armed' : 'Set Drop Alert'}</span>
              </button>
            </div>
            <PriceSparkline points={product.priceHistory30d} height={96} interactive />
          </div>

          {/* Live Multi-Store Table with Retailer Initials Badges */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[var(--accent)]">
                LIVE MULTI-STORE COMPARISON ({sortedListings.length} RETAILERS)
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[var(--text-secondary)]">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" />
                Authorized Sellers Only
              </span>
            </div>

            <div className="space-y-2.5">
              {sortedListings.map((listing, idx) => {
                const isLowest = idx === 0 && listing.inStock !== 'Out of Stock';
                const badge = STORE_BADGE_MAP[listing.store];
                const listingCostPerG =
                  product.totalPureProteinG > 0
                    ? (listing.priceInr / product.totalPureProteinG).toFixed(2)
                    : null;

                return (
                  <div
                    key={listing.store}
                    className={`flex flex-col gap-3 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between ${
                      isLowest
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-primary)]'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {/* Store Initials Badge */}
                      <span
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border text-[11px] font-black tracking-tight ${
                          isLowest
                            ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                        }`}
                      >
                        {badge.initials}
                      </span>

                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-extrabold text-[var(--text-primary)]">
                            {listing.store}
                          </span>
                          {isLowest && (
                            <span className="rounded bg-[var(--accent)] px-1.5 py-0.5 text-[9px] font-black uppercase text-[var(--accent-foreground)]">
                              LOWEST LIVE
                            </span>
                          )}
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              listing.inStock === 'In Stock'
                                ? 'bg-[var(--accent-soft)] text-[var(--accent)]'
                                : listing.inStock === 'Low Stock'
                                ? 'bg-amber-500/15 text-amber-600 dark:text-amber-300'
                                : 'bg-[var(--danger-soft)] text-[var(--danger)]'
                            }`}
                          >
                            {listing.inStock}
                          </span>
                          {listing.verifiedAuthentic && (
                            <CheckCircle2 className="h-3.5 w-3.5 text-[var(--accent)]" />
                          )}
                        </div>
                        <div className="text-[11px] text-[var(--text-secondary)]">
                          {listing.couponNote} · Delivery: {listing.deliveryEta}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:justify-end tabular-nums">
                      <div className="text-left sm:text-right">
                        <div className="text-lg font-black text-[var(--text-primary)]">
                          ₹{listing.priceInr.toLocaleString()}
                        </div>
                        <div className="text-[10px] font-bold text-[var(--accent)]">
                          {listingCostPerG
                            ? `₹${listingCostPerG}/g protein`
                            : `₹${(listing.priceInr / product.servings).toFixed(1)}/serv`}
                        </div>
                      </div>

                      <a
                        href={listing.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition-colors whitespace-nowrap ${
                          listing.inStock === 'Out of Stock'
                            ? 'pointer-events-none border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] opacity-45'
                            : isLowest
                            ? 'bg-[var(--accent)] text-[var(--accent-foreground)] hover:bg-[var(--accent-hover)]'
                            : 'border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                        }`}
                      >
                        <span>{isLowest ? 'Buy Lowest' : 'Visit Store'}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
