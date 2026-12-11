import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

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
      className="py-24 bg-gray-50/60 relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div
          data-aos="fade-up"
          data-aos-duration="800"
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
            Community Fieldwork: Nirmala College MSW Students in Action
          </h2>
          <div className="w-20 h-1.5 bg-green-600 mx-auto rounded-full" />
        </div>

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
                alt={`Community Fieldwork: Nirmala College MSW Students in Action ${index + 1}`}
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
          data-aos-delay="100"
          data-aos-duration="800"
          className="mt-10 text-center text-gray-700 text-lg leading-relaxed max-w-3xl mx-auto"
        >
          MSW students from Nirmala College (Autonomous), Muvattupuzha, during
          a three-day community fieldwork programme with Mahila Vikas Samaj,
          reaching women&apos;s groups and identifying beneficiaries for group
          enterprises in Valakom Grama Panchayat.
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
            alt={`Community Fieldwork: Nirmala College MSW Students in Action ${selectedIndex + 1}`}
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

export default NirmalaFieldworkSection;
