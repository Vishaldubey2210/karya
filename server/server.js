import { getConfig } from './config/env.js';
import { connectDB } from './config/db.js';
import { createApp } from './app.js';
import { seedDemoData } from './utils/seedDemoData.js';

const startServer = async () => {
  const config = getConfig();
  const app = createApp();

  if (config.mongodbUri && !config.mongodbUri.includes('<YOUR_CLUSTER_HOST>')) {
    try {
      await connectDB(config.mongodbUri);
      console.log('MongoDB connected successfully.');
      await seedDemoData();
      console.log('Demo catalog and categories verified.');
    } catch (err) {
      console.error(`MongoDB connection error: ${err.message}`);
    }
  } else {
    console.warn('MONGODB_URI is not configured yet. Database-dependent routes will return 503 until configured.');
  }

  app.listen(config.port, () => {
    console.log(`Nexora Store API listening on port ${config.port} (${config.nodeEnv})`);
  });
};

startServer();
