import { Router } from 'express';
import {
  createAdminAuthHandlers,
  adminLogout,
  getAdminDemoConfig,
  getDashboardStats,
  getAdminInquiries,
  updateInquiryStatus,
  runCloudinaryMigration,
} from '../controllers/adminController.js';
import { createProductController } from '../controllers/productController.js';
import { requireAdminApiKey } from '../middleware/adminAuth.js';
import { createContactRateLimiter } from '../middleware/rateLimiter.js';
import { uploadImageMiddleware } from '../middleware/uploadMiddleware.js';

export const createAdminRouter = (deps = {}) => {
  const router = Router();
  const productController = createProductController(deps);
  const { adminLogin, adminDemoLogin, verifyAdminApiKey, notifyPortalOpen } =
    createAdminAuthHandlers(deps);
  const portalOpenLimiter =
    deps.portalOpenLimiter ||
    createContactRateLimiter({
      windowMs: 15 * 60 * 1000,
      max: 20,
      message: 'Too many admin portal open alerts from this IP.',
    });

  router.post('/login', adminLogin);
  router.post('/logout', adminLogout);
  router.get('/demo-config', getAdminDemoConfig);
  router.post('/demo-login', adminDemoLogin);
  router.post('/portal-open', portalOpenLimiter, notifyPortalOpen);
  router.post('/verify-key', requireAdminApiKey, verifyAdminApiKey);

  router.get('/dashboard', requireAdminApiKey, getDashboardStats);
  router.post(
    '/products',
    requireAdminApiKey,
    uploadImageMiddleware.single('image'),
    productController.createProduct
  );
  router.put(
    '/products/:id',
    requireAdminApiKey,
    uploadImageMiddleware.single('image'),
    productController.updateProduct
  );
  router.delete('/products/:id', requireAdminApiKey, productController.deleteProduct);

  router.get('/inquiries', requireAdminApiKey, getAdminInquiries);
  router.patch('/inquiries/:id', requireAdminApiKey, updateInquiryStatus);
  router.post('/migrate-cloudinary', requireAdminApiKey, runCloudinaryMigration);

  return router;
};

