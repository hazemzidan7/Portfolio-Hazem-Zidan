import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [150, 'Title cannot exceed 150 characters'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [1000, 'Description cannot exceed 1000 characters'],
    },
    tags: {
      type: [String],
      default: [],
    },
    category: {
      type: [String],
      enum: ['web', 'fullstack', 'networking', 'mobile', 'other'],
      default: ['web'],
    },
    gradient: {
      type: String,
      default: 'from-cyan-500 to-blue-600',
    },
    featured: {
      type: Boolean,
      default: false,
    },
    github: {
      type: String,
      trim: true,
    },
    live: {
      type: String,
      trim: true,
    },
    highlights: {
      type: [String],
      default: [],
    },
    order: {
      type: Number,
      default: 0,
    },
    active: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
)

projectSchema.index({ featured: -1, order: 1 })
projectSchema.index({ category: 1 })

export default mongoose.model('Project', projectSchema)
