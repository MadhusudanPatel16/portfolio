import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  CheckCircle2,
  Clock,
  Code2,
  Database,
  FolderKanban,
  HeartHandshake,
  LayoutGrid,
  MonitorCheck,
  Server,
} from "lucide-react";
import MotionWrap from "../components/core/MotionWrap";
import SectionWrapper from "../components/layout/SectionWrapper";
import Loader from "../components/common/Loader";
import axiosClient from "../api/axiosClient";

export default function About() {
  const [profile, setProfile] = useState(null);
  const [counts, setCounts] = useState({
    projects: 0,
    clients: 0,
    skills: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, projectsRes, clientsRes, skillsRes] =
          await Promise.all([
            axiosClient.get("/profile"),
            axiosClient.get("/projects"),
            axiosClient.get("/clients"),
            axiosClient.get("/skills"),
          ]);

        setProfile(profileRes.data);
        setCounts({
          projects: projectsRes.data?.length || 0,
          clients: clientsRes.data?.length || 0,
          skills: skillsRes.data?.length || 0,
        });
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const kpis = [
    {
      tag: "SHIPPED",
      value: `${counts.projects}+`,
      label: "PROJECTS COMPLETED",
      icon: Box,
    },
    {
      tag: "TENURE",
      value: "1+",
      label: "YEARS EXPERIENCE",
      icon: Clock,
    },
    {
      tag: "TRUST",
      value: `${counts.clients}+`,
      label: "HAPPY CLIENTS",
      icon: HeartHandshake,
    },
    {
      tag: "STACK",
      value: `${counts.skills}+`,
      label: "TECHNOLOGIES",
      icon: MonitorCheck,
    },
  ];

  const pillars = [
    {
      title: "Full-Stack Web",
      icon: LayoutGrid,
      description:
        "End-to-end product interfaces with server rendering and reactive state.",
      tags: ["Next.js", "MERN", "React"],
    },
    {
      title: "Backend & APIs",
      icon: Server,
      description:
        "Modular services, authentication flows, and clean REST architectures.",
      tags: ["NestJS", "Laravel", "API Design"],
    },
    {
      title: "Data & Cloud",
      icon: Database,
      description:
        "Relational schema modeling, containerization, and cloud deployment.",
      tags: ["PostgreSQL", "MySQL", "Docker", "AWS Basics"],
    },
  ];

  return (
    <SectionWrapper id="about">
      <div className="relative flex min-h-screen flex-col justify-center overflow-hidden">
        <div className="relative z-10 w-full px-6 lg:px-12">
          {/* Header Row */}
          <MotionWrap delay={0.1}>
            <div className="mb-8">
              <span className="mb-3 inline-block font-mono text-xs font-semibold uppercase tracking-widest text-emerald-400">
                01 / Profile
              </span>
              <h2 className="mb-2 text-4xl font-bold tracking-tight text-white md:text-5xl">
                About Me
              </h2>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <p className="text-base text-gray-400 sm:text-lg">
                  Passionate about creating exceptional digital experiences
                </p>
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400 transition-colors hover:text-emerald-300"
                >
                  <span>Explore more</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </MotionWrap>

          {loading ? (
            <div className="py-20">
              <Loader size={38} />
            </div>
          ) : (
            <div className="space-y-5">
              {/* Top Bento Row: Bio Card + 2x2 KPI Grid */}
              <div className="grid items-stretch gap-5 lg:grid-cols-12">
                {/* Left Bio Card (No Photo) */}
                <div className="lg:col-span-7">
                  <MotionWrap delay={0.15}>
                    <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#111518]/90 p-6 backdrop-blur-xl sm:p-8">
                      <div>
                        {/* Card Header */}
                        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                          <div className="flex items-center gap-3.5">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                              <Code2 className="h-6 w-6" />
                            </div>
                            <div>
                              <h3 className="text-lg font-bold text-white">
                                {profile?.name || "Madhusudan Patel"}
                              </h3>
                              <p className="text-xs font-medium text-emerald-400">
                                {profile?.headline || "Full-Stack Developer"}
                              </p>
                            </div>
                          </div>

                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Available for projects
                          </span>
                        </div>

                        {/* Bio Paragraph */}
                        <p className="text-base leading-relaxed text-gray-300">
                          {profile?.about ||
                            profile?.description ||
                            "Passionate Full-Stack Developer focused on building fast, maintainable web applications from database schema to responsive UI."}
                        </p>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="mt-8 flex flex-wrap items-center gap-5 border-t border-white/10 pt-5">
                        <a
                          href="#projects"
                          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-emerald-400/50 hover:bg-white/10"
                        >
                          <FolderKanban className="h-4 w-4 text-emerald-400" />
                          View Projects
                        </a>
                        <a
                          href="#journey"
                          className="group inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-gray-300 transition-colors hover:text-emerald-400"
                        >
                          <span>Read my journey</span>
                          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      </div>
                    </div>
                  </MotionWrap>
                </div>

                {/* Right 2x2 KPI Cards */}
                <div className="lg:col-span-5">
                  <MotionWrap delay={0.2}>
                    <div className="grid h-full grid-cols-2 gap-4">
                      {kpis.map((kpi) => {
                        const Icon = kpi.icon;
                        return (
                          <motion.div
                            key={kpi.label}
                            whileHover={{ y: -3 }}
                            transition={{ duration: 0.2 }}
                            className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111518]/90 p-5 backdrop-blur-xl transition-colors hover:border-emerald-400/40"
                          >
                            <div className="mb-6 flex items-center justify-between">
                              <Icon className="h-4 w-4 text-emerald-400" />
                              <span className="font-mono text-[11px] uppercase tracking-widest text-gray-500">
                                {kpi.tag}
                              </span>
                            </div>
                            <div>
                              <div className="mb-1 text-3xl font-bold text-emerald-400 sm:text-4xl">
                                {kpi.value}
                              </div>
                              <div className="font-mono text-[11px] uppercase tracking-wider text-gray-400">
                                {kpi.label}
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </MotionWrap>
                </div>
              </div>

              {/* Bottom Full-Width "What I Do" Card */}
              <MotionWrap delay={0.25}>
                <div className="rounded-2xl border border-white/10 bg-[#111518]/90 p-6 backdrop-blur-xl">
                  <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl font-bold text-white">What I Do</h3>
                    <span className="font-mono text-xs text-gray-500">
                      Core Stack &amp; Engineering Pillars
                    </span>
                  </div>

                  <div className="grid gap-4 md:grid-cols-3">
                    {pillars.map((pillar) => {
                      const Icon = pillar.icon;
                      return (
                        <motion.div
                          key={pillar.title}
                          whileHover={{ y: -3 }}
                          transition={{ duration: 0.2 }}
                          className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-emerald-400/40 hover:bg-white/[0.04]"
                        >
                          <div>
                            <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-white">
                              <Icon className="h-4 w-4 text-emerald-400" />
                              <span>{pillar.title}</span>
                            </div>
                            <p className="mb-5 text-sm leading-relaxed text-gray-400">
                              {pillar.description}
                            </p>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {pillar.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-gray-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </MotionWrap>
            </div>
          )}
        </div>
      </div>
    </SectionWrapper>
  );
}
