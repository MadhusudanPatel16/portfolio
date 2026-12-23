import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  Pause,
  Play,
} from "lucide-react";
import Loader from "../common/Loader";
import axiosClient from "../../api/axiosClient";

export default function JourneyTimeline() {
  const [activeType, setActiveType] = useState("professional");
  const [journeyData, setJourneyData] = useState([]);
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [loading, setLoading] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  /* ===================== FETCH DATA ===================== */
  useEffect(() => {
    setLoading(true);

    axiosClient
      .get(`/journeys?type=${activeType}`)
      .then((res) => {
        setJourneyData(res.data || []);
        setIndex(0);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [activeType]);

  const current = journeyData[index];

  /* ===================== AUTO PLAY ===================== */
  useEffect(() => {
    if (!autoPlay || isHovered || journeyData.length <= 1) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % journeyData.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [autoPlay, isHovered, journeyData.length]);

  const formatTwoDigits = (num) => String(num).padStart(2, "0");

  return (
    <section
      id="journey"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden py-24"
    >
      <div className="relative z-10 w-full px-6 lg:px-12">
        {/* Header Row */}
        <div className="mb-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="mb-3 inline-block font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
              02 / Timeline
            </span>
            <h2 className="mb-2 text-4xl font-bold tracking-tight text-white md:text-5xl">
              My Journey
            </h2>
            <p className="text-base text-gray-400 sm:text-lg">
              Education and professional experience timeline
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <div className="flex rounded-full border border-white/10 bg-[#111518] p-1">
              <button
                type="button"
                onClick={() => {
                  setActiveType("professional");
                  setIndex(0);
                }}
                className={`cursor-pointer rounded-full px-5 py-1.5 text-sm font-medium transition-all ${
                  activeType === "professional"
                    ? "bg-emerald-400 text-black font-semibold shadow-sm shadow-emerald-500/20"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Professional
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveType("education");
                  setIndex(0);
                }}
                className={`cursor-pointer rounded-full px-5 py-1.5 text-sm font-medium transition-all ${
                  activeType === "education"
                    ? "bg-emerald-400 text-black font-semibold shadow-sm shadow-emerald-500/20"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                Education
              </button>
            </div>

            <button
              type="button"
              onClick={() => setAutoPlay((prev) => !prev)}
              aria-label={autoPlay ? "Pause autoplay" : "Start autoplay"}
              className="cursor-pointer rounded-full border border-white/10 bg-[#111518] p-2.5 text-gray-300 transition-colors hover:border-emerald-400/40 hover:text-emerald-300"
            >
              {autoPlay ? <Pause size={16} /> : <Play size={16} />}
            </button>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="py-20">
            <Loader size={38} />
          </div>
        )}

        {/* Empty State */}
        {!loading && !current && (
          <div className="rounded-2xl border border-white/10 bg-[#111518]/90 p-12 text-center text-gray-400">
            No timeline entries found.
          </div>
        )}

        {/* Main 2-Column Layout */}
        {!loading && current && (
          <div
            className="grid items-stretch gap-5 lg:grid-cols-12"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Left Sidebar: Milestones */}
            <div className="lg:col-span-4">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#111518]/90 p-5 backdrop-blur-xl">
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold uppercase tracking-widest text-gray-400">
                      Milestones
                    </span>
                    <span className="font-mono text-xs font-semibold text-emerald-400">
                      {formatTwoDigits(index + 1)} /{" "}
                      {formatTwoDigits(journeyData.length)}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {journeyData.map((item, i) => {
                      const isSelected = i === index;
                      return (
                        <button
                          key={item._id}
                          type="button"
                          onClick={() => {
                            setIndex(i);
                            setAutoPlay(false);
                          }}
                          className={`w-full cursor-pointer rounded-xl border p-4 text-left transition-all ${
                            isSelected
                              ? "border-emerald-400/60 bg-emerald-500/10 shadow-md shadow-emerald-500/5"
                              : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]"
                          }`}
                        >
                          <div className="mb-1.5 flex items-center gap-2">
                            <span
                              className={`h-2 w-2 rounded-full ${
                                isSelected
                                  ? "bg-emerald-400 shadow-sm shadow-emerald-400/60"
                                  : "bg-gray-500"
                              }`}
                            />
                            <span className="font-mono text-[11px] uppercase tracking-wider text-gray-400">
                              {item.year}
                            </span>
                          </div>
                          <div className="text-sm font-bold text-white">
                            {item.title}
                          </div>
                          <div className="mt-0.5 text-xs text-gray-400">
                            {item.institution}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom Mini Stats */}
                <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                  <div>
                    <div className="text-lg font-bold text-emerald-400">
                      {activeType === "professional" ? "1+ Yr" : `${journeyData.length}`}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-gray-400">
                      {activeType === "professional"
                        ? "Industry Tenure"
                        : "Degrees"}
                    </div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-white">
                      {journeyData.length}
                    </div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-gray-400">
                      Milestones
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Panel: Focused Role / Education Details */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current._id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#111518]/90 p-6 backdrop-blur-xl sm:p-8"
                >
                  <div>
                    {/* Top Badges Row */}
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="rounded-md border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                          {index === 0
                            ? activeType === "professional"
                              ? "Current Role"
                              : "Latest"
                            : "Milestone"}
                        </span>
                        <span className="font-mono text-xs text-gray-400">
                          {current.year}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-gray-300">
                        {activeType === "professional" ? (
                          <Briefcase className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <GraduationCap className="h-3.5 w-3.5 text-emerald-400" />
                        )}
                        {activeType === "professional"
                          ? "Full-Time"
                          : "Academic"}
                      </span>
                    </div>

                    {/* Title & Institution */}
                    <h3 className="text-2xl font-bold text-white sm:text-3xl">
                      {current.title}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-emerald-400 sm:text-base">
                      {current.institution}
                    </p>

                    <div className="my-5 border-t border-white/10" />

                    {/* Description */}
                    <p className="mb-6 text-sm leading-relaxed text-gray-300 sm:text-base">
                      {current.description}
                    </p>

                    {/* Achievements 2-Column Sub-Cards */}
                    {current.achievements?.length > 0 && (
                      <div className="mb-6 grid gap-3.5 sm:grid-cols-2">
                        {current.achievements.map((item, i) => (
                          <div
                            key={i}
                            className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 transition-colors hover:border-emerald-400/30"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                            <span className="text-sm leading-relaxed text-gray-200">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Footer: Tech Stack + Related Projects Link */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                    <div className="flex flex-wrap gap-2">
                      {current.techStack?.map((tech, i) => (
                        <span
                          key={i}
                          className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <a
                      href="#projects"
                      className="group inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
                    >
                      <span>See related projects</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
