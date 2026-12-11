import { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

import vijayapuram1 from "../assets/photos/Vijayapuram_1.jpeg";
import vijayapuram2 from "../assets/photos/Vijayapuram_2.jpeg";
import vijayapuram3 from "../assets/photos/Vijayapuram_3.jpeg";
import vijayapuram4 from "../assets/photos/Vijayapuram_4.JPG";
import vijayapuram5 from "../assets/photos/Vijayapuram_5.JPG";

const campImages = [
  vijayapuram1,
  vijayapuram2,
  vijayapuram3,
  vijayapuram4,
  vijayapuram5,
];

const VijayapuramCampSection = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedIndex === null) return;
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev + 1) % campImages.length);
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex(
          (prev) => (prev - 1 + campImages.length) % campImages.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex]);

  return (
    <section
      id="vijayapuram-camp"
      className="py-24 bg-white relative overflow-hidden scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading & Description */}
        <div
          data-aos="fade-up"
          data-aos-duration="800"
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">
            Students in the Field: 3-Day Residential Camp, Vijayapuram
          </h2>
          <div className="w-20 h-1.5 bg-green-600 mx-auto rounded-full mb-8" />
          <p className="text-gray-600 text-lg leading-relaxed">
            MSW students from Bharata Mata College during a three-day
            residential camp in Vijayapuram Grama Panchayat, Kottayam, working
            with Mahila Vikas Samaj to reach women&apos;s groups and support
            group enterprises.
          </p>
        </div>

        {/* 5-Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
          {campImages.map((src, index) => (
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
                alt={`Students in the Field: 3-Day Residential Camp, Vijayapuram ${index + 1}`}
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
                (prev) => (prev - 1 + campImages.length) % campImages.length
              );
            }}
            className="absolute left-4 md:left-8 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
          >
            <ChevronLeft size={28} />
          </button>

          <img
            src={campImages[selectedIndex]}
            alt={`Students in the Field: 3-Day Residential Camp, Vijayapuram ${selectedIndex + 1}`}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
          />

          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedIndex((prev) => (prev + 1) % campImages.length);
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

export default VijayapuramCampSection;
