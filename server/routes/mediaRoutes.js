import { Router } from 'express';
import { createProductController } from '../controllers/productController.js';
import { requireAdminApiKey } from '../middleware/adminAuth.js';
import { uploadImageMiddleware } from '../middleware/uploadMiddleware.js';

export const createMediaRouter = (deps = {}) => {
  const router = Router();
  const controller = createProductController(deps);

  router.get('/', controller.getMediaGallery);
  router.post(
    '/upload',
    requireAdminApiKey,
    uploadImageMiddleware.single('image'),
    controller.uploadMedia
  );

  return router;
};

