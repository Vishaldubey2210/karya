import { Router } from 'express';
import {
  getDynamicSitemap,
  getLlmsTxt,
  getRobotsTxt,
} from '../controllers/seoController.js';

const router = Router();

router.get('/sitemap.xml', getDynamicSitemap);
router.get('/llms.txt', getLlmsTxt);
router.get('/robots.txt', getRobotsTxt);

export default router;

