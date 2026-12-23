import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, FolderGit2 } from 'lucide-react';
import Container from '../components/common/Container';
import SectionWrapper from '../components/layout/SectionWrapper';
import MotionWrap from '../components/core/MotionWrap';
import ProjectCard from '../components/ui/ProjectCard';
import Loader from '../components/common/Loader';
import axiosClient from '../api/axiosClient';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axiosClient
      .get('/projects')
      .then((res) => setProjects(res.data || []))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const unique = new Set(projects.map((p) => p.category).filter(Boolean));
    return ['all', ...unique];
  }, [projects]);

  const categoryCounts = useMemo(() => {
    const counts = { all: projects.length };
    for (const p of projects) {
      if (p.category) {
        counts[p.category] = (counts[p.category] || 0) + 1;
      }
    }
    return counts;
  }, [projects]);

  const filteredProjects = useMemo(
    () =>
      filter === 'all'
        ? projects
        : projects.filter((p) => p.category === filter),
    [projects, filter]
  );

  return (
    <SectionWrapper id="projects">
      <div className="relative overflow-hidden">
        {/* Ambient Animated Glow Orbs */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.25, 0.4, 0.25] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-emerald-500/15 blur-[110px]"
        />
        <motion.div
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.35, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute top-1/3 right-1/4 h-80 w-80 rounded-full bg-cyan-500/15 blur-[120px]"
        />

        <Container>
          {/* Header */}
          <MotionWrap delay={0.1}>
            <div className="relative z-10 mb-14 text-center">
              <motion.span
                initial={{ opacity: 0, y: -10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-300 backdrop-blur-md"
              >
                <FolderGit2 className="h-3.5 w-3.5" />
                Selected Work
              </motion.span>
              <h2 className="mb-4 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent md:text-5xl">
                Featured Projects
              </h2>
              <p className="mx-auto max-w-2xl text-lg text-gray-400">
                Explore my recent work and side projects built with modern web technologies, clean architecture, and attention to detail.
              </p>
            </div>
          </MotionWrap>

          {/* Filter Pills */}
          {!loading && categories.length > 1 && (
            <MotionWrap delay={0.15}>
              <div className="relative z-10 mb-12 flex flex-wrap justify-center gap-2.5">
                {categories.map((category) => {
                  const isActive = filter === category;
                  const label =
                    category.charAt(0).toUpperCase() + category.slice(1);
                  return (
                    <motion.button
                      key={category}
                      type="button"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => setFilter(category)}
                      className={`relative cursor-pointer rounded-full px-5 py-2 text-sm font-medium transition-colors duration-200 ${
                        isActive
                          ? 'text-black'
                          : 'border border-white/10 bg-white/5 text-gray-300 hover:border-white/20 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="homeProjectFilterPill"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 shadow-lg shadow-emerald-500/25"
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-2">
                        {label}
                        <span
                          className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold ${
                            isActive
                              ? 'bg-black/15 text-black'
                              : 'bg-white/10 text-gray-400'
                          }`}
                        >
                          {categoryCounts[category] ?? 0}
                        </span>
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </MotionWrap>
          )}

          {/* Loading Spinner */}
          {loading && (
            <div className="relative z-10 py-20">
              <Loader size={38} />
            </div>
          )}

          {/* Projects Grid */}
          {!loading && (
            <motion.div
              layout
              className="relative z-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project._id || project.title}
                    layout
                    initial={{ opacity: 0, y: 28, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.06,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <ProjectCard project={project} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {/* Empty State */}
          {!loading && filteredProjects.length === 0 && (
            <div className="relative z-10 rounded-2xl border border-white/10 bg-white/[0.02] py-14 text-center">
              <p className="text-lg text-gray-400">
                No projects found in this category.
              </p>
            </div>
          )}

          {/* View All CTA */}
          <MotionWrap delay={0.3}>
            <div className="relative z-10 mt-16 text-center">
              <Link
                to="/projects"
                className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full border border-emerald-500/50 bg-emerald-500/10 px-8 py-3.5 text-base font-semibold text-emerald-300 transition-all duration-300 hover:border-emerald-400 hover:bg-gradient-to-r hover:from-emerald-400 hover:to-cyan-400 hover:text-black hover:shadow-xl hover:shadow-emerald-500/25"
              >
                <span>View All Projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
              </Link>
            </div>
          </MotionWrap>
        </Container>
      </div>
    </SectionWrapper>
  );
}
