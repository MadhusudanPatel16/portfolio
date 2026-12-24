import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bot,
  Briefcase,
  Code2,
  Cpu,
  Download,
  ExternalLink,
  FolderKanban,
  Github,
  Layers,
  Mail,
  Send,
  Sparkles,
  Terminal,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import WormholeCanvas from "./WormholeCanvas";
import Loader from "../common/Loader";
import axiosClient from "../../api/axiosClient";

const CHAPTERS = [
  {
    code: "01",
    id: "about",
    category: "ABOUT & PROFILE",
    title: "Engineering clarity from architecture to interface.",
    cta: "Explore work",
    nextIdx: 1,
    icon: Cpu,
  },
  {
    code: "02",
    id: "work",
    category: "SELECTED WORK",
    title: "Production web applications built for speed & scale.",
    cta: "View process",
    nextIdx: 2,
    icon: FolderKanban,
  },
  {
    code: "03",
    id: "process",
    category: "AI & ARCHITECTURE",
    title: "Structured systems, fluid motion, zero bloat.",
    cta: "See journey",
    nextIdx: 3,
    icon: Layers,
  },
  {
    code: "04",
    id: "journey",
    category: "EXPERIENCE & TIMELINE",
    title: "Continuous growth across real-world engineering teams.",
    cta: "View stack",
    nextIdx: 4,
    icon: Briefcase,
  },
  {
    code: "05",
    id: "skills",
    category: "CORE CAPABILITIES",
    title: "Full-stack mastery across modern web & cloud.",
    cta: "Get in touch",
    nextIdx: 5,
    icon: Code2,
  },
  {
    code: "06",
    id: "contact",
    category: "CONTACT & COLLABORATION",
    title: "Let’s build something remarkable together.",
    cta: "Back to hub",
    nextIdx: "hub",
    icon: Mail,
  },
];

