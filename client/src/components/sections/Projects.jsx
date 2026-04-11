import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiGithub, FiExternalLink, FiCheck, FiLayers, FiGlobe, FiWifi, FiGrid } from 'react-icons/fi'
import { projects } from '../../data/portfolio'
import SectionTitle from '../ui/SectionTitle'
import AnimatedSection from '../ui/AnimatedSection'

const FILTERS = [
  { id: 'all', label: 'All Projects', icon: FiGrid },
  { id: 'web', label: 'Web Dev', icon: FiGlobe },
  { id: 'fullstack', label: 'Full Stack', icon: FiLayers },
  { id: 'networking', label: 'Networking', icon: FiWifi },
]

function ProjectCard({ project, index, isDark }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      whileHover={{ y: -6 }}
      className={`group relative rounded-3xl border overflow-hidden
                  transition-all duration-300 cursor-default ${
        isDark
          ? 'bg-slate-900 border-slate-800 hover:border-slate-700 hover:shadow-card-hover'
          : 'bg-white border-slate-200 hover:border-slate-300 shadow-card hover:shadow-card-hover'
      }`}
    >
      {/* Project header gradient */}
      <div className={`relative h-44 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
        <div className="absolute inset-0 bg-black/20" />
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-grid-dark opacity-30" />
        {/* Floating orbs */}
        <div className="absolute -top-6 -right-6 w-28 h-28 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute bottom-0 left-0 w-20 h-20 rounded-full bg-white/5 blur-xl" />

        {/* Tags overlay */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          {project.category.map(cat => (
            <span
              key={cat}
              className="px-2.5 py-1 rounded-lg bg-black/30 backdrop-blur-sm text-white text-[10px]
                         font-semibold uppercase tracking-wide border border-white/20"
            >
              {cat}
            </span>
          ))}
        </div>

        {/* Featured badge */}
        {project.featured && (
          <div className="absolute top-4 right-4 px-2.5 py-1 rounded-lg bg-yellow-400/20
                          backdrop-blur-sm border border-yellow-400/30 text-yellow-300
                          text-[10px] font-semibold uppercase tracking-wide">
            Featured
          </div>
        )}

        {/* Action links */}
        <div className="absolute bottom-4 right-4 flex gap-2 translate-y-2 opacity-0
                        group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              className="p-2 rounded-xl bg-black/40 backdrop-blur-sm border border-white/20
                         text-white hover:bg-black/60 transition-colors duration-200"
            >
              <FiGithub size={15} />
            </a>
          )}
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              onClick={e => e.stopPropagation()}
              className="p-2 rounded-xl bg-black/40 backdrop-blur-sm border border-white/20
                         text-white hover:bg-black/60 transition-colors duration-200"
            >
              <FiExternalLink size={15} />
            </a>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className={`text-lg font-bold mb-2 group-hover:text-cyan-400 transition-colors duration-200 ${
          isDark ? 'text-white' : 'text-slate-900'
        }`}>
          {project.title}
        </h3>

        <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          {project.description}
        </p>

        {/* Key highlights */}
        {project.highlights && (
          <ul className="space-y-1.5 mb-5">
            {project.highlights.map(h => (
              <li key={h} className="flex items-start gap-2 text-xs">
                <FiCheck size={12} className="text-cyan-400 mt-0.5 shrink-0" />
                <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>{h}</span>
              </li>
            ))}
          </ul>
        )}

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map(tag => (
            <span
              key={tag}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium border ${
                isDark
                  ? 'bg-slate-800 border-slate-700 text-slate-400'
                  : 'bg-slate-50 border-slate-200 text-slate-500'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom glow on hover */}
      <div className={`absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r ${project.gradient}
                       opacity-0 group-hover:opacity-60 transition-opacity duration-300`} />
    </motion.div>
  )
}

export default function Projects({ theme }) {
  const [activeFilter, setActiveFilter] = useState('all')
  const isDark = theme === 'dark'

  const filtered = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.category.includes(activeFilter))

  return (
    <section
      id="projects"
      className={`section-wrapper ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}
    >
      <div className="container-max">
        <SectionTitle
          label="Portfolio"
          title="Projects That Speak Louder"
          subtitle="A curated selection of web applications and network engineering projects built with precision and purpose."
          theme={theme}
        />

        {/* ── Filter buttons ─────────────────────────── */}
        <AnimatedSection delay={0.1}>
          <div className="flex flex-wrap justify-center gap-2.5 mb-12">
            {FILTERS.map(filter => {
              const Icon = filter.icon
              const isActive = filter.id === activeFilter
              return (
                <motion.button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium
                              transition-all duration-200 border ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white border-transparent shadow-glow-sm'
                      : isDark
                        ? 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-white'
                        : 'bg-white border-slate-200 text-slate-500 hover:border-slate-300 hover:text-slate-800'
                  }`}
                >
                  <Icon size={14} />
                  {filter.label}
                  <span className={`text-xs font-bold px-1.5 py-0.5 rounded-md ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : isDark ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'
                  }`}>
                    {filter.id === 'all' ? projects.length : projects.filter(p => p.category.includes(filter.id)).length}
                  </span>
                </motion.button>
              )
            })}
          </div>
        </AnimatedSection>

        {/* ── Project grid ────────────────────────────── */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                isDark={isDark}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* No results */}
        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className={isDark ? 'text-slate-400' : 'text-slate-500'}>
              No projects found in this category.
            </p>
          </motion.div>
        )}

        {/* GitHub CTA */}
        <AnimatedSection delay={0.3} className="mt-14 text-center">
          <div className={`inline-flex flex-col sm:flex-row items-center gap-4 px-8 py-6 rounded-3xl border ${
            isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
          }`}>
            <div className="text-left">
              <p className={`font-semibold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                Want to see more?
              </p>
              <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Browse all repositories on GitHub
              </p>
            </div>
            <a
              href="https://github.com/hazemzidan7"
              target="_blank"
              rel="noopener noreferrer"
            >
              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2.5 px-6 py-3 rounded-2xl
                           bg-gradient-to-r from-slate-700 to-slate-800
                           text-white font-semibold text-sm
                           hover:from-slate-600 hover:to-slate-700
                           border border-slate-600 transition-all"
              >
                <FiGithub size={16} />
                View GitHub Profile
              </motion.div>
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
