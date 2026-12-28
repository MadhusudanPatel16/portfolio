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

const DISCIPLINES = [
  {
    id: "fullstack",
    title: "Full Stack Development",
    subtitle: "End-to-End Web Applications",
    icon: Layers,
    description:
      "Building complete, transaction-safe web platforms with robust database schemas, secure session management, and highly optimized search capabilities. Focused on creating high-performance, modular architectures.",
    stack: [
      { name: "React", pct: 95 },
      { name: "Next.js", pct: 92 },
      { name: "Node.js", pct: 90 },
      { name: "NestJS", pct: 88 },
      { name: "MongoDB", pct: 88 },
      { name: "MySQL", pct: 86 },
    ],
    competencies: [
      "Production Next.js (App Router) & React architectures",
      "Transaction-safe database operations (MySQL, MongoDB, PostgreSQL)",
      "Performance optimization & fast page load",
      "Responsive MERN & Laravel layouts with clean state flows",
    ],
  },
  {
    id: "ai",
    title: "AI & LLM Integration",
    subtitle: "Intelligent Systems",
    icon: Cpu,
    description:
      "Integrating modern AI workflows with Gemini, OpenAI (ChatGPT), Claude, and Cursor-accelerated engineering to deliver smart automation, semantic search, and conversational interfaces.",
    stack: [
      { name: "Gemini API", pct: 90 },
      { name: "OpenAI API", pct: 90 },
      { name: "Claude", pct: 92 },
      { name: "Cursor AI", pct: 95 },
      { name: "Prompt Eng.", pct: 90 },
      { name: "RAG Flows", pct: 85 },
    ],
    competencies: [
      "AI-assisted rapid prototyping & clean code generation",
      "Streaming LLM responses & context-aware chat UIs",
      "Automated workflow orchestration with AI agents",
      "Structured JSON extraction & API integration",
    ],
  },
  {
    id: "creative",
    title: "Creative Development",
    subtitle: "Modern Interfaces",
    icon: Sparkles,
    description:
      "Crafting fluid, responsive user interfaces with Tailwind CSS and Framer Motion—balancing clean typography, dark glassmorphism, and intuitive interactions.",
    stack: [
      { name: "Tailwind CSS", pct: 95 },
      { name: "Framer Motion", pct: 88 },
      { name: "TypeScript", pct: 86 },
      { name: "Responsive UI", pct: 94 },
      { name: "UI Systems", pct: 90 },
      { name: "Accessibility", pct: 85 },
    ],
    competencies: [
      "Component-driven design systems in React & Tailwind",
      "Smooth 60fps micro-interactions and page transitions",
      "Mobile-first responsive grids and clean spacing",
      "Pixel-accurate implementation from Figma/Dribbble specs",
    ],
  },
  {
    id: "saas",
    title: "SaaS Platforms",
    subtitle: "Scale & Multi-Tenancy",
    icon: Cloud,
    description:
      "Architecting scalable multi-tenant SaaS products with role-based access control, analytics tracking, and containerized cloud deployment.",
    stack: [
      { name: "Docker", pct: 82 },
      { name: "AWS Basics", pct: 78 },
      { name: "Redis", pct: 82 },
      { name: "PostgreSQL", pct: 86 },
      { name: "JWT / Auth", pct: 92 },
      { name: "CI / CD", pct: 80 },
    ],
    competencies: [
      "Role-based access control & secure authentication flows",
      "Containerized environments with Docker",
      "Caching layers with Redis for low-latency responses",
      "Analytics, dashboards & admin panel architecture",
    ],
  },
  {
    id: "api",
    title: "API & System Design",
    subtitle: "Robust Backend Systems",
    icon: Code2,
    description:
      "Designing clean, documented REST APIs with NestJS, Express, and Laravel—ensuring validation, security, and maintainable service layers.",
    stack: [
      { name: "NestJS", pct: 88 },
      { name: "Express.js", pct: 92 },
      { name: "Laravel", pct: 85 },
      { name: "REST APIs", pct: 94 },
      { name: "Prisma / ORM", pct: 86 },
      { name: "Validation", pct: 90 },
    ],
    competencies: [
      "Modular NestJS & Express microservice patterns",
      "Clean DTO validation, rate limiting & error handling",
      "Relational & NoSQL schema design",
      "Third-party webhook & payment/email integrations",
    ],
  },
];

export default function About() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [counts, setCounts] = useState({ projects: 7, years: "2+" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosClient
      .get("/projects")
      .then((res) => {
        setCounts({
          projects: res.data?.length || 7,
          years: "2+",
        });
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const active = DISCIPLINES[activeIdx];
  const ActiveIcon = active.icon;

  return (
    <section
      id="about"
      className="relative py-14 md:py-20 px-6 lg:px-12 scroll-mt-20 overflow-hidden"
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
                    {DISCIPLINES.map((item, idx) => {
                      const Icon = item.icon;
                      const isSelected = idx === activeIdx;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveIdx(idx)}
                          className={`flex w-full cursor-pointer items-center gap-3.5 rounded-xl border p-3.5 text-left transition-all ${isSelected
                              ? "border-emerald-400/50 bg-emerald-400/10 shadow-sm shadow-emerald-400/10"
                              : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.04]"
                            }`}
                        >
                          <div
                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border ${isSelected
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
                  key={active.id}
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

                    {/* Core Focus & Competencies */}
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
