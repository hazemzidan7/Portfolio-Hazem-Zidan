import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiStar, FiGitBranch, FiEye, FiCode, FiActivity, FiExternalLink } from 'react-icons/fi'
import { profile } from '../../data/portfolio'
import SectionTitle from '../ui/SectionTitle'
import AnimatedSection from '../ui/AnimatedSection'

const FALLBACK_STATS = {
  public_repos: 12,
  followers: 48,
  following: 35,
  name: 'Hazem Ragab Saad',
  bio: 'Network Engineer & Full Stack Web Developer',
  location: 'Sohag, Egypt',
}

const FALLBACK_REPOS = [
  { id: 1, name: 'university-elearning-portal', description: 'Full-stack e-learning platform for EELU', stargazers_count: 8, forks_count: 3, language: 'JavaScript', html_url: '#', topics: ['nodejs', 'mongodb', 'fullstack'] },
  { id: 2, name: 'network-monitoring-dashboard', description: 'Real-time network infrastructure monitor', stargazers_count: 12, forks_count: 5, language: 'JavaScript', html_url: '#', topics: ['networking', 'html5-canvas', 'dashboard'] },
  { id: 3, name: 'it-helpdesk-system', description: 'Enterprise IT support ticket management', stargazers_count: 6, forks_count: 2, language: 'JavaScript', html_url: '#', topics: ['nodejs', 'sql', 'enterprise'] },
]

const langColors = {
  JavaScript: '#f7df1e',
  Python: '#3776ab',
  HTML: '#e34c26',
  CSS: '#563d7c',
  TypeScript: '#3178c6',
  Java: '#b07219',
  'C++': '#f34b7d',
  default: '#6e7681',
}

