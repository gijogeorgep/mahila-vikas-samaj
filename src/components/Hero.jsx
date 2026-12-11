import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import img7 from "../assets/img7.jpeg";
import { EDITORIAL_EASE } from "./MotionPrimitives";

export const Hero = () => {
  return (
    <section
      id="home"
      className="relative w-full h-[calc(100svh-80px)] min-h-[540px] flex items-end md:items-center overflow-hidden bg-[#141a17]"
    >
      {/* Documentary Background Photo with subtle slow Ken Burns drift */}
      <motion.img
        src={img7}
        alt="Mahila Vikas Samaj grassroots women community"
        initial={{ scale: 1.07 }}
        animate={{ scale: 1 }}
        transition={{ duration: 14, ease: "easeOut" }}
        className="absolute inset-0 w-full h-full object-cover object-[40%_center] sm:object-center"
      />

      {/* Restrained editorial dark scrim for legible typography */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f0c]/95 via-[#0a0f0c]/70 to-[#0a0f0c]/30 md:bg-gradient-to-r md:from-[#0a0f0c]/92 md:via-[#0a0f0c]/68 md:to-[#0a0f0c]/20" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 py-12 md:py-16 w-full">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: EDITORIAL_EASE }}
            className="text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#c8d8ce] font-medium mb-5"
          >
            Empowering Women • Transforming Communities
          </motion.p>

          {/* Masked Minimal Sans Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.1] tracking-[-0.025em] mb-6 drop-shadow-[0_2px_14px_rgba(0,0,0,0.5)]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.2, ease: EDITORIAL_EASE }}
                className="block bg-gradient-to-r from-[#ffffff] via-[#e6f9ed] to-[#bbf7d0] bg-clip-text text-transparent"
              >
                Building Stronger
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.32, ease: EDITORIAL_EASE }}
                className="block bg-gradient-to-r from-[#d1fae5] via-[#86efac] to-[#4ade80] bg-clip-text text-transparent"
              >
                Women &amp; Communities
              </motion.span>
            </span>
          </h1>

          {/* Supporting Copy */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.48, ease: EDITORIAL_EASE }}
            className="text-[#e3e5e0] text-base md:text-lg mb-8 md:mb-10 max-w-xl leading-relaxed font-normal"
          >
            Mahila Vikas Samaj empowers women at the grassroots through
            entrepreneurship, skill development, and sustainable livelihood
            opportunities across Kerala.
          </motion.p>

          {/* Minimal Flat Actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.6, ease: EDITORIAL_EASE }}
            className="flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <a
              href="https://forms.gle/Ft3XLFztBZGoXvKc8"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1b4332] text-[#fafaf7] border border-[#1b4332] px-6 sm:px-7 py-3 rounded-sm text-sm font-medium tracking-[0.02em] hover:bg-[#143326] transition-colors duration-200"
            >
              Apply Internship
            </a>
            <Link
              to="/donate"
              className="bg-[#fafaf7] text-[#1f2421] px-6 sm:px-7 py-3 rounded-sm text-sm font-medium tracking-[0.02em] hover:bg-[#f2f1ec] transition-colors duration-200"
            >
              Donate
            </Link>
            <a
              href="#about"
              className="text-[#fafaf7] px-2 py-3 text-sm font-medium tracking-[0.02em] border-b border-white/50 hover:border-white transition-colors duration-200"
            >
              Learn More
            </a>
          </motion.div>
        </div>
      </div>

      {/* Subtle vertical scroll hairline */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="hidden sm:flex absolute bottom-6 right-8 flex-col items-center gap-2 text-[#fafaf7]/60"
      >
        <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <div className="w-px h-10 bg-white/25 overflow-hidden relative">
          <motion.div
            animate={{ y: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
            className="w-full h-1/2 bg-white/80"
          />
        </div>
      </motion.div>
    </section>
  );
};
