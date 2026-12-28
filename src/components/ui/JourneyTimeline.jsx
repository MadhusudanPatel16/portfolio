import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Briefcase, Code2, GraduationCap } from "lucide-react";
import Loader from "../common/Loader";
import axiosClient from "../../api/axiosClient";

function TimelineTrack({ journeyData, activeType }) {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const lineScaleY = useTransform(smoothProgress, [0, 1], [0, 1]);
  const orbTop = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={timelineRef} className="relative mx-auto max-w-5xl">
      {/* Static Background Track */}
      <div className="pointer-events-none absolute top-0 bottom-0 left-5 w-[2px] bg-white/10 md:left-1/2 md:-translate-x-1/2" />

      {/* Scroll-Driven Growing Emerald/Cyan Beam */}
      <motion.div
        style={{ scaleY: lineScaleY, transformOrigin: "top" }}
        className="pointer-events-none absolute top-0 bottom-0 left-5 w-[2px] bg-gradient-to-b from-emerald-400 via-teal-300 to-cyan-400 shadow-[0_0_16px_rgba(52,211,153,0.75)] md:left-1/2 md:-translate-x-1/2"
      />

      {/* Glowing Leading Orb at the Beam Tip */}
      <motion.div
        style={{ top: orbTop }}
        className="pointer-events-none absolute left-5 z-20 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-emerald-300 shadow-[0_0_20px_rgba(52,211,153,1)] md:left-1/2"
      />

      <div className="space-y-14">
        {journeyData.map((item, idx) => {
          const isLeft = idx % 2 === 0;
          const Icon =
            activeType === "education"
              ? GraduationCap
              : idx === 0
              ? Code2
              : Briefcase;

          return (
            <motion.div
              key={item._id || idx}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="relative grid items-start gap-6 md:grid-cols-2"
            >
              {/* Milestone Node Dot */}
              <div className="absolute top-3 left-5 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-emerald-400/25 md:left-1/2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
              </div>

              {/* Left / Right Alternating Content */}
              <div
                className={`pl-12 md:pl-0 ${
                  isLeft
                    ? "md:col-start-1 md:pr-12 md:text-right"
                    : "md:col-start-2 md:pl-12 md:text-left"
                }`}
              >
                {/* Year & Connector Line */}
                <div
                  className={`mb-2 flex items-center gap-3 font-mono text-xs font-semibold text-emerald-300 ${
                    isLeft ? "md:justify-end" : "md:justify-start"
                  }`}
                >
                  <span>{item.year}</span>
                  <span className="h-px w-6 bg-emerald-400/40" />
                </div>

                {/* Title + Icon Box */}
                <div
                  className={`mb-3 flex items-center gap-3 ${
                    isLeft ? "md:flex-row-reverse" : "md:flex-row"
                  }`}
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="text-xs font-medium text-cyan-400">
                      {item.institution}
                    </p>
                  </div>
                </div>

                {/* Description */}
                <p className="mb-4 text-sm leading-relaxed text-gray-400">
                  {item.description}
                </p>

                {/* Tech Stack */}
                {item.techStack?.length > 0 && (
                  <div
                    className={`flex flex-wrap gap-1.5 ${
                      isLeft ? "md:justify-end" : "md:justify-start"
                    }`}
                  >
                    {item.techStack.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default function JourneyTimeline() {
  const [activeType, setActiveType] = useState("professional");
  const [journeyData, setJourneyData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    axiosClient
      .get(`/journeys?type=${activeType}`)
      .then((res) => setJourneyData(res.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [activeType]);

  return (
    <section
      id="journey"
      className="relative py-14 md:py-20 px-6 lg:px-12 scroll-mt-20 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-widest text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            The Story So Far
          </span>
          <h2 className="mb-5 text-4xl font-bold tracking-tight text-white md:text-5xl">
            Tracing my path
          </h2>

          {/* Professional / Education Toggle */}
          <div className="inline-flex rounded-full border border-white/10 bg-[#121318] p-1">
            <button
              type="button"
              onClick={() => setActiveType("professional")}
              className={`cursor-pointer rounded-full px-5 py-1.5 text-sm font-medium transition-all ${
                activeType === "professional"
                  ? "bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-semibold shadow-md shadow-emerald-500/25"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Professional
            </button>
            <button
              type="button"
              onClick={() => setActiveType("education")}
              className={`cursor-pointer rounded-full px-5 py-1.5 text-sm font-medium transition-all ${
                activeType === "education"
                  ? "bg-gradient-to-r from-emerald-400 to-cyan-400 text-black font-semibold shadow-md shadow-emerald-500/25"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Education
            </button>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="py-16">
            <Loader size={38} />
          </div>
        )}

        {/* Empty */}
        {!loading && journeyData.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-[#121318] p-10 text-center text-gray-400">
            No timeline entries found.
          </div>
        )}

        {/* Scroll-Driven Vertical Alternating Timeline */}
        {!loading && journeyData.length > 0 && (
          <TimelineTrack journeyData={journeyData} activeType={activeType} />
        )}
      </div>
    </section>
  );
}
