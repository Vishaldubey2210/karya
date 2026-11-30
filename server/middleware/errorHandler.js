import { getConfig } from '../config/env.js';

export const notFoundHandler = (req, res) => {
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
    console.error(`[Error ${statusCode}] ${req.method} ${req.originalUrl}: ${err.message}`);
  }

  return res.status(statusCode).json({
    success: false,
    message: safeMessage,
  });
};

