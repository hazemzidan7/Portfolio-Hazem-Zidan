import Project from '../models/Project.js'

/* ── GET /api/projects ────────────────────────────── */
export async function getProjects(req, res) {
  try {
    const { category, featured } = req.query

    const filter = { active: true }
    if (category && category !== 'all') {
      filter.category = { $in: [category] }
    }
    if (featured !== undefined) {
      filter.featured = featured === 'true'
    }

    const projects = await Project.find(filter).sort({ featured: -1, order: 1, createdAt: -1 })

    res.json({ success: true, data: projects, count: projects.length })
  } catch (err) {
    console.error('Get projects error:', err.message)
    res.status(500).json({ success: false, message: 'Failed to fetch projects.' })
  }
}

/* ── GET /api/projects/:id ────────────────────────── */
export async function getProject(req, res) {
  try {
    const project = await Project.findOne({ _id: req.params.id, active: true })
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' })
    }
    res.json({ success: true, data: project })
  } catch (err) {
    console.error('Get project error:', err.message)
    res.status(500).json({ success: false, message: 'Failed to fetch project.' })
  }
}

/* ── POST /api/projects ───────────────────────────── */
export async function createProject(req, res) {
  try {
    const project = await Project.create(req.body)
    res.status(201).json({ success: true, data: project })
  } catch (err) {
    console.error('Create project error:', err.message)
    res.status(500).json({ success: false, message: 'Failed to create project.' })
  }
}

/* ── PUT /api/projects/:id ────────────────────────── */
export async function updateProject(req, res) {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true, runValidators: true }
    )
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' })
    }
    res.json({ success: true, data: project })
  } catch (err) {
    console.error('Update project error:', err.message)
    res.status(500).json({ success: false, message: 'Failed to update project.' })
  }
}

/* ── DELETE /api/projects/:id ─────────────────────── */
export async function deleteProject(req, res) {
  try {
    // Soft delete
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      { active: false },
      { new: true }
    )
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' })
    }
    res.json({ success: true, message: 'Project deleted successfully.' })
  } catch (err) {
    console.error('Delete project error:', err.message)
    res.status(500).json({ success: false, message: 'Failed to delete project.' })
  }
}
