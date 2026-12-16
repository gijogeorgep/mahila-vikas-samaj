import React, { useState, useEffect } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  MapPin,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  MaskedReveal,
  FadeUp,
  EditorialRule,
  CurtainImage,
  EDITORIAL_EASE,
} from "./MotionPrimitives";

import img1 from "../assets/inaguration/Inauguration photos/LMX03412.jpg.jpeg";
import img2 from "../assets/inaguration/Inauguration photos/LMX03440.jpg.jpeg";
import img3 from "../assets/inaguration/Inauguration photos/LMX03506.jpg.jpeg";
import img4 from "../assets/inaguration/Inauguration photos/LMX03514.jpg.jpeg";
import img5 from "../assets/inaguration/Inauguration photos/LMX03528 copy.jpg.jpeg";
import img6 from "../assets/inaguration/Inauguration photos/LMX03573.jpg.jpeg";
import img7 from "../assets/inaguration/Inauguration photos/LMX03581.jpg.jpeg";

const inaugurationImages = [
  {
    src: img1,
    alt: "Inauguration of women's group enterprise projects at Thalayolaparambu Grama Panchayat 1",
  },
  {
    src: img2,
    alt: "Inauguration of women's group enterprise projects at Thalayolaparambu Grama Panchayat 2",
  },
  {
    src: img3,
    alt: "Inauguration of women's group enterprise projects at Thalayolaparambu Grama Panchayat 3",
  },
  {
    src: img4,
    alt: "Inauguration of women's group enterprise projects at Thalayolaparambu Grama Panchayat 4",
  },
  {
    src: img5,
    alt: "Inauguration of women's group enterprise projects at Thalayolaparambu Grama Panchayat 5",
  },
  {
    src: img6,
    alt: "Inauguration of women's group enterprise projects at Thalayolaparambu Grama Panchayat 6",
  },
  {
    src: img7,
    alt: "Inauguration of women's group enterprise projects at Thalayolaparambu Grama Panchayat 7",
  },
];

const gridSpanClasses = [
  "lg:col-span-6",
  "lg:col-span-6",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-6",
  "lg:col-span-6",
];

const aspectClasses = [
  "aspect-[16/10]",
  "aspect-[16/10]",
  "aspect-[4/3]",
  "aspect-[4/3]",
  "aspect-[4/3]",
  "aspect-[16/10]",
  "aspect-[16/10]",
];

