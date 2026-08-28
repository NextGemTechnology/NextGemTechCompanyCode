import multer from 'multer';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { config } from '../config/env.js';
import {
  ALLOWED_RESUME_TYPES,
  ALLOWED_IMAGE_TYPES,
  ALLOWED_RESUME_EXTENSIONS,
  ALLOWED_IMAGE_EXTENSIONS
} from '../config/constants.js';

const uploadsDirectory = path.resolve(process.cwd(), 'uploads');

function createStorage(folderName) {
  const uploadDir = path.join(uploadsDirectory, folderName);
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  return multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
      const uniqueSuffix = `${Date.now()}-${crypto.randomBytes(12).toString('hex')}`;
      const ext = path.extname(file.originalname).toLowerCase();
      cb(null, `${uniqueSuffix}${ext}`);
    }
  });
}

function createFileFilter(allowedMimes, allowedExtensions, errorMessage) {
  return (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const mime = file.mimetype.toLowerCase();

    if (allowedMimes.includes(mime) && allowedExtensions.includes(ext)) {
      return cb(null, true);
    }
    return cb(new Error(errorMessage));
  };
}

function getStorage(folderName) {
  if (config.cloudinary.isConfigured) {
    return multer.memoryStorage();
  }
  return createStorage(folderName);
}

export const resumeUpload = multer({
  storage: getStorage('resumes'),
  limits: {
    fileSize: config.upload.maxBytes,
    files: 1
  },
  fileFilter: createFileFilter(
    ALLOWED_RESUME_TYPES,
    ALLOWED_RESUME_EXTENSIONS,
    'Only PDF (.pdf) and Microsoft Word (.doc, .docx) documents are allowed.'
  )
});

export const projectUpload = multer({
  storage: getStorage('projects'),
  limits: {
    fileSize: config.upload.maxBytes,
    files: 1
  },
  fileFilter: createFileFilter(
    ALLOWED_IMAGE_TYPES,
    ALLOWED_IMAGE_EXTENSIONS,
    'Only JPG, PNG, and WEBP image files are allowed.'
  )
});
