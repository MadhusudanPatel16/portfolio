import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Cloud,
  Code2,
  Cpu,
  FolderKanban,
  Layers,
  MessageSquare,
  Sparkles,
} from "lucide-react";
import Loader from "../components/common/Loader";
import axiosClient from "../api/axiosClient";

const ICON_MAP = {
  layers: Layers,
  cpu: Cpu,
  sparkles: Sparkles,
  cloud: Cloud,
  code: Code2,
};

export default function About() {
  const [disciplines, setDisciplines] = useState([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [counts, setCounts] = useState({ projects: 7, years: "2+" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axiosClient.get("/disciplines").catch(() => ({ data: [] })),
      axiosClient.get("/projects").catch(() => ({ data: [] })),
    ])
      .then(([discRes, projRes]) => {
        setDisciplines(discRes.data || []);
        setCounts({
          projects: projRes.data?.length || 7,
          years: "2+",
        });
      })
      .finally(() => setLoading(false));
  }, []);

  if (!loading && disciplines.length === 0) return null;

  const active = disciplines[activeIdx] || disciplines[0];
  const ActiveIcon = active ? ICON_MAP[active.icon] || Layers : Layers;

  return (
    <section
      id="about"
      className="relative py-8 md:py-10 px-6 lg:px-12 scroll-mt-20 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {loading ? (
          <div className="py-20">
            <Loader size={38} />
          </div>
        ) : (
          <div className="grid items-stretch gap-6 lg:grid-cols-12">
            {/* Left Sidebar: Disciplines / Expertise Areas */}
            <div className="lg:col-span-4">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#111311]/95 p-5 backdrop-blur-xl">
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-widest text-gray-500">
                    Disciplines
                  </span>
                  <h2 className="mt-1 mb-5 text-xl font-bold text-white">
                    Expertise Areas
                  </h2>

                  <div className="space-y-2.5">
                    {disciplines.map((item, idx) => {
                      const Icon = ICON_MAP[item.icon] || Layers;
                      const isSelected = idx === activeIdx;
                      return (
                        <button
                          key={item._id || item.title}
                          type="button"
                          onClick={() => setActiveIdx(idx)}
                          className={`flex w-full cursor-pointer items-center gap-3.5 rounded-xl border p-3.5 text-left transition-all ${
                            isSelected
                              ? "border-emerald-400/50 bg-emerald-400/10 shadow-sm shadow-emerald-400/10"
                              : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                          }`}
                        >
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${
                              isSelected
                                ? "border-emerald-400/40 bg-emerald-400/15 text-emerald-400"
                                : "border-white/10 bg-white/5 text-gray-400"
                            }`}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <div className="min-w-0">
                            <div className="truncate text-sm font-semibold text-white">
                              {item.title}
                            </div>
                            <div className="truncate text-xs text-gray-400">
                              {item.subtitle}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom Badges */}
                <div className="mt-6 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
                  <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[11px] text-gray-300">
                    <Clock className="h-3.5 w-3.5 text-emerald-400" />
                    <span>{counts.years} YEARS EXP</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[11px] text-gray-300">
                    <FolderKanban className="h-3.5 w-3.5 text-emerald-400" />
                    <span>{counts.projects}+ PROJECTS</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Detail Card */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active._id || active.title}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#111311]/95 p-6 backdrop-blur-xl sm:p-8"
                >
                  <div>
                    {/* Top Row */}
                    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-400">
                          <ActiveIcon className="h-6 w-6" />
                        </div>
                        <div>
                          <h3 className="text-2xl font-bold text-white sm:text-3xl">
                            {active.title}
                          </h3>
                          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                            {active.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 font-mono text-xs">
                        <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-gray-300">
                          {counts.projects}+ PROJECTS
                        </span>
                        <span className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-gray-300">
                          {counts.years} YEARS
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="mb-7 text-sm leading-relaxed text-gray-300 sm:text-base">
                      {active.description}
                    </p>

                    {/* Tech Stack & Proficiency */}
                    {active.stack?.length > 0 && (
                      <div className="mb-7">
                        <span className="mb-3 block font-mono text-[11px] uppercase tracking-widest text-gray-500">
                          Tech Stack &amp; Proficiency
                        </span>
                        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                          {active.stack.map((tech) => (
                            <div
                              key={tech.name}
                              className="rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5"
                            >
                              <div className="mb-2 flex items-center justify-between text-xs">
                                <span className="font-semibold text-white">
                                  {tech.name}
                                </span>
                                <span className="font-mono text-gray-400">
                                  {tech.pct}%
                                </span>
                              </div>
                              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                                <div
                                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400"
                                  style={{ width: `${tech.pct}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Core Focus & Competencies */}
                    {active.competencies?.length > 0 && (
                      <div className="mb-7">
                        <span className="mb-3 block font-mono text-[11px] uppercase tracking-widest text-gray-500">
                          Core Focus &amp; Competencies
                        </span>
                        <div className="grid gap-3 sm:grid-cols-2">
                          {active.competencies.map((comp) => (
                            <div
                              key={comp}
                              className="flex items-start gap-2.5 text-sm text-gray-300"
                            >
                              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                              <span>{comp}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Bottom Service CTA */}
                  <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                    <div className="mb-3 flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-400/10 text-emerald-400">
                        <MessageSquare className="h-4 w-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-white">
                          Interested in this service?
                        </div>
                        <div className="text-xs text-gray-400">
                          Let&apos;s discuss your project
                        </div>
                      </div>
                    </div>

                    <a
                      href="#contact"
                      className="cursor-pointer flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/35 bg-emerald-400/10 py-2.5 text-sm font-semibold text-emerald-300 transition-colors hover:bg-emerald-400 hover:text-black"
                    >
                      <span>Get In Touch</span>
                      <ArrowRight className="h-4 w-4" />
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
