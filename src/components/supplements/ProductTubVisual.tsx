import React from 'react';
import type { EnrichedSupplement } from '../../types';
import { SafeImage } from '../SafeMedia';

interface ProductTubVisualProps {
  product: EnrichedSupplement;
}

/**
 * Uniform-aspect-ratio commercial studio supplement photography framed cleanly
 * on a neutral studio card surface calibrated for both Light Mode and Dark Mode.
 */
export const ProductTubVisual: React.FC<ProductTubVisualProps> = ({ product }) => {
  const isMacroCapsuleShot =
    product.category === 'Omega-3' || product.category === 'Multivitamins';

  return (
    <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[#ECEFE9] dark:bg-[#1B2024]">
      <SafeImage
        src={product.imageUrl}
        alt={`${product.brand} ${product.name}`}
        fit={isMacroCapsuleShot ? 'cover' : 'contain'}
        fallbackLabel={`${product.brand} ${product.category}`}
        className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${
          isMacroCapsuleShot ? '' : 'p-2'
        }`}
      />

      {/* Lab Verification Pill */}
      <span className="absolute left-2.5 top-2.5 rounded-md border border-white/15 bg-[var(--media-chip-bg)] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#F2F4F5] backdrop-blur-md">
        {product.labBadge}
      </span>

      {/* 30D Drop Badge */}
      {product.dropPercentVsAvg > 0 && (
        <span className="absolute right-2.5 top-2.5 rounded-md bg-[var(--accent)] px-2 py-0.5 text-[10px] font-black text-[var(--accent-foreground)] tabular-nums shadow-sm">
          -{product.dropPercentVsAvg}%
        </span>
      )}

      {/* Flavor Pill */}
      <span className="absolute bottom-2 right-2 rounded-md bg-[var(--media-chip-bg)] px-2 py-0.5 text-[9px] font-bold text-[#F2F4F5] backdrop-blur-md">
        {product.flavor}
      </span>
    </div>
  );
};
