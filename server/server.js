import { getConfig } from './config/env.js';
import { connectDB, getDbStatus } from './config/db.js';
import { createApp } from './app.js';
import { seedDemoData } from './utils/seedDemoData.js';

let dbInitPromise = null;

const ensureDatabaseReady = async () => {
  if (getDbStatus().connected) return;

  const { mongodbUri } = getConfig();
  if (!mongodbUri || mongodbUri.includes('<YOUR_CLUSTER_HOST>')) {
    return;
  }

  if (!dbInitPromise) {
    dbInitPromise = (async () => {
      try {
        await connectDB(mongodbUri);
        console.log('MongoDB connected successfully.');
        await seedDemoData();
        console.log('Demo catalog and categories verified.');
      } catch (err) {
        dbInitPromise = null;
        console.error(`MongoDB connection error: ${err.message}`);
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
      console.log(`Nexora Store API listening on port ${config.port} (${config.nodeEnv})`);
    });
  });
}

export default app;
