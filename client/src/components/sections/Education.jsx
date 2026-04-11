import { motion } from 'framer-motion'
import { FiBook, FiCalendar, FiMapPin, FiAward, FiCheckCircle } from 'react-icons/fi'
import { education } from '../../data/portfolio'
import SectionTitle from '../ui/SectionTitle'
import AnimatedSection from '../ui/AnimatedSection'

export default function Education({ theme }) {
  const isDark = theme === 'dark'
  const edu = education[0]

  return (
    <section
      className={`section-wrapper ${isDark ? 'bg-slate-950' : 'bg-white'}`}
    >
      <div className="container-max">
        <SectionTitle
          label="Education"
          title="Academic Foundation"
          subtitle="Formal education backed by real-world application — graduating at the top of the class."
          theme={theme}
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Main education card */}
          <AnimatedSection direction="left">
            <motion.div
              whileHover={{ y: -4 }}
              className={`relative p-8 rounded-3xl border overflow-hidden transition-all duration-300 ${
                isDark
                  ? 'bg-slate-900 border-slate-800 hover:border-cyan-500/30 hover:shadow-glow-cyan'
                  : 'bg-white border-slate-200 shadow-card hover:shadow-card-hover'
              }`}
            >
              {/* Gradient corner decoration */}
              <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full
                              bg-gradient-to-br from-cyan-500/10 to-violet-500/10 blur-3xl" />

              {/* Header */}
              <div className="relative flex items-start gap-5 mb-7">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-violet-600
                                flex items-center justify-center shrink-0 shadow-glow-cyan">
                  <FiBook size={26} className="text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider
                                     bg-amber-500/10 border border-amber-500/20 text-amber-400">
                      {edu.gpa}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider
                                     bg-cyan-500/10 border border-cyan-500/20 text-cyan-400">
                      {edu.achievement}
                    </span>
                  </div>
                  <h3 className={`text-xl font-bold mb-0.5 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {edu.degree}
                  </h3>
                  <p className="text-cyan-400 font-semibold text-sm">{edu.field}</p>
                </div>
              </div>

              {/* Meta info */}
              <div className="relative space-y-3 mb-7">
                <div className={`flex items-center gap-3 text-sm ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                  <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                    <FiAward size={13} className="text-cyan-400" />
                  </div>
                  <span className="font-medium">{edu.institution}</span>
                </div>
                <div className={`flex items-center gap-3 text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                    <FiMapPin size={13} className="text-cyan-400" />
                  </div>
                  {edu.location}
                </div>
                <div className={`flex items-center gap-3 text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  <div className={`p-2 rounded-lg border ${isDark ? 'bg-slate-800 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                    <FiCalendar size={13} className="text-cyan-400" />
                  </div>
                  {edu.period}
                </div>
              </div>

              {/* Achievement highlight */}
              <div className="relative p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 to-orange-500/10
                               border border-amber-500/20">
                <div className="flex items-center gap-3">
                  <FiAward size={20} className="text-amber-400 shrink-0" />
                  <div>
                    <div className="text-sm font-bold text-amber-400">Academic Distinction</div>
                    <div className={`text-xs mt-0.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      Achieved 1st place in the faculty, demonstrating exceptional performance
                      in both theoretical and practical subjects.
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatedSection>

          {/* Coursework */}
          <AnimatedSection direction="right" delay={0.15}>
            <div className={`p-8 rounded-3xl border ${
              isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-card'
            }`}>
              <h4 className={`text-base font-bold uppercase tracking-wider mb-6 ${
                isDark ? 'text-slate-300' : 'text-slate-700'
              }`}>
                Key Coursework
              </h4>
              <div className="space-y-3 mb-8">
                {edu.courses.map((course, i) => (
                  <motion.div
                    key={course}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border transition-colors duration-200 ${
                      isDark
                        ? 'bg-slate-800/40 border-slate-800 hover:border-slate-700'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <FiCheckCircle size={15} className="text-cyan-400 shrink-0" />
                    <span className={`text-sm font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                      {course}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* What I learned */}
              <div className={`p-5 rounded-2xl border ${
                isDark ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
              }`}>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  My university education gave me the theoretical foundations in computer science
                  and networking, while my hands-on work at EELU, Altarik, and HZ Dot Company
                  transformed that knowledge into real-world expertise.
                </p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
