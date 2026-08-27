import mongoose from 'mongoose';
import { PROJECT_STATUS, PROJECT_VISIBILITY } from '../config/constants.js';

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxLength: 160
    },
    shortDescription: {
      type: String,
      required: true,
      trim: true,
      maxLength: 300
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxLength: 6000
    },
    technologies: [
      {
        type: String,
        trim: true,
        maxLength: 60
      }
    ],
    liveUrl: {
      type: String,
      trim: true,
      maxLength: 500,
      default: ''
    },
    githubUrl: {
      type: String,
      trim: true,
      maxLength: 500,
      default: ''
    },
    imageUrl: {
      type: String,
      trim: true,
      default: ''
    },
    status: {
      type: String,
      enum: PROJECT_STATUS,
      default: 'In Development'
    },
    visibility: {
      type: String,
      enum: PROJECT_VISIBILITY,
      default: 'draft'
    },
    featured: {
      type: Boolean,
      default: false
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Admin'
    }
  },
  {
    timestamps: true
  }
);

projectSchema.index({ visibility: 1, featured: -1, createdAt: -1 });

export default mongoose.model('Project', projectSchema);
