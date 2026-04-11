import { motion } from 'framer-motion'
import {
  FiArrowDown, FiDownload, FiMail,
  FiGithub, FiExternalLink, FiMapPin
} from 'react-icons/fi'
import {
  SiJavascript, SiNodedotjs, SiCisco,
  SiHtml5, SiCss, SiLinux
} from 'react-icons/si'
import useTypewriter from '../../hooks/useTypewriter'
import { profile } from '../../data/portfolio'

const ROLES = [
  'Network Engineer',
  'Full Stack Developer',
  'IT Specialist',
  'Technical Instructor',
]

const TECH_STACK = [
  { icon: SiHtml5, label: 'HTML5', color: 'text-orange-400' },
  { icon: SiJavascript, label: 'JavaScript', color: 'text-yellow-400' },
  { icon: SiNodedotjs, label: 'Node.js', color: 'text-green-400' },
  { icon: SiCisco, label: 'CCNA', color: 'text-blue-400' },
  { icon: SiLinux, label: 'Linux', color: 'text-yellow-300' },
  { icon: SiCss, label: 'CSS3', color: 'text-blue-300' },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] } },
}

export default function Hero({ theme }) {
  const { displayText } = useTypewriter(ROLES, 90, 55, 2200)
  const isDark = theme === 'dark'

  return (
    <section
      id="home"
      className={`relative min-h-screen flex items-center justify-center overflow-hidden ${
        isDark ? 'bg-slate-950' : 'bg-white'
      }`}
    >
      {/* ── Background: Grid ───────────────────────────── */}
      <div className="absolute inset-0 bg-grid-dark opacity-100 pointer-events-none" />

      {/* ── Background: Radial vignette ─────────────────── */}
      <div className={`absolute inset-0 pointer-events-none ${
        isDark
          ? 'bg-gradient-radial from-transparent via-slate-950/40 to-slate-950'
          : 'bg-gradient-radial from-transparent via-white/40 to-white'
      }`} />

      {/* ── Orb 1 — Cyan (top-left) ────────────────────── */}
      <div
        className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full blur-3xl pointer-events-none animate-orb"
        style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.18) 0%, transparent 70%)' }}
      />

      {/* ── Orb 2 — Violet (bottom-right) ──────────────── */}
      <div
        className="absolute -bottom-32 -right-32 w-[600px] h-[600px] rounded-full blur-3xl pointer-events-none animate-orb-reverse"
        style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 70%)' }}
      />

      {/* ── Orb 3 — Blue (center) ──────────────────────── */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] rounded-full blur-3xl pointer-events-none opacity-30"
        style={{ background: 'radial-gradient(ellipse, rgba(59,130,246,0.12) 0%, transparent 60%)' }}
      />

      {/* ── Content ────────────────────────────────────── */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto pt-20"
      >
        {/* Status badge */}
        <motion.div variants={itemVariants} className="mb-8 inline-flex">
          <div className="flex items-center gap-2.5 px-5 py-2 rounded-full
                          border border-emerald-500/30 bg-emerald-500/8
                          backdrop-blur-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
            <span className="text-sm font-medium text-emerald-400">
              Available for new opportunities
            </span>
          </div>
        </motion.div>

        {/* Name */}
        <motion.div variants={itemVariants} className="mb-5">
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black leading-[0.9] tracking-tight">
            <span className={`block mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
              Hazem
            </span>
            <span
              className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-500
                         bg-clip-text text-transparent animate-gradient-x bg-[length:200%_auto]"
            >
              Ragab Saad
            </span>
          </h1>
        </motion.div>

        {/* Typewriter role */}
        <motion.div variants={itemVariants} className="mb-6 h-12 flex items-center justify-center">
          <p className={`text-xl sm:text-2xl md:text-3xl font-medium ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
            <span className={isDark ? 'text-slate-500' : 'text-slate-400'}>I build as a </span>
            <span className="text-cyan-400 font-bold">
              {displayText}
              <span className="inline-block w-[3px] h-7 bg-cyan-400 ml-1 align-middle animate-cursor" />
            </span>
          </p>
        </motion.div>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className={`text-base sm:text-lg max-w-2xl mx-auto mb-10 leading-relaxed ${
            isDark ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          Designing network infrastructures, building scalable web applications, and training
          the next generation of engineers — all from{' '}
          <span className="inline-flex items-center gap-1 text-cyan-400">
            <FiMapPin size={13} />
            Sohag, Egypt
          </span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-4 mb-10"
        >
          <a href="#projects">
            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-4 text-base font-semibold
                         rounded-2xl text-white
                         bg-gradient-to-r from-cyan-500 to-blue-600
                         hover:from-cyan-400 hover:to-blue-500
                         shadow-glow-cyan transition-all duration-200"
            >
              View My Work
              <FiExternalLink size={16} />
            </motion.button>
          </a>

          <a href={`mailto:${profile.email}`}>
            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className={`inline-flex items-center gap-2 px-8 py-4 text-base font-semibold
                         rounded-2xl border transition-all duration-200 ${
                isDark
                  ? 'border-slate-700 text-slate-300 hover:border-cyan-500/50 hover:text-cyan-400 hover:bg-cyan-500/5'
                  : 'border-slate-300 text-slate-600 hover:border-cyan-400 hover:text-cyan-500 hover:bg-cyan-50'
              }`}
            >
              <FiMail size={16} />
              Get In Touch
            </motion.button>
          </a>

          <a href="/cv.pdf" download>
            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className={`inline-flex items-center gap-2 px-8 py-4 text-base font-semibold
                         rounded-2xl border transition-all duration-200 ${
                isDark
                  ? 'border-violet-500/40 text-violet-400 hover:border-violet-400 hover:bg-violet-500/5'
                  : 'border-violet-400 text-violet-500 hover:bg-violet-50'
              }`}
            >
              <FiDownload size={16} />
              Download CV
            </motion.button>
          </a>
        </motion.div>

        {/* Tech stack pills */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {TECH_STACK.map(({ icon: Icon, label, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + i * 0.08 }}
              whileHover={{ y: -3, scale: 1.05 }}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border text-sm font-medium
                          backdrop-blur-sm transition-all duration-200 cursor-default ${
                isDark
                  ? 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-800/60'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300 shadow-sm'
              }`}
            >
              <Icon size={14} className={color} />
              <span>{label}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Social links */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center gap-4 mb-16"
        >
          {[
            { icon: FiGithub, href: profile.githubUrl, label: 'GitHub' },
            { icon: FiMail, href: `mailto:${profile.email}`, label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target={label === 'GitHub' ? '_blank' : undefined}
              rel={label === 'GitHub' ? 'noopener noreferrer' : undefined}
              aria-label={label}
              whileHover={{ y: -3, scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className={`p-3.5 rounded-2xl border transition-all duration-200 ${
                isDark
                  ? 'border-slate-800 text-slate-400 hover:border-cyan-500/40 hover:text-cyan-400 hover:bg-cyan-500/5'
                  : 'border-slate-200 text-slate-500 hover:border-cyan-400 hover:text-cyan-500 hover:bg-cyan-50'
              }`}
            >
              <Icon size={20} />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* ── Scroll indicator ────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className={`text-[10px] uppercase tracking-[0.3em] font-medium ${isDark ? 'text-slate-600' : 'text-slate-400'}`}>
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <FiArrowDown size={16} className={isDark ? 'text-slate-600' : 'text-slate-400'} />
        </motion.div>
      </motion.div>
    </section>
  )
}
