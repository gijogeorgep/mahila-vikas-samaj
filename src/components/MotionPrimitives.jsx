import { motion } from "framer-motion";

// Shared calm editorial easing curve (no bounce, feels composed and trustworthy)
export const EDITORIAL_EASE = [0.22, 1, 0.36, 1];

// Reusable viewport trigger: animates once cleanly when scrolled into view
export const VIEWPORT_ONCE = { once: true, amount: "some" };

/**
 * Masked line reveal for editorial headings.
 * Slides text up cleanly from behind an overflow-hidden baseline.
 */
export function MaskedReveal({
  children,
  delay = 0,
  duration = 0.75,
  className = "",
  as = "div",
}) {
  const Component = motion[as] || motion.div;
  return (
    <div className="overflow-hidden">
      <Component
        initial={{ y: "100%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration, delay, ease: EDITORIAL_EASE }}
        className={className}
      >
        {children}
      </Component>
    </div>
  );
}

/**
 * Calm vertical fade-in for paragraphs, labels, cards, and lists.
 */
export function FadeUp({
  children,
  delay = 0,
  duration = 0.65,
  y = 14,
  className = "",
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Thin horizontal hairline divider that draws itself left-to-right.
 */
export function EditorialRule({ className = "bg-[#dedcd3]", delay = 0.1 }) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
      style={{ transformOrigin: "left center" }}
      className={`h-px w-full ${className}`}
    />
  );
}

/**
 * Documentary-style photo reveal using a vertical clip-path curtain
 * paired with a subtle settle scale on the image.
 */
export function CurtainImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  delay = 0,
  aspectClass = "",
}) {
  return (
    <motion.div
      initial={{ clipPath: "inset(100% 0% 0% 0%)", opacity: 0.85 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.9, delay, ease: EDITORIAL_EASE }}
      className={`overflow-hidden ${aspectClass} ${className}`}
    >
      <motion.img
        src={src}
        alt={alt}
        initial={{ scale: 1.07 }}
        whileInView={{ scale: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 1.15, delay, ease: EDITORIAL_EASE }}
        className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${imgClassName}`}
      />
    </motion.div>
  );
}
