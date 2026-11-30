import { Router } from 'express';
import { createOrder, getOrders } from '../controllers/orderController.js';
import { requireAdminApiKey } from '../middleware/adminAuth.js';

const router = Router();

router.post('/', createOrder);
router.get('/', requireAdminApiKey, getOrders);

export default router;

