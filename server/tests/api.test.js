import { describe, it, before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { createApp } from '../app.js';
import Contact from '../models/Contact.js';
import Product from '../models/Product.js';
import Category from '../models/Category.js';
import Admin from '../models/Admin.js';
import Order from '../models/Order.js';
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import { createContactRateLimiter } from '../middleware/rateLimiter.js';
import { buildAdminEmailHtml, sendAdminLoginAlertEmail } from '../services/emailService.js';

let mongoServer;

describe('Nexora Digital API & Store', () => {
  before(async () => {
    process.env.NODE_ENV = 'test';
    process.env.ADMIN_API_KEY = 'test-secret-admin-key-12345';
    process.env.CLIENT_URL = 'http://localhost:5173';

    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri());
  });

  after(async () => {
    await mongoose.disconnect();
    if (mongoServer) {
      await mongoServer.stop();
    }
  });

  beforeEach(async () => {
    await Promise.all([
      Contact.deleteMany({}),
      Product.deleteMany({}),
      Category.deleteMany({}),
      Admin.deleteMany({}),
      Order.deleteMany({}),
      User.deleteMany({}),
    ]);
  });

  it('GET /api/health returns 200 and connected database status', async () => {
    const app = createApp({
      rateLimiter: createContactRateLimiter({ max: 100 }),
    });

    const res = await request(app).get('/api/health');
    assert.equal(res.status, 200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.status, 'ok');
    assert.equal(res.body.database.connected, true);
  });

  it('POST /api/contact rejects invalid payloads with 400', async () => {
    const app = createApp({
      rateLimiter: createContactRateLimiter({ max: 100 }),
    });

    const res = await request(app).post('/api/contact').send({
      name: 'A',
      email: 'not-an-email',
      phone: '123',
      service: 'Invalid Service',
      message: 'Short',
    });

    assert.equal(res.status, 400);
    assert.equal(res.body.success, false);
  });

  it('POST /api/contact saves sanitized contact to MongoDB and sends email', async () => {
    let sentContact = null;
    const app = createApp({
      rateLimiter: createContactRateLimiter({ max: 100 }),
      emailSender: async (contact) => {
        sentContact = contact;
      },
    });

    const res = await request(app).post('/api/contact').send({
      name: '  <script>alert(1)</script>Aarav Mehta  ',
      email: 'Aarav.Mehta@example.com',
      phone: '+1 (555) 234-5678',
      company: 'Acme Labs',
      service: 'AI & Machine Learning',
      budget: '$10k - $25k',
      message: 'We want to build an intelligent customer support assistant.',
    });

    assert.equal(res.status, 201);
    assert.equal(res.body.success, true);
    assert.equal(res.body.emailSent, true);
    assert.ok(sentContact);
  });

  it('POST /api/contact preserves MongoDB submission when SMTP fails', async () => {
    const app = createApp({
      rateLimiter: createContactRateLimiter({ max: 100 }),
      emailSender: async () => {
        const err = new Error('Simulated SMTP auth failure');
        err.code = 'EAUTH';
        throw err;
      },
    });

    const res = await request(app).post('/api/contact').send({
      name: 'Priya Sharma',
      email: 'priya@example.com',
      phone: '+91 98765 43210',
      service: 'Web Development',
      message: 'Looking for a fast, SEO-optimized corporate web platform.',
    });

    assert.equal(res.status, 201);
    assert.equal(res.body.emailSent, false);
    assert.equal(await Contact.countDocuments(), 1);
  });

  it('GET /api/contact enforces admin API key protection', async () => {
    const app = createApp({
      rateLimiter: createContactRateLimiter({ max: 100 }),
    });

    const unauth = await request(app).get('/api/contact');
    assert.equal(unauth.status, 401);

    const forbidden = await request(app)
      .get('/api/contact')
      .set('x-api-key', 'wrong-key');
    assert.equal(forbidden.status, 403);
  });

  it('POST /api/contact enforces rate limiting with 429', async () => {
    const app = createApp({
      rateLimiter: createContactRateLimiter({ windowMs: 60_000, max: 2 }),
      emailSender: async () => {},
    });

    const payload = {
      name: 'Test User',
      email: 'test@example.com',
      phone: '5559876543',
      service: 'UI/UX Design',
      message: 'Testing rate limiter behavior on the contact endpoint.',
    };

    await request(app).post('/api/contact').send(payload);
    await request(app).post('/api/contact').send(payload);
    const r3 = await request(app).post('/api/contact').send(payload);
    assert.equal(r3.status, 429);
  });

  it('Admin can upload media to Cloudinary, fetch gallery, create & delete products', async () => {
    const mockUploaded = {
      url: 'https://res.cloudinary.com/demo/image/upload/v1/nexora-store/products/item.webp',
      publicId: 'nexora-store/products/item',
      width: 800,
      height: 600,
    };

    let deletedId = null;

    const app = createApp({
      rateLimiter: createContactRateLimiter({ max: 100 }),
      uploadFn: async () => mockUploaded,
      fetchMediaFn: async () => [mockUploaded],
      deleteMediaFn: async (id) => {
        deletedId = id;
      },
    });

    // Unauthorized upload rejected
    const unauthUpload = await request(app).post('/api/media/upload');
    assert.equal(unauthUpload.status, 401);

    // Authorized upload succeeds
    const uploadRes = await request(app)
      .post('/api/media/upload')
      .set('x-api-key', 'test-secret-admin-key-12345')
      .attach('image', Buffer.from('fake-png-bytes'), {
        filename: 'product.png',
        contentType: 'image/png',
      });
    assert.equal(uploadRes.status, 201);
    assert.equal(uploadRes.body.data.url, mockUploaded.url);

    // Gallery fetch returns uploaded media
    const galleryRes = await request(app).get('/api/media');
    assert.equal(galleryRes.status, 200);
    assert.equal(galleryRes.body.data.length, 1);

    // Create product with uploaded Cloudinary image
    const createRes = await request(app)
      .post('/api/products')
      .set('x-api-key', 'test-secret-admin-key-12345')
      .field('name', 'Nexora Studio Monitor')
      .field('description', 'Calibrated 4K display for modern software and design teams.')
      .field('price', '499')
      .field('category', 'Electronics')
      .field('imageUrl', mockUploaded.url)
      .field('imagePublicId', mockUploaded.publicId);

    assert.equal(createRes.status, 201);
    const productId = createRes.body.data._id;

    // Public storefront fetches product
    const listRes = await request(app).get('/api/products');
    assert.equal(listRes.status, 200);
    assert.equal(listRes.body.data.length, 1);
    assert.equal(listRes.body.data[0].name, 'Nexora Studio Monitor');

    // Place order
    const orderRes = await request(app).post('/api/orders').send({
      customerName: 'Ananya Verma',
      email: 'ananya@example.com',
      phone: '+91 9876543210',
      shippingAddress: '123 MG Road, Bengaluru',
      items: [
        {
          productId,
          name: 'Nexora Studio Monitor',
          price: 499,
          quantity: 2,
          imageUrl: mockUploaded.url,
        },
      ],
    });
    assert.equal(orderRes.status, 201);
    assert.equal(orderRes.body.data.totalAmount, 998);

    // Delete product removes DB doc & Cloudinary asset
    const delRes = await request(app)
      .delete(`/api/products/${productId}`)
      .set('x-api-key', 'test-secret-admin-key-12345');
    assert.equal(delRes.status, 200);
    assert.equal(deletedId, mockUploaded.publicId);
  });

  it('buildAdminEmailHtml escapes HTML in user fields', () => {
    const html = buildAdminEmailHtml({
      name: '<img src=x onerror=alert(1)>',
      email: 'user@example.com',
      phone: '555-0100',
      company: 'Test & Co',
      service: 'Business Automation',
      budget: '$5k - $10k',
      message: 'Line 1\nLine 2',
      createdAt: new Date('2026-01-15T10:00:00Z'),
    });

    assert.ok(!html.includes('<img src=x'));
    assert.ok(html.includes('&lt;img src=x onerror=alert(1)&gt;'));
  });

  it('Auth supports signup OTP verification, login, forgot-password OTP, reset-password, and /me', async () => {
    let capturedSignupOtp = null;
    let capturedResetOtp = null;
    const app = createApp({
      rateLimiter: createContactRateLimiter({ max: 100 }),
      welcomeEmailSender: async () => {},
      signupOtpEmailSender: async ({ otp }) => {
        capturedSignupOtp = otp;
      },
      resetEmailSender: async ({ otp }) => {
        capturedResetOtp = otp;
      },
    });

    const signupRes = await request(app).post('/api/auth/signup').send({
      name: 'Vishal Dubey',
      email: 'vishal@example.com',
      password: 'Password123',
    });
    assert.equal(signupRes.status, 201);
    assert.equal(signupRes.body.requiresOtp, true);
    assert.ok(capturedSignupOtp);
    assert.equal(capturedSignupOtp.length, 6);

    const blockedLogin = await request(app).post('/api/auth/login').send({
      email: 'vishal@example.com',
      password: 'Password123',
    });
    assert.equal(blockedLogin.status, 403);

    const verifyRes = await request(app).post('/api/auth/verify-signup').send({
      email: 'vishal@example.com',
      otp: capturedSignupOtp,
    });
    assert.equal(verifyRes.status, 200);
    assert.ok(verifyRes.body.token);

    const meRes = await request(app)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${verifyRes.body.token}`);
    assert.equal(meRes.status, 200);
    assert.equal(meRes.body.user.email, 'vishal@example.com');

    const forgotRes = await request(app)
      .post('/api/auth/forgot-password')
      .send({ email: 'vishal@example.com' });
    assert.equal(forgotRes.status, 200);
    assert.ok(capturedResetOtp);
    assert.equal(capturedResetOtp.length, 6);

    const resetRes = await request(app).post('/api/auth/reset-password').send({
      email: 'vishal@example.com',
      otp: capturedResetOtp,
      newPassword: 'NewPassword456',
    });
    assert.equal(resetRes.status, 200);

    const loginRes = await request(app).post('/api/auth/login').send({
      email: 'vishal@example.com',
      password: 'NewPassword456',
    });
    assert.equal(loginRes.status, 200);
    assert.ok(loginRes.body.token);
  });

  it('Admin JWT login, dashboard, product edit, slug fetch, categories, and inquiry status patch work', async () => {
    const passwordHash = await bcrypt.hash('AdminSecret99', 10);
    await Admin.create({ email: 'admin@nexora.test', passwordHash, role: 'admin' });
    await Category.create({ name: 'Electronics', slug: 'electronics', description: 'Tech gear' });

    const contact = await Contact.create({
      name: 'Karan Singh',
      email: 'karan@example.com',
      phone: '5551112222',
      service: 'Order Support',
      message: 'Checking delivery timeline for my order.',
    });

    const app = createApp({
      rateLimiter: createContactRateLimiter({ max: 100 }),
      adminLoginEmailSender: async () => {},
    });

    const loginRes = await request(app).post('/api/admin/login').send({
      email: 'admin@nexora.test',
      password: 'AdminSecret99',
    });
    assert.equal(loginRes.status, 200);
    const adminJwt = loginRes.body.token;
    assert.ok(adminJwt);

    const createRes = await request(app)
      .post('/api/admin/products')
      .set('Authorization', `Bearer ${adminJwt}`)
      .field('name', 'Wireless Mouse Pro')
      .field('description', 'Ergonomic low-latency mouse')
      .field('price', '59')
      .field('category', 'Electronics')
      .field('imageUrl', 'https://res.cloudinary.com/demo/image/upload/sample.jpg');
    assert.equal(createRes.status, 201);
    const { _id, slug } = createRes.body.data;

    const slugRes = await request(app).get(`/api/products/${slug}`);
    assert.equal(slugRes.status, 200);
    assert.equal(slugRes.body.data.name, 'Wireless Mouse Pro');

    const editRes = await request(app)
      .put(`/api/admin/products/${_id}`)
      .set('Authorization', `Bearer ${adminJwt}`)
      .field('price', '49')
      .field('stock', '25');
    assert.equal(editRes.status, 200);
    assert.equal(editRes.body.data.price, 49);

    const catRes = await request(app).get('/api/categories');
    assert.equal(catRes.status, 200);
    assert.equal(catRes.body.data[0].productCount, 1);

    const dashRes = await request(app)
      .get('/api/admin/dashboard')
      .set('Authorization', `Bearer ${adminJwt}`);
    assert.equal(dashRes.status, 200);
    assert.equal(dashRes.body.data.totalProducts, 1);

    const patchRes = await request(app)
      .patch(`/api/admin/inquiries/${contact._id}`)
      .set('Authorization', `Bearer ${adminJwt}`)
      .send({ status: 'contacted' });
    assert.equal(patchRes.status, 200);
    assert.equal(patchRes.body.data.status, 'contacted');
  });

  it('SEO & GEO endpoints serve dynamic sitemap.xml, llms.txt with live products, and robots.txt', async () => {
    await Product.create({
      name: 'SEO Test Headphones',
      slug: 'seo-test-headphones',
      description: 'Wireless studio headphones for testing.',
      price: 4999,
      category: 'Electronics',
      imageUrl: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
      stock: 5,
    });

    const app = createApp({
      rateLimiter: createContactRateLimiter({ max: 100 }),
      adminLoginEmailSender: async () => {},
    });

    const sitemapRes = await request(app).get('/sitemap.xml');
    assert.equal(sitemapRes.status, 200);
    assert.match(sitemapRes.headers['content-type'], /application\/xml/);
    assert.ok(sitemapRes.text.includes('/product/seo-test-headphones'));
    assert.ok(sitemapRes.text.includes('<image:image>'));

    const feedRes = await request(app).get('/api/products/feed.xml');
    assert.equal(feedRes.status, 200);
    assert.ok(feedRes.text.includes('<g:price>4999.00 INR</g:price>'));

    const botHtmlRes = await request(app).get('/product/seo-test-headphones');
    assert.equal(botHtmlRes.status, 200);
    assert.match(botHtmlRes.headers['content-type'], /text\/html/);
    assert.ok(botHtmlRes.text.includes('SEO Test Headphones'));
    assert.ok(botHtmlRes.text.includes('"@type":"Product"'));

    const llmsRes = await request(app).get('/llms.txt');
    assert.equal(llmsRes.status, 200);
    assert.ok(llmsRes.text.includes('SEO Test Headphones'));
    assert.ok(llmsRes.text.includes('₹4999 INR'));

    const robotsRes = await request(app).get('/robots.txt');
    assert.equal(robotsRes.status, 200);
    assert.ok(robotsRes.text.includes('OAI-SearchBot'));
    assert.ok(robotsRes.text.includes('PerplexityBot'));
  });

  it('Admin login, demo login, and API key login trigger login alert emails to vishaldubey2210@gmail.com', async () => {
    const passwordHash = await bcrypt.hash('AdminSecret99', 10);
    await Admin.create({ email: 'admin@nexora.test', passwordHash, role: 'admin' });

    const sentAlerts = [];
    const app = createApp({
      rateLimiter: createContactRateLimiter({ max: 100 }),
      adminLoginEmailSender: async (details) => {
        sentAlerts.push(details);
        await sendAdminLoginAlertEmail(details, {
          sendMail: async (mail) => {
            sentAlerts[sentAlerts.length - 1].to = mail.to;
            sentAlerts[sentAlerts.length - 1].subject = mail.subject;
            sentAlerts[sentAlerts.length - 1].html = mail.html;
          },
        });
      },
    });

    const jwtLogin = await request(app).post('/api/admin/login').send({
      email: 'admin@nexora.test',
      password: 'AdminSecret99',
    });
    assert.equal(jwtLogin.status, 200);
    assert.equal(jwtLogin.body.emailAlertSent, true);

    const demoLogin = await request(app).post('/api/admin/demo-login');
    assert.equal(demoLogin.status, 200);
    assert.equal(demoLogin.body.emailAlertSent, true);

    const keyLogin = await request(app)
      .post('/api/admin/verify-key')
      .set('x-api-key', 'test-secret-admin-key-12345');
    assert.equal(keyLogin.status, 200);
    assert.equal(keyLogin.body.emailAlertSent, true);

    const openGuest = await request(app)
      .post('/api/admin/portal-open')
      .send({ hasSession: false });
    assert.equal(openGuest.status, 200);
    assert.equal(openGuest.body.emailAlertSent, true);

    assert.equal(sentAlerts.length, 4);
    assert.deepEqual(
      sentAlerts.map((a) => a.loginMethod),
      [
        'Email & Password',
        'Demo Admin Access',
        'Admin API Key',
        'Admin Panel Opened (Login Gate)',
      ]
    );
    for (const alert of sentAlerts) {
      assert.equal(alert.to, 'vishaldubey2210@gmail.com');
      assert.ok(alert.subject.includes('Nexora Admin Portal Login Alert'));
      assert.ok(alert.html.includes('Nexora Admin Portal Login'));
    }
  });
});
