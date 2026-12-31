import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Bot, Sparkles } from "lucide-react";
import Loader from "../common/Loader";
import axiosClient from "../../api/axiosClient";

const AI_BADGES = [
  { _id: "ai-cursor", name: "Cursor AI" },
  { _id: "ai-claude", name: "Claude" },
  { _id: "ai-chatgpt", name: "ChatGPT" },
  { _id: "ai-gemini", name: "Gemini AI" },
];

export default function TechSkillsCompact() {
  const [skills, setSkills] = useState([]);
  const [aiTools, setAiTools] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axiosClient.get("/skills").catch(() => ({ data: [] })),
      axiosClient.get("/ai-tools").catch(() => ({ data: [] })),
    ])
      .then(([skillsRes, aiRes]) => {
        const list = (skillsRes.data || []).sort(
          (a, b) => (a.order || 0) - (b.order || 0)
        );
        setSkills(list);
        setAiTools(aiRes.data || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const combined = [
    ...skills,
    ...(aiTools.length > 0 ? aiTools : AI_BADGES),
  ];
  const half = Math.ceil(combined.length / 2);
  const rowOne = combined.slice(0, half);
  const rowTwo = combined.slice(half);

  const renderRow = (items, direction = "left", duration = 28) => {
    const repeated = [...items, ...items, ...items];
    return (
      <div className="relative flex overflow-hidden py-3">
        <motion.div
          className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14"
          animate={{
            x: direction === "left" ? ["0%", "-33.333%"] : ["-33.333%", "0%"],
          }}
          transition={{
            duration,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {repeated.map((item, idx) => (
            <div
              key={`${item._id || item.name}-${idx}`}
              className="flex shrink-0 flex-col items-center gap-2.5 text-center"
            >
              {item.logo ? (
                <img
                  src={item.logo}
                  alt={item.name}
                  className="h-10 w-10 object-contain sm:h-12 sm:w-12"
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-400 sm:h-12 sm:w-12">
                  <Bot className="h-5 w-5" />
                </div>
              )}
              <span className="font-mono text-xs font-medium text-gray-400">
                {item.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    );
  };

  return (
    <section
      id="skills"
      className="relative py-8 md:py-10 px-4 scroll-mt-20 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-amber-300">
            <Sparkles className="h-3.5 w-3.5" />
            My Arsenal
          </span>
          <h2 className="mb-3 text-4xl font-bold tracking-tight text-white md:text-5xl">
            Technologies I architect
          </h2>
          <p className="mx-auto max-w-2xl text-base text-gray-400 sm:text-lg">
            Building modern web experiences with cutting-edge tools, frameworks, and AI workflows
          </p>
        </div>

        {loading ? (
          <div className="py-12">
            <Loader size={36} />
          </div>
        ) : (
          <div className="relative space-y-6">
            {/* Side Fade Masks */}
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0A0B0E] to-transparent sm:w-28" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0A0B0E] to-transparent sm:w-28" />

            {rowOne.length > 0 && renderRow(rowOne, "left", 30)}
            {rowTwo.length > 0 && renderRow(rowTwo, "right", 32)}
          </div>
        )}
      </div>
    </section>
  );
}
