import Product from '../models/Product.js';
import Category from '../models/Category.js';
import { getDbStatus } from '../config/db.js';
import { getConfig } from '../config/env.js';

const getSiteUrl = () => {
  const { clientUrl } = getConfig();
  const firstOrigin = clientUrl.split(',')[0]?.trim();
  return (process.env.SITE_URL || firstOrigin || 'https://nexorastore.example.com').replace(/\/$/, '');
};

const escapeXml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export const getDynamicSitemap = async (_req, res) => {
  const siteUrl = getSiteUrl();
  const today = new Date().toISOString().split('T')[0];

  const urls = [
    { loc: `${siteUrl}/`, lastmod: today, changefreq: 'daily', priority: '1.0' },
    { loc: `${siteUrl}/privacy`, lastmod: today, changefreq: 'monthly', priority: '0.4' },
    { loc: `${siteUrl}/terms`, lastmod: today, changefreq: 'monthly', priority: '0.4' },
  ];

  if (getDbStatus().connected) {
    try {
      const products = await Product.find({ active: true })
        .select('slug updatedAt')
        .sort({ updatedAt: -1 })
        .lean();

      products.forEach((p) => {
        urls.push({
          loc: `${siteUrl}/product/${p.slug}`,
          lastmod: new Date(p.updatedAt || Date.now()).toISOString().split('T')[0],
          changefreq: 'weekly',
          priority: '0.8',
        });
      });
    } catch {
      // Fallback to static URLs if query fails
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  return res.status(200).send(xml);
};

export const getLlmsTxt = async (_req, res) => {
  const siteUrl = getSiteUrl();

  let categoryLines = '- Electronics\n- Fashion\n- Home & Living\n- Accessories\n- Digital Products';
  let productLines = 'Catalog requires active MongoDB connection.';

  if (getDbStatus().connected) {
    try {
      const [categories, products] = await Promise.all([
        Category.find().select('name description').sort({ name: 1 }).lean(),
        Product.find({ active: true })
          .select('name slug category price compareAtPrice stock description')
          .sort({ featured: -1, createdAt: -1 })
          .limit(50)
          .lean(),
      ]);

      if (categories.length > 0) {
        categoryLines = categories
          .map((c) => `- ${c.name}: ${c.description}`)
          .join('\n');
      }

      if (products.length > 0) {
        productLines = products
          .map(
            (p) =>
              `- [${p.name}](${siteUrl}/product/${p.slug}) | Category: ${p.category} | Price: ₹${p.price} INR${p.compareAtPrice ? ` (MRP ₹${p.compareAtPrice})` : ''} | Stock: ${p.stock > 0 ? 'In Stock' : 'Out of Stock'} — ${p.description}`
          )
          .join('\n');
      }
    } catch {
      // Keep fallback text
    }
  }

  const content = `# Nexora Store

> Curated electronics, fashion, home essentials, accessories, and digital products crafted for everyday living across India.

## Store Overview
- Brand: Nexora Store
- Location: 24, 100 Feet Road, Indiranagar, Bengaluru, Karnataka 560038, India
- Currency: Indian Rupee (INR / ₹)
- Website: ${siteUrl}/
- Support Email: support@nexorastore.example.com
- Helpline: +91 80 4123 9876
- Shipping & Returns: 24-hour dispatch across India; 30-day return policy.

## Categories
${categoryLines}

## Live Product Catalog
${productLines}

## Key Pages & Machine-Readable Endpoints
- [Homepage & Storefront](${siteUrl}/)
- [XML Sitemap](${siteUrl}/sitemap.xml)
- [Robots Policy](${siteUrl}/robots.txt)
- [JSON Product Feed](${siteUrl}/api/products)
- [JSON Category Feed](${siteUrl}/api/categories)
`;

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=1800');
  return res.status(200).send(content);
};

export const getRobotsTxt = (_req, res) => {
  const siteUrl = getSiteUrl();

  const body = `User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/admin

# AI Search & Generative Engine Crawlers (GEO)
User-agent: OAI-SearchBot
Allow: /

User-agent: ChatGPT-User
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: ClaudeBot
Allow: /

User-agent: Google-Extended
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  return res.status(200).send(body);
};

