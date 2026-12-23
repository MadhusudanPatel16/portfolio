import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { ExternalLink, Github, Sparkles } from 'lucide-react';

export default function ProjectCard({ project }) {
  const imageUrl = project.image;
  const rawLiveUrl = project.live_url || project.liveUrl || '';
  const rawGithubUrl = project.code_url || project.githubUrl || '';
  const hasLiveUrl = Boolean(rawLiveUrl && rawLiveUrl !== '#');
  const hasGithubUrl = Boolean(rawGithubUrl && rawGithubUrl !== '#');
  const tech = project.tech_stack || project.tech || [];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, rgba(16, 185, 129, 0.18), rgba(34, 211, 238, 0.08) 45%, transparent 80%)`;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const openExternal = (url) => {
    if (!url || url === '#') return;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.article
      layout
      onMouseMove={handleMouseMove}
      whileHover={{ y: -8, transition: { type: 'spring', stiffness: 320, damping: 22 } }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 
                 bg-gradient-to-b from-[#111822]/90 to-[#090d14]/95 backdrop-blur-xl
                 shadow-xl shadow-black/40 transition-colors duration-300
                 hover:border-emerald-400/50 hover:shadow-2xl hover:shadow-emerald-500/15"
    >
      {/* Interactive Cursor Spotlight */}
      <motion.div
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlight }}
      />

      {/* Top Gradient Accent Line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-cyan-400 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Image Header */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/50">
        <img
          src={imageUrl}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />

        {/* Diagonal Shimmer Sweep on Hover */}
        <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent skew-x-[-20deg] transition-transform duration-1000 ease-out group-hover:translate-x-full" />

        {/* Bottom Gradient Vignette */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090d14] via-black/25 to-transparent opacity-90" />

        {/* Category Badge */}
        {project.category && (
          <div className="absolute top-3.5 left-3.5 z-20 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/65 px-3 py-1 text-xs font-medium text-gray-100 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {project.category}
          </div>
        )}

        {/* Featured Badge */}
        {project.featured && (
          <motion.div
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-3.5 right-3.5 z-20 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-black shadow-lg shadow-emerald-500/30"
          >
            <Sparkles className="h-3 w-3" />
            Featured
          </motion.div>
        )}
      </div>

      {/* Content */}
      <div className="relative z-20 flex flex-1 flex-col p-6">
        <h3 className="mb-2 text-xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-emerald-300">
          {project.title}
        </h3>

        <p className="mb-5 flex-1 text-sm leading-relaxed text-gray-400 line-clamp-3">
          {project.description}
        </p>

        {/* Tech Stack */}
        {tech.length > 0 && (
          <div className="mb-5 flex flex-wrap gap-1.5">
            {tech.slice(0, 4).map((t, index) => (
              <span
                key={index}
                className="rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300 transition-colors duration-300 group-hover:border-emerald-400/35 group-hover:bg-emerald-500/15"
              >
                {t}
              </span>
            ))}
            {tech.length > 4 && (
              <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-gray-400">
                +{tech.length - 4}
              </span>
            )}
          </div>
        )}

        {/* Action Footer */}
        <div className="mt-auto flex items-center gap-3 border-t border-white/10 pt-4">
          <motion.button
            type="button"
            disabled={!hasLiveUrl}
            whileHover={hasLiveUrl ? { scale: 1.03 } : undefined}
            whileTap={hasLiveUrl ? { scale: 0.97 } : undefined}
            onClick={() => openExternal(rawLiveUrl)}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
              hasLiveUrl
                ? 'cursor-pointer bg-gradient-to-r from-emerald-400 to-cyan-400 text-black shadow-md shadow-emerald-500/25 hover:brightness-110 hover:shadow-lg hover:shadow-emerald-500/35'
                : 'cursor-not-allowed border border-white/10 bg-white/5 text-gray-500'
            }`}
          >
            <ExternalLink className="h-4 w-4" />
            Live Demo
          </motion.button>

          <motion.button
            type="button"
            disabled={!hasGithubUrl}
            whileHover={hasGithubUrl ? { scale: 1.03 } : undefined}
            whileTap={hasGithubUrl ? { scale: 0.97 } : undefined}
            onClick={() => openExternal(rawGithubUrl)}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
              hasGithubUrl
                ? 'cursor-pointer border border-white/15 bg-white/5 text-white hover:border-emerald-400/50 hover:bg-white/10 hover:text-emerald-200'
                : 'cursor-not-allowed border border-white/10 bg-white/5 text-gray-500'
            }`}
          >
            <Github className="h-4 w-4" />
            Code
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
