import Contact from '../models/Contact.js'

/* ── POST /api/contact ────────────────────────────── */
export async function submitContact(req, res) {
  try {
    const { name, email, subject, message } = req.body

    const contact = await Contact.create({
      name,
      email,
      subject,
      message,
      ip: req.ip,
    })

    res.status(201).json({
      success: true,
      message: 'Message received! I\'ll get back to you within 24 hours.',
      data: { id: contact._id, createdAt: contact.createdAt },
    })
  } catch (err) {
    console.error('Contact submission error:', err.message)
    res.status(500).json({
      success: false,
      message: 'Failed to send message. Please try again.',
    })
  }
}

/* ── GET /api/contact ─────────────────────────────── */
export async function getContacts(req, res) {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1)
    const limit = Math.min(50, parseInt(req.query.limit) || 20)
    const skip = (page - 1) * limit
    const status = req.query.status

    const filter = status ? { status } : {}
    const [contacts, total] = await Promise.all([
      Contact.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Contact.countDocuments(filter),
    ])

    res.json({
      success: true,
      data: contacts,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (err) {
    console.error('Get contacts error:', err.message)
    res.status(500).json({ success: false, message: 'Failed to fetch contacts.' })
  }
}

/* ── PATCH /api/contact/:id/status ───────────────── */
export async function updateContactStatus(req, res) {
  try {
    const { status } = req.body
    const allowed = ['unread', 'read', 'replied']
    if (!allowed.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value.' })
    }

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    )

    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found.' })
    }

    res.json({ success: true, data: contact })
  } catch (err) {
    console.error('Update contact error:', err.message)
    res.status(500).json({ success: false, message: 'Failed to update contact.' })
  }
}
