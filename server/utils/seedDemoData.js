import bcrypt from 'bcryptjs';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import Admin from '../models/Admin.js';

const DEMO_CATEGORIES = [
  {
    name: 'Electronics',
    slug: 'electronics',
    description: 'Wireless audio, smart displays, and everyday tech gear.',
  },
  {
    name: 'Fashion',
    slug: 'fashion',
    description: 'Modern apparel and essentials built for comfort and durability.',
  },
  {
    name: 'Home & Living',
    slug: 'home-living',
    description: 'Minimalist lighting, desk setups, and interior accents.',
  },
  {
    name: 'Accessories',
    slug: 'accessories',
    description: 'Smart wearables, sleeves, and daily carry companions.',
  },
  {
    name: 'Digital Products',
    slug: 'digital-products',
    description: 'Instant-download templates, UI kits, and creator resources.',
  },
];

const DEMO_PRODUCTS = [
  {
    name: 'Nexora Pro Wireless Headphones',
    slug: 'nexora-pro-wireless-headphones',
    description:
      'Studio-grade active noise cancelling headphones with 40-hour battery life, multipoint Bluetooth, and memory-foam ear cushions. (Demo Inventory)',
    price: 4999,
    compareAtPrice: 6499,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
    stock: 15,
    featured: true,
    isDemoInventory: true,
  },
  {
    name: 'Minimalist Smart Watch Series X',
    slug: 'minimalist-smart-watch-series-x',
    description:
      'Sapphire-glass fitness and notification companion with 7-day battery, heart-rate tracking, and anodized aluminum frame. (Demo Inventory)',
    price: 7499,
    compareAtPrice: 8999,
    category: 'Accessories',
    imageUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
    stock: 9,
    featured: true,
    isDemoInventory: true,
  },
  {
    name: 'Ergonomic Studio Desk Lamp',
    slug: 'ergonomic-studio-desk-lamp',
    description:
      'Warm-to-cool dimmable architectural LED task light crafted in brushed aluminum with flicker-free eye care. (Demo Inventory)',
    price: 2499,
    compareAtPrice: 3299,
    category: 'Home & Living',
    imageUrl: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
    stock: 22,
    featured: true,
    isDemoInventory: true,
  },
  {
    name: 'Classic Everyday Cotton Hoodie',
    slug: 'classic-everyday-cotton-hoodie',
    description:
      'Heavyweight 420gsm organic cotton fleece tailored for relaxed, all-season comfort and clean layering. (Demo Inventory)',
    price: 1899,
    compareAtPrice: 2499,
    category: 'Fashion',
    imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=800&q=80',
    stock: 28,
    featured: true,
    isDemoInventory: true,
  },
  {
    name: 'Compact Mechanical Keyboard 75%',
    slug: 'compact-mechanical-keyboard-75',
    description:
      'Hot-swappable wireless mechanical keyboard with tactile switches, aluminum top plate, and USB-C fast charging. (Demo Inventory)',
    price: 5499,
    compareAtPrice: 6999,
    category: 'Electronics',
    imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    stock: 14,
    featured: false,
    isDemoInventory: true,
  },
  {
    name: 'Nordic Ceramic Pour-Over Set',
    slug: 'nordic-ceramic-pour-over-set',
    description:
      'Hand-glazed stoneware coffee dripper and carafe engineered for clean heat retention and morning rituals. (Demo Inventory)',
    price: 1599,
    compareAtPrice: null,
    category: 'Home & Living',
    imageUrl: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80',
    stock: 19,
    featured: false,
    isDemoInventory: true,
  },
  {
    name: 'Structured Leather Weekender Tote',
    slug: 'structured-leather-weekender-tote',
    description:
      'Full-grain vegetable-tanned leather carryall with padded 16-inch laptop sleeve and brass hardware. (Demo Inventory)',
    price: 5999,
    compareAtPrice: 7499,
    category: 'Fashion',
    imageUrl: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80',
    stock: 4,
    featured: false,
    isDemoInventory: true,
  },
  {
    name: 'Polarized Titanium Sunglasses',
    slug: 'polarized-titanium-sunglasses',
    description:
      'Ultralight Japanese titanium frames with UV400 polarized lenses and anti-reflective coating. (Demo Inventory)',
    price: 3299,
    compareAtPrice: 4199,
    category: 'Accessories',
    imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80',
    stock: 11,
    featured: false,
    isDemoInventory: true,
  },
  {
    name: 'MERN SaaS & Storefront Starter Kit',
    slug: 'mern-saas-storefront-starter-kit',
    description:
      'Production-structured React, Tailwind CSS, Express, and MongoDB architecture templates with documentation. (Demo Inventory)',
    price: 2999,
    compareAtPrice: 4999,
    category: 'Digital Products',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
    stock: 99,
    featured: false,
    isDemoInventory: true,
  },
  {
    name: 'Minimalist UI Design System Pack',
    slug: 'minimalist-ui-design-system-pack',
    description:
      '200+ responsive Figma and Tailwind components for modern e-commerce, SaaS dashboards, and landing pages. (Demo Inventory)',
    price: 1499,
    compareAtPrice: null,
    category: 'Digital Products',
    imageUrl: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=800&q=80',
    stock: 99,
    featured: false,
    isDemoInventory: true,
  },
];

export const seedDemoData = async () => {
  const categoryCount = await Category.countDocuments();
  if (categoryCount === 0) {
    await Category.insertMany(DEMO_CATEGORIES);
  }

  const productCount = await Product.countDocuments();
  if (productCount === 0) {
    await Product.insertMany(DEMO_PRODUCTS);
  } else {
    // Sync demo inventory items to INR prices if previously seeded with USD values
    await Promise.all(
      DEMO_PRODUCTS.map((item) =>
        Product.updateOne(
          { slug: item.slug, isDemoInventory: true, price: { $lt: 500 } },
          { $set: { price: item.price, compareAtPrice: item.compareAtPrice } }
        )
      )
    );
  }

  const adminEmail = process.env.ADMIN_SEED_EMAIL || process.env.ADMIN_EMAIL;
  const adminPass = process.env.ADMIN_SEED_PASSWORD;
  if (adminEmail && adminPass) {
    const existingAdmin = await Admin.findOne({ email: adminEmail.toLowerCase().trim() }).lean();
    if (!existingAdmin) {
      const passwordHash = await bcrypt.hash(adminPass, 10);
      await Admin.create({
        email: adminEmail.toLowerCase().trim(),
        passwordHash,
        role: 'admin',
      });
    }
  }
};
