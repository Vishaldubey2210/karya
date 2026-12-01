import { Router } from 'express';
import {
  adminLogin,
  adminLogout,
  getAdminDemoConfig,
  adminDemoLogin,
  getDashboardStats,
  getAdminInquiries,
  updateInquiryStatus,
  runCloudinaryMigration,
} from '../controllers/adminController.js';
import { createProductController } from '../controllers/productController.js';
import { requireAdminApiKey } from '../middleware/adminAuth.js';
import { uploadImageMiddleware } from '../middleware/uploadMiddleware.js';

export const createAdminRouter = (deps = {}) => {
  const router = Router();
  const productController = createProductController(deps);

  router.post('/login', adminLogin);
  router.post('/logout', adminLogout);
  router.get('/demo-config', getAdminDemoConfig);
  router.post('/demo-login', adminDemoLogin);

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

