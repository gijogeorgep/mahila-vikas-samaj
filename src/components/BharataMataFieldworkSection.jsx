import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { FadeUp, EditorialRule, CurtainImage } from "./MotionPrimitives";

import fieldwork1 from "../assets/filedwork/filedwork_1 (1).jpeg";
import fieldwork2 from "../assets/filedwork/filedwork_1 (2).jpeg";
import fieldwork3 from "../assets/filedwork/filedwork_1 (3).jpeg";
import fieldwork4 from "../assets/filedwork/filedwork_1 (4).jpeg";
import fieldwork5 from "../assets/filedwork/filedwork_1 (5).jpeg";

const fieldworkImages = [
  fieldwork1,
  fieldwork2,
  fieldwork3,
  fieldwork4,
  fieldwork5,
];

const BharataMataFieldworkSection = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev + 1) % fieldworkImages.length);
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex(
          (prev) => (prev - 1 + fieldworkImages.length) % fieldworkImages.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  return (
    <section
      id="bharata-mata-fieldwork"
      className="py-14 md:py-24 bg-[#fafaf7] border-t border-[#dedcd3] text-[#1f2421] relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <FadeUp className="mb-8 flex items-center justify-between gap-4">
          <span className="text-[11px] uppercase tracking-[0.2em] text-[#2d6a4f] font-medium">
            Concurrent Fieldwork
          </span>
          <span className="text-[11px] uppercase tracking-[0.16em] text-[#535c56]">
            Bharata Mata College • Ernakulam
          </span>
        </FadeUp>

        {/* 5-Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
          {fieldworkImages.map((src, index) => (
            <div
              key={index}
              onClick={() => setSelectedIndex(index)}
              className={`group relative cursor-pointer ${
                index < 2 ? "lg:col-span-3" : "lg:col-span-2"
              }`}
            >
              <CurtainImage
                src={src}
                alt={`MSW students from Bharata Mata College fieldwork ${index + 1}`}
                delay={index * 0.06}
                aspectClass={index < 2 ? "aspect-[16/10]" : "aspect-[4/3]"}
                className="rounded-sm border border-[#dedcd3] bg-[#f2f1ec]"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center pointer-events-none">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#fafaf7]/95 text-[#1f2421] p-2.5 rounded-sm">
                  <Maximize2 size={16} strokeWidth={1.75} />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Caption under photos */}
        <EditorialRule className="bg-[#dedcd3] mt-10 mb-6" />
        <FadeUp delay={0.12}>
          <p className="text-center text-[#3a423d] text-base md:text-lg leading-relaxed max-w-3xl mx-auto">
            MSW students from Bharata Mata College work with Mahila Vikas Samaj
            in Panchayats across Ernakulam district, reaching women&apos;s
            groups and supporting group enterprises. Learning by serving
            communities.
          </p>
        </FadeUp>
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#0e1411]/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            aria-label="Close image modal"
            onClick={() => setSelectedIndex(null)}
            className="absolute top-6 right-6 p-2.5 bg-white/10 hover:bg-white/20 text-[#fafaf7] rounded-sm border border-white/15 transition-colors"
          >
            <X size={20} strokeWidth={1.75} />
          </button>

          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex(
                (prev) =>
                  (prev - 1 + fieldworkImages.length) % fieldworkImages.length
              );
            }}
            className="absolute bottom-6 left-6 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:left-8 p-3 bg-white/10 hover:bg-white/20 text-[#fafaf7] rounded-sm border border-white/15 transition-colors"
          >
            <ChevronLeft size={26} strokeWidth={1.75} />
          </button>

          <img
            src={fieldworkImages[selectedIndex]}
            alt={`MSW students from Bharata Mata College fieldwork ${selectedIndex + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[85vh] object-contain rounded-sm border border-white/15"
          />

          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((prev) => (prev + 1) % fieldworkImages.length);
            }}
            className="absolute bottom-6 right-6 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:right-8 p-3 bg-white/10 hover:bg-white/20 text-[#fafaf7] rounded-sm border border-white/15 transition-colors"
          >
            <ChevronRight size={26} strokeWidth={1.75} />
          </button>
        </div>
      )}
    </section>
  );
};

export default BharataMataFieldworkSection;
