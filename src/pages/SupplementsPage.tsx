import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpDown,
  ArrowUpRight,
  Radar,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import {
  AVAILABLE_BRANDS,
  fetchSupplementPrices,
  SUPPLEMENT_CATEGORIES,
} from '../services/supplementPriceService';
import { useMetryx } from '../context/MetryxContext';
import { DisplayDivider } from '../components/DisplayDivider';
import { ProductTubVisual } from '../components/supplements/ProductTubVisual';
import { PriceSparkline } from '../components/supplements/PriceSparkline';
import { ComparisonDrawer } from '../components/supplements/ComparisonDrawer';
import type {
  EnrichedSupplement,
  SupplementCategory,
  SupplementSortBy,
} from '../types';

export const SupplementsPage: React.FC = () => {
  const { priceAlerts, togglePriceAlert } = useMetryx();

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<SupplementCategory>('All');
  const [brand, setBrand] = useState<string>('All Brands');
  const [sortBy, setSortBy] = useState<SupplementSortBy>('cost_per_g_protein');
  const [items, setItems] = useState<EnrichedSupplement[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<EnrichedSupplement | null>(null);

  useEffect(() => {
    let mounted = true;
    fetchSupplementPrices(query, { category, brand, sortBy }).then((res) => {
      if (mounted) setItems(res);
    });
    return () => {
      mounted = false;
    };
  }, [query, category, brand, sortBy]);

  const lowestProteinDeal = useMemo(() => {
    const withProtein = items.filter((i) => i.costPerGramProteinInr !== null);
    if (!withProtein.length) return null;
    return withProtein.reduce((best, cur) =>
      cur.costPerGramProteinInr! < best.costPerGramProteinInr! ? cur : best
    );
  }, [items]);

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] pt-24 pb-28 md:pb-16 text-[var(--text-primary)]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 space-y-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between border-b border-[var(--border-subtle)] pb-6">
          <DisplayDivider
            left="SUPP"
            right="RADAR"
            compact
            eyebrow="WORKSPACE 04 · LIVE MULTI-STORE PRICE ENGINE RANKED BY ₹/g PROTEIN"
          />

          <div className="flex flex-wrap items-center gap-2 self-start lg:self-end tabular-nums">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3.5 py-1.5 text-[11px] font-extrabold text-[var(--accent)]">
              <Radar className="h-3.5 w-3.5" />
              <span>6 LIVE STORES · SYNCED 2M AGO</span>
            </span>
            {lowestProteinDeal && (
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[11px] font-bold text-[var(--text-secondary)] shadow-card">
                Best Value:{' '}
                <strong className="text-[var(--text-primary)]">
                  ₹{lowestProteinDeal.costPerGramProteinInr?.toFixed(2)}/g
                </strong>
              </span>
            )}
          </div>
        </div>

        {/* Filter & Sort Bar */}
        <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 shadow-card sm:p-5 space-y-4">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="relative md:col-span-5">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search whey, isolate, creatine, Avvatar, ON..."
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] py-2.5 pl-10 pr-4 text-xs font-medium text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            <div className="relative md:col-span-3">
              <SlidersHorizontal className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--accent)]" />
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                aria-label="Filter by brand"
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] py-2.5 pl-9 pr-3 text-xs font-bold text-[var(--text-primary)] focus:border-[var(--accent)] focus:outline-none"
              >
                {AVAILABLE_BRANDS.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>

            <div className="relative md:col-span-4">
              <ArrowUpDown className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--accent)]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SupplementSortBy)}
                aria-label="Sort supplements"
                className="w-full rounded-xl border border-[var(--accent-border)] bg-[var(--bg-primary)] py-2.5 pl-9 pr-3 text-xs font-extrabold text-[var(--accent)] focus:border-[var(--accent)] focus:outline-none"
              >
                <option value="cost_per_g_protein">Sort: Lowest ₹/g Protein (Default)</option>
                <option value="lowest_price">Sort: Lowest Live Price (₹)</option>
                <option value="biggest_drop">Sort: Biggest 30D Price Drop (%)</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-0.5 no-scrollbar">
            {SUPPLEMENT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`shrink-0 rounded-full border px-4 py-1.5 text-xs font-bold transition-colors ${
                  category === cat
                    ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-foreground)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Product Grid */}
        {items.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-20 text-center text-sm text-[var(--text-secondary)]">
            No supplements matched your current filters. Try clearing brand or search query.
          </div>
        ) : (
          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((product, idx) => (
              <article
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedProduct(product);
                  }
                }}
                className="group cursor-pointer rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 shadow-card sm:p-5 flex flex-col justify-between transition-all duration-200 hover:border-[var(--accent)] hover:-translate-y-0.5"
              >
                <div>
                  <ProductTubVisual product={product} />

                  <div className="mt-4 flex items-center justify-between text-[10px] font-extrabold uppercase tracking-wider">
                    <span className="text-[var(--text-secondary)]">
                      {product.brand} · {product.packSizeLabel}
                    </span>
                    {idx === 0 && sortBy === 'cost_per_g_protein' && (
                      <span className="rounded bg-[var(--accent-soft)] px-1.5 py-0.5 text-[var(--accent)]">
                        #1 VALUE
                      </span>
                    )}
                  </div>

                  <h3 className="mt-1 text-base font-extrabold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                    {product.name}
                  </h3>

                  <div className="mt-1.5 flex items-center justify-between text-xs text-[var(--text-secondary)] tabular-nums">
                    <span>{product.activeDoseLabel}</span>
                    <span className="font-bold text-[var(--text-primary)]">
                      {product.purityPercent}% pure
                    </span>
                  </div>

                  <div className="mt-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2">
                    <div className="mb-1 flex items-center justify-between text-[9px] font-bold uppercase tracking-widest text-[var(--text-secondary)]">
                      <span>30D TREND</span>
                      <span className="text-[var(--text-primary)] tabular-nums">
                        AVG ₹{product.avg30DayPriceInr.toLocaleString()}
                      </span>
                    </div>
                    <PriceSparkline points={product.priceHistory30d} height={32} />
                  </div>
                </div>

                {/* Soft Muted Sage Lowest-Price Badge */}
                <div className="mt-4 space-y-2.5">
                  <div className="rounded-xl bg-[var(--accent)] px-3.5 py-2.5 text-[var(--accent-foreground)] tabular-nums">
                    <div className="flex flex-wrap items-center justify-between gap-1 text-xs font-black">
                      <span>
                        ₹{product.bestPriceInr.toLocaleString()} • {product.bestListing.store}
                      </span>
                      <span>
                        {product.costPerGramProteinInr !== null
                          ? `₹${product.costPerGramProteinInr.toFixed(2)}/g protein`
                          : `₹${product.costPerServingInr}/serv`}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-bold text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors">
                    <span>Compare {product.listings.length} live stores</span>
                    <span className="inline-flex items-center gap-1 text-[var(--accent)]">
                      <span>Open Radar</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </section>
        )}
      </div>

      <ComparisonDrawer
        product={selectedProduct}
        alertArmed={selectedProduct ? priceAlerts.includes(selectedProduct.id) : false}
        onToggleAlert={togglePriceAlert}
        onClose={() => setSelectedProduct(null)}
      />
    </main>
  );
};
