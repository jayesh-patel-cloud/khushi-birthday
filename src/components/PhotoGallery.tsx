import { useEffect, useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence, useReducedMotion, PanInfo } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Expand, Pause, Play } from 'lucide-react';
import { GALLERY_PHOTOS, GalleryPhoto } from '../data/gallery';

export function PhotoGallery() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [selectedLayoutId, setSelectedLayoutId] = useState<string | null>(null);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);
  const [isUserInteracting, setIsUserInteracting] = useState(false);

  const touchStartX = useRef<number | null>(null);

  const selectedPhoto: GalleryPhoto | null =
    selectedIndex !== null ? GALLERY_PHOTOS[selectedIndex] : null;

  const openPhoto = (index: number, layoutId?: string) => {
    setSelectedIndex(index);
    setSelectedLayoutId(layoutId ?? null);
  };

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
    setSelectedLayoutId(null);
  }, []);

  const showPrev = useCallback(() => {
    setSelectedLayoutId(null);
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedLayoutId(null);
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(diff) > 45) {
      if (diff > 0) showPrev();
      else showNext();
    }
    touchStartX.current = null;
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.y > 95 || info.velocity.y > 500) {
      closeLightbox();
    }
  };

  const rowOnePhotos = [...GALLERY_PHOTOS, ...GALLERY_PHOTOS];
  const rowTwoBase = [...GALLERY_PHOTOS].reverse();
  const rowTwoPhotos = [...rowTwoBase, ...rowTwoBase];
  const isPaused =
    !isAutoScrolling || isUserInteracting || selectedIndex !== null || !!shouldReduceMotion;

  return (
    <section id="gallery" className="relative bg-[#160D14] py-20 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ type: 'spring', stiffness: 200, damping: 26 }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-xs font-medium tracking-[0.22em] text-[#D8B47A]">
              A GALLERY OF YOU
            </p>
            <h2 className="mt-3 font-serif text-3xl font-medium tracking-[-0.015em] text-[#FFF7F0] sm:text-5xl">
              Frames I never get tired of.
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
            <p className="max-w-xs text-sm leading-relaxed text-[#FFF7F0]/65">
              Tap or hold any frame to pause—tap to expand cleanly.
            </p>
            {!shouldReduceMotion && (
              <button
                type="button"
                onClick={() => setIsAutoScrolling((v) => !v)}
                aria-label={isAutoScrolling ? 'Pause auto-scrolling reel' : 'Resume auto-scrolling reel'}
                className="liquid-glass inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-medium tracking-[0.14em] text-[#D8B47A] transition-transform active:scale-[0.96] hover:border-[#D8B47A]/60"
              >
                {isAutoScrolling ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span>PAUSE REEL</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" />
                    <span>AUTO SCROLL</span>
                  </>
                )}
              </button>
            )}
          </div>
        </motion.div>
      </div>

      {/* GPU-Accelerated Multi-Row Auto-Scrolling Reels */}
      <div
        className="relative mt-10 space-y-4 overflow-hidden sm:mt-14 sm:space-y-6"
        onMouseEnter={() => setIsUserInteracting(true)}
        onMouseLeave={() => setIsUserInteracting(false)}
        onTouchStart={() => setIsUserInteracting(true)}
        onTouchEnd={() => setIsUserInteracting(false)}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#160D14] to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#160D14] to-transparent sm:w-20"
        />

        {/* Row 1: Right to Left */}
        <div className={`animate-marquee gap-4 px-2 sm:gap-6 ${isPaused ? 'is-paused' : ''}`}>
          {rowOnePhotos.map((photo, idx) => {
            const realIndex = idx % GALLERY_PHOTOS.length;
            return (
              <button
                key={`row1-${photo.id}-${idx}`}
                type="button"
                onClick={() => openPhoto(realIndex)}
                aria-label={`Open photo: ${photo.alt}`}
                className="group relative w-[58vw] shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-[#D8B47A]/20 bg-[#310D20]/35 text-left shadow-[0_14px_40px_rgba(0,0,0,0.45)] transition-colors hover:border-[#D8B47A]/55 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B47A] sm:w-[260px] md:w-[300px]"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading={idx < 5 ? 'eager' : 'lazy'}
                    decoding="async"
                    style={{ objectPosition: photo.objectPosition ?? 'center 25%' }}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#160D14]/90 via-[#160D14]/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5">
                    <span className="text-[10px] font-medium tracking-[0.18em] text-[#D8B47A] sm:text-[11px]">
                      {photo.subtitle}
                    </span>
                    <p className="mt-1 line-clamp-2 font-serif text-sm leading-snug text-[#FFF7F0] sm:text-lg">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Row 2: Left to Right */}
        <div className={`animate-marquee-reverse gap-4 px-2 sm:gap-6 ${isPaused ? 'is-paused' : ''}`}>
          {rowTwoPhotos.map((photo, idx) => {
            const realIndex = GALLERY_PHOTOS.findIndex((p) => p.id === photo.id);
            return (
              <button
                key={`row2-${photo.id}-${idx}`}
                type="button"
                onClick={() => openPhoto(realIndex >= 0 ? realIndex : 0)}
                aria-label={`Open photo: ${photo.alt}`}
                className="group relative w-[58vw] shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-[#D8B47A]/20 bg-[#310D20]/35 text-left shadow-[0_14px_40px_rgba(0,0,0,0.45)] transition-colors hover:border-[#D8B47A]/55 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B47A] sm:w-[260px] md:w-[300px]"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading={idx < 5 ? 'eager' : 'lazy'}
                    decoding="async"
                    style={{ objectPosition: photo.objectPosition ?? 'center 25%' }}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#160D14]/90 via-[#160D14]/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5">
                    <span className="text-[10px] font-medium tracking-[0.18em] text-[#D8B47A] sm:text-[11px]">
                      {photo.subtitle}
                    </span>
                    <p className="mt-1 line-clamp-2 font-serif text-sm leading-snug text-[#FFF7F0] sm:text-lg">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Editorial Masonry Grid with Shared-Element layoutId Morph */}
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <div className="mt-10 columns-2 gap-3.5 space-y-3.5 sm:mt-14 sm:columns-2 sm:gap-5 sm:space-y-5 lg:columns-3 lg:gap-6 lg:space-y-6">
          {GALLERY_PHOTOS.map((photo, index) => {
            const cardLayoutId = `gallery-card-${photo.id}`;
            return (
              <motion.button
                key={photo.id}
                type="button"
                layoutId={shouldReduceMotion ? undefined : cardLayoutId}
                onClick={() => openPhoto(index, cardLayoutId)}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ type: 'spring', stiffness: 210, damping: 24, delay: (index % 3) * 0.05 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                aria-label={`View photo: ${photo.alt}`}
                className="group relative block w-full break-inside-avoid cursor-pointer overflow-hidden rounded-2xl border border-[#D8B47A]/15 bg-[#310D20]/30 text-left shadow-[0_14px_40px_rgba(0,0,0,0.4)] transition-colors duration-300 hover:border-[#D8B47A]/45 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B47A]"
              >
                <div
                  className={`relative w-full overflow-hidden ${
                    photo.orientation === 'landscape' ? 'aspect-[4/3]' : 'aspect-[3/4]'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: photo.objectPosition ?? 'center 25%' }}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#160D14]/90 via-[#160D14]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

                  <span
                    aria-hidden="true"
                    className="liquid-glass absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full text-[#FFF7F0] opacity-0 transition-all duration-300 group-hover:opacity-100 sm:right-3.5 sm:top-3.5 sm:h-9 sm:w-9"
                  >
                    <Expand className="h-4 w-4" />
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-5">
                    <span className="text-[10px] font-medium tracking-[0.16em] text-[#D8B47A] sm:text-[11px] sm:tracking-[0.18em]">
                      {photo.subtitle}
                    </span>
                    <p className="mt-1 line-clamp-2 font-serif text-sm leading-snug text-[#FFF7F0] sm:text-lg">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Physical Shared-Element & Drag-to-Dismiss Lightbox */}
      <AnimatePresence>
        {selectedPhoto && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#160D14]/92 p-4 backdrop-blur-2xl sm:p-8"
          >
            {/* Top bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex w-full max-w-5xl items-center justify-between pb-3 text-xs tracking-[0.2em] text-[#D8B47A]"
            >
              <span className="tabular-nums">
                {selectedIndex + 1} / {GALLERY_PHOTOS.length} — {selectedPhoto.subtitle}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="liquid-glass flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#FFF7F0] transition-transform active:scale-95 hover:border-[#D8B47A]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Image stage with vertical drag-to-dismiss */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-5xl flex-1 items-center justify-center overflow-hidden"
            >
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photograph"
                className="liquid-glass absolute left-2 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#FFF7F0] transition-transform active:scale-95 hover:text-[#D8B47A] sm:left-4"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <motion.img
                key={selectedPhoto.id}
                layoutId={
                  !shouldReduceMotion && selectedLayoutId ? selectedLayoutId : undefined
                }
                drag={shouldReduceMotion ? false : 'y'}
                dragDirectionLock
                dragConstraints={{ top: 0, bottom: 0 }}
                dragElastic={0.35}
                onDragEnd={handleDragEnd}
                src={selectedPhoto.src}
                alt={selectedPhoto.alt}
                initial={{ opacity: 0.4, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.4, scale: 0.96 }}
                transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                className="max-h-[72dvh] max-w-full cursor-grab rounded-xl object-contain shadow-[0_24px_70px_rgba(0,0,0,0.65)] active:cursor-grabbing"
              />

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photograph"
                className="liquid-glass absolute right-2 z-10 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-[#FFF7F0] transition-transform active:scale-95 hover:text-[#D8B47A] sm:right-4"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Caption */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mt-4 max-w-xl text-center"
            >
              <p className="font-serif text-xl text-[#FFF7F0] sm:text-2xl">
                {selectedPhoto.caption}
              </p>
              <p className="mt-1.5 text-xs text-[#E8A9B8]/65 sm:hidden">
                Swipe left/right to browse • Pull down to close
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
