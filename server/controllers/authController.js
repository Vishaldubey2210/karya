import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { getConfig } from '../config/env.js';
import { getDbStatus } from '../config/db.js';
import {
  sendSignupOtpEmail,
  sendPasswordResetEmail,
  sendWelcomeEmail,
} from '../services/emailService.js';
import { logger } from '../utils/logger.js';

const signToken = (user) => {
  const { jwtSecret } = getConfig();
  return jwt.sign(
    { sub: user._id.toString(), email: user.email, role: user.role },
    jwtSecret,
    { expiresIn: '7d' }
  );
};

const hashOtp = (otp) =>
  crypto.createHash('sha256').update(String(otp).trim()).digest('hex');

export const requireUserAuth = (req, res, next) => {
  const authHeader = req.get('authorization');
  const token = authHeader?.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required.',
    });
  }

  try {
    const { jwtSecret } = getConfig();
    req.user = jwt.verify(token, jwtSecret);
    return next();
  } catch {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired session. Please sign in again.',
    });
  }
};

export const createAuthController = ({
  signupOtpEmailSender = sendSignupOtpEmail,
  resetEmailSender = sendPasswordResetEmail,
  welcomeEmailSender = sendWelcomeEmail,
} = {}) => ({
  // Step 1: Validate details, store unverified user + hashed OTP, send OTP via Gmail SMTP
  signup: async (req, res, next) => {
    try {
      if (!getDbStatus().connected) {
        return res.status(503).json({
          success: false,
          message: 'Database is not connected. Configure MONGODB_URI in server/.env.',
        });
      }

      const name = String(req.body.name || '').trim();
      const email = String(req.body.email || '').trim().toLowerCase();
      const password = String(req.body.password || '');

      if (name.length < 2) {
        return res.status(400).json({ success: false, message: 'Name must be at least 2 characters.' });
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ success: false, message: 'Please provide a valid email address.' });
      }
      if (password.length < 6) {
        return res.status(400).json({ success: false, message: 'Password must be at least 6 characters.' });
      }

      const existing = await User.findOne({ email }).select('+signupOtpHash +signupOtpExpiresAt');
      if (existing && existing.isVerified) {
        return res.status(409).json({
          success: false,
          message: 'An account with this email already exists. Please log in.',
        });
      }

      const passwordHash = await bcrypt.hash(password, 10);
      const otp = String(crypto.randomInt(100000, 999999));
      const signupOtpHash = hashOtp(otp);
      const signupOtpExpiresAt = new Date(Date.now() + 15 * 60 * 1000);

      let user;
      if (existing) {
        existing.name = name;
        existing.passwordHash = passwordHash;
        existing.signupOtpHash = signupOtpHash;
        existing.signupOtpExpiresAt = signupOtpExpiresAt;
        user = await existing.save();
      } else {
        user = await User.create({
          name,
          email,
          passwordHash,
          isVerified: false,
          signupOtpHash,
          signupOtpExpiresAt,
        });
      }

      try {
        await signupOtpEmailSender({ name: user.name, email: user.email, otp });
      } catch (mailErr) {
        logger.error('SIGNUP_OTP_EMAIL_FAILED', {
          email: user.email,
          code: mailErr.code || 'SMTP_ERROR',
          message: mailErr.message,
        });
        return res.status(502).json({
          success: false,
          message:
            'Could not send verification OTP email via SMTP. Please verify Gmail SMTP configuration and try again.',
        });
      }

      return res.status(201).json({
        success: true,
        requiresOtp: true,
        email: user.email,
        message: `A 6-digit verification code has been sent to ${user.email}. Enter it below to complete signup.`,
      });
    } catch (err) {
      return next(err);
    }
  },

  // Step 2: Verify 6-digit OTP and activate user account
  verifySignup: async (req, res, next) => {
    try {
      if (!getDbStatus().connected) {
        return res.status(503).json({
          success: false,
          message: 'Database is not connected.',
        });
      }

      const email = String(req.body.email || '').trim().toLowerCase();
      const otp = String(req.body.otp || '').trim();

      if (!email || !otp) {
        return res.status(400).json({
          success: false,
          message: 'Email and 6-digit verification code are required.',
        });
      }

      const user = await User.findOne({ email }).select('+signupOtpHash +signupOtpExpiresAt');
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'No pending signup found for this email.',
        });
      }

      if (user.isVerified) {
        const token = signToken(user);
        return res.status(200).json({
          success: true,
          message: 'Account already verified.',
          token,
          user: { id: user._id, name: user.name, email: user.email, role: user.role },
        });
      }

      if (
        !user.signupOtpHash ||
        !user.signupOtpExpiresAt ||
        user.signupOtpExpiresAt.getTime() < Date.now() ||
        user.signupOtpHash !== hashOtp(otp)
      ) {
        return res.status(400).json({
          success: false,
          message: 'Invalid or expired verification code.',
        });
      }

      user.isVerified = true;
      user.signupOtpHash = null;
      user.signupOtpExpiresAt = null;
      await user.save();

      welcomeEmailSender({ name: user.name, email: user.email });

      const token = signToken(user);
      return res.status(200).json({
        success: true,
        message: 'Email verified and account created successfully!',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (err) {
      return next(err);
    }
  },

  resendSignupOtp: async (req, res, next) => {
    try {
      if (!getDbStatus().connected) {
        return res.status(503).json({ success: false, message: 'Database is not connected.' });
      }

      const email = String(req.body.email || '').trim().toLowerCase();
      const user = await User.findOne({ email }).select('+signupOtpHash +signupOtpExpiresAt');
      if (!user || user.isVerified) {
        return res.status(400).json({
          success: false,
          message: 'No pending unverified account found for this email.',
        });
      }

      const otp = String(crypto.randomInt(100000, 999999));
      user.signupOtpHash = hashOtp(otp);
      user.signupOtpExpiresAt = new Date(Date.now() + 15 * 60 * 1000);
      await user.save();

      await signupOtpEmailSender({ name: user.name, email: user.email, otp });

      return res.status(200).json({
        success: true,
        message: `A new 6-digit verification code has been sent to ${user.email}.`,
      });
    } catch (err) {
      return next(err);
    }
  },

  login: async (req, res, next) => {
    try {
      if (!getDbStatus().connected) {
        return res.status(503).json({
          success: false,
          message: 'Database is not connected. Configure MONGODB_URI in server/.env.',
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

      const user = await User.findOne({ email }).select('+passwordHash');
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password.',
        });
      }

      const valid = await bcrypt.compare(password, user.passwordHash);
      if (!valid) {
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password.',
        });
      }

      if (!user.isVerified) {
        return res.status(403).json({
          success: false,
          requiresVerification: true,
          email: user.email,
          message: 'Please verify your email with the 6-digit OTP before signing in.',
        });
      }

      const token = signToken(user);
      return res.status(200).json({
        success: true,
        message: 'Logged in successfully.',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (err) {
      return next(err);
    }
  },

  demoCustomerLogin: async (_req, res, next) => {
    try {
      if (process.env.DISABLE_DEMO_ACCESS === 'true') {
        return res.status(403).json({
          success: false,
          message: 'Demo login is disabled in this environment.',
        });
      }

      if (!getDbStatus().connected) {
        return res.status(503).json({
          success: false,
          message: 'Database is not connected yet. Check /api/health and Atlas Network Access (0.0.0.0/0).',
        });
      }

      const demoEmail = 'demo.shopper@nexorastore.example.com';
      let user = await User.findOne({ email: demoEmail });
      if (!user) {
        const passwordHash = await bcrypt.hash(crypto.randomBytes(16).toString('hex'), 10);
        user = await User.create({
          name: 'Demo Shopper',
          email: demoEmail,
          passwordHash,
          isVerified: true,
        });
      } else if (!user.isVerified) {
        user.isVerified = true;
        await user.save();
      }

      const token = signToken(user);
      return res.status(200).json({
        success: true,
        message: 'Signed in as Demo Shopper.',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (err) {
      return next(err);
    }
  },

  forgotPassword: async (req, res, next) => {
    try {
      if (!getDbStatus().connected) {
        return res.status(503).json({
          success: false,
          message: 'Database is not connected. Configure MONGODB_URI in server/.env.',
        });
      }

      const email = String(req.body.email || '').trim().toLowerCase();
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({
          success: false,
          message: 'Please enter a valid email address.',
        });
      }

      const user = await User.findOne({ email }).select('+resetCodeHash +resetCodeExpiresAt');
      if (!user) {
        logger.warn('FORGOT_PASSWORD_NO_USER', { email });
        return res.status(200).json({
          success: true,
          message: 'If an account exists for that email, a 6-digit reset code has been sent.',
        });
      }

      const otp = String(crypto.randomInt(100000, 999999));
      user.resetCodeHash = hashOtp(otp);
      user.resetCodeExpiresAt = new Date(Date.now() + 15 * 60 * 1000);
      await user.save();

      try {
        await resetEmailSender({ name: user.name, email: user.email, otp });
        logger.info('FORGOT_PASSWORD_EMAIL_SENT', { email: user.email });
      } catch (mailErr) {
        logger.error('FORGOT_PASSWORD_EMAIL_FAILED', {
          email: user.email,
          code: mailErr.code || 'SMTP_ERROR',
          message: mailErr.message,
        });
        return res.status(502).json({
          success: false,
          message: 'Could not send password reset code via SMTP. Please check SMTP configuration.',
        });
      }

      return res.status(200).json({
        success: true,
        message: `A 6-digit password reset code has been sent to ${user.email}.`,
      });
    } catch (err) {
      return next(err);
    }
  },

  resetPassword: async (req, res, next) => {
    try {
      if (!getDbStatus().connected) {
        return res.status(503).json({
          success: false,
          message: 'Database is not connected.',
        });
      }

      const email = String(req.body.email || '').trim().toLowerCase();
      const otp = String(req.body.otp || '').trim();
      const newPassword = String(req.body.newPassword || '');

      if (!email || !otp || newPassword.length < 6) {
        return res.status(400).json({
          success: false,
          message: 'Email, 6-digit code, and a new password (min 6 characters) are required.',
        });
      }

      const user = await User.findOne({ email }).select('+resetCodeHash +resetCodeExpiresAt +passwordHash');
      if (
        !user ||
        !user.resetCodeHash ||
        !user.resetCodeExpiresAt ||
        user.resetCodeExpiresAt.getTime() < Date.now() ||
        user.resetCodeHash !== hashOtp(otp)
      ) {
        return res.status(400).json({
          success: false,
          message: 'Invalid or expired reset code.',
        });
      }

      user.passwordHash = await bcrypt.hash(newPassword, 10);
      user.isVerified = true;
      user.resetCodeHash = null;
      user.resetCodeExpiresAt = null;
      await user.save();

      return res.status(200).json({
        success: true,
        message: 'Password reset successful. You can now log in with your new password.',
      });
    } catch (err) {
      return next(err);
    }
  },

  getMe: async (req, res, next) => {
    try {
      const user = await User.findById(req.user.sub).lean();
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found.' });
      }
      return res.status(200).json({
        success: true,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
      });
    } catch (err) {
      return next(err);
    }
  },
});
