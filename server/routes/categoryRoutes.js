import { Router } from 'express';
import { createProductController } from '../controllers/productController.js';

export const createCategoryRouter = (deps = {}) => {
  const router = Router();
  const controller = createProductController(deps);

  router.get('/', controller.getCategories);

  return router;
};

