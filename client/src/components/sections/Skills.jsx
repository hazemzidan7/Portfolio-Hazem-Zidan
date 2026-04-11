import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiCode, FiServer, FiWifi, FiTerminal, FiTool,
  FiCpu
} from 'react-icons/fi'
import {
  SiHtml5, SiCss, SiJavascript, SiBootstrap, SiJquery,
  SiNodedotjs, SiExpress, SiMongodb,
  SiCisco, SiLinux,
  SiGit, SiWordpress,
} from 'react-icons/si'
import { TbApi, TbBrandMysql, TbBrandCpp } from 'react-icons/tb'
import { DiJava } from 'react-icons/di'
import { skillCategories } from '../../data/portfolio'
import SectionTitle from '../ui/SectionTitle'
import AnimatedSection from '../ui/AnimatedSection'

/* Map skill icon keys → react-icon components */
const iconMap = {
  html: SiHtml5, css: SiCss, js: SiJavascript,
  bootstrap: SiBootstrap, jquery: SiJquery,
  nodejs: SiNodedotjs, express: SiExpress, api: TbApi,
  sql: TbBrandMysql, mongo: SiMongodb,
  cisco: SiCisco, network: FiWifi, sysadmin: FiCpu,
  linux: SiLinux, security: FiTerminal,
  java: DiJava, cpp: TbBrandCpp,
  git: SiGit, agile: FiTool, wordpress: SiWordpress, docs: FiTerminal,
}

const categoryIcons = {
  frontend: FiCode, backend: FiServer,
  networking: FiWifi, programming: FiTerminal, tools: FiTool,
}

const categoryGradients = {
  frontend: 'from-cyan-500 to-blue-500',
  backend: 'from-green-500 to-emerald-600',
  networking: 'from-blue-500 to-indigo-600',
  programming: 'from-violet-500 to-purple-600',
  tools: 'from-amber-500 to-orange-600',
}

const levelLabels = {
  95: 'Expert', 90: 'Expert', 88: 'Advanced', 85: 'Advanced',
  82: 'Advanced', 80: 'Proficient', 78: 'Proficient', 75: 'Proficient',
  72: 'Intermediate', 70: 'Intermediate',
}

function getLevelLabel(n) {
  const keys = Object.keys(levelLabels).map(Number).sort((a, b) => b - a)
  for (const k of keys) { if (n >= k) return levelLabels[k] }
  return 'Beginner'
}

function getLevelColor(n) {
  if (n >= 90) return 'text-emerald-400'
  if (n >= 80) return 'text-cyan-400'
  if (n >= 70) return 'text-blue-400'
  return 'text-violet-400'
}

function SkillBar({ skill, gradient, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      className="group"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2.5">
          {(() => {
            const Icon = iconMap[skill.icon] || FiCode
            return <Icon size={15} className="text-slate-400 group-hover:text-cyan-400 transition-colors" />
          })()}
          <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
            {skill.name}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-semibold ${getLevelColor(skill.level)}`}>
            {getLevelLabel(skill.level)}
          </span>
          <span className="text-xs text-slate-500 font-mono">{skill.level}%</span>
        </div>
      </div>
      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${skill.level}%` }}
          transition={{ duration: 1.2, delay: 0.2 + index * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
          className={`h-full rounded-full bg-gradient-to-r ${gradient}`}
        />
      </div>
    </motion.div>
  )
}

