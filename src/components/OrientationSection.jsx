import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
  Users,
  Compass,
  Sparkles,
  GraduationCap,
} from "lucide-react";
import {
  MaskedReveal,
  FadeUp,
  EditorialRule,
  EDITORIAL_EASE,
} from "./MotionPrimitives";

import orientation1 from "../assets/orientation/orientation1.jpeg";
import orientation2 from "../assets/orientation/orientation2.jpeg";
import orientation3 from "../assets/orientation/orientation3.jpeg";
import orientation4 from "../assets/orientation/orientation4.jpeg";
import orientation5 from "../assets/orientation/orientation5.jpeg";
import orientation6 from "../assets/orientation/orientation6.jpeg";

const images = [
  orientation1,
  orientation2,
  orientation3,
  orientation4,
  orientation5,
  orientation6,
];

const OrientationSection = () => {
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
    if (isHovered || lightboxOpen) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isHovered, lightboxOpen]);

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

  return (
    <section
      className="py-14 md:py-24 bg-[#f2f1ec] border-t border-[#dedcd3] text-[#1f2421] relative overflow-hidden scroll-mt-20"
      id="orientation"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <FadeUp>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#2d6a4f] font-medium mb-4">
              <GraduationCap size={14} strokeWidth={1.75} />
              Field Education Partnership
            </span>
          </FadeUp>
          <MaskedReveal
            as="h2"
            className="font-serif-editorial text-3xl md:text-5xl font-medium text-[#1b4332] tracking-[-0.02em] leading-[1.15]"
          >
            Building the Next Generation of{" "}
            <span className="font-normal text-[#1f2421]">
              Community-Centred Social Workers
            </span>
          </MaskedReveal>
          <EditorialRule className="bg-[#dedcd3] mt-8" />
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Text / Info Area */}
          <div className="lg:col-span-7 space-y-8">
            <FadeUp className="border-l-2 border-[#1b4332] pl-6 py-1">
              <p className="text-base md:text-lg text-[#3a423d] leading-[1.8]">
                Mahila Vikas Samaj successfully conducted a Concurrent Fieldwork
                Orientation Programme for the students of Bharata Mata School of
                Social Work, Thrikkakara, marking the commencement of a
                collaborative field education initiative under the recently
                signed Memorandum of Understanding (MoU).
              </p>
            </FadeUp>

            <div className="grid sm:grid-cols-2 border-t border-l border-[#dedcd3]">
              <FadeUp className="border-r border-b border-[#dedcd3] p-6 bg-[#fafaf7]/60">
                <Compass size={18} strokeWidth={1.75} className="text-[#1b4332] mb-3" />
                <h4 className="font-serif-editorial text-lg font-medium text-[#1f2421] mb-2">
                  Governance &amp; Systems
                </h4>
                <p className="text-[#535c56] text-sm leading-relaxed">
                  Introduced students to the Panchayati Raj System, LSGIs, and
                  the practical role of social workers in community engagement.
                </p>
              </FadeUp>

              <FadeUp delay={0.06} className="border-r border-b border-[#dedcd3] p-6 bg-[#fafaf7]/60">
                <Users size={18} strokeWidth={1.75} className="text-[#1b4332] mb-3" />
                <h4 className="font-serif-editorial text-lg font-medium text-[#1f2421] mb-2">
                  Women Entrepreneurship
                </h4>
                <p className="text-[#535c56] text-sm leading-relaxed">
                  Engaging with the Women Entrepreneurship Initiative,
                  connecting women with livelihood support through Panchayat
                  partnership.
                </p>
              </FadeUp>

              <FadeUp delay={0.1} className="border-r border-b border-[#dedcd3] p-6 bg-[#fafaf7]/60 sm:col-span-2">
                <div className="flex items-start gap-4">
                  <Sparkles size={18} strokeWidth={1.75} className="text-[#1b4332] shrink-0 mt-1" />
                  <div>
                    <h4 className="font-serif-editorial text-lg font-medium text-[#1f2421] mb-2">
                      Project-Based Fieldwork Model
                    </h4>
                    <p className="text-[#535c56] text-sm leading-relaxed">
                      Rather than limiting fieldwork to observation and
                      documentation, the model encourages students to actively
                      participate in beneficiary identification, community
                      engagement, Panchayat coordination, and livelihood-focused
                      interventions.
                    </p>
                  </div>
                </div>
              </FadeUp>
            </div>

            <FadeUp className="text-[#3a423d] leading-[1.8] text-[15px] md:text-base">
              The interactive orientation included discussions, practical
              examples, and case-based learning, providing students with
              valuable insights into grassroots social work practice.
            </FadeUp>

            <FadeUp className="bg-[#fafaf7] border border-[#dedcd3] rounded-sm p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-[11px] uppercase font-medium tracking-[0.16em] text-[#2d6a4f] block mb-1.5">
                  Session Facilitators
                </span>
                <span className="text-[#1f2421] text-sm leading-relaxed">
                  <strong>Adithya R. Nair</strong> (Associate Project
                  Coordinator) &amp; <strong>Akshay Sunil</strong> (Internship
                  Coordinator)
                </span>
              </div>
              <div className="text-xs text-[#535c56] font-medium flex items-center gap-2 self-start sm:self-center shrink-0">
                <span className="w-2 h-2 bg-[#2d6a4f] rounded-full" />
                Active Mentorship
              </div>
            </FadeUp>

            <FadeUp className="text-[#3a423d] leading-[1.8] text-[15px] md:text-base">
              Mahila Vikas Samaj extends its sincere gratitude to the
              management, faculty, and students of Bharata Mata School of Social
              Work for their enthusiastic participation and collaboration. We
              look forward to mentoring the students throughout their concurrent
              fieldwork journey and working together to strengthen women
              entrepreneurship, sustainable livelihoods, and community
              development.
            </FadeUp>
          </div>

          {/* Right Slideshow Area */}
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
                    alt={`Orientation slide ${activeIndex + 1}`}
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
                    Orientation Gallery • {activeIndex + 1} / {images.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="bg-black/55 hover:bg-black/80 transition-colors p-2.5 sm:p-2 rounded-sm text-[#fafaf7] backdrop-blur-sm"
                    title="Expand image"
                  >
                    <Maximize2 size={15} strokeWidth={1.75} />
                  </button>
                </div>

                <div className="absolute inset-y-0 left-3 right-3 flex items-center justify-between pointer-events-none opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    type="button"
                    aria-label="Previous slide"
                    onClick={handlePrev}
                    className="pointer-events-auto w-9 h-9 bg-[#fafaf7]/90 hover:bg-[#fafaf7] text-[#1f2421] rounded-sm flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft size={18} strokeWidth={1.75} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next slide"
                    onClick={handleNext}
                    className="pointer-events-auto w-9 h-9 bg-[#fafaf7]/90 hover:bg-[#fafaf7] text-[#1f2421] rounded-sm flex items-center justify-center transition-colors"
                  >
                    <ChevronRight size={18} strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </FadeUp>

            <div className="flex justify-center items-center gap-2 py-2">
              {images.map((_, index) => (
                <button
                  type="button"
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`h-1 transition-all duration-300 ${
                    activeIndex === index
                      ? "w-8 bg-[#1b4332]"
                      : "w-3 bg-[#c8c6bd] hover:bg-[#8c8a80]"
                  }`}
                  title={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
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

            <button
              type="button"
              aria-label="Previous image"
              onClick={handlePrev}
              className="absolute bottom-6 left-6 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:left-8 z-[1000] bg-white/10 hover:bg-white/20 p-3 rounded-sm transition-colors text-[#fafaf7] border border-white/15"
            >
              <ChevronLeft size={24} strokeWidth={1.75} />
            </button>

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
                  alt={`Orientation expanded slide ${activeIndex + 1}`}
                  className="max-h-[75vh] max-w-full rounded-sm pointer-events-auto border border-white/15 object-contain"
                />
              </motion.div>

              <div className="mt-5 pointer-events-auto text-center">
                <span className="inline-block text-[#fafaf7]/75 text-xs tracking-[0.08em] uppercase">
                  Image {activeIndex + 1} of {images.length}
                </span>
              </div>
            </div>

            <button
              type="button"
              aria-label="Next image"
              onClick={handleNext}
              className="absolute bottom-6 right-6 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:right-8 z-[1000] bg-white/10 hover:bg-white/20 p-3 rounded-sm transition-colors text-[#fafaf7] border border-white/15"
            >
              <ChevronRight size={24} strokeWidth={1.75} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default OrientationSection;
