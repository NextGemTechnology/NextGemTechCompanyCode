import { Router } from 'express';
import {
  healthCheck,
  getPublishedProjects,
  submitContact,
  submitApplication,
  subscribeNewsletter
} from '../controllers/publicController.js';
import { resumeUpload } from '../middleware/upload.js';
import { publicFormLimiter } from '../middleware/rateLimiter.js';
import {
  validateContactInput,
  validateApplicationInput,
  validateNewsletterInput
} from '../middleware/validate.js';

const router = Router();

// Health check
router.get('/health', healthCheck);

// Projects list (Public published only)
router.get('/projects', getPublishedProjects);

// Public form submissions with rate limits and validation
router.post(
  '/contact',
  publicFormLimiter,
  resumeUpload.single('resume'),
  validateContactInput,
  submitContact
);

router.post(
  '/applications',
  publicFormLimiter,
  resumeUpload.single('resume'),
  validateApplicationInput,
  submitApplication
);

router.post(
  '/newsletter',
  publicFormLimiter,
  validateNewsletterInput,
  subscribeNewsletter
);

export default router;
