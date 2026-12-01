import { logger } from '../utils/logger.js';
import { getDbStatus } from '../config/db.js';

export const requestLogger = (req, res, next) => {
  const start = Date.now();

  res.on('finish', () => {
    const durationMs = Date.now() - start;
    const db = getDbStatus();
    const level = res.statusCode >= 500 ? 'error' : res.statusCode >= 400 ? 'warn' : 'info';

    logger[level]('HTTP_REQUEST', {
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      durationMs,
      dbConnected: db.connected,
      dbState: db.state,
    });
  });

  next();
};

