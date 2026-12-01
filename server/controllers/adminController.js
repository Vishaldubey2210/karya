import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import Contact from '../models/Contact.js';
import Order from '../models/Order.js';
import { getConfig } from '../config/env.js';
import { getDbStatus } from '../config/db.js';
import { migrateAllImagesToCloudinary } from '../scripts/migrateImagesToCloudinary.js';
import { sendAdminLoginAlertEmail } from '../services/emailService.js';
import { logger } from '../utils/logger.js';

const notifyAdminLogin = async ({ req, loginMethod, adminEmail, sender }) => {
  try {
    await sender({
      loginMethod,
      adminEmail,
      ipAddress: req.ip || req.get('x-forwarded-for') || 'unknown',
      userAgent: req.get('user-agent') || 'unknown',
    });
    logger.info('ADMIN_LOGIN_ALERT_SENT', { loginMethod, adminEmail });
    return true;
  } catch (err) {
    logger.error('ADMIN_LOGIN_ALERT_FAILED', {
      loginMethod,
      adminEmail,
      code: err.code || 'SMTP_ERROR',
      message: err.message,
    });
    return false;
  }
};

export const createAdminAuthHandlers = ({
  adminLoginEmailSender = sendAdminLoginAlertEmail,
} = {}) => ({
  adminLogin: async (req, res, next) => {
    try {
      if (!getDbStatus().connected) {
        return res.status(503).json({
          success: false,
          message: 'Database is not connected.',
        });
      }

      const email = String(req.body.email || '').trim().toLowerCase();
      const password = String(req.body.password || '');

      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Email and password are required.',
        });
      }

      const admin = await Admin.findOne({ email }).select('+passwordHash');
      if (!admin) {
        return res.status(401).json({
          success: false,
          message: 'Invalid admin credentials.',
        });
      }

      const valid = await bcrypt.compare(password, admin.passwordHash);
      if (!valid) {
        return res.status(401).json({
          success: false,
          message: 'Invalid admin credentials.',
        });
      }

      const { jwtSecret } = getConfig();
      const token = jwt.sign(
        { sub: admin._id.toString(), email: admin.email, role: admin.role },
        jwtSecret,
        { expiresIn: '1d' }
      );

      const emailAlertSent = await notifyAdminLogin({
        req,
        loginMethod: 'Email & Password',
        adminEmail: admin.email,
        sender: adminLoginEmailSender,
      });

      return res.status(200).json({
        success: true,
        message: 'Admin login successful.',
        token,
        emailAlertSent,
        admin: {
          id: admin._id,
          email: admin.email,
          role: admin.role,
        },
      });
    } catch (err) {
      return next(err);
    }
  },

  adminDemoLogin: async (req, res) => {
    const { jwtSecret } = getConfig();
    if (process.env.DISABLE_DEMO_ACCESS === 'true') {
      return res.status(403).json({
        success: false,
        message: 'Demo admin login is disabled.',
      });
    }

    const demoEmail = 'demo-admin@nexorastore.example.com';
    const token = jwt.sign(
      { sub: 'demo-admin', email: demoEmail, role: 'admin' },
      jwtSecret,
      { expiresIn: '1d' }
    );

    const emailAlertSent = await notifyAdminLogin({
      req,
      loginMethod: 'Demo Admin Access',
      adminEmail: demoEmail,
      sender: adminLoginEmailSender,
    });

    return res.status(200).json({
      success: true,
      message: 'Signed in via Demo Admin Access.',
      token,
      emailAlertSent,
    });
  },

  verifyAdminApiKey: async (req, res) => {
    const emailAlertSent = await notifyAdminLogin({
      req,
      loginMethod: 'Admin API Key',
      adminEmail: req.admin?.email || 'Admin API Key',
      sender: adminLoginEmailSender,
    });

    return res.status(200).json({
      success: true,
      message: 'Admin API key verified.',
      emailAlertSent,
    });
  },

  notifyPortalOpen: async (req, res) => {
    const hasSession = Boolean(req.body?.hasSession);
    const emailAlertSent = await notifyAdminLogin({
      req,
      loginMethod: hasSession
        ? 'Admin Panel Opened (Active Session)'
        : 'Admin Panel Opened (Login Gate)',
      adminEmail: hasSession ? 'Saved Admin Session' : 'Admin Portal Visitor',
      sender: adminLoginEmailSender,
    });

    return res.status(200).json({
      success: true,
      emailAlertSent,
    });
  },
});

