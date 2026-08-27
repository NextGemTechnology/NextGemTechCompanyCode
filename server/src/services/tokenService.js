import jwt from 'jsonwebtoken';
import { config } from '../config/env.js';

/**
 * Sign standard Admin access token
 */
export function signAdminToken(adminId, role = 'ADMIN') {
  return jwt.sign(
    {
      sub: String(adminId),
      role,
      type: 'ACCESS'
    },
    config.jwt.secret,
    {
      algorithm: 'HS256',
      expiresIn: config.jwt.expiresIn
    }
  );
}

/**
 * Sign short-lived temporary 2FA token
 */
export function sign2FATempToken(adminId) {
  return jwt.sign(
    {
      sub: String(adminId),
      type: '2FA_CHALLENGE'
    },
    config.jwt.secret,
    {
      algorithm: 'HS256',
      expiresIn: config.jwt.temp2faExpiresIn
    }
  );
}

/**
 * Verify JWT token
 */
export function verifyToken(token) {
  return jwt.verify(token, config.jwt.secret, { algorithms: ['HS256'] });
}
