import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";
import { FadeUp, EditorialRule, CurtainImage } from "./MotionPrimitives";

import reportSharing1 from "../assets/photos/report _sharing1.jpeg";
import reportSharing2 from "../assets/photos/report _sharing_2.jpeg";

const reportImages = [reportSharing1, reportSharing2];

const ReportSharingSection = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev + 1) % reportImages.length);
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex(
          (prev) => (prev - 1 + reportImages.length) % reportImages.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  return (
    <section
      id="report-sharing"
      className="py-16 md:py-24 bg-[#fafaf7] border-t border-[#dedcd3] text-[#1f2421] relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Story (no big heading, exact text preserved) */}
          <div className="lg:col-span-5">
            <FadeUp className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-5">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#2d6a4f] font-medium">
                Study &amp; Report Sharing
              </span>
              <span className="text-[#c5c2b6]" aria-hidden="true">
                •
              </span>
              <span className="text-[11px] uppercase tracking-[0.16em] text-[#535c56]">
                Athirampuzha Grama Panchayat
              </span>
            </FadeUp>

            <EditorialRule className="bg-[#dedcd3] mb-6" />

            <FadeUp delay={0.12}>
              <p className="border-l-2 border-[#1b4332] pl-5 text-[#1f2421] text-base md:text-[18px] leading-[1.8]">
                MSW students from Mahatma Gandhi University conducted a study of
                the beneficiary list of Athirampuzha Grama Panchayat, with the
                support of Mahila Vikas Samaj and under the guidance of their
                faculty coordinator. The study examined who benefited from the
                Panchayat&apos;s schemes and where the gaps were. The students
                submitted their report to the Panchayat President, the Secretary
                and the VEO.
              </p>
            </FadeUp>

            <EditorialRule className="bg-[#dedcd3] mt-6" delay={0.18} />
          </div>

          {/* Right Staggered 2-Photo Spread */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6 items-start">
            {reportImages.map((src, index) => (
              <div
                key={index}
                onClick={() => setSelectedIndex(index)}
                className={`group relative cursor-pointer ${
                  index === 1 ? "sm:mt-10" : ""
                }`}
              >
                <CurtainImage
                  src={src}
                  alt={`Athirampuzha Grama Panchayat beneficiary list study report ${index + 1}`}
                  delay={index * 0.12}
                  aspectClass="aspect-[4/3]"
                  className="rounded-sm border border-[#dedcd3] bg-[#f2f1ec]"
                />
                <span className="absolute top-3 left-3 z-10 px-2 py-0.5 text-[10px] tracking-[0.16em] font-medium tabular-nums bg-[#1b4332]/85 text-[#fafaf7] rounded-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  0{index + 1}
                </span>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center pointer-events-none rounded-sm">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#fafaf7]/95 text-[#1f2421] p-2.5 rounded-sm">
                    <Maximize2 size={16} strokeWidth={1.75} />
                  </span>
                </div>
              </div>
            ))}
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
                (prev) => (prev - 1 + reportImages.length) % reportImages.length
              );
            }}
            className="absolute bottom-6 left-6 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:left-8 p-3 bg-white/10 hover:bg-white/20 text-[#fafaf7] rounded-sm border border-white/15 transition-colors"
          >
            <ChevronLeft size={26} strokeWidth={1.75} />
          </button>

          <img
            src={reportImages[selectedIndex]}
            alt={`Athirampuzha Grama Panchayat beneficiary list study report ${selectedIndex + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[85vh] object-contain rounded-sm border border-white/15"
          />

          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((prev) => (prev + 1) % reportImages.length);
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

export default ReportSharingSection;
