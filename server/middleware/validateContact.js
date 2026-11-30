import { body, validationResult } from 'express-validator';
import { ALLOWED_SERVICES } from '../models/Contact.js';

// Strip HTML tags and control characters while preserving normal punctuation
const sanitizePlainText = (value) =>
  String(value ?? '')
    .replace(/<[^>]*>/g, '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim();

export const contactValidationRules = [
  body('name')
    .customSanitizer(sanitizePlainText)
    .notEmpty()
    .withMessage('Full name is required.')
    .isLength({ min: 2, max: 100 })
    .withMessage('Full name must be between 2 and 100 characters.'),

  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email address is required.')
    .isEmail()
    .withMessage('Please provide a valid email address.')
    .isLength({ max: 160 })
    .withMessage('Email address cannot exceed 160 characters.')
    .normalizeEmail({ gmail_remove_dots: false }),

  body('phone')
    .customSanitizer(sanitizePlainText)
    .notEmpty()
    .withMessage('Phone number is required.')
    .matches(/^[+]?[\d\s().-]{7,20}$/)
    .withMessage('Please provide a valid phone number (7–20 digits/characters).'),

  body('company')
    .optional({ values: 'falsy' })
    .customSanitizer(sanitizePlainText)
    .isLength({ max: 120 })
    .withMessage('Company name cannot exceed 120 characters.'),

  body('service')
    .customSanitizer(sanitizePlainText)
    .notEmpty()
    .withMessage('Please select a service.')
    .isIn(ALLOWED_SERVICES)
    .withMessage('Selected service is not valid.'),

  body('budget')
    .optional({ values: 'falsy' })
    .customSanitizer(sanitizePlainText)
    .isLength({ max: 60 })
    .withMessage('Project budget cannot exceed 60 characters.'),

  body('message')
    .customSanitizer(sanitizePlainText)
    .notEmpty()
    .withMessage('Project message is required.')
    .isLength({ min: 10, max: 2000 })
    .withMessage('Message must be between 10 and 2000 characters.'),
];

export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }

  return res.status(400).json({
    success: false,
    message: 'Validation failed. Please check the highlighted fields.',
    errors: errors.array().map((err) => ({
      field: err.path,
      message: err.msg,
    })),
  });
};

