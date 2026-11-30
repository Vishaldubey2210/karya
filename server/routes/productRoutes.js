import { Router } from 'express';
import { createProductController } from '../controllers/productController.js';
import { requireAdminApiKey } from '../middleware/adminAuth.js';
import { uploadImageMiddleware } from '../middleware/uploadMiddleware.js';

export const createProductRouter = (deps = {}) => {
  const router = Router();
  const controller = createProductController(deps);

  router.get('/', controller.getProducts);
  router.get('/:slug', controller.getProductBySlug);
  router.post(
    '/',
    requireAdminApiKey,
    uploadImageMiddleware.single('image'),
    controller.createProduct
  );
  router.put(
    '/:id',
    requireAdminApiKey,
    uploadImageMiddleware.single('image'),
    controller.updateProduct
  );
  router.delete('/:id', requireAdminApiKey, controller.deleteProduct);

  return router;
};
