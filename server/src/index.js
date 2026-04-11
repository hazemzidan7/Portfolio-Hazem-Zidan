import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'
import { connectDB } from './config/database.js'
import contactRoutes from './routes/contact.js'
import projectRoutes from './routes/projects.js'

const app = express()
const PORT = process.env.PORT || 5000

/* ── Security middleware ──────────────────────────── */
app.use(helmet({
  contentSecurityPolicy: false, // allow GitHub API requests from front-end
}))

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true,
}))

/* ── Global rate limiter ──────────────────────────── */
app.use(rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many requests — please try again later.' },
}))

/* ── Body parsing ─────────────────────────────────── */
app.use(express.json({ limit: '10kb' }))
app.use(express.urlencoded({ extended: false }))

/* ── Logger (dev only) ────────────────────────────── */
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'))
}

/* ── Routes ───────────────────────────────────────── */
app.use('/api/contact', contactRoutes)
app.use('/api/projects', projectRoutes)

/* ── Health check ─────────────────────────────────── */
app.get('/api/health', (_req, res) => {
  res.json({ success: true, message: 'Portfolio API is running', timestamp: new Date().toISOString() })
})

/* ── 404 handler ──────────────────────────────────── */
app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' })
})

/* ── Global error handler ─────────────────────────── */
app.use((err, _req, res, _next) => {
  console.error('Unhandled error:', err.message)
  res.status(err.status || 500).json({
    success: false,
    message: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
  })
})

/* ── Start ────────────────────────────────────────── */
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`\n🚀 Portfolio API running on port ${PORT}`)
    console.log(`   Environment: ${process.env.NODE_ENV || 'development'}`)
    console.log(`   Client URL:  ${process.env.CLIENT_URL || 'http://localhost:5173'}\n`)
  })
}).catch(err => {
  console.error('Failed to connect to database:', err.message)
  process.exit(1)
})

export default app
