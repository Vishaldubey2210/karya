# karya — Nexora Store (Full-Stack MERN E-Commerce Platform)

A production-structured MERN e-commerce storefront (**Nexora Store**) featuring an editorial boutique UI, Indian Rupee (`₹` / `INR`) pricing, dynamic MongoDB catalog, Cloudinary product media upload & gallery, Gmail SMTP OTP signup/password reset, shopping cart with demo checkout, technical & GEO/AI SEO (`/sitemap.xml`, `/llms.txt`), and a protected Admin Dashboard.

---

## Features

- **Editorial Boutique Storefront (`/client`)**:
  - Luxury minimalist layout with `Playfair Display` + `Inter` typography, top shipping announcement bar, centered-wordmark navigation, and floating Trending Search overlay.
  - Dynamic product catalogue (`GET /api/products`) with category filtering, debounced search, price/newest sorting, pagination, discount badges, live stock indicators, Wishlist (`localStorage`), Quick View modal, and dedicated Product Detail pages (`/product/:slug`).
  - Slide-over Shopping Cart drawer with stock-validated quantity controls, `localStorage` persistence, and a Demo Order Checkout (`POST /api/orders` — collects no payment card details).
- **Customer Authentication (`/login`, `/signup`, `/forgot-password`)**:
  - Two-step **Email OTP Signup Verification** via Gmail SMTP (`POST /api/auth/signup` → `POST /api/auth/verify-signup`).
  - Password hashing (`bcryptjs`), JWT sessions, and **Forgot / Reset Password** via 6-digit Gmail SMTP OTP.
- **Admin Dashboard (`/admin`)**:
  - Protected by backend-verified Admin JWT (`POST /api/admin/login`) or `ADMIN_API_KEY`.
  - Dashboard overview metrics, Product Create / Edit / Delete, Inquiry status updates (`new` / `contacted` / `closed`), and Orders viewer.
  - **Cloudinary Media Integration**: Upload product images directly from the Admin Portal (`POST /api/media/upload`) and fetch live CDN gallery images (`GET /api/media`).
- **Technical, Local (India) & AI/GEO SEO**:
  - Dynamic `GET /sitemap.xml` and `GET /llms.txt` generated directly from MongoDB products & categories.
  - `robots.txt` allowing search and AI crawlers (`OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `Google-Extended`).
  - `OnlineStore`, `WebSite` (`SearchAction`), `ItemList`, `FAQPage`, `Product`, and `BreadcrumbList` JSON-LD schemas plus India Geo meta tags (`IN-KA`, `INR`).

---

## Technology Stack

- **Frontend**: React 18, Vite, Tailwind CSS v4, React Router DOM, Axios, Lucide React, React Helmet Async
- **Backend**: Node.js, Express.js, Mongoose, MongoDB Atlas, Cloudinary, Multer, Nodemailer, JSON Web Token, bcryptjs, Express Validator, Helmet, CORS, Express Rate Limit

---

## Project Structure

```text
/
├── client/                 # React + Vite frontend (Vercel)
│   ├── public/             # robots.txt, llms.txt, favicon.svg, site.webmanifest
│   ├── src/
│   │   ├── components/     # Navbar, HeroSection, ShopSection, CartDrawer, SeoHead, etc.
│   │   ├── context/        # AuthContext, CartContext, WishlistContext, ToastContext
│   │   ├── pages/          # HomePage, ProductDetailPage, AuthPage, AdminPage
│   │   ├── services/       # Axios API client
│   │   └── utils/          # INR currency formatter
│   └── vercel.json
├── server/                 # Express + Mongoose REST API (Render)
│   ├── config/             # db.js, env.js
│   ├── controllers/        # auth, product, admin, contact, order, seo, health
│   ├── middleware/         # adminAuth, validateContact, rateLimiter, upload, errorHandler
│   ├── models/             # Product, Category, Order, Contact, User, Admin
│   ├── routes/             # API + dynamic SEO routes
│   ├── services/           # cloudinaryService.js, emailService.js
│   ├── tests/              # Automated API test suite (node:test + supertest)
│   └── utils/              # seedDemoData.js
├── vercel.json             # Root Vercel SPA configuration
└── README.md
```

---

## Local Setup

### 1. Backend (`/server`)
```bash
cd server
cp .env.example .env
# Fill in MONGODB_URI, JWT_SECRET, ADMIN_API_KEY, CLOUDINARY_*, and Gmail SMTP credentials
npm install
npm run dev
```

### 2. Frontend (`/client`)
```bash
cd client
cp .env.example .env
# Set VITE_API_URL=http://localhost:5001
npm install
npm run dev
```

### 3. Run Automated Tests & Build
```bash
cd server && npm test
cd client && npm run build
```

---

## Deployment

### Option A: All-in-One on Vercel (Frontend + Backend Serverless)
1. Import `https://github.com/Vishaldubey2210/karya` in Vercel (keep Root Directory as `.` repo root).
2. Root [vercel.json](vercel.json) automatically installs both `client` and `server`, builds `client/dist`, and routes `/api/*`, `/sitemap.xml`, `/llms.txt`, and `/robots.txt` to [api/index.js](api/index.js).
3. Add these **Environment Variables** in Vercel Project Settings:
   - `MONGODB_URI`, `MONGODB_DB_NAME=nexora_store`
   - `JWT_SECRET`, `ADMIN_API_KEY`
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
   - `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=587`, `SMTP_SECURE=false`, `SMTP_USER`, `SMTP_PASS`, `ADMIN_EMAIL`
   - `NODE_ENV=production`, `ENABLE_DEMO_ACCESS=false`
   - `SITE_URL=https://your-project.vercel.app` (and optional `VITE_SITE_URL`)
   *(No `VITE_API_URL` needed — frontend uses same-origin `/api/*` automatically in production!)*

### Option B: Split Hosting (Backend on Render + Frontend on Vercel)
1. **Render**: Root Directory `server`, Build `npm install`, Start `npm start`, set all variables from `server/.env.example`.
2. **Vercel**: Root Directory `client`, set `VITE_API_URL` to your Render URL and `VITE_SITE_URL` to your Vercel URL.