export default function Skills({ theme }) {
  const [activeTab, setActiveTab] = useState(skillCategories[0].id)
  const isDark = theme === 'dark'

  const activeCategory = skillCategories.find(c => c.id === activeTab)
  const gradient = categoryGradients[activeTab] || 'from-cyan-500 to-blue-500'

  return (
    <section
      id="skills"
      className={`section-wrapper ${isDark ? 'bg-slate-950' : 'bg-white'}`}
    >
      <div className="container-max">
        <SectionTitle
          label="Technical Skills"
          title="What I Bring to the Table"
          subtitle="From network layers to web interfaces — a full-spectrum skill set built through real-world projects and continuous learning."
          theme={theme}
        />

        {/* ── Tab bar ─────────────────────────────────── */}
        <AnimatedSection delay={0.1}>
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {skillCategories.map(cat => {
              const Icon = categoryIcons[cat.id] || FiCode
              const isActive = cat.id === activeTab
              const grad = categoryGradients[cat.id]

              return (
                <motion.button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className={`relative flex items-center gap-2 px-5 py-2.5 rounded-xl
                              text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-white shadow-glow-sm'
                      : isDark
                        ? 'text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700 bg-slate-900/50'
                        : 'text-slate-500 hover:text-slate-800 border border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                  style={isActive ? {} : {}}
                >
                  {isActive && (
                    <motion.div
                      layoutId="tab-bg"
                      className={`absolute inset-0 rounded-xl bg-gradient-to-r ${grad}`}
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <Icon size={15} />
                    {cat.label}
                  </span>
                </motion.button>
              )
            })}
          </div>
        </AnimatedSection>

        {/* ── Skill content ────────────────────────────── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              {/* Category info card */}
              <div className="lg:col-span-2">
                <AnimatedSection direction="left">
                  <div className={`p-7 rounded-3xl border h-full ${
                    isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <div className={`w-14 h-14 rounded-2xl mb-5 flex items-center justify-center
                                    bg-gradient-to-br ${gradient} shadow-glow-sm`}>
                      {(() => {
                        const Icon = categoryIcons[activeTab] || FiCode
                        return <Icon size={24} className="text-white" />
                      })()}
                    </div>

                    <h3 className={`text-xl font-bold mb-3 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                      {activeCategory?.label}
                    </h3>

                    <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                      {activeCategory?.id === 'frontend' && 'Crafting pixel-perfect, responsive interfaces with modern HTML, CSS and JavaScript frameworks.'}
                      {activeCategory?.id === 'backend' && 'Building robust server-side applications, REST APIs, and database architectures with Node.js.'}
                      {activeCategory?.id === 'networking' && 'Designing, configuring, and troubleshooting enterprise network infrastructures with CCNA expertise.'}
                      {activeCategory?.id === 'programming' && 'Writing clean, efficient code across multiple programming languages and paradigms.'}
                      {activeCategory?.id === 'tools' && 'Leveraging industry-standard development tools, methodologies, and platforms.'}
                    </p>

                    {/* Skill count + avg */}
                    <div className="grid grid-cols-2 gap-3">
                      <div className={`p-4 rounded-2xl border text-center ${
                        isDark ? 'bg-slate-800/60 border-slate-700' : 'bg-white border-slate-200'
                      }`}>
                        <div className={`text-2xl font-black mb-0.5 bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
                          {activeCategory?.skills.length}
                        </div>
                        <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Skills</div>
                      </div>
                      <div className={`p-4 rounded-2xl border text-center ${
                        isDark ? 'bg-slate-800/60 border-slate-700' : 'bg-white border-slate-200'
                      }`}>
                        <div className={`text-2xl font-black mb-0.5 bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
                          {activeCategory
                            ? Math.round(activeCategory.skills.reduce((a, s) => a + s.level, 0) / activeCategory.skills.length)
                            : 0}%
                        </div>
                        <div className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>Avg. Level</div>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              </div>

              {/* Skill bars */}
              <div className="lg:col-span-3">
                <AnimatedSection direction="right" delay={0.1}>
                  <div className={`p-7 rounded-3xl border space-y-5 ${
                    isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'
                  }`}>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeTab + '-skills'}
                        className="space-y-5"
                        initial="hidden"
                        animate="visible"
                        variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
                      >
                        {activeCategory?.skills.map((skill, i) => (
                          <SkillBar
                            key={skill.name}
                            skill={skill}
                            gradient={gradient}
                            index={i}
                          />
                        ))}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </AnimatedSection>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* ── Bottom summary ───────────────────────────── */}
        <AnimatedSection delay={0.3} className="mt-12">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Technologies', value: `${skillCategories.reduce((a, c) => a + c.skills.length, 0)}+`, color: 'cyan' },
              { label: 'Specializations', value: skillCategories.length.toString(), color: 'violet' },
              { label: 'Years Learning', value: '3+', color: 'emerald' },
              { label: 'Certifications', value: '7+', color: 'amber' },
            ].map(({ label, value, color }) => (
              <div
                key={label}
                className={`p-4 rounded-2xl border text-center transition-all duration-200 ${
                  isDark ? 'bg-slate-900 border-slate-800 hover:border-slate-700' : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className={`text-2xl font-black mb-1 ${
                  { cyan: 'text-cyan-400', violet: 'text-violet-400', emerald: 'text-emerald-400', amber: 'text-amber-400' }[color]
                }`}>{value}</div>
                <div className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>{label}</div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
