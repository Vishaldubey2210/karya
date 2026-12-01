import mongoose from 'mongoose';
import { getConfig } from './env.js';
import { logger } from '../utils/logger.js';

const READY_STATES = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

let lastDbError = null;

export const connectDB = async (uri) => {
  if (!uri) {
    lastDbError = 'MONGODB_URI environment variable is not set.';
    logger.warn('DB_URI_MISSING', { message: lastDbError });
    throw new Error(lastDbError);
  }

  mongoose.set('strictQuery', true);
  logger.info('DB_CONNECT_START', { dbName: process.env.MONGODB_DB_NAME || 'nexora_store' });
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 8000,
      maxPoolSize: 5,
      dbName: process.env.MONGODB_DB_NAME || 'nexora_store',
    });
    lastDbError = null;
    logger.info('DB_CONNECT_SUCCESS', { host: conn.connection.host, dbName: conn.connection.name });
    return conn;
  } catch (err) {
    // Store safe error summary without ever exposing connection URI
    lastDbError = err.message || 'MongoDB connection failed.';
    logger.error('DB_CONNECT_ERROR', { message: lastDbError });
    throw err;
  }
};

export const getDbStatus = () => {
  const stateCode = mongoose.connection.readyState;
  const { mongodbUri } = getConfig();
  const hasUri = Boolean(mongodbUri && !mongodbUri.includes('<YOUR_CLUSTER_HOST>'));

  return {
    connected: stateCode === 1,
    state: READY_STATES[stateCode] || 'unknown',
    uriConfigured: hasUri,
    lastError: stateCode === 1 ? null : lastDbError,
  };
};
