import { motion } from 'framer-motion';
import { ExternalLink, Github, Sparkles } from 'lucide-react';

export default function ProjectCard({ project }) {
  const imageUrl = project.image;
  const rawLiveUrl = project.live_url || project.liveUrl || '';
  const rawGithubUrl = project.code_url || project.githubUrl || '';
  const hasLiveUrl = Boolean(rawLiveUrl && rawLiveUrl !== '#');
  const hasGithubUrl = Boolean(rawGithubUrl && rawGithubUrl !== '#');
  const tech = project.tech_stack || project.tech || [];

  const openExternal = (url) => {
    if (!url || url === '#') return;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <motion.article
      layout
      className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 
                 bg-gradient-to-b from-[#111822]/90 to-[#090d14]/95 backdrop-blur-xl
                 shadow-xl shadow-black/40"
    >
      {/* Image Header */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/50">
        <img
          src={imageUrl}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover"
        />

        {/* Bottom Gradient Vignette */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090d14] via-black/25 to-transparent opacity-90" />

        {/* Category Badge */}
        {project.category && (
          <div className="absolute top-3.5 left-3.5 z-20 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/65 px-3 py-1 text-xs font-medium text-gray-100 backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {project.category}
          </div>
        )}

        {/* Featured Badge */}
        {project.featured && (
          <div className="absolute top-3.5 right-3.5 z-20 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-black shadow-lg shadow-emerald-500/30">
            <Sparkles className="h-3 w-3" />
            Featured
          </div>
        )}
      </div>

      {/* Content */}
      <div className="relative z-20 flex flex-1 flex-col p-6">
        <h3 className="mb-2 text-xl font-bold tracking-tight text-white">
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
                className="rounded-md border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300"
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
          <button
            type="button"
            disabled={!hasLiveUrl}
            onClick={() => openExternal(rawLiveUrl)}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold ${
              hasLiveUrl
                ? 'cursor-pointer bg-gradient-to-r from-emerald-400 to-cyan-400 text-black shadow-md shadow-emerald-500/25'
                : 'cursor-not-allowed border border-white/10 bg-white/5 text-gray-500'
            }`}
          >
            <ExternalLink className="h-4 w-4" />
            Live Demo
          </button>

          <button
            type="button"
            disabled={!hasGithubUrl}
            onClick={() => openExternal(rawGithubUrl)}
            className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold ${
              hasGithubUrl
                ? 'cursor-pointer border border-white/15 bg-white/5 text-white'
                : 'cursor-not-allowed border border-white/10 bg-white/5 text-gray-500'
            }`}
          >
            <Github className="h-4 w-4" />
            Code
          </button>
        </div>
      </div>
    </motion.article>
  );
}
