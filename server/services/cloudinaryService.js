import { v2 as cloudinary } from 'cloudinary';
import { getConfig } from '../config/env.js';

const PLACEHOLDERS = ['your_cloud_name', 'your_cloudinary_api_key', 'your_cloudinary_api_secret'];

export const isCloudinaryConfigured = () => {
  const { cloudinary: cfg } = getConfig();
  return (
    Boolean(cfg.cloudName && cfg.apiKey && cfg.apiSecret) &&
    !PLACEHOLDERS.includes(cfg.cloudName) &&
    !PLACEHOLDERS.includes(cfg.apiKey) &&
    !PLACEHOLDERS.includes(cfg.apiSecret)
  );
};

const configureCloudinary = () => {
  const { cloudinary: cfg } = getConfig();
  if (!isCloudinaryConfigured()) {
    const err = new Error(
      'Cloudinary credentials are not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in server/.env.'
    );
    err.statusCode = 503;
    throw err;
  }

  cloudinary.config({
    cloud_name: cfg.cloudName,
    api_key: cfg.apiKey,
    api_secret: cfg.apiSecret,
    secure: true,
  });

  return cloudinary;
};

export const uploadImageBuffer = (buffer, folder = 'nexora-store/products') =>
  new Promise((resolve, reject) => {
    let client;
    try {
      client = configureCloudinary();
    } catch (err) {
      return reject(err);
    }

    const stream = client.uploader.upload_stream(
      {
        folder,
        resource_type: 'image',
        transformation: [{ quality: 'auto', fetch_format: 'auto' }],
      },
      (error, result) => {
        if (error) {
          const uploadErr = new Error(error.message || 'Cloudinary upload failed.');
          uploadErr.statusCode = error.http_code || 502;
          return reject(uploadErr);
        }
        return resolve({
          url: result.secure_url,
          publicId: result.public_id,
          width: result.width,
          height: result.height,
          format: result.format,
          createdAt: result.created_at,
        });
      }
    );

    stream.end(buffer);
  });

export const fetchCloudinaryImages = async (folder = 'nexora-store/products', maxResults = 30) => {
  const client = configureCloudinary();
  try {
    const result = await client.api.resources({
      type: 'upload',
      prefix: folder,
      max_results: maxResults,
    });

    return (result.resources || []).map((item) => ({
      url: item.secure_url,
      publicId: item.public_id,
      width: item.width,
      height: item.height,
      format: item.format,
      createdAt: item.created_at,
    }));
  } catch (err) {
    const wrapped = new Error(err?.error?.message || err?.message || 'Cloudinary fetch failed.');
    wrapped.statusCode = err?.error?.http_code || err?.http_code || 502;
    throw wrapped;
  }
};

export const deleteCloudinaryImage = async (publicId) => {
  if (!publicId) return null;
  const client = configureCloudinary();
  return client.uploader.destroy(publicId);
};

