import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Maximize2, ArrowRight } from "lucide-react";
import { MaskedReveal, FadeUp, EditorialRule } from "./MotionPrimitives";

import img1 from "../assets/img1.jpeg";
import img2 from "../assets/img2.jpeg";
import img3 from "../assets/img3.jpeg";
import img4 from "../assets/img4.jpeg";
import img5 from "../assets/img5.jpeg";
import img6 from "../assets/img6.jpeg";
import img7 from "../assets/img7.jpeg";
import img8 from "../assets/img8.jpeg";
import img9 from "../assets/img9.jpeg";
import img10 from "../assets/img10.jpeg";
import img11 from "../assets/img11.jpeg";
import img22 from "../assets/img22.jpeg";
import img12 from "../assets/img12.jpeg";
import img13 from "../assets/img13.jpeg";
import img14 from "../assets/img14.jpeg";
import img15 from "../assets/img15.jpeg";
import img16 from "../assets/img16.jpeg";
import img17 from "../assets/img17.jpeg";
import img18 from "../assets/img18.jpeg";
import img19 from "../assets/img19.jpeg";
import img20 from "../assets/img20.jpeg";
import img21 from "../assets/img21.jpeg";
import img23 from "../assets/img23.jpeg";
import img24 from "../assets/img24.jpeg";
import img25 from "../assets/img25.jpeg";
import img26 from "../assets/img26.jpeg";
import img27 from "../assets/img27.jpeg";
import img28 from "../assets/img28.jpeg";
import img29 from "../assets/img29.jpeg";
import img30 from "../assets/img30.jpeg";
import img31 from "../assets/img31.jpeg";
import img33 from "../assets/img33.jpeg";
import img34 from "../assets/img34.jpeg";
import img35 from "../assets/img35.jpeg";
import img36 from "../assets/img36.jpeg";
import img37 from "../assets/img37.jpeg";
import img38 from "../assets/img38.jpeg";
import img39 from "../assets/img39.jpeg";

import ads1 from "../assets/ads_meeting/ads_meeting1.jpeg";
import ads2 from "../assets/ads_meeting/ads_meeting2.jpeg";
import ads3 from "../assets/ads_meeting/ads_meeting3.jpeg";
import ads4 from "../assets/ads_meeting/ads_meeting4.jpeg";

import nirmala1 from "../assets/nirmala/Nirmala1.jpeg";
import nirmala2 from "../assets/nirmala/Nirmala2.jpeg";
import nirmala3 from "../assets/nirmala/Nirmala3.jpeg";

const images = [
  img38,
  img39,
  nirmala1,
  nirmala2,
  nirmala3,
  ads1,
  ads2,
  ads3,
  ads4,
  img1,
  img2,
  img3,
  img4,
  img5,
  img6,
  img7,
  img8,
  img9,
  img10,
  img11,
  img22,
  img12,
  img13,
  img14,
  img15,
  img16,
  img17,
  img18,
  img19,
  img20,
  img21,
  img23,
  img24,
  img25,
  img26,
  img27,
  img28,
  img34,
  img35,
  img36,
  img37,
];

const internshipImages = [img29, img30, img31, img33];

