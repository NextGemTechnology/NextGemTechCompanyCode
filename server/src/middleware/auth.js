import { verifyToken } from '../services/tokenService.js';
import Admin from '../models/Admin.js';
import { ROLES } from '../config/constants.js';

export async function auth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    if (!authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'Authentication required. No Bearer token provided.' });
    }

    const token = authHeader.slice(7).trim();
    if (!token) {
      return res.status(401).json({ success: false, message: 'Invalid token format.' });
    }

    const payload = verifyToken(token);

    if (payload.type !== 'ACCESS' || payload.role !== ROLES.ADMIN) {
      return res.status(403).json({ success: false, message: 'Forbidden. Invalid access level.' });
    }

    const admin = await Admin.findById(payload.sub).select('_id email role active twoFactorEnabled');
    if (!admin || !admin.active || admin.role !== ROLES.ADMIN) {
      return res.status(401).json({ success: false, message: 'Admin account is inactive or not found.' });
    }

    req.admin = admin;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ success: false, message: 'Session expired. Please log in again.' });
    }
    return res.status(401).json({ success: false, message: 'Invalid or corrupted session token.' });
  }
}
