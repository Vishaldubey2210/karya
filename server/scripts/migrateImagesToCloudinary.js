import { v2 as cloudinary } from 'cloudinary';
import { getConfig } from '../config/env.js';
import { isCloudinaryConfigured } from '../services/cloudinaryService.js';
import Product from '../models/Product.js';
import Category from '../models/Category.js';

export const STORE_ASSET_MAP = {
  'nexora-pro-wireless-headphones': {
    publicId: 'nexora-store/products/nexora-pro-wireless-headphones',
    sourceUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=85',
  },
  'minimalist-smart-watch-series-x': {
    publicId: 'nexora-store/products/minimalist-smart-watch-series-x',
    sourceUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85',
  },
  'ergonomic-studio-desk-lamp': {
    publicId: 'nexora-store/products/ergonomic-studio-desk-lamp',
    sourceUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=85',
  },
  'classic-everyday-cotton-hoodie': {
    publicId: 'nexora-store/products/classic-everyday-cotton-hoodie',
    sourceUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1000&q=85',
  },
  'compact-mechanical-keyboard-75': {
    publicId: 'nexora-store/products/compact-mechanical-keyboard-75',
    sourceUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=85',
  },
  'nordic-ceramic-pour-over-set': {
    publicId: 'nexora-store/products/nordic-ceramic-pour-over-set',
    sourceUrl: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1000&q=85',
  },
  'structured-leather-weekender-tote': {
    publicId: 'nexora-store/products/structured-leather-weekender-tote',
    sourceUrl: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=1000&q=85',
  },
  'polarized-titanium-sunglasses': {
    publicId: 'nexora-store/products/polarized-titanium-sunglasses',
    sourceUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=1000&q=85',
  },
  'mern-saas-storefront-starter-kit': {
    publicId: 'nexora-store/products/mern-saas-storefront-starter-kit',
    sourceUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=85',
  },
  'minimalist-ui-design-system-pack': {
    publicId: 'nexora-store/products/minimalist-ui-design-system-pack',
    sourceUrl: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=1000&q=85',
  },
};

export const migrateAllImagesToCloudinary = async () => {
  if (!isCloudinaryConfigured()) {
    const err = new Error('Cloudinary credentials are not configured.');
    err.statusCode = 503;
    throw err;
  }

  const { cloudinary: cfg } = getConfig();
  cloudinary.config({
    cloud_name: cfg.cloudName,
    api_key: cfg.apiKey,
    api_secret: cfg.apiSecret,
    secure: true,
  });

  const products = await Product.find();
  let migratedProducts = 0;

  for (const product of products) {
    if (product.imageUrl && product.imageUrl.includes(`res.cloudinary.com/${cfg.cloudName}/`)) {
      continue;
    }

    const mapped = STORE_ASSET_MAP[product.slug];
    const sourceUrl = mapped?.sourceUrl || product.imageUrl;
    const publicId = mapped?.publicId || `nexora-store/products/${product.slug}`;

    const uploaded = await cloudinary.uploader.upload(sourceUrl, {
      public_id: publicId,
      overwrite: true,
      resource_type: 'image',
      transformation: [{ quality: 'auto', fetch_format: 'auto' }],
    });

    product.imageUrl = uploaded.secure_url;
    product.imagePublicId = uploaded.public_id;
    await product.save();
    migratedProducts += 1;
  }

  // Also upload hero boutique showcase banner so Categories/Hero can use Cloudinary URL
  const heroUpload = await cloudinary.uploader.upload(
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1100&q=85',
    {
      public_id: 'nexora-store/banners/boutique-showcase',
      overwrite: true,
      resource_type: 'image',
      transformation: [{ quality: 'auto', fetch_format: 'auto' }],
    }
  );

  // Sync Category thumbnails to migrated product/banner URLs
  const categoryImageMap = {
    electronics: `https://res.cloudinary.com/${cfg.cloudName}/image/upload/f_auto,q_auto/nexora-store/products/nexora-pro-wireless-headphones`,
    fashion: `https://res.cloudinary.com/${cfg.cloudName}/image/upload/f_auto,q_auto/nexora-store/products/classic-everyday-cotton-hoodie`,
    'home-living': `https://res.cloudinary.com/${cfg.cloudName}/image/upload/f_auto,q_auto/nexora-store/products/ergonomic-studio-desk-lamp`,
    accessories: `https://res.cloudinary.com/${cfg.cloudName}/image/upload/f_auto,q_auto/nexora-store/products/minimalist-smart-watch-series-x`,
    'digital-products': `https://res.cloudinary.com/${cfg.cloudName}/image/upload/f_auto,q_auto/nexora-store/products/mern-saas-storefront-starter-kit`,
  };

  const categories = await Category.find();
  for (const cat of categories) {
    if (categoryImageMap[cat.slug]) {
      cat.image = categoryImageMap[cat.slug];
      await cat.save();
    }
  }

  return {
    cloudName: cfg.cloudName,
    migratedProducts,
    totalProducts: products.length,
    heroUrl: heroUpload.secure_url,
  };
};

// Allow running directly via: node scripts/migrateImagesToCloudinary.js
if (import.meta.url === `file://${process.argv[1]}`) {
  import('dotenv/config').then(async () => {
    const { connectDB } = await import('../config/db.js');
    const { mongodbUri } = getConfig();
    await connectDB(mongodbUri);
    const result = await migrateAllImagesToCloudinary();
    console.log('Cloudinary Migration Result:', result);
    process.exit(0);
  });
}

