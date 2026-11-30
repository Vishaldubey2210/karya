import { getConfig } from '../server/config/env.js';
import { connectDB, getDbStatus } from '../server/config/db.js';
import { createApp } from '../server/app.js';
import { seedDemoData } from '../server/utils/seedDemoData.js';

const app = createApp();
let initPromise = null;

const ensureDatabaseReady = async () => {
  if (getDbStatus().connected) return;

  const { mongodbUri } = getConfig();
  if (!mongodbUri || mongodbUri.includes('<YOUR_CLUSTER_HOST>')) {
    return;
  }

  if (!initPromise) {
    initPromise = (async () => {
      try {
        await connectDB(mongodbUri);
        await seedDemoData();
      } catch (err) {
        initPromise = null;
        console.error(`Vercel MongoDB init error: ${err.message}`);
      }
    })();
  }

  await initPromise;
};

export default async function handler(req, res) {
  await ensureDatabaseReady();
  return app(req, res);
}

