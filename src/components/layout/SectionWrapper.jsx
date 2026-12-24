import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export default function SectionWrapper({ id, children, className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  // Emerge from deeper in the tunnel (scale 0.88 -> 1 -> 0.94)
  const scale = useTransform(smooth, [0, 0.28, 0.78, 1], [0.88, 1, 1, 0.94]);
  const opacity = useTransform(smooth, [0, 0.18, 0.85, 1], [0.25, 1, 1, 0.45]);
  const y = useTransform(smooth, [0, 0.28, 0.78, 1], [45, 0, 0, -30]);

  return (
    <section
      ref={ref}
      id={id}
      className={`py-20 md:py-28 scroll-mt-28 relative overflow-hidden ${className}`}
    >
      {/* Section background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent pointer-events-none" />

      {/* Scroll-driven 3D Z-Depth Portal Emergence */}
      <motion.div
        style={{ scale, opacity, y }}
        className="relative z-10 will-change-transform"
      >
        {children}
      </motion.div>
    </section>
  );
}
