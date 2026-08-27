import mongoose from 'mongoose';

const applicationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxLength: 100
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      maxLength: 150
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      maxLength: 25
    },
    role: {
      type: String,
      required: true,
      trim: true,
      maxLength: 150
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxLength: 3000
    },
    resumeUrl: {
      type: String,
      required: true,
      trim: true
    },
    status: {
      type: String,
      enum: ['submitted', 'shortlisted', 'interviewed', 'rejected', 'hired'],
      default: 'submitted'
    }
  },
  {
    timestamps: true
  }
);

applicationSchema.index({ createdAt: -1 });

export default mongoose.model('Application', applicationSchema);
