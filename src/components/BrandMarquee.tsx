import React from 'react';
import { Link } from 'react-router-dom';
import { BRAND_PARTNERS } from '../data/brands';

export const BrandMarquee: React.FC = () => {
  // Duplicate array for seamless infinite loop
  const loopBrands = [...BRAND_PARTNERS, ...BRAND_PARTNERS];

  return (
    <div className="relative overflow-hidden py-3">
      {/* Subtle edge fade masks */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-white to-transparent sm:w-24"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-white to-transparent sm:w-24"
        aria-hidden="true"
      />

      <div className="flex w-max animate-marquee items-center gap-4 hover:[animation-play-state:paused]">
        {loopBrands.map((brand, idx) => (
          <Link
            key={`${brand.name}-${idx}`}
            to="/products"
            title={`${brand.displayName} — ${brand.categoryLabel}`}
            className="flex h-20 w-40 shrink-0 items-center justify-center rounded-xl border border-surface-border bg-white px-5 py-3 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-navy/25 hover:shadow-corporate"
          >
            <img
              src={brand.logo}
              alt={`${brand.displayName} logo`}
              loading="lazy"
              decoding="async"
              className="max-h-11 w-auto max-w-[116px] object-contain opacity-90 transition-opacity hover:opacity-100"
            />
          </Link>
        ))}
      </div>
    </div>
  );
};
