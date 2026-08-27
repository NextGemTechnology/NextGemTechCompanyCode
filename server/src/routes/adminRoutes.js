import { Router } from 'express';
import {
  getDashboard,
  getAllProjects,
  createProject,
  updateProject,
  deleteProject,
  toggleProjectVisibility,
  getAllContacts,
  deleteContact,
  getAllApplications,
  deleteApplication,
  getAllSubscribers,
  deleteSubscriber
} from '../controllers/adminController.js';
import { auth } from '../middleware/auth.js';
import { projectUpload } from '../middleware/upload.js';

const router = Router();

// Protect all admin routes
router.use(auth);

// Dashboard
router.get('/dashboard', getDashboard);

// Projects CRUD & Visibility
router.get('/projects', getAllProjects);
router.post('/projects', projectUpload.single('image'), createProject);
router.put('/projects/:id', projectUpload.single('image'), updateProject);
router.patch('/projects/:id/toggle', toggleProjectVisibility);
router.delete('/projects/:id', deleteProject);

// Contacts Inquiries
router.get('/contacts', getAllContacts);
router.delete('/contacts/:id', deleteContact);

// Applications
router.get('/applications', getAllApplications);
router.delete('/applications/:id', deleteApplication);

// Subscribers
router.get('/subscribers', getAllSubscribers);
router.delete('/subscribers/:id', deleteSubscriber);

export default router;
