import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import {
  FiMail, FiPhone, FiMapPin, FiSend,
  FiCheckCircle, FiAlertCircle, FiUser, FiMessageSquare,
} from 'react-icons/fi'
import { profile } from '../../data/portfolio'
import SectionTitle from '../ui/SectionTitle'
import AnimatedSection from '../ui/AnimatedSection'

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' }

const contactDetails = [
  {
    icon: FiMail,
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    color: 'cyan',
  },
  {
    icon: FiPhone,
    label: 'Phone',
    value: profile.phone,
    href: `tel:${profile.phone}`,
    color: 'violet',
  },
  {
    icon: FiMapPin,
    label: 'Location',
    value: profile.location,
    href: null,
    color: 'emerald',
  },
]

const colorTokens = {
  cyan: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400',
  violet: 'bg-violet-500/10 border-violet-500/20 text-violet-400',
  emerald: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
}

function InputField({ label, icon: Icon, error, ...props }) {
  const isDark = props['data-dark'] === 'true'
  return (
    <div>
      <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${
        isDark ? 'text-slate-400' : 'text-slate-500'
      }`}>
        {label}
      </label>
      <div className="relative">
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
          <Icon size={15} className="text-slate-500" />
        </div>
        <input
          {...props}
          className={`w-full pl-10 pr-4 py-3.5 rounded-xl text-sm transition-all duration-200
                       border focus:outline-none focus:ring-2 ${
            error
              ? 'border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20'
              : isDark
                ? 'bg-slate-800/50 border-slate-700 text-slate-100 placeholder-slate-500 focus:border-cyan-500/60 focus:ring-cyan-500/20 focus:bg-slate-800'
                : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-cyan-400 focus:ring-cyan-400/20'
          }`}
        />
      </div>
      {error && (
        <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
          <FiAlertCircle size={11} />
          {error}
        </p>
      )}
    </div>
  )
}

function validate(form) {
  const errs = {}
  if (!form.name.trim()) errs.name = 'Name is required'
  if (!form.email.trim()) errs.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email address'
  if (!form.subject.trim()) errs.subject = 'Subject is required'
  if (!form.message.trim()) errs.message = 'Message is required'
  else if (form.message.trim().length < 20) errs.message = 'Message must be at least 20 characters'
  return errs
}

export default function Contact({ theme }) {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const isDark = theme === 'dark'

  const handleChange = e => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(errs => ({ ...errs, [name]: '' }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) { setErrors(errs); return }

    setStatus('loading')
    try {
      await axios.post('/api/contact', form)
      setStatus('success')
      setForm(INITIAL_FORM)
    } catch {
      setStatus('error')
    }
  }

  return (
    <section
      id="contact"
      className={`section-wrapper ${isDark ? 'bg-slate-900' : 'bg-slate-50'}`}
    >
      <div className="container-max">
        <SectionTitle
          label="Get In Touch"
          title="Let's Work Together"
          subtitle="Whether you have a project in mind, a networking challenge to solve, or just want to connect — I'm always open to new conversations."
          theme={theme}
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* ── Left: Contact info ──────────────────────── */}
          <div className="lg:col-span-2 space-y-5">
            <AnimatedSection direction="left">
              {contactDetails.map(({ icon: Icon, label, value, href, color }) => (
                <motion.div
                  key={label}
                  whileHover={{ x: 4 }}
                  className={`flex items-start gap-4 p-5 rounded-2xl border transition-all duration-200 ${
                    isDark
                      ? 'bg-slate-950 border-slate-800 hover:border-slate-700'
                      : 'bg-white border-slate-200 shadow-sm hover:shadow-md'
                  } mb-4`}
                >
                  <div className={`p-3 rounded-xl border ${colorTokens[color]}`}>
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className={`text-[10px] font-semibold uppercase tracking-wider mb-1 ${
                      isDark ? 'text-slate-500' : 'text-slate-400'
                    }`}>{label}</p>
                    {href ? (
                      <a
                        href={href}
                        className={`text-sm font-medium transition-colors duration-200 ${
                          isDark ? 'text-slate-200 hover:text-cyan-400' : 'text-slate-700 hover:text-cyan-500'
                        }`}
                      >
                        {value}
                      </a>
                    ) : (
                      <p className={`text-sm font-medium ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                        {value}
                      </p>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatedSection>

            {/* Availability card */}
            <AnimatedSection direction="left" delay={0.2}>
              <div className={`p-6 rounded-2xl border ${
                isDark ? 'bg-slate-950 border-emerald-500/20 bg-emerald-500/5' : 'bg-white border-emerald-400/30'
              }`}>
                <div className="flex items-center gap-3 mb-3">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400" />
                  </span>
                  <span className="text-emerald-400 font-semibold text-sm">Currently Available</span>
                </div>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  I'm open to full-time positions, freelance projects, and consulting opportunities
                  in both network engineering and web development.
                </p>
              </div>
            </AnimatedSection>

            {/* Response time */}
            <AnimatedSection direction="left" delay={0.25}>
              <div className={`p-5 rounded-2xl border text-center ${
                isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
              }`}>
                <p className={`text-xs uppercase tracking-wider mb-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                  Typical Response Time
                </p>
                <p className="text-2xl font-black text-cyan-400">{'< 24 hours'}</p>
              </div>
            </AnimatedSection>
          </div>

          {/* ── Right: Contact form ─────────────────────── */}
          <div className="lg:col-span-3">
            <AnimatedSection direction="right" delay={0.1}>
              <div className={`p-8 rounded-3xl border ${
                isDark ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200 shadow-card'
              }`}>
                <h3 className={`text-lg font-bold mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Send me a message
                </h3>

                <AnimatePresence mode="wait">
                  {status === 'success' ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center justify-center py-16 text-center"
                    >
                      <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20
                                      flex items-center justify-center mb-5">
                        <FiCheckCircle size={32} className="text-emerald-400" />
                      </div>
                      <h4 className={`text-xl font-bold mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                        Message Sent!
                      </h4>
                      <p className={`text-sm mb-6 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                        Thank you for reaching out. I'll get back to you within 24 hours.
                      </p>
                      <button
                        onClick={() => setStatus('idle')}
                        className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600
                                   text-white font-semibold text-sm hover:from-cyan-400 hover:to-blue-500
                                   transition-all shadow-glow-sm"
                      >
                        Send Another Message
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="space-y-5"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <InputField
                          label="Your Name"
                          icon={FiUser}
                          type="text"
                          name="name"
                          placeholder="Hazem Ragab"
                          value={form.name}
                          onChange={handleChange}
                          error={errors.name}
                          data-dark={String(isDark)}
                        />
                        <InputField
                          label="Email Address"
                          icon={FiMail}
                          type="email"
                          name="email"
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={handleChange}
                          error={errors.email}
                          data-dark={String(isDark)}
                        />
                      </div>

                      <InputField
                        label="Subject"
                        icon={FiMessageSquare}
                        type="text"
                        name="subject"
                        placeholder="Project inquiry / Job opportunity / Collaboration"
                        value={form.subject}
                        onChange={handleChange}
                        error={errors.subject}
                        data-dark={String(isDark)}
                      />

                      <div>
                        <label className={`block text-xs font-semibold uppercase tracking-wider mb-2 ${
                          isDark ? 'text-slate-400' : 'text-slate-500'
                        }`}>
                          Message
                        </label>
                        <textarea
                          name="message"
                          rows={5}
                          placeholder="Tell me about your project, opportunity, or question..."
                          value={form.message}
                          onChange={handleChange}
                          className={`w-full px-4 py-3.5 rounded-xl text-sm transition-all duration-200
                                       border focus:outline-none focus:ring-2 resize-none ${
                            errors.message
                              ? 'border-rose-500/60 focus:border-rose-500 focus:ring-rose-500/20'
                              : isDark
                                ? 'bg-slate-800/50 border-slate-700 text-slate-100 placeholder-slate-500 focus:border-cyan-500/60 focus:ring-cyan-500/20'
                                : 'bg-white border-slate-300 text-slate-900 placeholder-slate-400 focus:border-cyan-400 focus:ring-cyan-400/20'
                          }`}
                        />
                        {errors.message && (
                          <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                            <FiAlertCircle size={11} />
                            {errors.message}
                          </p>
                        )}
                      </div>

                      {status === 'error' && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="flex items-center gap-3 p-4 rounded-xl bg-rose-500/10
                                     border border-rose-500/20 text-rose-400 text-sm"
                        >
                          <FiAlertCircle size={16} />
                          <span>
                            Something went wrong. Please try again or email me directly.
                          </span>
                        </motion.div>
                      )}

                      <motion.button
                        type="submit"
                        disabled={status === 'loading'}
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full flex items-center justify-center gap-2.5 py-4
                                   bg-gradient-to-r from-cyan-500 to-blue-600
                                   text-white font-semibold rounded-2xl text-sm
                                   hover:from-cyan-400 hover:to-blue-500
                                   shadow-glow-sm hover:shadow-glow-cyan
                                   transition-all duration-200
                                   disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {status === 'loading' ? (
                          <>
                            <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            Sending...
                          </>
                        ) : (
                          <>
                            <FiSend size={16} />
                            Send Message
                          </>
                        )}
                      </motion.button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  )
}