const Gallery = ({ preview = false }) => {
  const [selectedIdx, setSelectedIdx] = useState(null);

  const displayImages = preview ? images.slice(0, 8) : images;
  const allImages = preview ? displayImages : [...images, ...internshipImages];

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIdx === null) return;
      if (e.key === "Escape") setSelectedIdx(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIdx]);

  const handleNext = (e) => {
    e?.stopPropagation();
    setSelectedIdx((prev) => (prev + 1) % allImages.length);
  };

  const handlePrev = (e) => {
    e?.stopPropagation();
    setSelectedIdx((prev) => (prev - 1 + allImages.length) % allImages.length);
  };

  return (
    <section className="relative py-14 md:py-24 overflow-hidden bg-[#f2f1ec] border-t border-[#dedcd3] text-[#1f2421]">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="max-w-3xl mb-14">
          <FadeUp>
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#2d6a4f] font-medium block mb-4">
              Photo Archive
            </span>
          </FadeUp>
          <MaskedReveal
            as="h2"
            className="font-serif-editorial text-4xl md:text-5xl font-medium text-[#1b4332] tracking-[-0.02em] leading-[1.15]"
          >
            Our Visual Journey
          </MaskedReveal>
          <EditorialRule className="bg-[#dedcd3] my-6" />
          <FadeUp delay={0.1}>
            <p className="text-[#3a423d] max-w-2xl text-base md:text-lg leading-[1.8]">
              Capturing the essence of empowerment and change. A glimpse into
              the lives and initiatives transforming communities across Kerala.
            </p>
          </FadeUp>
        </div>

        {/* Masonry Gallery Grid */}
        <div className="columns-2 md:columns-3 lg:columns-4 gap-3 sm:gap-4 space-y-3 sm:space-y-4">
          {displayImages.map((img, index) => (
            <FadeUp
              key={index}
              delay={(index % 4) * 0.05}
              className="relative group cursor-pointer break-inside-avoid rounded-sm overflow-hidden border border-[#dedcd3] bg-[#fafaf7]"
            >
              <div onClick={() => setSelectedIdx(index)}>
                <img
                  src={img}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-auto object-cover transform group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                  loading="lazy"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[#fafaf7] text-xs uppercase tracking-[0.12em] font-medium">
                      View Moment
                    </span>
                    <div className="bg-black/45 p-1.5 rounded-sm border border-white/20">
                      <Maximize2 size={14} strokeWidth={1.75} className="text-[#fafaf7]" />
                    </div>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* Explore More Button for Homepage Preview */}
        {preview && (
          <FadeUp delay={0.12} className="mt-14">
            <Link
              to="/gallery"
              className="group inline-flex items-center gap-3 bg-[#1b4332] text-[#fafaf7] px-7 py-3.5 rounded-sm text-sm font-medium tracking-[0.03em] hover:bg-[#143326] transition-colors"
            >
              <span>Explore Full Gallery</span>
              <ArrowRight
                size={16}
                strokeWidth={1.75}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </FadeUp>
        )}
      </div>

      {/* Internship Showcase Section (Only on Full Gallery Page) */}
      {!preview && (
        <div className="max-w-7xl mx-auto px-6 mt-24 pt-16 border-t border-[#dedcd3]">
          <div className="max-w-2xl mb-12">
            <FadeUp>
              <span className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#2d6a4f] block mb-4">
                Internship Programme
              </span>
            </FadeUp>
            <MaskedReveal
              as="h2"
              className="font-serif-editorial text-3xl md:text-4xl font-medium text-[#1b4332] mb-4"
            >
              Learning by Doing
            </MaskedReveal>
            <EditorialRule className="bg-[#dedcd3] mb-5" />
            <FadeUp delay={0.1}>
              <p className="text-[#3a423d] text-base leading-relaxed">
                A look at our internship initiatives — where young changemakers
                engage directly with communities to turn ideas into real impact.
              </p>
            </FadeUp>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {internshipImages.map((img, index) => {
              const globalIdx = images.length + index;
              return (
                <FadeUp
                  key={globalIdx}
                  delay={(index % 4) * 0.06}
                  className="relative group cursor-pointer rounded-sm overflow-hidden border border-[#dedcd3] bg-[#fafaf7] aspect-[4/3]"
                >
                  <div
                    onClick={() => setSelectedIdx(globalIdx)}
                    className="w-full h-full"
                  >
                    <img
                      src={img}
                      alt={`Internship ${index + 1}`}
                      className="w-full h-full object-cover transform group-hover:scale-[1.03] transition-transform duration-700 ease-out"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                      <div className="flex items-center justify-between">
                        <span className="text-[#fafaf7] text-xs uppercase tracking-[0.12em] font-medium">
                          View Moment
                        </span>
                        <div className="bg-black/45 p-1.5 rounded-sm border border-white/20">
                          <Maximize2 size={14} strokeWidth={1.75} className="text-[#fafaf7]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </FadeUp>
              );
            })}
          </div>
        </div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#0e1411]/95 backdrop-blur-sm z-[100] flex items-center justify-center p-4 md:p-10"
            onClick={() => setSelectedIdx(null)}
          >
            <button
              type="button"
              onClick={() => setSelectedIdx(null)}
              className="absolute top-6 right-6 z-[110] bg-white/10 hover:bg-white/20 p-2.5 rounded-sm transition-colors text-[#fafaf7] border border-white/15"
            >
              <X size={20} strokeWidth={1.75} />
            </button>

            <button
              type="button"
              aria-label="Previous image"
              onClick={handlePrev}
              className="absolute bottom-6 left-6 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:left-8 z-[110] bg-white/10 hover:bg-white/20 p-3 rounded-sm transition-colors text-[#fafaf7] border border-white/15"
            >
              <ChevronLeft size={24} strokeWidth={1.75} />
            </button>

            <div className="relative w-full max-w-5xl h-full flex items-center justify-center pointer-events-none">
              <motion.div
                initial={{ scale: 0.97, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.97, opacity: 0 }}
                className="relative max-h-full max-w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={allImages[selectedIdx]}
                  alt="Gallery Full View"
                  className="max-h-[85vh] w-auto rounded-sm pointer-events-auto border border-white/15"
                />

                <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-[#fafaf7]/75 text-xs tracking-[0.1em] uppercase">
                  {selectedIdx + 1} / {allImages.length}
                </div>
              </motion.div>
            </div>

            <button
              type="button"
              aria-label="Next image"
              onClick={handleNext}
              className="absolute bottom-6 right-6 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:right-8 z-[110] bg-white/10 hover:bg-white/20 p-3 rounded-sm transition-colors text-[#fafaf7] border border-white/15"
            >
              <ChevronRight size={24} strokeWidth={1.75} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
