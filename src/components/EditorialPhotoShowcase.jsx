import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
  MapPin,
} from "lucide-react";
import {
  MaskedReveal,
  FadeUp,
  EditorialRule,
  EDITORIAL_EASE,
} from "./MotionPrimitives";

/**
 * Shared minimal NGO editorial layout for field initiatives & partnerships.
 * Preserves full narrative, highlights, banner, carousel, thumbnails, and lightbox.
 */
const EditorialPhotoShowcase = ({
  id,
  band = "paper", // "paper" (#fafaf7) | "muted" (#f2f1ec)
  eyebrow,
  eyebrowIcon: EyebrowIcon,
  title,
  titleItalic,
  location,
  overviewLabel,
  overviewContent,
  highlights = [],
  bannerTitle,
  bannerIcon: BannerIcon,
  bannerContent,
  images = [],
  eventLabel = "Photo",
  thumbCols,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const handlePrev = (e) => {
    e?.stopPropagation();
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  useEffect(() => {
    if (images.length <= 1 || isHovered || lightboxOpen) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [images.length, isHovered, lightboxOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxOpen) return;
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxOpen]);

  const sectionBg = band === "muted" ? "bg-[#f2f1ec]" : "bg-[#fafaf7]";
  const resolvedThumbCols =
    thumbCols ||
    (images.length === 2
      ? "grid-cols-2"
      : images.length === 3
        ? "grid-cols-3"
        : images.length === 4
          ? "grid-cols-4"
          : "grid-cols-3 sm:grid-cols-5");

  return (
    <section
      id={id}
      className={`py-14 md:py-24 ${sectionBg} border-t border-[#dedcd3] text-[#1f2421] relative overflow-hidden scroll-mt-20`}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Editorial Header */}
        <div className="max-w-3xl mb-10 md:mb-14">
          {eyebrow && (
            <FadeUp>
              <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#2d6a4f] font-medium mb-4">
                {EyebrowIcon && <EyebrowIcon size={14} strokeWidth={1.75} />}
                {eyebrow}
              </span>
            </FadeUp>
          )}

          <MaskedReveal
            as="h2"
            className="font-serif-editorial text-3xl md:text-5xl font-medium text-[#1b4332] tracking-[-0.02em] leading-[1.15]"
          >
            {title}{" "}
            {titleItalic && (
              <span className="font-normal text-[#1f2421]">
                {titleItalic}
              </span>
            )}
          </MaskedReveal>

          {location && (
            <FadeUp delay={0.1}>
              <div className="flex items-center gap-2 text-[#535c56] text-xs md:text-sm font-medium mt-4">
                <MapPin size={14} strokeWidth={1.75} className="text-[#2d6a4f] shrink-0" />
                <span>{location}</span>
              </div>
            </FadeUp>
          )}

          <EditorialRule className="bg-[#dedcd3] mt-8" />
        </div>

        {/* Content & Photo Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Narrative & Highlights */}
          <div className="lg:col-span-7 space-y-8">
            {overviewContent && (
              <FadeUp className="border-l-2 border-[#1b4332] pl-6 py-1">
                {overviewLabel && (
                  <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#2d6a4f] mb-2.5">
                    {overviewLabel}
                  </div>
                )}
                <div className="text-[#3a423d] text-base md:text-[17px] leading-[1.8]">
                  {overviewContent}
                </div>
              </FadeUp>
            )}

            {highlights.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#dedcd3]">
                {highlights.map((item, idx) => {
                  const IconComponent = item.icon;
                  return (
                    <FadeUp
                      key={idx}
                      delay={idx * 0.05}
                      className="border-r border-b border-[#dedcd3] p-6 bg-[#fafaf7]/60 hover:bg-white/60 transition-colors duration-300"
                    >
                      {IconComponent && (
                        <IconComponent
                          size={18}
                          strokeWidth={1.75}
                          className="text-[#1b4332] mb-3"
                        />
                      )}
                      <h4 className="font-serif-editorial text-base font-medium text-[#1f2421] mb-1.5 leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-[#535c56] text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </FadeUp>
                  );
                })}
              </div>
            )}

            {bannerContent && (
              <FadeUp
                delay={0.12}
                className="bg-[#1b4332] text-[#fafaf7] p-7 rounded-sm"
              >
                {bannerTitle && (
                  <h4 className="font-serif-editorial text-lg font-medium mb-2 flex items-center gap-2.5">
                    {BannerIcon && (
                      <BannerIcon size={17} strokeWidth={1.75} className="text-[#b7cfc0]" />
                    )}
                    {bannerTitle}
                  </h4>
                )}
                <p className="text-[#dce6df] text-sm md:text-[15px] leading-relaxed">
                  {bannerContent}
                </p>
              </FadeUp>
            )}
          </div>

          {/* Right Documentary Carousel */}
          {images.length > 0 && (
            <div
              className="lg:col-span-5 w-full space-y-3"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <FadeUp delay={0.1}>
                <div className="relative aspect-[4/3] rounded-sm overflow-hidden bg-[#141a17] border border-[#dedcd3] group">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activeIndex}
                      src={images[activeIndex]}
                      alt={`${eventLabel} ${activeIndex + 1}`}
                      initial={{ opacity: 0, scale: 1.03 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className="w-full h-full object-cover cursor-zoom-in"
                      onClick={() => setLightboxOpen(true)}
                    />
                  </AnimatePresence>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/25 pointer-events-none" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="bg-black/55 backdrop-blur-sm text-[#fafaf7] text-[11px] px-2.5 py-1 rounded-sm font-medium tracking-[0.04em]">
                      {eventLabel} • {activeIndex + 1} / {images.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      className="bg-black/55 hover:bg-black/80 transition-colors p-2.5 sm:p-2 rounded-sm text-[#fafaf7] backdrop-blur-sm"
                      title="Expand photo"
                    >
                      <Maximize2 size={15} strokeWidth={1.75} />
                    </button>
                  </div>

                  {images.length > 1 && (
                    <div className="absolute inset-y-0 left-3 right-3 flex items-center justify-between pointer-events-none opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous photo"
                        className="pointer-events-auto w-9 h-9 bg-[#fafaf7]/90 hover:bg-[#fafaf7] text-[#1f2421] rounded-sm flex items-center justify-center transition-colors"
                      >
                        <ChevronLeft size={18} strokeWidth={1.75} />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next photo"
                        className="pointer-events-auto w-9 h-9 bg-[#fafaf7]/90 hover:bg-[#fafaf7] text-[#1f2421] rounded-sm flex items-center justify-center transition-colors"
                      >
                        <ChevronRight size={18} strokeWidth={1.75} />
                      </button>
                    </div>
                  )}
                </div>
              </FadeUp>

              {images.length > 1 && (
                <div className={`grid ${resolvedThumbCols} gap-2`}>
                  {images.map((img, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => setActiveIndex(idx)}
                      className={`relative aspect-[4/3] rounded-sm overflow-hidden border transition-all duration-200 ${
                        activeIndex === idx
                          ? "border-[#1b4332] opacity-100"
                          : "border-[#dedcd3] opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${eventLabel} Thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#0e1411]/95 backdrop-blur-sm z-[999] flex items-center justify-center p-4 md:p-10"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              className="absolute top-6 right-6 z-[1000] bg-white/10 hover:bg-white/20 p-2.5 rounded-sm transition-colors text-[#fafaf7] border border-white/15"
            >
              <X size={20} strokeWidth={1.75} />
            </button>

            {images.length > 1 && (
              <button
                type="button"
                aria-label="Previous photo"
                onClick={handlePrev}
                className="absolute bottom-6 left-6 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:left-8 z-[1000] bg-white/10 hover:bg-white/20 p-3 rounded-sm transition-colors text-[#fafaf7] border border-white/15"
              >
                <ChevronLeft size={24} strokeWidth={1.75} />
              </button>
            )}

            <div className="relative w-full max-w-5xl h-full flex flex-col justify-center items-center pointer-events-none">
              <motion.div
                initial={{ scale: 0.97, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.97, opacity: 0 }}
                className="relative max-h-[75vh] max-w-full flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={images[activeIndex]}
                  alt={`${eventLabel} ${activeIndex + 1}`}
                  className="max-h-[75vh] max-w-full rounded-sm pointer-events-auto border border-white/15 object-contain"
                />
              </motion.div>

              <div className="mt-5 pointer-events-auto text-center">
                <span className="inline-block text-[#fafaf7]/80 text-xs tracking-[0.08em] uppercase">
                  {eventLabel} • {activeIndex + 1} of {images.length}
                </span>
              </div>
            </div>

            {images.length > 1 && (
              <button
                type="button"
                aria-label="Next photo"
                onClick={handleNext}
                className="absolute bottom-6 right-6 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:right-8 z-[1000] bg-white/10 hover:bg-white/20 p-3 rounded-sm transition-colors text-[#fafaf7] border border-white/15"
              >
                <ChevronRight size={24} strokeWidth={1.75} />
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default EditorialPhotoShowcase;
