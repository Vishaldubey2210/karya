import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { getConfig } from '../config/env.js';

const secureCompare = (a, b) => {
  const hashA = crypto.createHash('sha256').update(String(a)).digest();
  const hashB = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(hashA, hashB);
};

export const requireAdminApiKey = (req, res, next) => {
  const { adminApiKey, jwtSecret } = getConfig();

  const authHeader = req.get('authorization');
  const bearerToken = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  // 1. Check Admin JWT first if Bearer token looks like a JWT (contains two dots)
  if (bearerToken && bearerToken.split('.').length === 3) {
    try {
      const decoded = jwt.verify(bearerToken, jwtSecret);
      if (decoded.role === 'admin' || decoded.role === 'superadmin') {
        req.admin = decoded;
        return next();
      }
      return res.status(403).json({
        success: false,
        message: 'Forbidden. Admin privileges required.',
      });
    } catch {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired admin session.',
      });
    }
  }

  // 2. Fallback to x-api-key or Bearer API key
  if (!adminApiKey || adminApiKey === 'replace_with_a_strong_random_admin_api_key') {
    return res.status(401).json({
      success: false,
      message: 'Admin authentication required.',
    });
  }

  const headerKey = req.get('x-api-key');
  const providedKey = headerKey || bearerToken;

  if (!providedKey) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required. Sign in as admin or provide a valid API key.',
    });
  }

  if (!secureCompare(providedKey, adminApiKey)) {
    return res.status(403).json({
      success: false,
      message: 'Forbidden. Invalid admin credentials.',
    });
  }

  return next();
};
