import rateLimit from 'express-rate-limit';

export const createContactRateLimiter = ({
  windowMs = 15 * 60 * 1000,
  max = 5,
  message = 'Too many contact requests from this IP. Please try again after 15 minutes.',
} = {}) =>
  rateLimit({
    windowMs,
    max,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      message,
    },
  });

