import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiPhone, FiMapPin, FiHeart } from 'react-icons/fi'
import { profile, navLinks } from '../../data/portfolio'

const socialLinks = [
  { icon: FiGithub, href: profile.githubUrl, label: 'GitHub' },
  { icon: FiLinkedin, href: profile.linkedin, label: 'LinkedIn' },
  { icon: FiMail, href: `mailto:${profile.email}`, label: 'Email' },
]

export default function Footer({ theme }) {
  const isDark = theme === 'dark'
  const year = new Date().getFullYear()

  return (
    <footer
      className={`relative border-t ${
        isDark ? 'bg-slate-950 border-slate-800/60' : 'bg-slate-50 border-slate-200'
      }`}
    >
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500
                              flex items-center justify-center shadow-glow-cyan">
                <span className="text-white font-black text-sm">HZ</span>
              </div>
              <div>
                <div className={`font-bold text-sm ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  Hazem Ragab Saad
                </div>
                <div className="text-xs text-cyan-400">Network Eng. & Full Stack Dev.</div>
              </div>
            </div>
            <p className={`text-sm leading-relaxed mb-5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              Building robust networks and scalable web applications from Sohag, Egypt.
              Open to new opportunities and collaborations.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ y: -3, scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className={`p-2.5 rounded-xl border transition-all duration-200 ${
                    isDark
                      ? 'border-slate-800 text-slate-400 hover:border-cyan-500/40 hover:text-cyan-400 hover:bg-cyan-500/5'
                      : 'border-slate-200 text-slate-500 hover:border-cyan-400 hover:text-cyan-500 hover:bg-cyan-50'
                  }`}
                >
                  <Icon size={16} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-wider mb-5 ${
              isDark ? 'text-slate-300' : 'text-slate-700'
            }`}>
              Navigation
            </h4>
            <ul className="space-y-3">
              {navLinks.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`text-sm transition-all duration-200 flex items-center gap-2 group ${
                      isDark
                        ? 'text-slate-400 hover:text-cyan-400'
                        : 'text-slate-500 hover:text-cyan-500'
                    }`}
                  >
                    <span className="w-0 group-hover:w-4 h-px bg-cyan-400 transition-all duration-200" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className={`text-sm font-semibold uppercase tracking-wider mb-5 ${
              isDark ? 'text-slate-300' : 'text-slate-700'
            }`}>
              Contact
            </h4>
            <ul className="space-y-3">
              {[
                { icon: FiMail, text: profile.email, href: `mailto:${profile.email}` },
                { icon: FiPhone, text: profile.phone, href: `tel:${profile.phone}` },
                { icon: FiMapPin, text: profile.location, href: null },
              ].map(({ icon: Icon, text, href }) => (
                <li key={text}>
                  {href ? (
                    <a
                      href={href}
                      className={`flex items-center gap-3 text-sm transition-colors duration-200 ${
                        isDark
                          ? 'text-slate-400 hover:text-cyan-400'
                          : 'text-slate-500 hover:text-cyan-500'
                      }`}
                    >
                      <Icon size={14} className="shrink-0 text-cyan-400" />
                      {text}
                    </a>
                  ) : (
                    <span className={`flex items-center gap-3 text-sm ${
                      isDark ? 'text-slate-400' : 'text-slate-500'
                    }`}>
                      <Icon size={14} className="shrink-0 text-cyan-400" />
                      {text}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className={`pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 ${
          isDark ? 'border-slate-800/60' : 'border-slate-200'
        }`}>
          <p className={`text-sm ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
            &copy; {year} Hazem Ragab Saad. All rights reserved.
          </p>
          <p className={`text-sm flex items-center gap-1.5 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
            Built with
            <FiHeart size={13} className="text-rose-400 animate-pulse" />
            React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
