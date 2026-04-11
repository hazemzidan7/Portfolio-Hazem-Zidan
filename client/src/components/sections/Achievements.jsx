import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiUsers, FiCode, FiClock, FiAward } from 'react-icons/fi'
import { achievements } from '../../data/portfolio'
import useCountUp from '../../hooks/useCountUp'
import SectionTitle from '../ui/SectionTitle'
import AnimatedSection from '../ui/AnimatedSection'

const iconMap = {
  students: FiUsers,
  projects: FiCode,
  years: FiClock,
  rank: FiAward,
}

const cardStyles = [
  {
    gradient: 'from-cyan-500 to-blue-600',
    glow: 'hover:shadow-glow-cyan',
    badge: 'bg-cyan-500/10 border-cyan-500/20',
    icon: 'text-cyan-400',
    num: 'text-cyan-400',
  },
  {
    gradient: 'from-violet-500 to-purple-600',
    glow: 'hover:shadow-glow-violet',
    badge: 'bg-violet-500/10 border-violet-500/20',
    icon: 'text-violet-400',
    num: 'text-violet-400',
  },
  {
    gradient: 'from-emerald-500 to-teal-600',
    glow: '',
    badge: 'bg-emerald-500/10 border-emerald-500/20',
    icon: 'text-emerald-400',
    num: 'text-emerald-400',
  },
  {
    gradient: 'from-amber-500 to-orange-500',
    glow: '',
    badge: 'bg-amber-500/10 border-amber-500/20',
    icon: 'text-amber-400',
    num: 'text-amber-400',
  },
]

function AchievementCard({ achievement, style, index, isDark }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })
  const count = useCountUp(achievement.value, 2200, isInView)
  const Icon = iconMap[achievement.icon] || FiAward

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -8, scale: 1.02 }}
      className={`group relative overflow-hidden p-8 rounded-3xl border
                  transition-all duration-300 ${
        isDark
          ? `bg-slate-900 border-slate-800 hover:border-slate-700 ${style.glow}`
          : `bg-white border-slate-200 shadow-card hover:shadow-card-hover ${style.glow}`
      }`}
    >
      {/* Background gradient on hover */}
      <div className={`absolute inset-0 bg-gradient-to-br ${style.gradient} opacity-0
                        group-hover:opacity-5 transition-opacity duration-500`} />

      {/* Icon */}
      <div className={`w-14 h-14 rounded-2xl border ${style.badge} flex items-center justify-center mb-6`}>
        <Icon size={24} className={style.icon} />
      </div>

      {/* Number */}
      <div className="mb-2">
        <span className={`text-5xl font-black tabular-nums ${style.num}`}>
          {count}
        </span>
        <span className={`text-3xl font-black ${style.num}`}>
          {achievement.suffix}
        </span>
      </div>

      {/* Label */}
      <h3 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
        {achievement.label}
      </h3>

      {/* Description */}
      <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
        {achievement.description}
      </p>

      {/* Decorative bottom gradient line */}
      <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${style.gradient}
                        opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
    </motion.div>
  )
}

export default function Achievements({ theme }) {
  const isDark = theme === 'dark'

  return (
    <section
      className={`section-wrapper ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}
    >
      <div className="container-max">
        <SectionTitle
          label="Achievements"
          title="Impact in Numbers"
          subtitle="Concrete results from years of building, teaching, and engineering — not just lines of code, but real-world outcomes."
          theme={theme}
        />

        {/* Achievement cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mb-16">
          {achievements.map((achievement, i) => (
            <AchievementCard
              key={achievement.id}
              achievement={achievement}
              style={cardStyles[i]}
              index={i}
              isDark={isDark}
            />
          ))}
        </div>

        {/* Highlight banner */}
        <AnimatedSection delay={0.3}>
          <div className={`relative overflow-hidden p-8 sm:p-10 rounded-3xl border ${
            isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200 shadow-card'
          }`}>
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-violet-500/5 to-blue-500/5" />
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className={`text-2xl sm:text-3xl font-black mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Ranked{' '}
                  <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                    #1 in Faculty
                  </span>
                </h3>
                <p className={`text-base leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  Achieved top academic standing at the Faculty of Computers and Information,
                  Egyptian E-Learning University — combining theoretical excellence with
                  hands-on real-world experience.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Institution', value: 'EELU', sub: 'Egyptian E-Learning University' },
                  { label: 'Graduation', value: '2023', sub: 'Bachelor of Computers & IT' },
                  { label: 'Standing', value: '1st', sub: 'Top of graduating class' },
                  { label: 'Period', value: '4 yrs', sub: '2019 – 2023' },
                ].map(({ label, value, sub }) => (
                  <div key={label} className={`p-4 rounded-2xl border ${
                    isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div className={`text-[10px] font-semibold uppercase tracking-wider mb-1 ${
                      isDark ? 'text-slate-500' : 'text-slate-400'
                    }`}>{label}</div>
                    <div className="text-xl font-black text-cyan-400">{value}</div>
                    <div className={`text-xs mt-0.5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>{sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
