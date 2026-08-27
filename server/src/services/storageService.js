import { v2 as cloudinary } from 'cloudinary';
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { config } from '../config/env.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const uploadsRoot = path.join(__dirname, '../../uploads');

if (config.cloudinary.isConfigured) {
  cloudinary.config({
    cloud_name: config.cloudinary.cloudName,
    api_key: config.cloudinary.apiKey,
    api_secret: config.cloudinary.apiSecret,
    secure: true
  });
}

/**
 * Uploads a file either to Cloudinary (Production/Persistent) or Local Disk (Fallback/Dev)
 * @param {Express.Multer.File} file
 * @param {'resumes' | 'projects'} folder
 * @returns {Promise<string>} - Public accessible URL
 */
export async function uploadToStorage(file, folder) {
  if (!file) return null;

  // 1. Cloudinary Persistent Upload
  if (config.cloudinary.isConfigured) {
    return new Promise((resolve, reject) => {
      const uploadOptions = {
        folder: `nextgem/${folder}`,
        resource_type: 'auto',
        use_filename: false,
        unique_filename: true
      };

      if (file.buffer) {
        // Stream from memory buffer
        const stream = cloudinary.uploader.upload_stream(uploadOptions, (err, result) => {
          if (err) return reject(err);
          resolve(result.secure_url);
        });
        stream.end(file.buffer);
      } else if (file.path) {
        // Upload from local temporary file and remove temp file
        cloudinary.uploader.upload(file.path, uploadOptions)
          .then(result => {
            fs.unlink(file.path).catch(() => {});
            resolve(result.secure_url);
          })
          .catch(reject);
      } else {
        reject(new Error('Invalid file object provided for upload'));
      }
    });
  }

  // 2. Local Disk Storage Fallback
  if (file.filename) {
    // Already written to disk by diskStorage
    return `/uploads/${folder}/${file.filename}`;
  }

  if (file.buffer) {
    // In memory: write to disk
    const ext = path.extname(file.originalname).toLowerCase();
    const uniqueName = `${Date.now()}-${crypto.randomBytes(12).toString('hex')}${ext}`;
    const targetDir = path.join(uploadsRoot, folder);
    await fs.mkdir(targetDir, { recursive: true });
    const targetPath = path.join(targetDir, uniqueName);
    await fs.writeFile(targetPath, file.buffer);
    return `/uploads/${folder}/${uniqueName}`;
  }

  return null;
}

/**
 * Deletes a file either from Cloudinary or Local Disk
 * @param {string} fileUrl
 */
export async function deleteFromStorage(fileUrl) {
  if (!fileUrl) return;

  try {
    if (fileUrl.includes('cloudinary.com') && config.cloudinary.isConfigured) {
      // Extract Cloudinary public ID from URL: e.g. nextgem/projects/abc123
      const parts = fileUrl.split('/');
      const folderIndex = parts.indexOf('nextgem');
      if (folderIndex !== -1) {
        const publicPath = parts.slice(folderIndex).join('/');
        const publicId = publicPath.substring(0, publicPath.lastIndexOf('.'));
        const resourceType = fileUrl.includes('/raw/') ? 'raw' : 'image';
        await cloudinary.uploader.destroy(publicId, { resource_type: resourceType });
      }
    } else if (fileUrl.startsWith('/uploads/')) {
      const localPath = path.join(uploadsRoot, fileUrl.replace('/uploads/', ''));
      await fs.unlink(localPath);
    }
  } catch (err) {
    // Non-fatal cleanup error
    console.warn(`[StorageService] Failed to clean up file ${fileUrl}:`, err.message);
  }
}
