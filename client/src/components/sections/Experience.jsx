import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiBriefcase, FiCalendar, FiMapPin, FiCheck } from 'react-icons/fi'
import { experience } from '../../data/portfolio'
import SectionTitle from '../ui/SectionTitle'
import AnimatedSection from '../ui/AnimatedSection'

const colorTokens = {
  cyan: {
    dot: 'bg-cyan-400',
    ring: 'border-cyan-400/30',
    badge: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    icon: 'text-cyan-400',
    glow: 'shadow-glow-cyan',
    border: 'group-hover:border-cyan-500/30',
    check: 'text-cyan-400',
  },
  violet: {
    dot: 'bg-violet-400',
    ring: 'border-violet-400/30',
    badge: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
    icon: 'text-violet-400',
    glow: 'shadow-glow-violet',
    border: 'group-hover:border-violet-500/30',
    check: 'text-violet-400',
  },
  emerald: {
    dot: 'bg-emerald-400',
    ring: 'border-emerald-400/30',
    badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    icon: 'text-emerald-400',
    glow: '',
    border: 'group-hover:border-emerald-500/30',
    check: 'text-emerald-400',
  },
}

function ExperienceCard({ exp, index, isDark }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const colors = colorTokens[exp.color] || colorTokens.cyan

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`group relative ${
        index % 2 === 0 ? 'lg:pr-[calc(50%+2rem)]' : 'lg:pl-[calc(50%+2rem)]'
      }`}
    >
      {/* Timeline dot — only on lg */}
      <div className={`hidden lg:flex absolute top-8 ${
        index % 2 === 0 ? 'right-[calc(50%-1.25rem)]' : 'left-[calc(50%-1.25rem)]'
      } items-center justify-center`}>
        <div className={`relative z-10 w-10 h-10 rounded-full border-2 ${colors.ring}
                          ${isDark ? 'bg-slate-950' : 'bg-white'} flex items-center justify-center`}>
          <div className={`w-3.5 h-3.5 rounded-full ${colors.dot}`} />
          {exp.current && (
            <span className={`absolute inset-0 rounded-full border-2 ${colors.ring} animate-ping opacity-60`} />
          )}
        </div>
      </div>

      {/* Card */}
      <motion.div
        whileHover={{ y: -4 }}
        className={`relative p-7 rounded-3xl border transition-all duration-300 ${
          isDark
            ? `bg-slate-900 border-slate-800 ${colors.border}`
            : `bg-white border-slate-200 shadow-card hover:shadow-card-hover ${colors.border}`
        }`}
      >
        {/* Current badge */}
        {exp.current && (
          <div className="absolute top-6 right-6">
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold
                             border ${colors.badge}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${colors.dot} animate-pulse`} />
              Current
            </div>
          </div>
        )}

        {/* Header */}
        <div className="flex items-start gap-4 mb-5">
          <div className={`p-3 rounded-2xl border ${colors.badge}`}>
            <FiBriefcase size={20} className={colors.icon} />
          </div>
          <div className="flex-1">
            <h3 className={`text-lg font-bold mb-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {exp.role}
            </h3>
            <p className={`font-semibold text-sm ${colors.icon}`}>{exp.company}</p>
          </div>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap gap-4 mb-6">
          <div className={`flex items-center gap-1.5 text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            <FiCalendar size={12} className={colors.icon} />
            <span>{exp.period}</span>
          </div>
          <div className={`flex items-center gap-1.5 text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
            <FiMapPin size={12} className={colors.icon} />
            <span>{exp.location}</span>
          </div>
          <span className={`px-2.5 py-1 rounded-lg border text-[10px] font-semibold uppercase tracking-wide ${colors.badge}`}>
            {exp.type}
          </span>
        </div>

        {/* Description */}
        <ul className="space-y-2.5">
          {exp.description.map((item, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <FiCheck size={14} className={`${colors.check} mt-0.5 shrink-0`} />
              <span className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                {item}
              </span>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  )
}

export default function Experience({ theme }) {
  const isDark = theme === 'dark'

  return (
    <section
      id="experience"
      className={`section-wrapper ${isDark ? 'bg-slate-950' : 'bg-white'}`}
    >
      <div className="container-max">
        <SectionTitle
          label="Experience"
          title="Career Journey"
          subtitle="Three years of delivering real impact across network engineering, full stack development, and technical education."
          theme={theme}
        />

        {/* Timeline */}
        <div className="relative">
          {/* Center line (desktop) */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2
                          bg-gradient-to-b from-transparent via-slate-800 to-transparent" />

          <div className="space-y-8 lg:space-y-12">
            {experience.map((exp, i) => (
              <ExperienceCard key={exp.id} exp={exp} index={i} isDark={isDark} />
            ))}
          </div>
        </div>

        {/* Career start indicator */}
        <AnimatedSection delay={0.3} className="mt-12 flex justify-center">
          <div className={`flex items-center gap-3 px-5 py-2.5 rounded-full border text-sm ${
            isDark
              ? 'bg-slate-900 border-slate-800 text-slate-400'
              : 'bg-slate-50 border-slate-200 text-slate-500'
          }`}>
            <div className="w-2 h-2 rounded-full bg-slate-600" />
            Career started 2020
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
