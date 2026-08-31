import { Router } from 'express';
import {
  loginStep1,
  verify2FA,
  getMe,
  setup2FA,
  confirm2FA,
  initAdminAccount
} from '../controllers/authController.js';
import { auth } from '../middleware/auth.js';
import { authLimiter } from '../middleware/rateLimiter.js';
import { validateLoginInput, validate2FAInput } from '../middleware/validate.js';

const router = Router();

// Public auth endpoints (Rate limited)
router.get('/init-admin', initAdminAccount);
router.post('/login', authLimiter, validateLoginInput, loginStep1);
router.post('/verify-2fa', authLimiter, validate2FAInput, verify2FA);

// Protected admin 2FA management
router.get('/me', auth, getMe);
router.post('/setup-2fa', auth, setup2FA);
router.post('/confirm-2fa', auth, confirm2FA);

export default router;
