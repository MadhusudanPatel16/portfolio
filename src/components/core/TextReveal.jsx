import { motion } from "framer-motion";

export default function TextReveal({
  text,
  className = "",
  delay = 0,
  as = "h2",
}) {
  const words = (text || "").split(" ").filter(Boolean);
  const Tag = motion[as] || motion.h2;

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
    >
      {words.map((word, i) => (
        <span key={`${word}-${i}`} className="inline-block overflow-hidden mr-[0.28em]">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%", opacity: 0 },
              visible: {
                y: "0%",
                opacity: 1,
                transition: {
                  duration: 0.75,
                  ease: [0.16, 1, 0.3, 1],
                  delay: delay + i * 0.045,
                },
              },
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
