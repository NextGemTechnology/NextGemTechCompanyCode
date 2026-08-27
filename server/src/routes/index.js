import { Router } from 'express';
import authRoutes from './authRoutes.js';
import publicRoutes from './publicRoutes.js';
import adminRoutes from './adminRoutes.js';

const router = Router();

// Auth routes (/api/auth)
router.use('/auth', authRoutes);

// Admin routes (/api/admin)
router.use('/admin', adminRoutes);

// Public routes (/api/...)
router.use('/', publicRoutes);

export default router;
