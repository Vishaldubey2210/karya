import mongoose from 'mongoose';

const READY_STATES = {
  0: 'disconnected',
  1: 'connected',
  2: 'connecting',
  3: 'disconnecting',
};

export const connectDB = async (uri) => {
  if (!uri) {
    throw new Error('MONGODB_URI environment variable is not defined.');
  }

  mongoose.set('strictQuery', true);
  const conn = await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 8000,
    dbName: process.env.MONGODB_DB_NAME || 'nexora_store',
  });

  return conn;
};

export const getDbStatus = () => {
  const stateCode = mongoose.connection.readyState;
  return {
    connected: stateCode === 1,
    state: READY_STATES[stateCode] || 'unknown',
  };
};

