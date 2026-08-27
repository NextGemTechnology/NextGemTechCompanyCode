import mongoose from 'mongoose';

const adminSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    passwordHash: {
      type: String,
      required: true
    },
    twoFactorSecret: {
      type: String,
      default: ''
    },
    twoFactorEnabled: {
      type: Boolean,
      default: true
    },
    twoFactorTempSecret: {
      type: String,
      default: ''
    },
    role: {
      type: String,
      enum: ['ADMIN'],
      default: 'ADMIN'
    },
    active: {
      type: Boolean,
      default: true
    },
    lastLoginAt: {
      type: Date
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model('Admin', adminSchema);
