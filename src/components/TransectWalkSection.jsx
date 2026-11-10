import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Maximize2, 
  MapPin, 
  Building2, 
  Footprints, 
  Compass, 
  Users, 
  Sparkles,
  GraduationCap
} from "lucide-react";

// Import images img38 and img39
import img38 from "../assets/img38.jpeg";
import img39 from "../assets/img39.jpeg";

const images = [img38, img39];

const transectHighlights = [
  {
    icon: Building2,
    title: "Panchayat Governance Interaction",
    desc: "Inaugural and facilitation interaction with Respected Mr. Nasir Choornikkara, President of Choornikkara Grama Panchayat."
  },
  {
    icon: Footprints,
    title: "Ward No. 20 Transect Walk",
    desc: "Direct community walk through Ward No. 20 (President’s ward) and surrounding areas for empirical field learning."
  },
  {
    icon: Compass,
    title: "Grassroots Observation",
    desc: "Observing community environment, settlement patterns, local resources, and field realities through direct exposure."
  },
  {
    icon: GraduationCap,
    title: "Fieldwork & Academic Integration",
    desc: "Part of the Concurrent Fieldwork engagement for Bharata Mata School of Social Work, Thrikkakara."
  }
];

const TransectWalkSection = () => {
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

  // Auto-slide effect
  useEffect(() => {
    if (isHovered || lightboxOpen) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isHovered, lightboxOpen]);

  // Keyboard navigation for Lightbox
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
    <section className="py-24 bg-gradient-to-b from-teal-50/20 via-emerald-50/40 to-white relative overflow-hidden" id="transect-walk">
      {/* Background Decorative Glows */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-teal-100 rounded-full -translate-x-1/2 blur-3xl opacity-50 pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-emerald-100 rounded-full translate-x-1/3 blur-3xl opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header Badge & Title */}
        <div
          data-aos="fade-up"
          data-aos-duration="800"
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span
            data-aos="fade-down"
            data-aos-duration="600"
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-teal-100/80 border border-teal-200 text-teal-800 text-xs font-bold rounded-full mb-4 uppercase tracking-wider shadow-sm"
          >
            <Footprints size={15} className="text-teal-700" />
            Community-Oriented Field Engagement
          </span>
          
          <h2
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-4"
          >
            Panchayat Leadership Interaction & <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-teal-800 via-emerald-700 to-green-600 bg-clip-text text-transparent">
              Community Transect Walk
            </span>
          </h2>
          
          <div
            data-aos="fade-up"
            data-aos-delay="150"
            className="flex items-center justify-center gap-2 text-teal-800 font-semibold text-sm mb-4"
          >
            <MapPin size={16} className="text-teal-600 shrink-0" />
            <span>Choornikkara Grama Panchayat • Ward No. 20</span>
          </div>

          <div
            data-aos="zoom-in"
            data-aos-delay="200"
            className="w-20 h-1.5 bg-gradient-to-r from-teal-600 to-emerald-500 mx-auto rounded-full"
          />
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Text & Highlight Cards (7 Columns) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Overview Card */}
            <div
              data-aos="fade-up"
              data-aos-duration="750"
              className="bg-white p-6 md:p-8 rounded-3xl border border-teal-100 shadow-sm relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-50 rounded-bl-full -z-0 opacity-70" />
              
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-teal-700 mb-3">
                  <Sparkles size={15} /> Field Experience Summary
                </div>
                <p className="text-gray-800 text-base md:text-lg leading-relaxed font-medium">
                  As part of the Concurrent Fieldwork engagement of <strong>Bharata Mata School of Social Work, Thrikkakara</strong>, students visited <strong>Choornikkara Grama Panchayat</strong>. 
                  The programme featured an interaction with <strong>Respected Mr. Nasir Choornikkara</strong>, President of Choornikkara Grama Panchayat, followed by a guided transect walk.
                </p>
              </div>
            </div>

            {/* Structured Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {transectHighlights.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    data-aos="zoom-in-up"
                    data-aos-delay={idx * 100}
                    data-aos-duration="650"
                    className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-teal-200 transition-all duration-300 group"
                  >
                    <div className="w-10 h-10 bg-teal-50 text-teal-700 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300">
                      <IconComponent size={20} />
                    </div>
                    <h4 className="font-bold text-gray-900 text-base mb-1">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Summary Banner */}
            <div
              data-aos="fade-up"
              data-aos-delay="250"
              className="bg-gradient-to-r from-teal-900 via-emerald-900 to-slate-900 text-white p-6 rounded-3xl shadow-lg relative overflow-hidden"
            >
              <div className="relative z-10">
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <Users size={18} className="text-teal-300" /> Direct Grassroots Exposure
                </h4>
                <p className="text-teal-100 text-xs md:text-sm leading-relaxed">
                  The transect walk through Ward No. 20 allowed students to observe local resources, settlement patterns, and grassroots realities, bridging classroom social work education with firsthand community observation.
                </p>
              </div>
            </div>

          </div>

          {/* Right Slideshow & Lightbox (5 Columns) */}
          <div 
            className="lg:col-span-5 w-full space-y-4"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Main Carousel Box */}
            <div
              data-aos="fade-left"
              data-aos-duration="850"
              className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl bg-gray-900 border-4 border-white group"
            >
              
              <div className="w-full h-full relative">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeIndex}
                    src={images[activeIndex]}
                    alt={`Choornikkara Transect Walk Photo ${activeIndex + 1}`}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.03 }}
                    transition={{ duration: 0.4 }}
                    className="w-full h-full object-cover cursor-zoom-in"
                    onClick={() => setLightboxOpen(true)}
                  />
                </AnimatePresence>
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 pointer-events-none" />

              {/* Top Bar Status */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-auto">
                <span className="bg-black/50 backdrop-blur-md text-white text-xs px-3 py-1.5 rounded-full font-semibold border border-white/10 tracking-wide">
                  Choornikkara Walk • Photo {activeIndex + 1} of {images.length}
                </span>
                
                <button
                  onClick={() => setLightboxOpen(true)}
                  className="bg-black/50 hover:bg-black/75 transition-colors p-2 rounded-full text-white backdrop-blur-md border border-white/10"
                  title="Expand photo"
                >
                  <Maximize2 size={15} />
                </button>
              </div>

              {/* Navigation Arrows */}
              <div className="absolute inset-y-0 left-3 right-3 flex items-center justify-between pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                  onClick={handlePrev}
                  className="pointer-events-auto w-10 h-10 bg-white/90 hover:bg-white text-gray-800 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-90 hover:scale-105"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={handleNext}
                  className="pointer-events-auto w-10 h-10 bg-white/90 hover:bg-white text-gray-800 rounded-full flex items-center justify-center shadow-lg transition-transform active:scale-90 hover:scale-105"
                >
                  <ChevronRight size={20} />
                </button>
              </div>

            </div>

            {/* Thumbnail Grid Switcher */}
            <div
              data-aos="fade-up"
              data-aos-delay="200"
              className="grid grid-cols-2 gap-3 pt-1"
            >
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                    activeIndex === idx 
                      ? "border-teal-600 ring-2 ring-teal-500/30 scale-95 opacity-100" 
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img 
                    src={img} 
                    alt={`Transect Walk Thumbnail ${idx + 1}`} 
                    className="w-full h-full object-cover"
                  />
                </button>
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
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-[999] flex items-center justify-center p-4 md:p-10"
            onClick={() => setLightboxOpen(false)}
          >
            {/* Close Button */}
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-6 right-6 z-[1000] bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors text-white backdrop-blur-md border border-white/10"
            >
              <X size={24} />
            </button>

            {/* Nav Prev */}
            <button
              onClick={handlePrev}
              className="absolute left-4 md:left-8 z-[1000] bg-white/10 hover:bg-white/20 p-4 rounded-full transition-all text-white backdrop-blur-md border border-white/10 hover:scale-110 active:scale-95"
            >
              <ChevronLeft size={32} />
            </button>

            {/* Image Box */}
            <div className="relative w-full max-w-5xl h-full flex flex-col justify-center items-center pointer-events-none">
              <motion.div
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.95 }}
                className="relative max-h-[75vh] max-w-full flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={images[activeIndex]}
                  alt={`Choornikkara Transect Walk Expanded Photo ${activeIndex + 1}`}
                  className="max-h-[75vh] max-w-full rounded-2xl shadow-2xl pointer-events-auto border border-white/15 object-contain"
                />
              </motion.div>

              <div className="mt-6 pointer-events-auto text-center max-w-2xl px-4">
                <span className="inline-block bg-white/10 px-4 py-1.5 rounded-full text-white/80 text-xs font-semibold backdrop-blur-md border border-white/10">
                  Choornikkara Transect Walk • Photo {activeIndex + 1} of {images.length}
                </span>
              </div>
            </div>

            {/* Nav Next */}
            <button
              onClick={handleNext}
              className="absolute right-4 md:right-8 z-[1000] bg-white/10 hover:bg-white/20 p-4 rounded-full transition-all text-white backdrop-blur-md border border-white/10 hover:scale-110 active:scale-95"
            >
              <ChevronRight size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};

export default TransectWalkSection;
