const colorMap = {
  cyan: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400',
  violet: 'bg-violet-500/10 border-violet-500/30 text-violet-400',
  emerald: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
  blue: 'bg-blue-500/10 border-blue-500/30 text-blue-400',
  amber: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
  rose: 'bg-rose-500/10 border-rose-500/30 text-rose-400',
  indigo: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400',
  default: 'bg-slate-800 border-slate-700 text-slate-400',
}

export default function Tag({ children, color = 'default', className = '' }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium
                  border transition-colors duration-200
                  ${colorMap[color] || colorMap.default}
                  ${className}`}
    >
      {children}
    </span>
  )
}
