import { motion } from 'framer-motion'

const variants = {
  primary: `
    bg-gradient-to-r from-cyan-500 to-blue-600
    text-white font-semibold
    hover:from-cyan-400 hover:to-blue-500
    shadow-glow-sm hover:shadow-glow-cyan
    border border-transparent
  `,
  secondary: `
    bg-gradient-to-r from-violet-600 to-purple-600
    text-white font-semibold
    hover:from-violet-500 hover:to-purple-500
    shadow-glow-violet border border-transparent
  `,
  outline: `
    bg-transparent border border-slate-700
    text-slate-300 font-semibold
    hover:border-cyan-500/60 hover:text-cyan-400
    hover:bg-cyan-500/5
  `,
  ghost: `
    bg-transparent text-slate-400 font-medium
    hover:text-cyan-400 hover:bg-slate-800/50
    border border-transparent
  `,
  danger: `
    bg-gradient-to-r from-rose-500 to-red-600
    text-white font-semibold
    hover:from-rose-400 hover:to-red-500
    border border-transparent
  `,
}

const sizes = {
  sm: 'px-4 py-2 text-sm rounded-lg gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
  lg: 'px-7 py-3.5 text-base rounded-xl gap-2',
  xl: 'px-8 py-4 text-lg rounded-2xl gap-2.5',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  as: Tag = 'button',
  ...props
}) {
  return (
    <motion.button
      whileTap={{ scale: disabled || loading ? 1 : 0.96 }}
      whileHover={{ y: disabled || loading ? 0 : -1 }}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        inline-flex items-center justify-center
        transition-all duration-200
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${className}
      `}
      {...props}
    >
      {loading ? (
        <>
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12" cy="12" r="10"
              stroke="currentColor" strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
          Processing...
        </>
      ) : children}
    </motion.button>
  )
}
