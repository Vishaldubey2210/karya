import { getDbStatus } from '../config/db.js';

export const getHealth = (_req, res) => {
  const dbStatus = getDbStatus();
  const isHealthy = dbStatus.connected;

  return res.status(isHealthy ? 200 : 503).json({
    success: isHealthy,
    status: isHealthy ? 'ok' : 'degraded',
    service: 'nexora-digital-api',
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    database: dbStatus,
  });
};

