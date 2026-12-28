import { motion } from "framer-motion";
import { Bot, Cpu, Sparkles, Terminal, Workflow, Zap } from "lucide-react";

const AI_TOOLS = [
  {
    name: "Cursor AI",
    role: "AI-Native Code Editor",
    badge: "DAILY DRIVER",
    description:
      "Multi-file refactoring, intelligent codebase context, and rapid full-stack feature delivery with inline AI pair programming.",
    highlights: ["Codebase-aware edits", "Instant bug triage", "2x dev velocity"],
    accent: "text-emerald-400 border-emerald-400/30 bg-emerald-400/10",
  },
  {
    name: "Claude",
    role: "System Architecture & Reasoning",
    badge: "ARCHITECTURE",
    description:
      "Deep architectural planning, clean TypeScript/NestJS patterns, complex SQL query optimization, and thorough code reviews.",
    highlights: ["Clean API design", "Complex debugging", "Edge-case analysis"],
    accent: "text-amber-300 border-amber-400/30 bg-amber-400/10",
  },
  {
    name: "ChatGPT",
    role: "Rapid Prototyping & Automation",
    badge: "WORKFLOWS",
    description:
      "API integration scaffolding, regex/utility generation, documentation, and conversational AI feature prototyping.",
    highlights: ["OpenAI API integration", "Prompt pipelines", "Rapid ideation"],
    accent: "text-cyan-300 border-cyan-400/30 bg-cyan-400/10",
  },
  {
    name: "Google Gemini",
    role: "Multimodal & Agentic Builds",
    badge: "MULTIMODAL",
    description:
      "Leveraging Gemini models for multimodal UI analysis, smart assistant features, and fast production-ready web solutions.",
    highlights: ["Gemini API", "Multimodal context", "Agentic workflows"],
    accent: "text-violet-300 border-violet-400/30 bg-violet-400/10",
  },
];

const AI_PILLARS = [
  {
    icon: Zap,
    title: "AI-Accelerated Delivery",
    desc: "Shipping production-grade React, Next.js, NestJS & Laravel features faster without sacrificing code quality.",
  },
  {
    icon: Workflow,
    title: "Smart LLM Integrations",
    desc: "Building real AI-powered web features—chatbots, automated workflows, and intelligent search into client apps.",
  },
  {
    icon: Terminal,
    title: "Verified & Clean Code",
    desc: "Every AI-assisted module is reviewed, type-checked, and tested for security, performance, and maintainability.",
  },
];

export default function AIPowered() {
  return (
    <section
      id="ai-powered"
      className="relative py-14 md:py-20 px-6 lg:px-12 scroll-mt-20 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-widest text-emerald-300">
            <Sparkles className="h-3.5 w-3.5" />
            AI-Powered Engineering
          </span>
          <h2 className="mb-3 text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Built for the{" "}
            <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400 bg-clip-text text-transparent">
              AI Era
            </span>{" "}
            of Web Development
          </h2>
          <p className="mx-auto max-w-2xl text-base text-gray-400 sm:text-lg">
            Combining strong full-stack fundamentals with modern AI tools—Cursor, Claude, ChatGPT, and Gemini—to architect, build, and ship smarter software.
          </p>
        </div>

        {/* 4 AI Tools Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {AI_TOOLS.map((tool, idx) => (
            <motion.div
              key={tool.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111311]/95 p-6 backdrop-blur-xl"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <div className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border ${tool.accent}`}>
                    <Bot className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-gray-300">
                    {tool.badge}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white">{tool.name}</h3>
                <p className="mb-3 font-mono text-xs text-emerald-400">
                  {tool.role}
                </p>
                <p className="mb-5 text-sm leading-relaxed text-gray-400">
                  {tool.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 border-t border-white/10 pt-4">
                {tool.highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-gray-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom 3 AI Engineering Pillars */}
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {AI_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-400">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{pillar.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-gray-400">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
