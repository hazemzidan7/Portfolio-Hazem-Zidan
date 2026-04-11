import { Router } from 'express'
import { validateProject } from '../middleware/validation.js'
import {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
} from '../controllers/projectController.js'

const router = Router()

/* Public routes */
router.get('/', getProjects)
router.get('/:id', getProject)

/* Admin routes (in production, add authentication middleware) */
router.post('/', validateProject, createProject)
router.put('/:id', validateProject, updateProject)
router.delete('/:id', deleteProject)

export default router
