import { motion } from "framer-motion";

export default function SectionWrapper({ id, children, className = "" }) {
  return (
    <section
      id={id}
      className={`py-12 md:py-16 scroll-mt-20 relative overflow-hidden ${className}`}
    >
      {/* Section background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-500/5 to-transparent pointer-events-none" />

      <motion.div
        className="relative z-10"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        {children}
      </motion.div>
    </section>
  );
}