export default function StoryPortfolio() {
  const prefersReducedMotion = useReducedMotion();

  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [journeys, setJourneys] = useState([]);
  const [skills, setSkills] = useState([]);
  const [resumeUrl, setResumeUrl] = useState(null);
  const [loading, setLoading] = useState(true);

  const [activeView, setActiveView] = useState("hub");
  const [inTransition, setInTransition] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiReply, setAiReply] = useState(
    "Ask me anything about Madhusudan's projects, stack, or experience."
  );
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sentNotice, setSentNotice] = useState(false);

  const wheelLockRef = useRef(false);

  useEffect(() => {
    Promise.all([
      axiosClient.get("/profile").catch(() => ({ data: null })),
      axiosClient.get("/projects").catch(() => ({ data: [] })),
      axiosClient.get("/journeys?type=professional").catch(() => ({ data: [] })),
      axiosClient.get("/skills").catch(() => ({ data: [] })),
      axiosClient.get("/resume").catch(() => ({ data: null })),
    ])
      .then(([pRes, prRes, jRes, sRes, rRes]) => {
        setProfile(pRes.data);
        setProjects(prRes.data || []);
        setJourneys(jRes.data || []);
        setSkills(sRes.data || []);
        setResumeUrl(rRes.data?.downloadUrl || null);
      })
      .finally(() => setLoading(false));
  }, []);

  const playChime = () => {
    if (!soundEnabled) return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(340, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(560, ctx.currentTime + 0.3);
      gain.gain.setValueAtTime(0.035, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } catch {
      // ignore audio errors
    }
  };

  const navigateTo = (target) => {
    if (target === activeView || inTransition) return;
    playChime();

    if (prefersReducedMotion) {
      setActiveView(target);
      return;
    }

    setInTransition(true);
    setTimeout(() => {
      setActiveView(target);
    }, 340);
    setTimeout(() => {
      setInTransition(false);
    }, 700);
  };

  useEffect(() => {
    const onWheel = (e) => {
      if (aiOpen || inTransition || wheelLockRef.current) return;
      if (Math.abs(e.deltaY) < 35) return;

      wheelLockRef.current = true;
      setTimeout(() => {
        wheelLockRef.current = false;
      }, 900);

      if (e.deltaY > 0) {
        if (activeView === "hub") navigateTo(0);
        else if (typeof activeView === "number" && activeView < CHAPTERS.length - 1)
          navigateTo(activeView + 1);
      } else if (e.deltaY < 0) {
        if (activeView === 0) navigateTo("hub");
        else if (typeof activeView === "number" && activeView > 0)
          navigateTo(activeView - 1);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  });

  const downloadResume = async () => {
    try {
      const res = await axiosClient.get("/resume/download", {
        responseType: "blob",
      });
      const blob = new Blob([res.data]);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Madhusudan_Patel_Resume.pdf";
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Resume download failed", err);
    }
  };

  const handleAIPrompt = (type) => {
    if (type === "projects") {
      const names = projects.slice(0, 3).map((p) => p.title).join(", ");
      setAiReply(
        projects.length > 0
          ? `Madhusudan has built ${projects.length}+ projects including ${names}. Jumping to Work...`
          : "Opening Selected Work chapter..."
      );
      setTimeout(() => navigateTo(1), 650);
    } else if (type === "stack") {
      const stack = (profile?.what_i_do || []).join(", ") || "MERN, NestJS, Next.js, Laravel";
      setAiReply(`Core stack: ${stack}. Opening Core Capabilities...`);
      setTimeout(() => navigateTo(4), 650);
    } else if (type === "experience") {
      const latest = journeys[0];
      setAiReply(
        latest
          ? `Currently ${latest.title} at ${latest.institution} (${latest.year}). Opening Timeline...`
          : "Opening Experience Timeline..."
      );
      setTimeout(() => navigateTo(3), 650);
    } else if (type === "contact") {
      setAiReply("Madhusudan is open for full-time & contract roles. Opening Contact...");
      setTimeout(() => navigateTo(5), 650);
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setSentNotice(true);
    setContactForm({ name: "", email: "", message: "" });
    setTimeout(() => setSentNotice(false), 4000);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#0A0B0E] text-white">
        <Loader size={40} />
      </div>
    );
  }

  const currentChapter =
    typeof activeView === "number" ? CHAPTERS[activeView] : null;

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0A0B0E] text-zinc-100">
      {/* Persistent AI Matte Neural Mesh Background */}
      <WormholeCanvas active mode={inTransition ? "transition" : "ambient"} />

      {/* Minimal Matte Navbar */}
      <header className="fixed top-0 left-0 right-0 z-40 border-b border-white/[0.08] bg-[#0A0B0E]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-10">
          <button
            type="button"
            onClick={() => navigateTo("hub")}
            className="cursor-pointer flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-400/10 text-emerald-400">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            <span>{profile?.name || "Madhusudan Patel"}</span>
          </button>

          <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
            {[
              { label: "Work", idx: 1 },
              { label: "About", idx: 0 },
              { label: "Process", idx: 2 },
              { label: "Skills", idx: 4 },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => navigateTo(item.idx)}
                className={`cursor-pointer transition-colors ${
                  activeView === item.idx
                    ? "text-emerald-400"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => navigateTo(5)}
            className="cursor-pointer rounded-full border border-white/15 bg-white text-black px-5 py-2 text-xs font-semibold transition-colors hover:bg-emerald-400"
          >
            Contact
          </button>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="relative z-20 flex min-h-screen items-center justify-center px-6 pt-20 pb-20 lg:px-12">
        <AnimatePresence mode="wait">
          {activeView === "hub" && (
            <motion.section
              key="hub"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.08 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto flex w-full max-w-6xl flex-col items-center justify-center"
            >
              {/* AI Matte Orbital Hub */}
              <div className="relative flex w-full max-w-[920px] flex-col items-center justify-center py-10 md:h-[520px]">
                {/* Matte Concentric Astrolabe Rings */}
                <motion.div
                  animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                  transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
                  className="pointer-events-none hidden md:block absolute inset-4 rounded-[50%] border border-white/[0.08]"
                />
                <div className="pointer-events-none hidden md:block absolute inset-12 rounded-[50%] border border-dashed border-emerald-400/20" />

                {/* Center AI Matte Identity */}
                <div className="relative z-20 max-w-lg text-center">
                  <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-widest text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    AI-Ready Portfolio
                  </span>

                  <h1 className="mb-3 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                    {profile?.name || "Madhusudan Patel"}
                  </h1>
                  <p className="mb-7 text-base text-zinc-400 sm:text-lg">
                    {profile?.headline || "Full-Stack Developer & System Architect"}
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => navigateTo(0)}
                      className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-emerald-400 px-7 py-3 text-sm font-semibold text-black transition-transform hover:scale-105"
                    >
                      <span>Start journey</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setAiOpen(true)}
                      className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#12141A] px-6 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-emerald-400/40 hover:text-white"
                    >
                      <Bot className="h-4 w-4 text-emerald-400" />
                      Ask AI
                    </button>
                  </div>
                </div>

                {/* 6 Matte Circular Portals */}
                <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:mt-0 md:block">
                  {CHAPTERS.map((ch, idx) => {
                    const Icon = ch.icon;
                    const desktopPos = [
                      "md:top-0 md:left-1/2 md:-translate-x-1/2",
                      "md:top-14 md:right-6",
                      "md:bottom-14 md:right-6",
                      "md:bottom-0 md:left-1/2 md:-translate-x-1/2",
                      "md:bottom-14 md:left-6",
                      "md:top-14 md:left-6",
                    ];

                    return (
                      <motion.button
                        key={ch.code}
                        type="button"
                        onClick={() => navigateTo(idx)}
                        whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
                        whileTap={{ scale: 0.96 }}
                        className={`group cursor-pointer md:absolute ${desktopPos[idx]} flex h-28 w-28 flex-col items-center justify-center rounded-full border border-white/[0.12] bg-[#12141A]/95 p-2 text-center shadow-lg backdrop-blur-xl transition-colors hover:border-emerald-400/60 hover:bg-[#171A22]`}
                      >
                        <span className="font-mono text-[10px] font-bold text-emerald-400">
                          {ch.code}
                        </span>
                        <Icon className="my-1.5 h-5 w-5 text-zinc-200 transition-transform group-hover:scale-110 group-hover:text-emerald-300" />
                        <span className="text-[11px] font-semibold text-zinc-200">
                          {ch.category.split(" ")[0]}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </motion.section>
          )}

          {currentChapter && (
            <motion.section
              key={currentChapter.id}
              initial={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, clipPath: "circle(18% at 50% 50%)", scale: 0.94 }
              }
              animate={{ opacity: 1, clipPath: "circle(150% at 50% 50%)", scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 1.05 }
              }
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-12"
            >
              {/* Left Column: Matte Editorial Content */}
              <div className="lg:col-span-7">
                <div className="mb-4 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigateTo("hub")}
                    className="cursor-pointer inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#12141A] px-3 py-1 font-mono text-[11px] text-zinc-300 hover:border-emerald-400/50 hover:text-white"
                  >
                    <ArrowLeft className="h-3 w-3" />
                    Hub
                  </button>
                  <span className="font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
                    {currentChapter.code} // {currentChapter.category}
                  </span>
                </div>

                <h2 className="mb-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
                  {currentChapter.title}
                </h2>

                {currentChapter.id === "about" && (
                  <div className="space-y-6">
                    <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
                      {profile?.about || profile?.description}
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {resumeUrl && (
                        <button
                          type="button"
                          onClick={downloadResume}
                          className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-black hover:bg-emerald-300"
                        >
                          <Download className="h-4 w-4" />
                          Download Resume
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => navigateTo(1)}
                        className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#12141A] px-6 py-3 text-sm font-semibold text-white hover:border-emerald-400/50"
                      >
                        Explore Work
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                )}

                {currentChapter.id === "work" && (
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    {projects.slice(0, 4).map((proj) => (
                      <div
                        key={proj._id || proj.title}
                        className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#12141A]/90 p-4 backdrop-blur-xl transition-colors hover:border-emerald-400/40"
                      >
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                            {proj.category}
                          </span>
                          <h3 className="mt-1 text-base font-bold text-white">
                            {proj.title}
                          </h3>
                          <p className="mt-1 text-xs text-zinc-400 line-clamp-2">
                            {proj.description}
                          </p>
                        </div>
                        <div className="mt-3 flex items-center gap-3 border-t border-white/[0.08] pt-2.5">
                          {proj.live_url && proj.live_url !== "#" && (
                            <a
                              href={proj.live_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="cursor-pointer inline-flex items-center gap-1 text-xs font-semibold text-emerald-400 hover:text-emerald-300"
                            >
                              Live Demo
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                          {proj.code_url && proj.code_url !== "#" && (
                            <a
                              href={proj.code_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="cursor-pointer inline-flex items-center gap-1 text-xs font-semibold text-zinc-300 hover:text-white"
                            >
                              <Github className="h-3 w-3" />
                              Code
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {currentChapter.id === "process" && (
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    {[
                      { step: "01", name: "System Architecture", text: "Clean schemas, RESTful contracts & scalable services." },
                      { step: "02", name: "AI-Matte UI Craft", text: "High-contrast typography & 60fps tactile motion." },
                      { step: "03", name: "Full-Stack Delivery", text: "Modular NestJS, Next.js, MERN & Laravel builds." },
                      { step: "04", name: "Cloud & Telemetry", text: "Dockerized deployments with Redis & AWS basics." },
                    ].map((item) => (
                      <div
                        key={item.step}
                        className="rounded-2xl border border-white/[0.08] bg-[#12141A]/90 p-4"
                      >
                        <span className="font-mono text-[11px] font-bold text-emerald-400">
                          STEP {item.step}
                        </span>
                        <h3 className="mt-1 text-sm font-bold text-white">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-xs text-zinc-400">{item.text}</p>
                      </div>
                    ))}
                  </div>
                )}

                {currentChapter.id === "journey" && (
                  <div className="space-y-3">
                    {journeys.slice(0, 3).map((j) => (
                      <div
                        key={j._id || j.title}
                        className="rounded-2xl border border-white/[0.08] bg-[#12141A]/90 p-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-white">
                            {j.title}
                          </span>
                          <span className="font-mono text-xs text-emerald-400">
                            {j.year}
                          </span>
                        </div>
                        <p className="text-xs font-medium text-zinc-400">
                          {j.institution}
                        </p>
                        <p className="mt-1.5 text-xs text-zinc-300 line-clamp-2">
                          {j.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {currentChapter.id === "skills" && (
                  <div className="flex flex-wrap gap-2.5">
                    {(skills.length > 0
                      ? skills.map((s) => s.name)
                      : profile?.what_i_do || []
                    ).map((name) => (
                      <span
                        key={name}
                        className="rounded-xl border border-white/[0.1] bg-[#12141A] px-4 py-2 text-sm font-medium text-zinc-200 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                )}

                {currentChapter.id === "contact" && (
                  <form onSubmit={handleContactSubmit} className="max-w-md space-y-3">
                    <input
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, name: e.target.value })
                      }
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/10 bg-[#12141A] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-emerald-400 focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, email: e.target.value })
                      }
                      placeholder="Your email"
                      className="w-full rounded-xl border border-white/10 bg-[#12141A] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-emerald-400 focus:outline-none"
                    />
                    <textarea
                      rows={3}
                      required
                      value={contactForm.message}
                      onChange={(e) =>
                        setContactForm({ ...contactForm, message: e.target.value })
                      }
                      placeholder="Tell me about your project..."
                      className="w-full rounded-xl border border-white/10 bg-[#12141A] px-4 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-emerald-400 focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-emerald-400 px-6 py-2.5 text-sm font-semibold text-black hover:bg-emerald-300"
                    >
                      <Send className="h-4 w-4" />
                      Send Message
                    </button>
                    {sentNotice && (
                      <p className="text-xs font-medium text-emerald-400">
                        Message received — thank you for reaching out!
                      </p>
                    )}
                  </form>
                )}

                {currentChapter.id !== "about" && (
                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => navigateTo(currentChapter.nextIdx)}
                      className="cursor-pointer inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300"
                    >
                      <span>{currentChapter.cta}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              {/* Right Column: Matte AI Telemetry & Interactive Node Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-white/[0.08] bg-[#12141A]/90 p-6 backdrop-blur-xl shadow-2xl">
                  <div className="mb-4 flex items-center justify-between border-b border-white/[0.08] pb-3">
                    <div className="flex items-center gap-2 font-mono text-xs text-emerald-400">
                      <Terminal className="h-3.5 w-3.5" />
                      <span>AI_NODE_{currentChapter.code}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {[10, 16, 12, 18, 9].map((h, i) => (
                        <motion.span
                          key={i}
                          animate={{ height: [6, h, 6] }}
                          transition={{
                            duration: 0.9 + i * 0.15,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="w-0.5 rounded-full bg-emerald-400"
                        />
                      ))}
                    </div>
                  </div>

                  <pre className="overflow-x-auto rounded-xl border border-white/[0.06] bg-[#0A0B0E] p-4 font-mono text-xs leading-relaxed text-zinc-300">
{`// ${currentChapter.category}
const status = {
  engineer: "${profile?.name || "Madhusudan Patel"}",
  chapter: "${currentChapter.code}",
  projects: ${projects.length},
  skills: ${skills.length},
  state: "ONLINE"
};`}
                  </pre>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setAiOpen(true)}
                      className="cursor-pointer inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-xs font-medium text-zinc-200 hover:border-emerald-400/40 hover:text-white"
                    >
                      <Bot className="h-4 w-4 text-emerald-400" />
                      Ask AI Assistant
                    </button>
                  </div>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Bottom-Left Sound Toggle */}
      <button
        type="button"
        onClick={() => setSoundEnabled((prev) => !prev)}
        className="fixed bottom-5 left-6 z-40 cursor-pointer inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#12141A]/90 px-3.5 py-2 text-xs font-medium text-zinc-300 backdrop-blur-md hover:border-emerald-400/40 hover:text-white"
      >
        {soundEnabled ? (
          <Volume2 className="h-3.5 w-3.5 text-emerald-400" />
        ) : (
          <VolumeX className="h-3.5 w-3.5" />
        )}
        <span>{soundEnabled ? "Sound on" : "Sound off"}</span>
      </button>

      {/* Bottom-Right Chapter Rail */}
      <div className="fixed right-6 bottom-5 z-40 flex items-center gap-1 rounded-full border border-white/10 bg-[#12141A]/90 px-2.5 py-1.5 font-mono text-xs backdrop-blur-md">
        <button
          type="button"
          onClick={() => navigateTo("hub")}
          className={`cursor-pointer rounded-full px-2.5 py-1 transition-colors ${
            activeView === "hub"
              ? "bg-emerald-400 font-bold text-black"
              : "text-zinc-400 hover:text-white"
          }`}
        >
          HUB
        </button>
        {CHAPTERS.map((ch, idx) => (
          <button
            key={ch.code}
            type="button"
            onClick={() => navigateTo(idx)}
            className={`cursor-pointer rounded-full px-2 py-1 transition-colors ${
              activeView === idx
                ? "bg-emerald-400 font-bold text-black"
                : "text-zinc-400 hover:text-white"
            }`}
          >
            {ch.code}
          </button>
        ))}
      </div>

      {/* Floating AI Assistant Bubble */}
      <div className="fixed right-6 bottom-16 z-40">
        <AnimatePresence>
          {aiOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              className="mb-3 w-80 rounded-2xl border border-white/10 bg-[#12141A] p-4 shadow-2xl backdrop-blur-xl"
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-emerald-400">
                  <Bot className="h-4 w-4" />
                  <span>AI PORTFOLIO GUIDE</span>
                </div>
                <button
                  type="button"
                  onClick={() => setAiOpen(false)}
                  className="cursor-pointer rounded-full p-1 text-zinc-400 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>

              <p className="mb-3 rounded-xl border border-white/[0.06] bg-[#0A0B0E] p-3 text-xs leading-relaxed text-zinc-300">
                {aiReply}
              </p>

              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: "Top Projects", key: "projects" },
                  { label: "Tech Stack", key: "stack" },
                  { label: "Experience", key: "experience" },
                  { label: "Hire / Contact", key: "contact" },
                ].map((btn) => (
                  <button
                    key={btn.key}
                    type="button"
                    onClick={() => handleAIPrompt(btn.key)}
                    className="cursor-pointer rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2 text-[11px] font-medium text-zinc-200 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          onClick={() => setAiOpen((prev) => !prev)}
          className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-[#12141A] px-4 py-2 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:border-emerald-400"
        >
          <Bot className="h-3.5 w-3.5 text-emerald-400" />
          <span>AI Guide</span>
        </button>
      </div>
    </div>
  );
}

