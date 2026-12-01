import { getConfig } from './config/env.js';
import { connectDB, getDbStatus } from './config/db.js';
import { createApp } from './app.js';
import { seedDemoData } from './utils/seedDemoData.js';
import { logger } from './utils/logger.js';

let dbInitPromise = null;
let demoSeeded = false;

const ensureDatabaseReady = async () => {
  if (getDbStatus().connected) return;

  const { mongodbUri } = getConfig();
  if (!mongodbUri || mongodbUri.includes('<YOUR_CLUSTER_HOST>')) {
    logger.warn('DB_SKIP_INIT', { reason: 'MONGODB_URI not configured' });
    return;
  }

  if (!dbInitPromise) {
    dbInitPromise = (async () => {
      try {
        try {
          await connectDB(mongodbUri);
        } catch (firstErr) {
          logger.warn('DB_CONNECT_RETRY', { message: firstErr.message });
          await connectDB(mongodbUri);
        }
        if (!demoSeeded) {
          await seedDemoData();
          demoSeeded = true;
          logger.info('DB_SEED_VERIFIED', { status: 'ready' });
        }
      } catch (err) {
        logger.error('DB_INIT_FAILED', { message: err.message });
      } finally {
        dbInitPromise = null;
      }
    })();
  }

  await dbInitPromise;
};

const app = createApp({ onRequest: ensureDatabaseReady });

if (!process.env.VERCEL) {
  const config = getConfig();
  ensureDatabaseReady().then(() => {
    app.listen(config.port, () => {
      logger.info('SERVER_LISTENING', { port: config.port, env: config.nodeEnv });
    });
  });
}

export default app;
