import { Router } from 'express';
import { createAuthController, requireUserAuth } from '../controllers/authController.js';

export const createAuthRouter = (deps = {}) => {
  const router = Router();
  const controller = createAuthController(deps);

  router.post('/signup', controller.signup);
  router.post('/verify-signup', controller.verifySignup);
  router.post('/resend-signup-otp', controller.resendSignupOtp);
  router.post('/login', controller.login);
  router.post('/demo-login', controller.demoCustomerLogin);
  router.post('/forgot-password', controller.forgotPassword);
  router.post('/reset-password', controller.resetPassword);
  router.get('/me', requireUserAuth, controller.getMe);

  return router;
};
