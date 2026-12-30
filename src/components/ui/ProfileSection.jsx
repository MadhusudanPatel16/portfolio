import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Sparkles } from "lucide-react";
import ImageSlider from "../core/ImageSlider";
import OrbitalCanvas from "../core/OrbitalCanvas";
import TextReveal from "../core/TextReveal";
import Loader from "../common/Loader";
import { contactInfo } from "../../data/contact.js";
import axiosClient from "../../api/axiosClient";

const PORTAL_TARGETS = [
  { id: "about", code: "01", label: "About" },
  { id: "journey", code: "02", label: "Journey" },
  { id: "skills", code: "03", label: "Skills" },
  { id: "projects", code: "04", label: "Projects" },
];

export default function ProfileSection() {
  const [profile, setProfile] = useState(null);
  const [resumeUrl, setResumeUrl] = useState(null);
  const [loading, setLoading] = useState(true);

  const sliderImages = profile?.background_image
    ? [profile.background_image]
    : [
        "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=1200&h=800&fit=crop",
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1200&h=800&fit=crop",
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=800&fit=crop",
        "https://images.unsplash.com/photo-1559028006-8488655979d7?w=1200&h=800&fit=crop",
      ];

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

  useEffect(() => {
    axiosClient
      .get("/profile")
      .then((res) => setProfile(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    axiosClient
      .get("/resume")
      .then((res) => setResumeUrl(res.data.downloadUrl))
      .catch(() => setResumeUrl(null));
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  if (loading) {
    return (
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950"
      >
        <Loader size={42} />
      </section>
    );
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden bg-slate-950 pt-24 pb-16"
    >
      {/* Keep Original Background Image Slider + Overlay */}
      <div className="absolute inset-0">
        <ImageSlider images={sliderImages} autoSlide slideInterval={5000} />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Segment-Six Inspired Orbital Rings & Starfield Layered Gently Over BG */}
      <div className="pointer-events-none absolute inset-0 z-10 opacity-75">
        <OrbitalCanvas />
      </div>

      {/* Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Welcome Badge, Name, Headline, Skills, CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Welcome to my portfolio
            </motion.div>

            <TextReveal
              as="h1"
              text={`I'm ${profile?.name || ""}`}
              className="text-4xl sm:text-6xl lg:text-7xl font-bold text-white mb-4 tracking-tight"
              delay={0.1}
            />

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-2xl md:text-3xl font-semibold mb-6 bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent"
            >
              {profile?.headline}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto lg:mx-0 mb-8"
            >
              {profile?.description}
            </motion.p>

            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="flex flex-wrap justify-center lg:justify-start gap-2.5 mb-10"
            >
              {profile?.what_i_do?.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-1.5 bg-white/10 border border-white/20 rounded-full text-gray-200 text-sm backdrop-blur-sm hover:border-emerald-400/50 hover:bg-emerald-500/20 transition"
                >
                  {skill}
                </span>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.a
                href="#projects"
                onClick={(e) => scrollToSection(e, "projects")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="cursor-pointer inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-emerald-500 text-black font-semibold text-lg shadow-lg shadow-emerald-500/25 hover:bg-emerald-400 transition"
              >
                View Projects
                <ArrowUpRight className="w-5 h-5" />
              </motion.a>

              <motion.a
                href="#contact"
                onClick={(e) => scrollToSection(e, "contact")}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="cursor-pointer inline-flex items-center justify-center px-8 py-4 rounded-full border-2 border-emerald-500 text-emerald-400 font-semibold text-lg hover:bg-emerald-500 hover:text-black transition"
              >
                Contact Me
              </motion.a>

              {resumeUrl && (
                <motion.button
                  onClick={downloadResume}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="cursor-pointer inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 border border-white/30 text-white font-semibold text-lg backdrop-blur-sm hover:bg-emerald-500 hover:text-black transition"
                >
                  <Download className="w-5 h-5" />
                  Download Resume
                </motion.button>
              )}
            </motion.div>
          </div>

          {/* Right Column: Orbiting Circular Image Portals (Segment-Six Inspired) */}
          <div className="hidden lg:col-span-5 lg:flex lg:items-center lg:justify-center">
            <div className="relative flex h-96 w-96 items-center justify-center">
              {/* Outer rotating ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-emerald-400/25"
              />
              {/* Inner dashed ring */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
                className="absolute inset-10 rounded-full border border-dashed border-cyan-400/35"
              />

              {/* Center Start Journey Button */}
              <motion.button
                type="button"
                onClick={(e) => scrollToSection(e, "about")}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="cursor-pointer relative z-20 flex h-36 w-36 flex-col items-center justify-center rounded-full border border-white/25 bg-black/70 text-center shadow-[0_0_60px_rgba(52,211,153,0.3)] backdrop-blur-xl transition-colors hover:border-emerald-400"
              >
                <Sparkles className="mb-1.5 h-5 w-5 text-emerald-400" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-emerald-300">
                  Start
                </span>
                <span className="text-sm font-bold text-white">Journey</span>
              </motion.button>

              {/* 4 Circular Image Portal Medallions around the Orbit */}
              {PORTAL_TARGETS.map((portal, idx) => {
                const pos = [
                  "-top-6 left-1/2 -translate-x-1/2",
                  "top-1/2 -right-6 -translate-y-1/2",
                  "-bottom-6 left-1/2 -translate-x-1/2",
                  "top-1/2 -left-6 -translate-y-1/2",
                ];
                const imgSrc = sliderImages[idx % sliderImages.length];

                return (
                  <motion.button
                    key={portal.id}
                    type="button"
                    onClick={(e) => scrollToSection(e, portal.id)}
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 3.5 + idx * 0.4,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    whileHover={{ scale: 1.12 }}
                    className={`group absolute ${pos[idx]} cursor-pointer flex h-24 w-24 flex-col items-center justify-center overflow-hidden rounded-full border-2 border-white/30 bg-black/80 shadow-xl backdrop-blur-md transition-colors hover:border-emerald-400`}
                  >
                    <img
                      src={imgSrc}
                      alt={portal.label}
                      className="absolute inset-0 h-full w-full object-cover opacity-50 transition-transform duration-500 group-hover:scale-110 group-hover:opacity-75"
                    />
                    <div className="absolute inset-0 bg-black/45" />
                    <span className="relative z-10 font-mono text-[10px] font-bold text-emerald-300">
                      {portal.code}
                    </span>
                    <span className="relative z-10 text-xs font-semibold text-white">
                      {portal.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile / Tablet Social Links Row */}
        <div className="mt-8 flex items-center justify-center gap-3.5 lg:hidden">
          {contactInfo.socialLinks
            .filter((s) => s.url && s.url !== "#")
            .map((social) => (
              <a
                key={social.name}
                href={social.url}
                target={social.url.startsWith("mailto:") ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={social.name}
                title={social.name}
                className="cursor-pointer flex h-11 w-11 items-center justify-center rounded-full border border-emerald-400/60 bg-black/40 text-emerald-400 backdrop-blur-md transition-all hover:scale-110 hover:bg-emerald-400 hover:text-black"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d={social.icon} />
                </svg>
              </a>
            ))}
        </div>
      </div>

      {/* Desktop Right-Side Vertical Circular Social Links */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="hidden lg:flex fixed-none absolute right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-3.5"
      >
        {contactInfo.socialLinks
          .filter((s) => s.url && s.url !== "#")
          .map((social) => (
            <motion.a
              key={social.name}
              href={social.url}
              target={social.url.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={social.name}
              title={social.name}
              whileHover={{ scale: 1.12 }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer flex h-11 w-11 items-center justify-center rounded-full border border-emerald-400/60 bg-black/50 text-emerald-400 shadow-lg shadow-emerald-500/10 backdrop-blur-md transition-colors hover:border-emerald-400 hover:bg-emerald-400 hover:text-black"
            >
              <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                <path d={social.icon} />
              </svg>
            </motion.a>
          ))}
      </motion.div>
    </section>
  );
}
