import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import {
  MaskedReveal,
  FadeUp,
  EditorialRule,
  CurtainImage,
} from "./MotionPrimitives";

import fieldwork1 from "../assets/filedwork/filedword_nirmala1.jpg";
import fieldwork2 from "../assets/filedwork/filedword_nirmala2.jpg";
import fieldwork3 from "../assets/filedwork/filedword_nirmala3.jpg";
import fieldwork4 from "../assets/filedwork/filedword_nirmala4.jpg";
import fieldwork5 from "../assets/filedwork/filedword_nirmala5.jpg";

const fieldworkImages = [
  fieldwork1,
  fieldwork2,
  fieldwork3,
  fieldwork4,
  fieldwork5,
];

const NirmalaFieldworkSection = () => {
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
      id="nirmala-fieldwork"
      className="py-16 md:py-24 bg-[#f2f1ec] border-t border-[#dedcd3] text-[#1f2421] relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Editorial Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
          <div className="lg:col-span-7">
            <FadeUp>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#2d6a4f] font-medium block mb-4">
                Fieldwork Documentation
              </span>
            </FadeUp>
            <MaskedReveal
              as="h2"
              className="font-serif-editorial text-3xl md:text-5xl font-medium text-[#1b4332] tracking-[-0.02em] leading-[1.12]"
            >
              Community Fieldwork: Nirmala College MSW Students in Action
            </MaskedReveal>
          </div>

          <FadeUp delay={0.12} className="lg:col-span-5">
            <p className="border-l-2 border-[#1b4332] pl-5 text-[#3a423d] text-[15px] md:text-base leading-[1.75]">
              MSW students from Nirmala College (Autonomous), Muvattupuzha,
              during a three-day community fieldwork programme with Mahila Vikas
              Samaj, reaching women&apos;s groups and identifying beneficiaries
              for group enterprises in Valakom Grama Panchayat.
            </p>
          </FadeUp>
        </div>

        <EditorialRule className="bg-[#dedcd3] mb-10" />

        {/* Asymmetric Masonry: 1 tall hero left + 2x2 grid right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5">
          {/* Hero Photo (01) */}
          <div
            onClick={() => setSelectedIndex(0)}
            className="group relative cursor-pointer lg:col-span-6"
          >
            <CurtainImage
              src={fieldworkImages[0]}
              alt="Community Fieldwork: Nirmala College MSW Students in Action 1"
              delay={0}
              aspectClass="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[420px]"
              className="rounded-sm border border-[#dedcd3] bg-[#fafaf7]"
            />
            <span className="absolute top-3 left-3 z-10 px-2 py-0.5 text-[10px] tracking-[0.16em] font-medium tabular-nums bg-[#1b4332]/85 text-[#fafaf7] rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
              01
            </span>
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center pointer-events-none rounded-sm">
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#fafaf7]/95 text-[#1f2421] p-2.5 rounded-sm">
                <Maximize2 size={16} strokeWidth={1.75} />
              </span>
            </div>
          </div>

          {/* Right 2x2 Grid (02 - 05) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5">
            {fieldworkImages.slice(1).map((src, idx) => {
              const actualIndex = idx + 1;
              return (
                <div
                  key={actualIndex}
                  onClick={() => setSelectedIndex(actualIndex)}
                  className="group relative cursor-pointer"
                >
                  <CurtainImage
                    src={src}
                    alt={`Community Fieldwork: Nirmala College MSW Students in Action ${actualIndex + 1}`}
                    delay={actualIndex * 0.06}
                    aspectClass="aspect-[4/3]"
                    className="rounded-sm border border-[#dedcd3] bg-[#fafaf7]"
                  />
                  <span className="absolute top-3 left-3 z-10 px-2 py-0.5 text-[10px] tracking-[0.16em] font-medium tabular-nums bg-[#1b4332]/85 text-[#fafaf7] rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    0{actualIndex + 1}
                  </span>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center pointer-events-none rounded-sm">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#fafaf7]/95 text-[#1f2421] p-2.5 rounded-sm">
                      <Maximize2 size={16} strokeWidth={1.75} />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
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
            alt={`Community Fieldwork: Nirmala College MSW Students in Action ${selectedIndex + 1}`}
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

export default NirmalaFieldworkSection;
