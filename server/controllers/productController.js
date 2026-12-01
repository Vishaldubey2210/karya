import mongoose from 'mongoose';
import Product, { PRODUCT_CATEGORIES } from '../models/Product.js';
import Category from '../models/Category.js';
import {
  uploadImageBuffer,
  fetchCloudinaryImages,
  deleteCloudinaryImage,
} from '../services/cloudinaryService.js';
import { getDbStatus } from '../config/db.js';

const slugify = (text) =>
  String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const createProductController = ({
  uploadFn = uploadImageBuffer,
  fetchMediaFn = fetchCloudinaryImages,
  deleteMediaFn = deleteCloudinaryImage,
} = {}) => ({
  getProducts: async (req, res, next) => {
    try {
      const dbStatus = getDbStatus();
      if (!dbStatus.connected) {
        return res.status(503).json({
          success: false,
          message: dbStatus.lastError || 'Database is not connected.',
          database: dbStatus,
          data: [],
        });
      }

      const page = Math.max(1, parseInt(req.query.page, 10) || 1);
      const limit = Math.min(50, Math.max(1, parseInt(req.query.limit, 10) || 12));
      const skip = (page - 1) * limit;

      const filter = req.query.includeInactive === 'true' ? {} : { active: true };

      if (req.query.category && PRODUCT_CATEGORIES.includes(req.query.category)) {
        filter.category = req.query.category;
      }
      if (req.query.featured === 'true') {
        filter.featured = true;
      }
      if (req.query.search) {
        const term = String(req.query.search).trim().slice(0, 60);
        if (term) {
          filter.$or = [
            { name: { $regex: term, $options: 'i' } },
            { description: { $regex: term, $options: 'i' } },
            { category: { $regex: term, $options: 'i' } },
          ];
        }
      }

      let sortOption = { featured: -1, createdAt: -1 };
      if (req.query.sort === 'price_asc') sortOption = { price: 1 };
      else if (req.query.sort === 'price_desc') sortOption = { price: -1 };
      else if (req.query.sort === 'newest') sortOption = { createdAt: -1 };

      const [products, total] = await Promise.all([
        Product.find(filter).sort(sortOption).skip(skip).limit(limit).lean(),
        Product.countDocuments(filter),
      ]);

      return res.status(200).json({
        success: true,
        data: products,
        pagination: {
          total,
          page,
          limit,
          pages: Math.ceil(total / limit) || 1,
        },
      });
    } catch (err) {
      return next(err);
    }
  },

  getProductBySlug: async (req, res, next) => {
    try {
      if (!getDbStatus().connected) {
        return res.status(503).json({
          success: false,
          message: 'Database is not connected.',
        });
      }

      const { slug } = req.params;
      const query = mongoose.isValidObjectId(slug)
        ? { $or: [{ slug }, { _id: slug }] }
        : { slug };

      const product = await Product.findOne(query).lean();
      if (!product) {
        return res.status(404).json({
          success: false,
          message: 'Product not found.',
        });
      }

      return res.status(200).json({
        success: true,
        data: product,
      });
    } catch (err) {
      return next(err);
    }
  },

  getCategories: async (_req, res, next) => {
    try {
      if (!getDbStatus().connected) {
        return res.status(503).json({
          success: false,
          message: 'Database is not connected.',
          data: [],
        });
      }

      const [categories, counts] = await Promise.all([
        Category.find().sort({ name: 1 }).lean(),
        Product.aggregate([
          { $match: { active: true } },
          { $group: { _id: '$category', count: { $sum: 1 } } },
        ]),
      ]);

      const countMap = Object.fromEntries(counts.map((c) => [c._id, c.count]));
      const enriched = categories.map((cat) => ({
        ...cat,
        productCount: countMap[cat.name] || 0,
      }));

      return res.status(200).json({
        success: true,
        data: enriched,
      });
    } catch (err) {
      return next(err);
    }
  },

  createProduct: async (req, res, next) => {
    try {
      if (!getDbStatus().connected) {
        return res.status(503).json({
          success: false,
          message: 'Database is not connected. Configure MONGODB_URI in server/.env.',
        });
      }

      const { name, description, price, compareAtPrice, originalPrice, category, stock, featured, active } = req.body;
      let imageUrl = req.body.imageUrl || req.body.image || '';
      let imagePublicId = req.body.imagePublicId || '';

      if (req.file?.buffer) {
        const uploaded = await uploadFn(req.file.buffer, 'nexora-store/products');
        imageUrl = uploaded.url;
        imagePublicId = uploaded.publicId;
      }

      if (!imageUrl) {
        return res.status(400).json({
          success: false,
          message: 'Please upload a product image or provide a Cloudinary image URL.',
        });
      }

      const baseSlug = slugify(name) || 'product';
      const uniqueSlug = `${baseSlug}-${Date.now().toString(36)}`;
      const origPrice = compareAtPrice || originalPrice;

      const product = await Product.create({
        name: String(name || '').trim(),
        slug: uniqueSlug,
        description: String(description || '').trim(),
        price: Number(price),
        compareAtPrice: origPrice ? Number(origPrice) : null,
        category,
        imageUrl,
        imagePublicId,
        stock: stock !== undefined && stock !== '' ? Number(stock) : 10,
        featured: featured === true || featured === 'true',
        active: active === undefined ? true : active === true || active === 'true',
      });

      return res.status(201).json({
        success: true,
        message: 'Product created and published to store.',
        data: product,
      });
    } catch (err) {
      return next(err);
    }
  },

  updateProduct: async (req, res, next) => {
    try {
      if (!getDbStatus().connected) {
        return res.status(503).json({
          success: false,
          message: 'Database is not connected.',
        });
      }

      const existing = await Product.findById(req.params.id);
      if (!existing) {
        return res.status(404).json({
          success: false,
          message: 'Product not found.',
        });
      }

      const { name, description, price, compareAtPrice, originalPrice, category, stock, featured, active } = req.body;

      if (name !== undefined) existing.name = String(name).trim();
      if (description !== undefined) existing.description = String(description).trim();
      if (price !== undefined && price !== '') existing.price = Number(price);
      const origPrice = compareAtPrice !== undefined ? compareAtPrice : originalPrice;
      if (origPrice !== undefined) existing.compareAtPrice = origPrice ? Number(origPrice) : null;
      if (category !== undefined) existing.category = category;
      if (stock !== undefined && stock !== '') existing.stock = Number(stock);
      if (featured !== undefined) existing.featured = featured === true || featured === 'true';
      if (active !== undefined) existing.active = active === true || active === 'true';

      if (req.file?.buffer) {
        const uploaded = await uploadFn(req.file.buffer, 'nexora-store/products');
        existing.imageUrl = uploaded.url;
        existing.imagePublicId = uploaded.publicId;
      } else if (req.body.imageUrl) {
        existing.imageUrl = req.body.imageUrl;
        if (req.body.imagePublicId !== undefined) {
          existing.imagePublicId = req.body.imagePublicId;
        }
      }

      await existing.save();

      return res.status(200).json({
        success: true,
        message: 'Product updated successfully.',
        data: existing,
      });
    } catch (err) {
      return next(err);
    }
  },

  deleteProduct: async (req, res, next) => {
    try {
      if (!getDbStatus().connected) {
        return res.status(503).json({
          success: false,
          message: 'Database is not connected.',
        });
      }

      const product = await Product.findByIdAndDelete(req.params.id);
      if (!product) {
        return res.status(404).json({
          success: false,
          message: 'Product not found.',
        });
      }

      if (product.imagePublicId) {
        try {
          await deleteMediaFn(product.imagePublicId);
        } catch (cloudErr) {
          console.error(`[CloudinaryDeleteError] ${cloudErr.message}`);
        }
      }

      return res.status(200).json({
        success: true,
        message: 'Product deleted.',
      });
    } catch (err) {
      return next(err);
    }
  },

  uploadMedia: async (req, res, next) => {
    try {
      if (!req.file?.buffer) {
        return res.status(400).json({
          success: false,
          message: 'No image file provided.',
        });
      }

      const uploaded = await uploadFn(req.file.buffer, 'nexora-store/products');

      return res.status(201).json({
        success: true,
        message: 'Image uploaded to Cloudinary.',
        data: uploaded,
      });
    } catch (err) {
      return next(err);
    }
  },

  getMediaGallery: async (_req, res, next) => {
    try {
      const images = await fetchMediaFn('nexora-store/products', 30);
      return res.status(200).json({
        success: true,
        data: images,
      });
    } catch (err) {
      return next(err);
    }
  },
});
