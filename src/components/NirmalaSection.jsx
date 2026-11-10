import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ChevronLeft, 
  ChevronRight, 
  X, 
  Maximize2, 
  GraduationCap, 
  Sparkles, 
  MapPin, 
  BookOpen, 
  Users, 
  Target, 
  Compass,
  Award
} from "lucide-react";

// Import Nirmala College Images
import nirmala1 from "../assets/nirmala/Nirmala1.jpeg";
import nirmala2 from "../assets/nirmala/Nirmala2.jpeg";
import nirmala3 from "../assets/nirmala/Nirmala3.jpeg";

const images = [nirmala1, nirmala2, nirmala3];

const nirmalaHighlights = [
  {
    icon: Target,
    title: "Grassroots Beneficiary Focus",
    desc: "Orienting students on identifying eligible women who could benefit from sustainable livelihood opportunities."
  },
  {
    icon: Compass,
    title: "Needs & Scheme Interventions",
    desc: "Understanding community needs and exploring suitable interventions through Panchayat support and available schemes."
  },
  {
    icon: BookOpen,
    title: "Experiential Learning",
    desc: "Strengthening the connection between social work education and practical, real-world community intervention."
  },
  {
    icon: Users,
    title: "Fieldwork & Empowerment",
    desc: "Encouraging social work students to transform field experiences into meaningful opportunities for women."
  }
];

const NirmalaSection = () => {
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
    <section className="py-24 bg-gradient-to-b from-white via-indigo-50/20 to-gray-50/50 relative overflow-hidden" id="nirmala-internship">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-50 rounded-full -translate-x-1/2 blur-3xl opacity-60 pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-indigo-50 rounded-full translate-x-1/2 blur-3xl opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Top Header Label */}
        <div
          data-aos="fade-up"
          data-aos-duration="800"
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span
            data-aos="fade-down"
            data-aos-duration="600"
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-50 border border-blue-200/80 text-blue-800 text-xs font-bold rounded-full mb-4 uppercase tracking-wider shadow-sm"
          >
            <GraduationCap size={15} className="text-blue-600" />
            Academic & Community Internship Partnership
          </span>
          
          <h2
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-3xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-4"
          >
            Community-Based Internship & <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-blue-900 via-indigo-800 to-blue-600 bg-clip-text text-transparent">
              Women’s Livelihood Development
            </span>
          </h2>
          
          <div
            data-aos="fade-up"
            data-aos-delay="150"
            className="flex items-center justify-center gap-2 text-indigo-800 font-semibold text-sm mb-4"
          >
            <MapPin size={16} className="text-blue-600 shrink-0" />
            <span>PG Department of Social Work • Nirmala Arts & Science College, Mulanthuruthy</span>
          </div>

          <div
            data-aos="zoom-in"
            data-aos-delay="200"
            className="w-20 h-1.5 bg-gradient-to-r from-blue-600 to-indigo-500 mx-auto rounded-full"
          />
        </div>

        {/* Content Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Text & Highlight Cards (7 Columns) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Overview Card */}
            <div
              data-aos="fade-up"
              data-aos-duration="750"
              className="bg-white p-6 md:p-8 rounded-3xl border border-blue-100/80 shadow-sm relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -z-0 opacity-70" />
              
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-blue-700 mb-3">
                  <Sparkles size={15} /> Institutional Collaboration
                </div>
                <p className="text-gray-800 text-base md:text-lg leading-relaxed font-medium">
                  Mahila Vikas Samaj conducted an interactive community-based internship and orientation programme in collaboration with the <strong>PG Department of Social Work, Nirmala Arts & Science College, Mulanthuruthy</strong>.
                </p>
              </div>
            </div>

            {/* Structured Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {nirmalaHighlights.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    data-aos="zoom-in-up"
                    data-aos-delay={idx * 100}
                    data-aos-duration="650"
                    className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-300 group"
                  >
                    <div className="w-10 h-10 bg-blue-50 text-blue-700 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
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

            {/* Impact Banner */}
            <div
              data-aos="fade-up"
              data-aos-delay="250"
              className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-6 rounded-3xl shadow-lg relative overflow-hidden"
            >
              <div className="relative z-10">
                <h4 className="font-bold text-lg mb-2 flex items-center gap-2">
                  <Award size={18} className="text-blue-300" /> Educational Alignment & Experiential Learning
                </h4>
                <p className="text-blue-100 text-xs md:text-sm leading-relaxed">
                  The programme aimed to strengthen the connection between social work education and practical community intervention, aligning with Nirmala Arts & Science College’s emphasis on experiential learning, fieldwork, and active community engagement.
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
            {/* Main Interactive Carousel Box */}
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
                    alt={`Nirmala Internship Photo ${activeIndex + 1}`}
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
                  Nirmala Session • Photo {activeIndex + 1} of {images.length}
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

            {/* Thumbnail Grid & Indicator Dots */}
            <div
              data-aos="fade-up"
              data-aos-delay="200"
              className="grid grid-cols-3 gap-3 pt-1"
            >
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                    activeIndex === idx 
                      ? "border-blue-600 ring-2 ring-blue-500/30 scale-95 opacity-100" 
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img 
                    src={img} 
                    alt={`Nirmala Thumbnail ${idx + 1}`} 
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

          </div>

        </div>

      </div>

      {/* Enhanced Lightbox Modal */}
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
                  alt={`Nirmala Expanded Slide ${activeIndex + 1}`}
                  className="max-h-[75vh] max-w-full rounded-2xl shadow-2xl pointer-events-auto border border-white/15 object-contain"
                />
              </motion.div>

              <div className="mt-6 pointer-events-auto text-center max-w-2xl px-4">
                <span className="inline-block bg-white/10 px-4 py-1.5 rounded-full text-white/80 text-xs font-semibold backdrop-blur-md border border-white/10">
                  Nirmala College Session • {activeIndex + 1} of {images.length}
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

export default NirmalaSection;
