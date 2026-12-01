import mongoose from 'mongoose';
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

const escapeHtml = (str = '') =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

export const getDynamicSitemap = async (_req, res) => {
  const siteUrl = getSiteUrl();
  const today = new Date().toISOString().split('T')[0];

  const urls = [
    { loc: `${siteUrl}/`, lastmod: today, changefreq: 'daily', priority: '1.0', image: null },
    { loc: `${siteUrl}/privacy`, lastmod: today, changefreq: 'monthly', priority: '0.4', image: null },
    { loc: `${siteUrl}/terms`, lastmod: today, changefreq: 'monthly', priority: '0.4', image: null },
  ];

  if (getDbStatus().connected) {
    try {
      const products = await Product.find({ active: true })
        .select('name slug imageUrl updatedAt')
        .sort({ updatedAt: -1 })
        .lean();

      products.forEach((p) => {
        urls.push({
          loc: `${siteUrl}/product/${p.slug}`,
          lastmod: new Date(p.updatedAt || Date.now()).toISOString().split('T')[0],
          changefreq: 'weekly',
          priority: '0.9',
          image: p.imageUrl
            ? { loc: p.imageUrl, title: p.name }
            : null,
        });
      });
    } catch {
      // Fallback to static URLs if query fails
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>${
      u.image
        ? `
    <image:image>
      <image:loc>${escapeXml(u.image.loc)}</image:loc>
      <image:title>${escapeXml(u.image.title)}</image:title>
    </image:image>`
        : ''
    }
  </url>`
  )
  .join('\n')}
</urlset>`;

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600');
  return res.status(200).send(xml);
};

export const getProductFeedXml = async (_req, res) => {
  const siteUrl = getSiteUrl();
  let products = [];

  if (getDbStatus().connected) {
    try {
      products = await Product.find({ active: true })
        .sort({ featured: -1, createdAt: -1 })
        .limit(100)
        .lean();
    } catch {
      products = [];
    }
  }

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>Nexora Store — Product Catalog (India)</title>
    <link>${escapeXml(siteUrl)}</link>
    <description>Curated electronics, fashion, home essentials, accessories, and digital products in INR.</description>
${products
  .map(
    (p) => `    <item>
      <g:id>${escapeXml(String(p._id))}</g:id>
      <g:title>${escapeXml(p.name)}</g:title>
      <g:description>${escapeXml(p.description)}</g:description>
      <g:link>${escapeXml(`${siteUrl}/product/${p.slug}`)}</g:link>
      <g:image_link>${escapeXml(p.imageUrl)}</g:image_link>
      <g:condition>new</g:condition>
      <g:availability>${p.stock > 0 ? 'in_stock' : 'out_of_stock'}</g:availability>
      <g:price>${Number(p.price).toFixed(2)} INR</g:price>
      <g:brand>Nexora Store</g:brand>
      <g:product_type>${escapeXml(p.category)}</g:product_type>
    </item>`
  )
  .join('\n')}
  </channel>
</rss>`;

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=1800');
  return res.status(200).send(rss);
};

export const getLlmsTxt = async (req, res) => {
  const siteUrl = getSiteUrl();
  const isFull = req.path.includes('llms-full');

  let categoryLines = '- Electronics\n- Fashion\n- Home & Living\n- Accessories\n- Digital Products';
  let productLines = 'Catalog requires active MongoDB connection.';

  if (getDbStatus().connected) {
    try {
      const [categories, products] = await Promise.all([
        Category.find().select('name description').sort({ name: 1 }).lean(),
        Product.find({ active: true })
          .select('name slug category price compareAtPrice stock description imageUrl')
          .sort({ featured: -1, createdAt: -1 })
          .limit(isFull ? 200 : 50)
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
              `- [${p.name}](${siteUrl}/product/${p.slug}) | Category: ${p.category} | Price: ₹${p.price} INR${p.compareAtPrice ? ` (MRP ₹${p.compareAtPrice})` : ''} | Stock: ${p.stock > 0 ? `In Stock (${p.stock})` : 'Out of Stock'} | Image: ${p.imageUrl} — ${p.description}`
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
- Geo Coordinates: 12.9784, 77.6408 (IN-KA)
- Currency: Indian Rupee (INR / ₹)
- Website: ${siteUrl}/
- Support Email: support@nexorastore.example.com
- Helpline: +91 80 4123 9876
- Shipping & Returns: 24-hour dispatch across India; complimentary express shipping above ₹1,999; 30-day return policy.

## Categories
${categoryLines}

## Live Product Catalog
${productLines}

## Frequently Asked Questions
- Q: How fast does Nexora Store ship across India? A: Orders are dispatched within 24 hours from Bengaluru with tracked shipping across India.
- Q: What currency does Nexora Store accept? A: All prices are listed in Indian Rupees (INR / ₹).
- Q: What is the return policy? A: Eligible unused items can be returned within 30 days of delivery.

## Key Machine-Readable Endpoints
- [Homepage & Storefront](${siteUrl}/)
- [XML & Image Sitemap](${siteUrl}/sitemap.xml)
- [Google Merchant / RSS Product Feed](${siteUrl}/api/products/feed.xml)
- [Full LLM Catalog Index](${siteUrl}/llms-full.txt)
- [Robots Policy](${siteUrl}/robots.txt)
- [JSON Product Feed](${siteUrl}/api/products)
- [JSON Category Feed](${siteUrl}/api/categories)
`;

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=1800, s-maxage=1800');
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

User-agent: anthropic-ai
Allow: /

User-agent: Google-Extended
Allow: /

User-agent: Applebot-Extended
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  return res.status(200).send(body);
};

// Pre-rendered HTML metadata response for search & AI crawlers hitting /product/:slug
export const getProductSeoHtml = async (req, res, next) => {
  try {
    if (!getDbStatus().connected) {
      return res.status(503).send('<!doctype html><html><head><title>Nexora Store</title></head><body>Service temporarily unavailable.</body></html>');
    }

    const { slug } = req.params;
    const query = mongoose.isValidObjectId(slug)
      ? { $or: [{ slug }, { _id: slug }] }
      : { slug };

    const product = await Product.findOne(query).lean();
    if (!product) {
      return next();
    }

    const siteUrl = getSiteUrl();
    const canonicalUrl = `${siteUrl}/product/${product.slug}`;
    const inStock = product.stock > 0;

    const productSchema = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      image: product.imageUrl,
      description: product.description,
      category: product.category,
      sku: String(product._id),
      brand: { '@type': 'Brand', name: 'Nexora Store' },
      offers: {
        '@type': 'Offer',
        url: canonicalUrl,
        priceCurrency: 'INR',
        price: Number(product.price).toFixed(2),
        itemCondition: 'https://schema.org/NewCondition',
        availability: inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
        seller: { '@type': 'Organization', name: 'Nexora Store' },
      },
    };

    const breadcrumbSchema = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
        { '@type': 'ListItem', position: 2, name: product.category, item: `${siteUrl}/#shop` },
        { '@type': 'ListItem', position: 3, name: product.name, item: canonicalUrl },
      ],
    };

    const html = `<!doctype html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(product.name)} (₹${Number(product.price).toLocaleString('en-IN')}) | Nexora Store</title>
  <meta name="description" content="${escapeHtml(product.description.slice(0, 155))}" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
  <meta property="og:type" content="product" />
  <meta property="og:locale" content="en_IN" />
  <meta property="og:site_name" content="Nexora Store" />
  <meta property="og:title" content="${escapeHtml(product.name)} | Nexora Store" />
  <meta property="og:description" content="${escapeHtml(product.description.slice(0, 155))}" />
  <meta property="og:image" content="${escapeHtml(product.imageUrl)}" />
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
  <meta property="product:price:amount" content="${Number(product.price).toFixed(2)}" />
  <meta property="product:price:currency" content="INR" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(product.name)} | Nexora Store" />
  <meta name="twitter:description" content="${escapeHtml(product.description.slice(0, 155))}" />
  <meta name="twitter:image" content="${escapeHtml(product.imageUrl)}" />
  <script type="application/ld+json">${JSON.stringify(productSchema)}</script>
  <script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>
</head>
<body>
  <main>
    <nav aria-label="Breadcrumb"><a href="${escapeHtml(siteUrl)}/">Home</a> / <span>${escapeHtml(product.category)}</span> / <span>${escapeHtml(product.name)}</span></nav>
    <h1>${escapeHtml(product.name)}</h1>
    <img src="${escapeHtml(product.imageUrl)}" alt="${escapeHtml(product.name)}" width="800" height="600" />
    <p>Price: ₹${Number(product.price).toLocaleString('en-IN')} INR</p>
    <p>Availability: ${inStock ? `In Stock (${product.stock} units)` : 'Out of Stock'}</p>
    <p>${escapeHtml(product.description)}</p>
    <p><a href="${escapeHtml(siteUrl)}/">Browse all products at Nexora Store</a></p>
  </main>
</body>
</html>`;

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=600, s-maxage=600');
    return res.status(200).send(html);
  } catch (err) {
    return next(err);
  }
};
