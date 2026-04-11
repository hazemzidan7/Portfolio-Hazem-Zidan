import AnimatedSection from './AnimatedSection'

export default function SectionTitle({ label, title, subtitle, align = 'center', theme = 'dark' }) {
  const alignClass = {
    center: 'text-center mx-auto',
    left: 'text-left',
    right: 'text-right ml-auto',
  }[align] || 'text-center mx-auto'

  return (
    <div className={`mb-16 max-w-3xl ${alignClass}`}>
      <AnimatedSection delay={0}>
        <span
          className="inline-flex items-center gap-2 text-xs font-semibold
                     uppercase tracking-[0.2em] text-cyan-400 mb-4"
        >
          <span className="w-8 h-px bg-gradient-to-r from-cyan-400 to-transparent" />
          {label}
          <span className="w-8 h-px bg-gradient-to-l from-cyan-400 to-transparent" />
        </span>
      </AnimatedSection>

      <AnimatedSection delay={0.1}>
        <h2
          className={`text-4xl sm:text-5xl font-black leading-tight mb-5 ${
            theme === 'dark' ? 'text-white' : 'text-slate-900'
          }`}
        >
          {title}
        </h2>
      </AnimatedSection>

      {subtitle && (
        <AnimatedSection delay={0.2}>
          <p
            className={`text-lg leading-relaxed ${
              theme === 'dark' ? 'text-slate-400' : 'text-slate-600'
            }`}
          >
            {subtitle}
          </p>
        </AnimatedSection>
      )}
    </div>
  )
}
