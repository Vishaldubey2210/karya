import dotenv from 'dotenv';

dotenv.config();

const parseBoolean = (val, fallback = false) => {
  if (val === undefined || val === null || val === '') return fallback;
  return String(val).toLowerCase() === 'true';
};

const cleanEnv = (val = '') =>
  String(val).trim().replace(/^["']|["']$/g, '');

const resolveMongoUri = () => {
  const direct =
    process.env.MONGODB_URI ||
    process.env.MONGO_URL ||
    process.env.DATABASE_URL ||
    '';
  if (direct) return cleanEnv(direct);

  // Also check prefixed Vercel Storage env vars like MY_PREFIX_MONGODB_URI or *_URL containing mongodb+srv
  for (const [key, val] of Object.entries(process.env)) {
    if (
      val &&
      (key.endsWith('_MONGODB_URI') || key.endsWith('_URL')) &&
      String(val).includes('mongodb')
    ) {
      return cleanEnv(val);
    }
  }
  return '';
};

export const getConfig = () => ({
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  mongodbUri: resolveMongoUri(),
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  adminApiKey: process.env.ADMIN_API_KEY || '',
  jwtSecret: process.env.JWT_SECRET || 'dev-jwt-secret-change-in-production',
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || '',
    apiKey: process.env.CLOUDINARY_API_KEY || '',
    apiSecret: process.env.CLOUDINARY_API_SECRET || '',
  },
  smtp: {
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: Number(process.env.SMTP_PORT) || 587,
    secure: parseBoolean(process.env.SMTP_SECURE, false),
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
    adminEmail: process.env.ADMIN_EMAIL || process.env.SMTP_USER || '',
  },
});
