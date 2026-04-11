import { motion } from 'framer-motion'
import { FiAward, FiCalendar, FiShield } from 'react-icons/fi'
import { certifications } from '../../data/portfolio'
import SectionTitle from '../ui/SectionTitle'
import AnimatedSection from '../ui/AnimatedSection'

const colorTokens = {
  cyan: {
    bg: 'bg-cyan-500/10',
    border: 'border-cyan-500/20',
    text: 'text-cyan-400',
    badge: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400',
    glow: 'hover:border-cyan-500/30',
  },
  blue: {
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
    text: 'text-blue-400',
    badge: 'bg-blue-500/10 border-blue-500/30 text-blue-400',
    glow: 'hover:border-blue-500/30',
  },
  violet: {
    bg: 'bg-violet-500/10',
    border: 'border-violet-500/20',
    text: 'text-violet-400',
    badge: 'bg-violet-500/10 border-violet-500/30 text-violet-400',
    glow: 'hover:border-violet-500/30',
  },
  emerald: {
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
    text: 'text-emerald-400',
    badge: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
    glow: 'hover:border-emerald-500/30',
  },
  indigo: {
    bg: 'bg-indigo-500/10',
    border: 'border-indigo-500/20',
    text: 'text-indigo-400',
    badge: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400',
    glow: 'hover:border-indigo-500/30',
  },
  amber: {
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
    text: 'text-amber-400',
    badge: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
    glow: 'hover:border-amber-500/30',
  },
  rose: {
    bg: 'bg-rose-500/10',
    border: 'border-rose-500/20',
    text: 'text-rose-400',
    badge: 'bg-rose-500/10 border-rose-500/30 text-rose-400',
    glow: 'hover:border-rose-500/30',
  },
}

function CertCard({ cert, index, isDark }) {
  const colors = colorTokens[cert.color] || colorTokens.cyan

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      whileHover={{ y: -6, scale: 1.01 }}
      className={`group relative p-6 rounded-2xl border transition-all duration-300 ${
        isDark
          ? `bg-slate-900 border-slate-800 ${colors.glow}`
          : `bg-white border-slate-200 shadow-sm hover:shadow-md ${colors.glow}`
      }`}
    >
      {/* Top accent line */}
      <div className={`absolute top-0 left-0 right-0 h-px ${colors.bg} ${colors.border} border-t`} />

      {/* Icon */}
      <div className={`w-11 h-11 rounded-xl ${colors.bg} ${colors.border} border
                        flex items-center justify-center mb-4`}>
        <FiAward size={20} className={colors.text} />
      </div>

      {/* Category badge */}
      <div className="mb-3">
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg
                          text-[10px] font-bold uppercase tracking-wider border ${colors.badge}`}>
          <FiShield size={9} />
          {cert.category}
        </span>
      </div>

      {/* Name */}
      <h3 className={`text-sm font-bold leading-snug mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
        {cert.name}
      </h3>

      {/* Issuer */}
      <p className={`text-xs leading-relaxed mb-3 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
        {cert.issuer}
      </p>

      {/* Year */}
      <div className={`flex items-center gap-1.5 text-xs font-medium ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
        <FiCalendar size={11} />
        {cert.year}
      </div>

      {/* Hover glow */}
      <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100
                        transition-opacity duration-300 ${colors.bg} pointer-events-none`} />
    </motion.div>
  )
}

export default function Certifications({ theme }) {
  const isDark = theme === 'dark'

  const categories = [...new Set(certifications.map(c => c.category))]

  return (
    <section
      className={`section-wrapper ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}
    >
      <div className="container-max">
        <SectionTitle
          label="Certifications"
          title="Credentials & Training"
          subtitle="Formal recognition of expertise across web development, networking, cybersecurity, and professional development."
          theme={theme}
        />

        {/* Category summary */}
        <AnimatedSection delay={0.1}>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(cat => (
              <span
                key={cat}
                className={`px-4 py-2 rounded-xl text-sm font-medium border ${
                  isDark
                    ? 'bg-slate-800 border-slate-700 text-slate-300'
                    : 'bg-white border-slate-200 text-slate-600 shadow-sm'
                }`}
              >
                {cat}
              </span>
            ))}
          </div>
        </AnimatedSection>

        {/* Cert grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {certifications.map((cert, i) => (
            <CertCard key={cert.id} cert={cert} index={i} isDark={isDark} />
          ))}
        </div>

        {/* NTI highlight */}
        <AnimatedSection delay={0.3} className="mt-12">
          <div className={`p-8 rounded-3xl border ${
            isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200 shadow-card'
          }`}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600
                              flex items-center justify-center shrink-0 shadow-glow-cyan">
                <FiAward size={28} className="text-white" />
              </div>
              <div className="flex-1">
                <h4 className={`text-lg font-bold mb-1.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  NTI Triple Certification
                </h4>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Successfully completed three specialized diplomas at the National Telecommunication Institute (NTI) —
                  covering Web Development, Networking, and Cybersecurity — demonstrating broad technical competency
                  across the full stack of modern IT infrastructure.
                </p>
              </div>
              <div className="flex gap-2 shrink-0">
                {['Web Dev', 'Networking', 'Security'].map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-xl text-xs font-semibold
                               bg-cyan-500/10 border border-cyan-500/20 text-cyan-400"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
