import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import { getConfig } from './config/env.js';
import healthRoutes from './routes/healthRoutes.js';
import { createContactRouter } from './routes/contactRoutes.js';
import { createProductRouter } from './routes/productRoutes.js';
import { createCategoryRouter } from './routes/categoryRoutes.js';
import { createMediaRouter } from './routes/mediaRoutes.js';
import { createAuthRouter } from './routes/authRoutes.js';
import { createAdminRouter } from './routes/adminRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import seoRoutes from './routes/seoRoutes.js';
import { requestLogger } from './middleware/requestLogger.js';
import { notFoundHandler, errorHandler } from './middleware/errorHandler.js';

export const createApp = (options = {}) => {
  const app = express();
  const { clientUrl } = getConfig();

  const allowedOrigins = clientUrl
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.set('trust proxy', 1);

  app.use(helmet());

  app.use(
    cors({
      origin: (origin, callback) => {
        if (
          !origin ||
          allowedOrigins.includes(origin) ||
          origin.endsWith('.vercel.app')
        ) {
          return callback(null, true);
        }
        const corsErr = new Error('Origin not allowed by CORS');
        corsErr.statusCode = 403;
        return callback(corsErr);
      },
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
      allowedHeaders: ['Content-Type', 'Authorization', 'x-api-key'],
    })
  );

  app.use(express.json({ limit: '64kb' }));
  app.use(express.urlencoded({ extended: false, limit: '64kb' }));
  app.use(requestLogger);

  if (typeof options.onRequest === 'function') {
    app.use(async (req, res, next) => {
      try {
        await options.onRequest(req, res);
        return next();
      } catch (err) {
        return next(err);
      }
    });
  }

  app.use('/', seoRoutes);
  app.use('/api/health', healthRoutes);
  app.use('/api/auth', createAuthRouter(options));
  app.use('/api/contact', createContactRouter(options));
  app.use('/api/products', createProductRouter(options));
  app.use('/api/categories', createCategoryRouter(options));
  app.use('/api/media', createMediaRouter(options));
  app.use('/api/admin', createAdminRouter(options));
  app.use('/api/orders', orderRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
