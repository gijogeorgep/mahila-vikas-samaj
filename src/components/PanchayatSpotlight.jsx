import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Maximize2,
  X,
} from "lucide-react";
import {
  MaskedReveal,
  FadeUp,
  EditorialRule,
  EDITORIAL_EASE,
} from "./MotionPrimitives";

import thodupuzhaImg from "../assets/photos/Thodupuzha block.jpeg";
import kuravilangadImg from "../assets/photos/Kuravilangad.jpeg";
import manarcaduImg from "../assets/photos/manarcadu.jpeg";
import muvattupuzhaImg from "../assets/photos/Muvattupuzha Block.jpeg";
import parathoduImg from "../assets/photos/Parathodu VEO.jpeg";

const AUTO_PLAY_MS = 6000;

const panchayatSlides = [
  {
    id: "parathodu",
    name: "Parathodu VEO",
    label: "Village Extension Office",
    image: parathoduImg,
    portrait: false,
  },
  {
    id: "thodupuzha",
    name: "Thodupuzha Block",
    label: "Block Panchayat",
    image: thodupuzhaImg,
    portrait: false,
  },
  {
    id: "kuravilangad",
    name: "Kuravilangad",
    label: "Grama Panchayat",
    image: kuravilangadImg,
    portrait: false,
  },
  {
    id: "manarcadu",
    name: "Manarcadu",
    label: "Grama Panchayat",
    image: manarcaduImg,
    portrait: true,
  },
  {
    id: "muvattupuzha",
    name: "Muvattupuzha Block",
    label: "Block Panchayat",
    image: muvattupuzhaImg,
    portrait: false,
  },
];

