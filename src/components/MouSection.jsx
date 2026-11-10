import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FileText, 
  Handshake, 
  GraduationCap, 
  Compass, 
  Users, 
  Sparkles, 
  Maximize2, 
  X, 
  ChevronLeft, 
  ChevronRight,
  CheckCircle2
} from "lucide-react";

import mou1 from "../assets/Mou/mou1.jpeg";
import mou2 from "../assets/Mou/mou2.jpeg";
import mou3 from "../assets/Mou/mou3.jpeg";

const mouImages = [
  {
    src: mou1,
    title: "MoU Signing Ceremony",
    subtitle: "Mahila Vikas Samaj & Bharata Mata School of Social Work"
  },
  {
    src: mou2,
    title: "Document Exchange",
    subtitle: "Strengthening Fieldwork Collaboration for MSW Students"
  },
  {
    src: mou3,
    title: "Collaborative Leadership",
    subtitle: "Facilitating Grassroots Experiential Learning"
  }
];

const MouSection = () => {
  const [selectedImgIndex, setSelectedImgIndex] = useState(null);

  const openLightbox = (index) => {
    setSelectedImgIndex(index);
  };

  const closeLightbox = () => {
    setSelectedImgIndex(null);
  };

  const handlePrev = (e) => {
    e?.stopPropagation();
    setSelectedImgIndex((prev) => (prev - 1 + mouImages.length) % mouImages.length);
  };

  const handleNext = (e) => {
    e?.stopPropagation();
    setSelectedImgIndex((prev) => (prev + 1) % mouImages.length);
  };

  // Keyboard navigation for Lightbox
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedImgIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImgIndex]);

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50/70 via-white to-green-50/30 relative overflow-hidden" id="mou">
      {/* Background Glows */}
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-green-100/60 rounded-full blur-3xl -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-emerald-100/50 rounded-full blur-3xl translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div
          data-aos="fade-up"
          data-aos-duration="800"
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <span
            data-aos="fade-down"
            data-aos-duration="600"
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-green-100/80 border border-green-300/60 text-green-800 text-xs font-bold rounded-full mb-4 uppercase tracking-wider shadow-sm"
          >
            <Handshake size={15} className="text-green-700" />
            Strategic Academic Partnership
          </span>
          <h2
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight mb-5"
          >
            Mahila Vikas Samaj Signs MoU with <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-green-800 via-green-700 to-emerald-600 bg-clip-text text-transparent">
              Bharata Mata School of Social Work
            </span>
          </h2>
          <div
            data-aos="zoom-in"
            data-aos-delay="150"
            className="w-20 h-1.5 bg-gradient-to-r from-green-600 to-emerald-400 mx-auto rounded-full mb-6"
          />
          
          <p
            data-aos="fade-up"
            data-aos-delay="200"
            className="text-base md:text-lg text-gray-700 font-medium leading-relaxed"
          >
            Mahila Vikas Samaj, Tripunithura, has signed a Memorandum of Understanding (MoU) with the Department of Social Work, Bharata Mata School of Social Work, Thrikkakara, to facilitate Concurrent Fieldwork for MSW students.
          </p>
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            data-aos-duration="700"
            className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div className="w-12 h-12 bg-green-50 text-green-700 rounded-xl flex items-center justify-center mb-4">
              <Compass size={22} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Grassroots Field Exposure</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Provides structured exposure in Grama Panchayats and Local Self-Government Institutions to bridge academic learning with practical fieldwork.
            </p>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="200"
            data-aos-duration="700"
            className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div className="w-12 h-12 bg-emerald-50 text-emerald-700 rounded-xl flex items-center justify-center mb-4">
              <Users size={22} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Community & Livelihoods</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Engages students directly in beneficiary identification, community outreach, and sustainable livelihood initiatives for empowered grassroots growth.
            </p>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="300"
            data-aos-duration="700"
            className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div className="w-12 h-12 bg-teal-50 text-teal-700 rounded-xl flex items-center justify-center mb-4">
              <GraduationCap size={22} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Outcome-Oriented Education</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Nurturing socially committed social work professionals through hands-on experiential learning and meaningful community impact.
            </p>
          </div>
        </div>

        {/* 3 Images Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {mouImages.map((img, idx) => (
            <div
              key={idx}
              data-aos="zoom-in-up"
              data-aos-delay={idx * 150}
              data-aos-duration="750"
              onClick={() => openLightbox(idx)}
              className="group relative bg-white p-3 rounded-2xl border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden"
            >
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100">
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                
                {/* Dark Gradient Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <div className="text-white w-full flex items-center justify-between">
                    <div>
                      <p className="font-bold text-sm leading-snug">{img.title}</p>
                      <p className="text-xs text-gray-200 line-clamp-1">{img.subtitle}</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0 ml-2">
                      <Maximize2 size={14} className="text-white" />
                    </div>
                  </div>
                </div>

                {/* Counter Badge */}
                <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full border border-white/20">
                  MoU Image {idx + 1}
                </div>
              </div>

              {/* Caption under card */}
              <div className="pt-3 pb-1 px-1">
                <h4 className="font-bold text-gray-900 text-base group-hover:text-green-700 transition-colors flex items-center justify-between">
                  {img.title}
                  <Sparkles size={14} className="text-green-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                </h4>
                <p className="text-xs text-gray-500 mt-0.5">{img.subtitle}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Note / Partnership Mission */}
        <div
          data-aos="fade-up"
          data-aos-delay="200"
          data-aos-duration="800"
          className="mt-12 bg-green-900 text-white p-6 md:p-8 rounded-2xl shadow-lg relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="space-y-2 text-center md:text-left z-10 max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-wider text-green-300 flex items-center justify-center md:justify-start gap-1.5">
              <CheckCircle2 size={14} className="text-green-400" />
              Shared Vision for Community Impact
            </span>
            <p className="text-sm md:text-base text-green-50 font-medium leading-relaxed">
              Mahila Vikas Samaj looks forward to working closely with Bharata Mata School of Social Work in nurturing socially committed professionals and creating meaningful community impact through collaborative field practice.
            </p>
          </div>

          <div className="shrink-0 z-10">
            <a
              href="#orientation"
              className="inline-flex items-center gap-2 bg-white text-green-900 hover:bg-green-50 px-5 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-300 shadow-md hover:scale-105"
            >
              View Orientation Details
            </a>
          </div>

          {/* Background Decorative Blur */}
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-green-700/40 rounded-full blur-2xl pointer-events-none" />
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImgIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 backdrop-blur-md z-[9999] flex items-center justify-center p-4 md:p-10"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 z-[10000] bg-white/10 hover:bg-white/20 p-3 rounded-full transition-colors text-white backdrop-blur-md border border-white/10 active:scale-95"
              aria-label="Close image modal"
            >
              <X size={24} />
            </button>

            {/* Navigation - Prev */}
            <button
              onClick={handlePrev}
              className="absolute left-4 md:left-8 z-[10000] bg-white/10 hover:bg-white/20 p-3.5 rounded-full transition-all text-white backdrop-blur-sm border border-white/10 hover:scale-110 active:scale-95"
              aria-label="Previous image"
            >
              <ChevronLeft size={28} />
            </button>

            {/* Image Container */}
            <div className="relative max-w-5xl w-full flex flex-col items-center justify-center pointer-events-none">
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0.9 }}
                className="relative max-h-[75vh] flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={mouImages[selectedImgIndex].src}
                  alt={mouImages[selectedImgIndex].title}
                  className="max-h-[75vh] max-w-full rounded-2xl shadow-2xl pointer-events-auto border border-white/15 object-contain"
                />
              </motion.div>

              {/* Title & Subtitle */}
              <div className="mt-4 text-center pointer-events-auto max-w-xl px-4">
                <h4 className="text-white font-bold text-lg md:text-xl mb-1">
                  {mouImages[selectedImgIndex].title}
                </h4>
                <p className="text-gray-300 text-xs md:text-sm">
                  {mouImages[selectedImgIndex].subtitle}
                </p>
                <span className="inline-block mt-3 bg-white/10 px-3 py-1 rounded-full text-white/70 text-xs font-medium border border-white/10">
                  {selectedImgIndex + 1} of {mouImages.length}
                </span>
              </div>
            </div>

            {/* Navigation - Next */}
            <button
              onClick={handleNext}
              className="absolute right-4 md:right-8 z-[10000] bg-white/10 hover:bg-white/20 p-3.5 rounded-full transition-all text-white backdrop-blur-sm border border-white/10 hover:scale-110 active:scale-95"
              aria-label="Next image"
            >
              <ChevronRight size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default MouSection;