const InaugurationSection = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const handlePrev = (e) => {
    e?.stopPropagation();
    setSelectedIndex(
      (prev) => (prev - 1 + inaugurationImages.length) % inaugurationImages.length
    );
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    setSelectedIndex((prev) => (prev + 1) % inaugurationImages.length);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  return (
    <section
      id="inauguration-2026-27"
      className="py-14 md:py-24 bg-[#f2f1ec] border-t border-[#dedcd3] text-[#1f2421] relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Editorial Header */}
        <div className="max-w-4xl mb-12 md:mb-14">
          <FadeUp>
            <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-[#2d6a4f] font-medium mb-4">
              <Sparkles size={14} strokeWidth={1.75} />
              Financial Year 2026–27 Kick-Start
            </span>
          </FadeUp>

          <MaskedReveal
            as="h2"
            className="font-serif-editorial text-3xl md:text-5xl font-medium text-[#1b4332] tracking-[-0.02em] leading-[1.15]"
          >
            2026–27 | The Beginning of Another Year of Grassroots Engagement
          </MaskedReveal>

          <FadeUp delay={0.08}>
            <div className="flex items-center gap-2 text-[#535c56] text-xs md:text-sm font-medium mt-4">
              <MapPin
                size={14}
                strokeWidth={1.75}
                className="text-[#2d6a4f] shrink-0"
              />
              <span>Thalayolaparambu Grama Panchayat</span>
            </div>
          </FadeUp>

          <EditorialRule className="bg-[#dedcd3] my-7" />

          {/* Editorial Narrative */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <FadeUp
              delay={0.1}
              className="lg:col-span-7 border-l-2 border-[#1b4332] pl-6 py-1 space-y-4 text-[#3a423d] text-base md:text-[17px] leading-[1.8]"
            >
              <p>
                A glimpse of the inauguration of the women&apos;s group
                enterprise projects at Thalayolaparambu Grama Panchayat —
                marking the kick-start of the 2026–27 financial year.
              </p>
              <p>
                As a facilitating agency, Mahila Vikas Samaj looks forward to
                supporting the Panchayat through beneficiary coordination,
                institutional facilitation and the process of establishing
                sustainable group enterprises.
              </p>
            </FadeUp>

            <FadeUp
              delay={0.16}
              className="lg:col-span-5 bg-[#fafaf7] border border-[#dedcd3] p-6 md:p-7 space-y-3"
            >
              <p className="text-[#3a423d] text-sm md:text-base leading-[1.75]">
                This is just the beginning. More projects, more inaugurations
                and many more opportunities for women-led enterprises are
                ahead.
              </p>
              <p className="font-serif-editorial text-lg md:text-xl font-medium text-[#1b4332] pt-1">
                The journey for 2026–27 begins here. Much more to come.
              </p>
            </FadeUp>
          </div>
        </div>

        {/* 7-Photo Editorial Grid (2 + 3 + 2) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 md:gap-6">
          {inaugurationImages.map((img, index) => (
            <figure
              key={index}
              onClick={() => setSelectedIndex(index)}
              className={`group relative cursor-pointer sm:col-span-1 ${gridSpanClasses[index]}`}
            >
              <div className="relative overflow-hidden rounded-sm border border-[#dedcd3] bg-[#fafaf7]">
                <CurtainImage
                  src={img.src}
                  alt={img.alt}
                  delay={index * 0.06}
                  aspectClass={aspectClasses[index]}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center pointer-events-none">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#fafaf7]/95 text-[#1f2421] p-2.5 rounded-sm">
                    <Maximize2 size={16} strokeWidth={1.75} />
                  </span>
                </div>
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between text-[11px] font-medium text-[#535c56] tracking-[0.14em] uppercase">
                <span>Thalayolaparambu Inauguration</span>
                <span>{String(index + 1).padStart(2, "0")}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 bg-[#0e1411]/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedIndex(null)}
          >
            <button
              type="button"
              aria-label="Close image modal"
              onClick={() => setSelectedIndex(null)}
              className="absolute top-6 right-6 p-2.5 bg-white/10 hover:bg-white/20 text-[#fafaf7] rounded-sm border border-white/15 transition-colors z-10"
            >
              <X size={20} strokeWidth={1.75} />
            </button>

            <button
              type="button"
              aria-label="Previous image"
              onClick={handlePrev}
              className="absolute bottom-6 left-6 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:left-8 p-3 bg-white/10 hover:bg-white/20 text-[#fafaf7] rounded-sm border border-white/15 transition-colors z-10"
            >
              <ChevronLeft size={26} strokeWidth={1.75} />
            </button>

            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="max-w-5xl max-h-[85vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={inaugurationImages[selectedIndex].src}
                alt={inaugurationImages[selectedIndex].alt}
                className="max-h-[78vh] w-auto object-contain rounded-sm border border-white/15"
              />
              <p className="mt-4 text-xs uppercase tracking-[0.18em] text-[#b7cfc0]">
                Thalayolaparambu Grama Panchayat • {selectedIndex + 1} /{" "}
                {inaugurationImages.length}
              </p>
            </motion.div>

            <button
              type="button"
              aria-label="Next image"
              onClick={handleNext}
              className="absolute bottom-6 right-6 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:right-8 p-3 bg-white/10 hover:bg-white/20 text-[#fafaf7] rounded-sm border border-white/15 transition-colors z-10"
            >
              <ChevronRight size={26} strokeWidth={1.75} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default InaugurationSection;
