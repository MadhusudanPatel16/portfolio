import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export default function ScrollParallax({
  children,
  offset = 60,
  scaleRange = [1, 1.06],
  className = "",
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  const y = useTransform(smoothProgress, [0, 1], [-offset, offset]);
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [
    scaleRange[0],
    scaleRange[1],
    scaleRange[0],
  ]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, scale }}>{children}</motion.div>
    </div>
  );
}
