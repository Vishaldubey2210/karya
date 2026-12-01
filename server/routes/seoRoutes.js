import { Router } from 'express';
import {
  getDynamicSitemap,
  getProductFeedXml,
  getLlmsTxt,
  getRobotsTxt,
  getProductSeoHtml,
} from '../controllers/seoController.js';

const router = Router();

router.get('/sitemap.xml', getDynamicSitemap);
router.get('/api/products/feed.xml', getProductFeedXml);
router.get('/llms.txt', getLlmsTxt);
router.get('/llms-full.txt', getLlmsTxt);
router.get('/robots.txt', getRobotsTxt);
router.get('/product/:slug', getProductSeoHtml);

export default router;
