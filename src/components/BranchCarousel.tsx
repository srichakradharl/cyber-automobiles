import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

interface BranchCarouselProps {
  images: string[];
  city: string;
}

export const BranchCarousel: React.FC<BranchCarouselProps> = ({ images, city }) => {
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isPortrait, setIsPortrait] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  const hasMultiple = images.length > 1;
  const goPrev = () => setIndex((prev) => (prev - 1 + images.length) % images.length);
  const goNext = () => setIndex((prev) => (prev + 1) % images.length);

  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setIsPortrait(el.naturalHeight > el.naturalWidth);
    } else {
      setIsPortrait(false);
    }
  }, [index, images]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft' && hasMultiple) goPrev();
      if (e.key === 'ArrowRight' && hasMultiple) goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxOpen, hasMultiple, images.length]);

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const img = e.currentTarget;
    setIsPortrait(img.naturalHeight > img.naturalWidth);
  };

  return (
    <>
      <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-navy-dark">
        {/* Ambient blurred fill when a branch photo is portrait (prevents harsh cropping/blurry stretch) */}
        {isPortrait && (
          <img
            src={images[index]}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-40 blur-xl"
          />
        )}

        <img
          ref={imgRef}
          src={images[index]}
          alt={`${city} distribution facility ${index + 1}`}
          loading="lazy"
          decoding="async"
          onLoad={handleImageLoad}
          className={`relative h-full w-full brightness-[1.02] contrast-[1.04] saturate-[1.04] transition-opacity duration-300 ${
            isPortrait ? 'object-contain' : 'object-cover'
          }`}
        />

        {/* Gradient vignette for readable controls */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-navy-dark/55 to-transparent" />

        {/* Image counter & expand button */}
        <div className="absolute right-3 top-3 flex items-center gap-2">
          {hasMultiple && (
            <span className="rounded-full bg-navy-dark/75 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
              {index + 1} / {images.length}
            </span>
          )}
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label={`View full size photo of ${city} facility`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-navy-dark/75 text-white backdrop-blur-sm transition-colors hover:bg-racing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Carousel arrows */}
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={goPrev}
              aria-label={`Previous photo for ${city}`}
              className="absolute left-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy-deep shadow-md backdrop-blur-sm transition-all hover:bg-white hover:text-racing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label={`Next photo for ${city}`}
              className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy-deep shadow-md backdrop-blur-sm transition-all hover:bg-white hover:text-racing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5">
              {images.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`Go to photo ${i + 1} for ${city}`}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index ? 'w-5 bg-racing' : 'w-1.5 bg-white/70 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Crisp thumbnail strip for multi-photo locations */}
      {hasMultiple && (
        <div
          className="mt-2.5 grid grid-cols-5 gap-2"
          role="tablist"
          aria-label={`${city} facility photo thumbnails`}
        >
          {images.map((src, i) => {
            const active = i === index;
            return (
              <button
                key={src}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setIndex(i)}
                className={`group/thumb relative aspect-[16/10] overflow-hidden rounded-lg border-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy ${
                  active
                    ? 'border-racing shadow-sm ring-1 ring-racing/25'
                    : 'border-transparent opacity-65 hover:opacity-100'
                }`}
                aria-label={`Select photo ${i + 1} of ${images.length} for ${city}`}
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Lightbox */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-dark/92 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${city} facility photo viewer`}
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close photo viewer"
            className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-racing"
          >
            <X className="h-5 w-5" />
          </button>

          <div
            className="relative flex max-h-[88vh] max-w-5xl items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[index]}
              alt={`${city} distribution facility ${index + 1}`}
              className="max-h-[84vh] w-auto rounded-xl object-contain shadow-2xl"
            />
            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy-deep shadow-lg hover:bg-white"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-navy-deep shadow-lg hover:bg-white"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </>
            )}
          </div>
          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm font-medium text-white/85">
            {city} &mdash; Photo {index + 1} of {images.length}
          </p>
        </div>
      )}
    </>
  );
};