const PanchayatSpotlight = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const total = panchayatSlides.length;
  const active = panchayatSlides[activeIndex];

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused || lightboxOpen) return;
    const timer = setInterval(goNext, AUTO_PLAY_MS);
    return () => clearInterval(timer);
  }, [isPaused, lightboxOpen, activeIndex, goNext]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxOpen, goNext, goPrev]);

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div
      id="where-dreams-opened"
      className="scroll-mt-24 pt-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Editorial Section Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <FadeUp>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#2d6a4f] font-medium mb-4">
              <MapPin size={13} strokeWidth={2} />
              Panchayat Outreach
            </span>
          </FadeUp>

          <MaskedReveal
            as="h3"
            className="font-serif-editorial text-3xl md:text-5xl font-medium text-[#1b4332] tracking-[-0.02em] leading-[1.12]"
          >
            Where Dreams Opened Their Doors
          </MaskedReveal>
        </div>

        <FadeUp delay={0.1} className="flex items-center gap-4 shrink-0">
          <span className="text-xs tracking-[0.18em] text-[#535c56] font-medium tabular-nums">
            <span className="text-[#1b4332] font-semibold">
              {pad(activeIndex + 1)}
            </span>{" "}
            / {pad(total)}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous panchayat photo"
              className="w-10 h-10 rounded-full border border-[#dedcd3] bg-[#fafaf7] text-[#1b4332] hover:bg-[#1b4332] hover:text-[#fafaf7] hover:border-[#1b4332] transition-colors duration-300 flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft size={18} strokeWidth={1.75} />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next panchayat photo"
              className="w-10 h-10 rounded-full border border-[#dedcd3] bg-[#fafaf7] text-[#1b4332] hover:bg-[#1b4332] hover:text-[#fafaf7] hover:border-[#1b4332] transition-colors duration-300 flex items-center justify-center cursor-pointer"
            >
              <ChevronRight size={18} strokeWidth={1.75} />
            </button>
          </div>
        </FadeUp>
      </div>

      <EditorialRule className="bg-[#dedcd3] mb-8" />

      {/* Featured Spotlight Stage */}
      <FadeUp delay={0.1}>
        <div
          className="relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-sm overflow-hidden border border-[#dedcd3] bg-[#141a17] group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1b4332]"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") goNext();
            if (e.key === "ArrowLeft") goPrev();
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
              className="absolute inset-0 cursor-zoom-in"
              onClick={() => setLightboxOpen(true)}
            >
              {active.portrait && (
                <img
                  src={active.image}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-45"
                />
              )}
              <motion.img
                src={active.image}
                alt={`${active.name} — ${active.label}`}
                initial={{ scale: 1.04 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.1, ease: EDITORIAL_EASE }}
                className={`relative z-10 w-full h-full ${
                  active.portrait ? "object-contain p-3 sm:p-5" : "object-cover object-center"
                }`}
              />
            </motion.div>
          </AnimatePresence>

          {/* Subtle editorial bottom scrim */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0f1713]/85 via-[#0f1713]/35 to-transparent z-20" />

          {/* Active Caption Overlay */}
          <div className="absolute inset-x-0 bottom-0 z-30 p-5 sm:p-8 flex items-end justify-between gap-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
              >
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#b7cfc0] font-medium mb-1">
                  {active.label}
                </p>
                <h4 className="font-serif-editorial text-2xl sm:text-3xl md:text-4xl font-medium text-[#fafaf7] leading-tight">
                  {active.name}
                </h4>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`View ${active.name} photo full screen`}
              className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm text-[#fafaf7] border border-white/25 hover:bg-white/25 transition-colors flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Maximize2 size={16} strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </FadeUp>

      {/* Interactive Panchayat Selector Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mt-5">
        {panchayatSlides.map((slide, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={`group/tab relative text-left rounded-sm border overflow-hidden transition-all duration-300 cursor-pointer ${
                isActive
                  ? "border-[#1b4332] bg-[#1b4332] text-[#fafaf7] shadow-sm"
                  : "border-[#dedcd3] bg-[#f2f1ec] text-[#1f2421] hover:border-[#2d6a4f]/60"
              }`}
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141a17]">
                <img
                  src={slide.image}
                  alt={slide.name}
                  className={`w-full h-full object-cover transition-all duration-500 ${
                    slide.portrait ? "object-top" : "object-center"
                  } ${
                    isActive
                      ? "opacity-100 scale-[1.03]"
                      : "opacity-75 group-hover/tab:opacity-100 group-hover/tab:scale-[1.03]"
                  }`}
                />
              </div>

              {/* Progress bar on active tab */}
              {isActive && (
                <div className="h-[2px] w-full bg-white/20 overflow-hidden">
                  <motion.div
                    key={`${slide.id}-${isPaused ? "paused" : "run"}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: isPaused || lightboxOpen ? 0 : 1 }}
                    transition={{
                      duration: AUTO_PLAY_MS / 1000,
                      ease: "linear",
                    }}
                    style={{ transformOrigin: "left center" }}
                    className="h-full w-full bg-[#b7cfc0]"
                  />
                </div>
              )}

              {/* Label */}
              <div className="px-3 py-2.5">
                <span
                  className={`text-[10px] tracking-[0.14em] uppercase block mb-0.5 tabular-nums ${
                    isActive ? "text-[#9ec0ab]" : "text-[#535c56]"
                  }`}
                >
                  {pad(index + 1)}
                </span>
                <p
                  className={`font-serif-editorial text-sm sm:text-[15px] leading-snug truncate ${
                    isActive ? "text-[#fafaf7] font-medium" : "text-[#1f2421]"
                  }`}
                >
                  {slide.name}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[80] bg-[#0f1713]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxOpen(false)}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-colors flex items-center justify-center cursor-pointer"
            >
              <X size={20} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous photo"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-colors flex items-center justify-center cursor-pointer z-10"
            >
              <ChevronLeft size={22} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next photo"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 text-white border border-white/20 hover:bg-white/20 transition-colors flex items-center justify-center cursor-pointer z-10"
            >
              <ChevronRight size={22} />
            </button>

            <motion.div
              key={active.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="max-w-5xl w-full flex flex-col items-center gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={active.image}
                alt={`${active.name} — ${active.label}`}
                className="max-h-[78vh] w-auto max-w-full rounded-sm object-contain shadow-2xl"
              />
              <div className="text-center">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#b7cfc0]">
                  {pad(activeIndex + 1)} / {pad(total)} · {active.label}
                </p>
                <p className="font-serif-editorial text-2xl text-[#fafaf7] mt-1">
                  {active.name}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PanchayatSpotlight;
