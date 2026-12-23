import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, FolderGit2, Search, X } from 'lucide-react';
import Container from '../components/common/Container';
import SectionWrapper from '../components/layout/SectionWrapper';
import MotionWrap from '../components/core/MotionWrap';
import ProjectCard from '../components/ui/ProjectCard';
import Loader from '../components/common/Loader';
import axiosClient from '../api/axiosClient';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axiosClient.get('/projects');
        setProjects(res.data || []);
      } catch (error) {
        console.error('Error fetching projects:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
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

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesCategory = filter === 'all' || p.category === filter;
      if (!matchesCategory) return false;
      if (!query) return true;

      const tech = (p.tech_stack || p.tech || []).join(' ').toLowerCase();
      return (
        (p.title || '').toLowerCase().includes(query) ||
        (p.description || '').toLowerCase().includes(query) ||
        tech.includes(query)
      );
    });
  }, [projects, filter, searchQuery]);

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
          {/* Back Link & Heading */}
          <MotionWrap delay={0.1}>
            <div className="relative z-10">
              <Link
                to="/"
                className="group mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-gray-300 backdrop-blur-md transition-all hover:border-emerald-500/40 hover:text-emerald-300"
              >
                <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
                Back to Home
              </Link>

              <div className="mb-12 text-center">
                <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-300 backdrop-blur-md">
                  <FolderGit2 className="h-3.5 w-3.5" />
                  Portfolio Archive
                </span>
                <h1 className="mb-4 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent md:text-5xl">
                  All Projects
                </h1>
                <p className="mx-auto max-w-2xl text-lg text-gray-400">
                  Browse all my web applications, experiments, and production builds.
                </p>
              </div>
            </div>
          </MotionWrap>

          {/* Search & Filter Controls */}
          {!loading && (
            <MotionWrap delay={0.15}>
              <div className="relative z-10 mb-12 flex flex-col items-center justify-between gap-5">
                {/* Search Bar */}
                <div className="relative w-full max-w-md">
                  <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search by title, description, or tech..."
                    className="w-full rounded-full border border-white/15 bg-white/5 py-2.5 pr-10 pl-11 text-sm text-white placeholder-gray-400 backdrop-blur-md transition-all focus:border-emerald-400/60 focus:bg-white/[0.08] focus:shadow-lg focus:shadow-emerald-500/10 focus:outline-none"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute top-1/2 right-3 -translate-y-1/2 cursor-pointer rounded-full p-1 text-gray-400 hover:bg-white/10 hover:text-white"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {/* Category Pills */}
                {categories.length > 1 && (
                  <div className="flex flex-wrap justify-center gap-2.5">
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
                              layoutId="projectsPageFilterPill"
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
                )}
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
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.05,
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
              <p className="mb-3 text-lg text-gray-400">
                No projects match your current filter.
              </p>
              {(filter !== 'all' || searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setFilter('all');
                    setSearchQuery('');
                  }}
                  className="cursor-pointer rounded-full border border-emerald-500/40 bg-emerald-500/10 px-5 py-2 text-sm font-medium text-emerald-300 hover:bg-emerald-500/20"
                >
                  Reset Filters
                </button>
              )}
            </div>
          )}
        </Container>
      </div>
    </SectionWrapper>
  );
}
