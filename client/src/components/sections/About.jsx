import { motion } from 'framer-motion'
import { FiMapPin, FiMail, FiPhone, FiDownload, FiAward, FiUsers, FiCode, FiWifi } from 'react-icons/fi'
import { profile } from '../../data/portfolio'
import SectionTitle from '../ui/SectionTitle'
import AnimatedSection from '../ui/AnimatedSection'

const statCards = [
  { icon: FiUsers, value: '750+', label: 'Students Trained', color: 'cyan' },
  { icon: FiCode, value: '50+', label: 'Projects Delivered', color: 'violet' },
  { icon: FiWifi, value: '3+', label: 'Years Experience', color: 'emerald' },
  { icon: FiAward, value: '#1', label: 'Faculty Rank', color: 'amber' },
]

const colorMap = {
  cyan: { bg: 'bg-cyan-500/10', border: 'border-cyan-500/20', icon: 'text-cyan-400', text: 'text-cyan-400' },
  violet: { bg: 'bg-violet-500/10', border: 'border-violet-500/20', icon: 'text-violet-400', text: 'text-violet-400' },
  emerald: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/20', icon: 'text-emerald-400', text: 'text-emerald-400' },
  amber: { bg: 'bg-amber-500/10', border: 'border-amber-500/20', icon: 'text-amber-400', text: 'text-amber-400' },
}

const contactInfo = [
  { icon: FiMail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: FiPhone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone}` },
  { icon: FiMapPin, label: 'Location', value: profile.location, href: null },
]

export default function About({ theme }) {
  const isDark = theme === 'dark'

  return (
    <section
      id="about"
      className={`section-wrapper ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}
    >
      <div className="container-max">
        <SectionTitle
          label="About Me"
          title="The Engineer Behind the Work"
          subtitle="I bridge the gap between network engineering and software development — a rare combination that lets me build end-to-end solutions."
          theme={theme}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* ── Left: Profile card ─────────────────────── */}
          <AnimatedSection direction="left">
            <div className={`rounded-3xl border p-8 ${
              isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200 shadow-card'
            }`}>
              {/* Avatar */}
              <div className="flex items-start gap-6 mb-8">
                <div className="relative shrink-0">
                  <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500
                                  flex items-center justify-center shadow-glow-cyan">
                    <span className="text-white font-black text-2xl">HZ</span>
                  </div>
                  <span className="absolute -bottom-1.5 -right-1.5 flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-400 border-2 border-slate-950" />
                  </span>
                </div>
                <div>
                  <h3 className={`text-xl font-bold mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {profile.name}
                  </h3>
                  <p className="text-cyan-400 font-medium text-sm mb-2">{profile.title}</p>
                  <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Open to opportunities
                  </div>
                </div>
              </div>

              {/* Contact info */}
              <div className="space-y-3 mb-8">
                {contactInfo.map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg border ${
                      isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'
                    }`}>
                      <Icon size={13} className="text-cyan-400" />
                    </div>
                    <div>
                      <p className={`text-[10px] uppercase tracking-wider font-medium mb-0.5 ${
                        isDark ? 'text-slate-500' : 'text-slate-400'
                      }`}>{label}</p>
                      {href ? (
                        <a href={href} className={`text-sm transition-colors duration-200 ${
                          isDark ? 'text-slate-300 hover:text-cyan-400' : 'text-slate-700 hover:text-cyan-500'
                        }`}>
                          {value}
                        </a>
                      ) : (
                        <p className={`text-sm ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Languages */}
              <div className="mb-8">
                <p className={`text-[10px] uppercase tracking-wider font-medium mb-3 ${
                  isDark ? 'text-slate-500' : 'text-slate-400'
                }`}>Languages</p>
                <div className="flex gap-3">
                  {[
                    { lang: 'Arabic', level: 'Native', pct: 100 },
                    { lang: 'English', level: 'Professional', pct: 80 },
                  ].map(({ lang, level, pct }) => (
                    <div key={lang} className="flex-1">
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className={isDark ? 'text-slate-300 font-medium' : 'text-slate-700 font-medium'}>
                          {lang}
                        </span>
                        <span className={isDark ? 'text-slate-500' : 'text-slate-400'}>{level}</span>
                      </div>
                      <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, delay: 0.3, ease: 'easeOut' }}
                          className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Download CV */}
              <a href="/cv.pdf" download className="block">
                <motion.div
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex items-center justify-center gap-2.5 w-full py-3.5
                             bg-gradient-to-r from-cyan-500 to-blue-600
                             text-white font-semibold rounded-2xl text-sm
                             hover:from-cyan-400 hover:to-blue-500
                             shadow-glow-sm hover:shadow-glow-cyan
                             transition-all duration-200"
                >
                  <FiDownload size={16} />
                  Download Resume
                </motion.div>
              </a>
            </div>
          </AnimatedSection>

          {/* ── Right: Bio + Stats ─────────────────────── */}
          <div className="space-y-8">
            <AnimatedSection direction="right" delay={0.1}>
              <div className="space-y-5">
                {profile.bio.map((para, i) => (
                  <p
                    key={i}
                    className={`text-base sm:text-lg leading-relaxed ${
                      isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {para}
                  </p>
                ))}
              </div>
            </AnimatedSection>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {statCards.map((card, i) => {
                const colors = colorMap[card.color]
                return (
                  <AnimatedSection key={card.label} delay={0.2 + i * 0.08} direction="up">
                    <motion.div
                      whileHover={{ y: -4, scale: 1.02 }}
                      className={`p-5 rounded-2xl border transition-all duration-300 ${
                        isDark
                          ? `bg-slate-950 ${colors.border} ${colors.bg}`
                          : `bg-white border-slate-200 shadow-sm hover:shadow-md`
                      }`}
                    >
                      <div className={`p-2.5 rounded-xl ${colors.bg} ${colors.border} border w-fit mb-3`}>
                        <card.icon size={18} className={colors.icon} />
                      </div>
                      <div className={`text-3xl font-black mb-1 ${colors.text}`}>
                        {card.value}
                      </div>
                      <div className={`text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                        {card.label}
                      </div>
                    </motion.div>
                  </AnimatedSection>
                )
              })}
            </div>

            {/* Core competencies */}
            <AnimatedSection delay={0.5}>
              <div className={`p-6 rounded-2xl border ${
                isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <h4 className={`text-sm font-semibold uppercase tracking-wider mb-4 ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}>Core Competencies</h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    'Network Design', 'Full Stack Dev', 'IT Support',
                    'Technical Training', 'CCNA', 'REST APIs',
                    'System Admin', 'Agile', 'Linux'
                  ].map(tag => (
                    <span
                      key={tag}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                        isDark
                          ? 'bg-slate-800/60 border-slate-700 text-slate-300'
                          : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  )
}