const defaultAdminHandlers = createAdminAuthHandlers();
export const { adminLogin, adminDemoLogin, verifyAdminApiKey, notifyPortalOpen } = defaultAdminHandlers;

export const adminLogout = (_req, res) => {
  return res.status(200).json({
    success: true,
    message: 'Admin session ended.',
  });
};

export const getAdminDemoConfig = (_req, res) => {
  const { nodeEnv, adminApiKey } = getConfig();
  if (process.env.DISABLE_DEMO_ACCESS === 'true') {
    return res.status(200).json({ success: true, enabled: false });
  }

  return res.status(200).json({
    success: true,
    enabled: true,
    demoApiKey: nodeEnv !== 'production' ? adminApiKey : 'DEMO-ONE-CLICK-ACCESS',
  });
};

export const getDashboardStats = async (_req, res, next) => {
  try {
    if (!getDbStatus().connected) {
      return res.status(503).json({
        success: false,
        message: 'Database is not connected.',
      });
    }

    const [totalProducts, activeProducts, lowStockProducts, totalCategories, totalInquiries, newInquiries, totalOrders] =
      await Promise.all([
        Product.countDocuments(),
        Product.countDocuments({ active: true }),
        Product.countDocuments({ stock: { $lte: 5 } }),
        Category.countDocuments(),
        Contact.countDocuments(),
        Contact.countDocuments({ status: 'new' }),
        Order.countDocuments(),
      ]);

    return res.status(200).json({
      success: true,
      data: {
        totalProducts,
        activeProducts,
        lowStockProducts,
        totalCategories,
        totalInquiries,
        newInquiries,
        totalOrders,
      },
    });
  } catch (err) {
    return next(err);
  }
};

export const getAdminInquiries = async (req, res, next) => {
  try {
    if (!getDbStatus().connected) {
      return res.status(503).json({ success: false, message: 'Database is not connected.', data: [] });
    }

    const page = Math.max(1, parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, parseInt(req.query.limit, 10) || 25));
    const skip = (page - 1) * limit;

    const [inquiries, total] = await Promise.all([
      Contact.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
      Contact.countDocuments(),
    ]);

    return res.status(200).json({
      success: true,
      data: inquiries,
      pagination: { total, page, limit, pages: Math.ceil(total / limit) || 1 },
    });
  } catch (err) {
    return next(err);
  }
};

export const updateInquiryStatus = async (req, res, next) => {
  try {
    if (!getDbStatus().connected) {
      return res.status(503).json({ success: false, message: 'Database is not connected.' });
    }

    const { status } = req.body;
    if (!['new', 'contacted', 'closed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be one of: new, contacted, closed.',
      });
    }

    const inquiry = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!inquiry) {
      return res.status(404).json({ success: false, message: 'Inquiry not found.' });
    }

    return res.status(200).json({
      success: true,
      message: 'Inquiry status updated.',
      data: inquiry,
    });
  } catch (err) {
    return next(err);
  }
};

export const runCloudinaryMigration = async (_req, res, next) => {
  try {
    if (!getDbStatus().connected) {
      return res.status(503).json({ success: false, message: 'Database is not connected.' });
    }
    const result = await migrateAllImagesToCloudinary();
    return res.status(200).json({
      success: true,
      message: `Migrated ${result.migratedProducts} products to Cloudinary (${result.cloudName}).`,
      data: result,
    });
  } catch (err) {
    return next(err);
  }
};

