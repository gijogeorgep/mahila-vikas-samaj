import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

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
      className="py-24 bg-gray-50/60 relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* 5-Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
          {fieldworkImages.map((src, index) => (
            <div
              key={index}
              data-aos="fade-up"
              data-aos-delay={index * 80}
              data-aos-duration="750"
              onClick={() => setSelectedIndex(index)}
              className={`group relative rounded-3xl overflow-hidden bg-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer border border-gray-100 ${
                index < 2 ? "lg:col-span-3 aspect-[16/10]" : "lg:col-span-2 aspect-[4/3]"
              }`}
            >
              <img
                src={src}
                alt={`MSW students from Bharata Mata College fieldwork ${index + 1}`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300 flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/90 text-gray-900 p-3 rounded-full shadow-lg">
                  <Maximize2 size={20} />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Caption under photos */}
        <p
          data-aos="fade-up"
          data-aos-delay="120"
          data-aos-duration="800"
          className="mt-10 text-center text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto"
        >
          MSW students from Bharata Mata College work with Mahila Vikas Samaj in
          Panchayats across Ernakulam district, reaching women&apos;s groups and
          supporting group enterprises. Learning by serving communities.
        </p>
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedIndex(null)}
        >
          <button
            type="button"
            aria-label="Close image modal"
            onClick={() => setSelectedIndex(null)}
            className="absolute top-6 right-6 p-2.5 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
          >
            <X size={24} />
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
            className="absolute left-4 md:left-8 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
          >
            <ChevronLeft size={28} />
          </button>

          <img
            src={fieldworkImages[selectedIndex]}
            alt={`MSW students from Bharata Mata College fieldwork ${selectedIndex + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
          />

          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((prev) => (prev + 1) % fieldworkImages.length);
            }}
            className="absolute right-4 md:right-8 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
          >
            <ChevronRight size={28} />
          </button>
        </div>
      )}
    </section>
  );
};

export default BharataMataFieldworkSection;
