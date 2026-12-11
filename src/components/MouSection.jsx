import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Handshake,
  GraduationCap,
  Compass,
  Users,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
} from "lucide-react";
import {
  MaskedReveal,
  FadeUp,
  EditorialRule,
  CurtainImage,
} from "./MotionPrimitives";

import mou1 from "../assets/Mou/mou1.jpeg";
import mou2 from "../assets/Mou/mou2.jpeg";
import mou3 from "../assets/Mou/mou3.jpeg";

const mouImages = [
  {
    src: mou1,
    title: "MoU Signing Ceremony",
    subtitle: "Mahila Vikas Samaj & Bharata Mata School of Social Work",
  },
  {
    src: mou2,
    title: "Document Exchange",
    subtitle: "Strengthening Fieldwork Collaboration for MSW Students",
  },
  {
    src: mou3,
    title: "Collaborative Leadership",
    subtitle: "Facilitating Grassroots Experiential Learning",
  },
];

const mouPillars = [
  {
    icon: Compass,
    title: "Grassroots Field Exposure",
    desc: "Provides structured exposure in Grama Panchayats and Local Self-Government Institutions to bridge academic learning with practical fieldwork.",
  },
  {
    icon: Users,
    title: "Community & Livelihoods",
    desc: "Engages students directly in beneficiary identification, community outreach, and sustainable livelihood initiatives for empowered grassroots growth.",
  },
  {
    icon: GraduationCap,
    title: "Outcome-Oriented Education",
    desc: "Nurturing socially committed social work professionals through hands-on experiential learning and meaningful community impact.",
  },
];

