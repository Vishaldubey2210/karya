import { Router } from 'express';
import { createContactController } from '../controllers/contactController.js';
import {
  contactValidationRules,
  handleValidationErrors,
} from '../middleware/validateContact.js';
import { requireAdminApiKey } from '../middleware/adminAuth.js';
import { createContactRateLimiter } from '../middleware/rateLimiter.js';

export const createContactRouter = ({
  rateLimiter = createContactRateLimiter(),
  emailSender,
} = {}) => {
  const router = Router();
  const controller = createContactController(emailSender);

  router.post(
    '/',
    rateLimiter,
    contactValidationRules,
    handleValidationErrors,
    controller.submitContact
  );

  router.get('/', requireAdminApiKey, controller.getContacts);

  return router;
};

