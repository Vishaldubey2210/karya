import { getConfig } from '../config/env.js';
import { logger } from '../utils/logger.js';

export const notFoundHandler = (req, res) => {
  logger.warn('ROUTE_NOT_FOUND', { method: req.method, path: req.originalUrl });
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

export const errorHandler = (err, req, res, _next) => {
  const { nodeEnv } = getConfig();

  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({
      success: false,
      message: 'Invalid JSON payload.',
    });
  }

  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map((e) => ({
      field: e.path,
      message: e.message,
    }));
    return res.status(400).json({
      success: false,
      message: 'Validation failed.',
      errors,
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      message: 'Invalid identifier format.',
    });
  }

  const statusCode = err.statusCode || 500;
  const safeMessage =
    statusCode < 500
      ? err.message
      : 'An unexpected server error occurred. Please try again later.';

  if (nodeEnv !== 'test') {
    logger.error('UNHANDLED_ERROR', {
      statusCode,
      method: req.method,
      path: req.originalUrl,
      message: err.message,
    });
  }

  return res.status(statusCode).json({
    success: false,
    message: safeMessage,
  });
};

