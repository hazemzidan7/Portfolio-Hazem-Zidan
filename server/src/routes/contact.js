import { Router } from 'express'
import rateLimit from 'express-rate-limit'
import { validateContact } from '../middleware/validation.js'
import {
  submitContact,
  getContacts,
  updateContactStatus,
} from '../controllers/contactController.js'

const router = Router()

/* Stricter rate limit for contact form */
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5,
  message: {
    success: false,
    message: 'Too many messages sent from this IP. Please wait an hour before trying again.',
  },
  standardHeaders: true,
  legacyHeaders: false,
})

/* Public routes */
router.post('/', contactLimiter, validateContact, submitContact)

/* Admin routes (in production, add authentication middleware) */
router.get('/', getContacts)
router.patch('/:id/status', updateContactStatus)

export default router