const MouSection = () => {
  const [selectedImgIndex, setSelectedImgIndex] = useState(null);

  const openLightbox = (index) => setSelectedImgIndex(index);
  const closeLightbox = () => setSelectedImgIndex(null);

  const handlePrev = (e) => {
    e?.stopPropagation();
    setSelectedImgIndex((prev) => (prev - 1 + mouImages.length) % mouImages.length);
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    setSelectedImgIndex((prev) => (prev + 1) % mouImages.length);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedImgIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImgIndex]);

  return (
    <section
      className="py-14 md:py-24 bg-[#fafaf7] border-t border-[#dedcd3] text-[#1f2421] relative overflow-hidden scroll-mt-20"
      id="mou"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mb-14">
          <FadeUp>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#2d6a4f] font-medium mb-4">
              <Handshake size={14} strokeWidth={1.75} />
              Strategic Academic Partnership
            </span>
          </FadeUp>
          <MaskedReveal
            as="h2"
            className="font-serif-editorial text-3xl md:text-5xl font-medium text-[#1b4332] tracking-[-0.02em] leading-[1.15]"
          >
            Mahila Vikas Samaj Signs MoU with{" "}
            <span className="font-normal text-[#1f2421]">
              Bharata Mata School of Social Work
            </span>
          </MaskedReveal>
          <EditorialRule className="bg-[#dedcd3] my-6" />
          <FadeUp delay={0.1}>
            <p className="text-base md:text-[17px] text-[#3a423d] leading-[1.8]">
              Mahila Vikas Samaj, Tripunithura, has signed a Memorandum of
              Understanding (MoU) with the Department of Social Work, Bharata
              Mata School of Social Work, Thrikkakara, to facilitate Concurrent
              Fieldwork for MSW students.
            </p>
          </FadeUp>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[#dedcd3] mb-14">
          {mouPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <FadeUp
                key={idx}
                delay={idx * 0.06}
                className="border-r border-b border-[#dedcd3] p-7 bg-[#fafaf7] hover:bg-[#f2f1ec]/60 transition-colors duration-300"
              >
                <Icon size={20} strokeWidth={1.75} className="text-[#1b4332] mb-4" />
                <h3 className="font-serif-editorial text-xl font-medium text-[#1f2421] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#535c56] leading-relaxed">
                  {pillar.desc}
                </p>
              </FadeUp>
            );
          })}
        </div>

        {/* 3 Images Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {mouImages.map((img, idx) => (
            <figure
              key={idx}
              onClick={() => openLightbox(idx)}
              className="group cursor-pointer"
            >
              <div className="relative">
                <CurtainImage
                  src={img.src}
                  alt={img.title}
                  delay={idx * 0.08}
                  aspectClass="aspect-[4/3]"
                  className="rounded-sm border border-[#dedcd3] bg-[#f2f1ec]"
                />
                <div className="absolute top-3 left-3 bg-black/55 backdrop-blur-sm text-[#fafaf7] text-[10px] uppercase tracking-[0.12em] font-medium px-2.5 py-1 rounded-sm">
                  MoU Image {idx + 1}
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#fafaf7]/95 text-[#1f2421] p-2.5 rounded-sm">
                    <Maximize2 size={16} strokeWidth={1.75} />
                  </span>
                </div>
              </div>

              <figcaption className="mt-4 pt-3 border-t border-[#dedcd3]">
                <h4 className="font-serif-editorial text-lg font-medium text-[#1f2421] group-hover:text-[#1b4332] transition-colors">
                  {img.title}
                </h4>
                <p className="text-xs text-[#535c56] mt-1">{img.subtitle}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Footer Note / Partnership Mission */}
        <FadeUp
          delay={0.12}
          className="mt-14 bg-[#1b4332] text-[#fafaf7] p-7 md:p-10 rounded-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-3xl">
            <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#b7cfc0] flex items-center gap-2">
              <CheckCircle2 size={14} strokeWidth={1.75} />
              Shared Vision for Community Impact
            </span>
            <p className="text-sm md:text-base text-[#dce6df] leading-relaxed">
              Mahila Vikas Samaj looks forward to working closely with Bharata
              Mata School of Social Work in nurturing socially committed
              professionals and creating meaningful community impact through
              collaborative field practice.
            </p>
          </div>

          <a
            href="#orientation"
            className="shrink-0 bg-[#fafaf7] text-[#1f2421] hover:bg-[#f2f1ec] px-5 py-2.5 rounded-sm font-medium text-xs uppercase tracking-[0.1em] transition-colors"
          >
            View Orientation Details
          </a>
        </FadeUp>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImgIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#0e1411]/95 backdrop-blur-sm z-[9999] flex items-center justify-center p-4 md:p-10"
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-[10000] bg-white/10 hover:bg-white/20 p-2.5 rounded-sm transition-colors text-[#fafaf7] border border-white/15"
              aria-label="Close image modal"
            >
              <X size={20} strokeWidth={1.75} />
            </button>

            <button
              type="button"
              onClick={handlePrev}
              className="absolute bottom-6 left-6 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:left-8 z-[10000] bg-white/10 hover:bg-white/20 p-3 rounded-sm transition-colors text-[#fafaf7] border border-white/15"
              aria-label="Previous image"
            >
              <ChevronLeft size={24} strokeWidth={1.75} />
            </button>

            <div className="relative max-w-5xl w-full flex flex-col items-center justify-center pointer-events-none">
              <motion.div
                initial={{ scale: 0.97, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.97, opacity: 0 }}
                className="relative max-h-[75vh] flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={mouImages[selectedImgIndex].src}
                  alt={mouImages[selectedImgIndex].title}
                  className="max-h-[75vh] max-w-full rounded-sm pointer-events-auto border border-white/15 object-contain"
                />
              </motion.div>

              <div className="mt-5 text-center pointer-events-auto max-w-xl px-4">
                <h4 className="font-serif-editorial text-[#fafaf7] font-medium text-lg md:text-xl mb-1">
                  {mouImages[selectedImgIndex].title}
                </h4>
                <p className="text-[#c8d8ce] text-xs md:text-sm">
                  {mouImages[selectedImgIndex].subtitle}
                </p>
                <span className="inline-block mt-3 text-[#fafaf7]/70 text-xs tracking-[0.08em] uppercase">
                  {selectedImgIndex + 1} of {mouImages.length}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="absolute bottom-6 right-6 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:right-8 z-[10000] bg-white/10 hover:bg-white/20 p-3 rounded-sm transition-colors text-[#fafaf7] border border-white/15"
              aria-label="Next image"
            >
              <ChevronRight size={24} strokeWidth={1.75} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default MouSection;
