import mongoose from 'mongoose';

const contactSchema = new mongoose.Schema(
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
    company: {
      type: String,
      trim: true,
      maxLength: 150,
      default: ''
    },
    subject: {
      type: String,
      required: true,
      trim: true,
      maxLength: 200
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxLength: 5000
    },
    attachmentUrl: {
      type: String,
      trim: true,
      default: ''
    },
    status: {
      type: String,
      enum: ['new', 'in_review', 'contacted', 'closed'],
      default: 'new'
    }
  },
  {
    timestamps: true
  }
);

contactSchema.index({ createdAt: -1 });

export default mongoose.model('Contact', contactSchema);