function StatCard({ icon: Icon, value, label, color, isDark }) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`flex flex-col items-center p-6 rounded-2xl border text-center transition-all duration-200 ${
        isDark
          ? 'bg-slate-900 border-slate-800 hover:border-slate-700'
          : 'bg-white border-slate-200 shadow-sm hover:shadow-md'
      }`}
    >
      <div className={`p-3 rounded-xl mb-3 ${color}`}>
        <Icon size={18} className="text-white" />
      </div>
      <div className={`text-2xl font-black mb-1 ${isDark ? 'text-white' : 'text-slate-900'}`}>
        {value}
      </div>
      <div className={`text-xs font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
        {label}
      </div>
    </motion.div>
  )
}

function RepoCard({ repo, isDark }) {
  return (
    <motion.a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -4 }}
      className={`group flex flex-col p-5 rounded-2xl border transition-all duration-300 ${
        isDark
          ? 'bg-slate-900 border-slate-800 hover:border-cyan-500/30 hover:shadow-glow-cyan'
          : 'bg-white border-slate-200 shadow-sm hover:shadow-md hover:border-cyan-400/40'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <FiGithub size={16} className={isDark ? 'text-slate-400' : 'text-slate-500'} />
          <span className={`text-sm font-bold group-hover:text-cyan-400 transition-colors ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>
            {repo.name}
          </span>
        </div>
        <FiExternalLink size={13} className={`opacity-0 group-hover:opacity-100 transition-opacity ${
          isDark ? 'text-slate-400' : 'text-slate-500'
        }`} />
      </div>

      <p className={`text-xs leading-relaxed mb-4 flex-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
        {repo.description || 'No description available'}
      </p>

      {/* Topics */}
      {repo.topics && repo.topics.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {repo.topics.slice(0, 3).map(t => (
            <span
              key={t}
              className={`px-2 py-0.5 rounded-md text-[10px] font-medium border ${
                isDark
                  ? 'bg-cyan-500/8 border-cyan-500/20 text-cyan-400'
                  : 'bg-cyan-50 border-cyan-200 text-cyan-600'
              }`}
            >
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center gap-4">
        {repo.language && (
          <div className="flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: langColors[repo.language] || langColors.default }}
            />
            <span className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {repo.language}
            </span>
          </div>
        )}
        <div className={`flex items-center gap-1 text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          <FiStar size={11} />
          {repo.stargazers_count}
        </div>
        <div className={`flex items-center gap-1 text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          <FiGitBranch size={11} />
          {repo.forks_count}
        </div>
      </div>
    </motion.a>
  )
}

export default function GitHubStats({ theme }) {
  const [stats, setStats] = useState(FALLBACK_STATS)
  const [repos, setRepos] = useState(FALLBACK_REPOS)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const isDark = theme === 'dark'

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    async function fetchGitHub() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${profile.github}`, { signal }),
          fetch(`https://api.github.com/users/${profile.github}/repos?sort=stars&per_page=6`, { signal }),
        ])

        if (!userRes.ok || !reposRes.ok) throw new Error('GitHub API error')

        const userData = await userRes.json()
        const reposData = await reposRes.json()

        setStats(userData)
        setRepos(reposData.slice(0, 6))
        setError(false)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(true)
          // Keep fallback data
        }
      } finally {
        setLoading(false)
      }
    }

    fetchGitHub()
    return () => controller.abort()
  }, [])

  const statCards = [
    { icon: FiCode, value: stats.public_repos, label: 'Repositories', color: 'bg-cyan-500' },
    { icon: FiEye, value: stats.followers, label: 'Followers', color: 'bg-violet-500' },
    { icon: FiActivity, value: stats.following, label: 'Following', color: 'bg-emerald-500' },
    { icon: FiStar, value: repos.reduce((a, r) => a + (r.stargazers_count || 0), 0), label: 'Total Stars', color: 'bg-amber-500' },
  ]

  return (
    <section
      className={`section-wrapper ${isDark ? 'bg-slate-950' : 'bg-white'}`}
    >
      <div className="container-max">
        <SectionTitle
          label="Open Source"
          title="GitHub Activity"
          subtitle="Real code, real projects — explore my repositories and contributions on GitHub."
          theme={theme}
        />

        {/* GitHub profile header */}
        <AnimatedSection delay={0.1}>
          <div className={`flex flex-col sm:flex-row items-start sm:items-center gap-6 p-7 rounded-3xl border mb-10 ${
            isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-900
                            flex items-center justify-center border border-slate-700 shrink-0">
              <FiGithub size={28} className="text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>
                  @{profile.github}
                </h3>
                {error && (
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold
                                   bg-amber-500/10 border border-amber-500/20 text-amber-400">
                    Showing cached data
                  </span>
                )}
              </div>
              <p className={`text-sm mb-1 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {stats.bio || 'Network Engineer & Full Stack Web Developer'}
              </p>
            </div>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <motion.div
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold
                             border transition-all duration-200 ${
                  isDark
                    ? 'bg-slate-800 border-slate-700 text-white hover:bg-slate-700'
                    : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                }`}
              >
                <FiGithub size={15} />
                View Profile
                <FiExternalLink size={12} />
              </motion.div>
            </a>
          </div>
        </AnimatedSection>

        {/* Stats grid */}
        <AnimatedSection delay={0.15}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10">
            {statCards.map((s, i) => (
              <StatCard key={s.label} {...s} isDark={isDark} />
            ))}
          </div>
        </AnimatedSection>

        {/* Repos */}
        <AnimatedSection delay={0.2}>
          <h3 className={`text-base font-semibold mb-5 ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
            Featured Repositories
          </h3>
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(3)].map((_, i) => (
                <div
                  key={i}
                  className={`h-48 rounded-2xl animate-pulse ${isDark ? 'bg-slate-900' : 'bg-slate-100'}`}
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {repos.map(repo => (
                <RepoCard key={repo.id} repo={repo} isDark={isDark} />
              ))}
            </div>
          )}
        </AnimatedSection>

        {/* GitHub stats image */}
        <AnimatedSection delay={0.25} className="mt-10">
          <div className={`p-6 rounded-3xl border text-center ${
            isDark ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 border-slate-200'
          }`}>
            <p className={`text-sm mb-4 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              GitHub contribution graph
            </p>
            <img
              src={`https://ghchart.rshah.org/22d3ee/${profile.github}`}
              alt="GitHub contribution chart"
              className="w-full max-w-2xl mx-auto opacity-80 rounded-xl"
              onError={e => { e.currentTarget.style.display = 'none' }}
            />
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
