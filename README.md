# FURNICO — Medinipur Furniture Showroom & Digital Catalogue

Production Next.js (App Router + TypeScript + Tailwind CSS + SQLite) web application built for **Furnico** (`ফার্নিকো`), established in 1987 in Midnapore, West Bengal.

## Key Features

- **Editorial Storefront (`/`)**: 11 structured sections following Furnico's warm cream (`#F7F5F0`), white (`#FFFFFF`), charcoal (`#242424`), natural wood (`#A68B70`), and accent orange (`#E87524`) design system with `Playfair Display` and `Inter`.
- **11 Furniture Category Pages (`/collections/[slug]`)**: Sofas, Beds, Wardrobes, Dining Tables, Office Furniture, Steel Furniture, Modular Furniture, Modular Kitchen, Mattresses, Home Décor, and Custom-made Furniture—each with category banners, dynamic category-specific filters, FAQs, related categories, and SEO metadata.
- **Shop All Catalogue (`/shop`)**: Live search by product name, SKU, or material; category, collection, price, material, colour, availability, and category-specific spec filters; sorting; and pagination.
- **Product Detail Pages (`/products/[slug]`)**: Multi-image gallery with zoom modal, variant & colour selectors, dimensions/material specs, WhatsApp enquiry pre-filled with product name/SKU/URL, callback request modal, wishlist, compare, recently viewed, and printable QR code labels (`/qr/[slug]`).
- **Custom Furniture Studio (`/custom-furniture`)**: Validated bespoke enquiry form with reference image upload (`/api/upload`) and WhatsApp follow-up.
- **Room Inspiration (`/room-inspiration`) & Complete Room Packages (`/packages`)**: Editorial room vignettes and coordinated suite packages linked to live catalogue products.
- **Interactive Planning Tools**:
  - Room Size & Clearance Calculator (`/tools/room-calculator`)
  - Guided Furniture Finder (`/tools/furniture-finder`)
  - Side-by-Side Product Comparison (`/compare`)
  - Local Wishlist (`/wishlist`)
- **Protected Admin Dashboard (`/admin`)**:
  - KPI overview (total products, active products, new/pending enquiries, popular products)
  - Full Product CRUD, image uploads, primary image ordering, featured toggles, and printable QR labels
  - Category management
  - Customer Enquiry & Callback CRM with status updates and internal notes
  - Custom Furniture project pipeline with reference image download
  - CMS editor for Showroom contact/phone/WhatsApp, Hero, and FAQs
  - SEO metadata editor

## Verified Google Business Profile Details Used

- **Name**: Furnico (`ফার্নিকো`)
- **Address**: Kanak De Guitarist Ln, Midnapore, West Bengal 721101 (`C89H+C2 Midnapore, West Bengal`)
- **Coordinates**: `22.4186039, 87.3275683`
- **Hours**: Monday–Wednesday & Friday–Sunday `9:30 AM – 9:00 PM`, Thursday `Closed`
- **Phone / WhatsApp / Email**: Intentionally left blank by default (not present on Google Maps) and configurable in `/admin` → **CMS & Showroom**.
- **Testimonials**: Genuine customer reviews sourced from Furnico's Google Business Profile.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

The SQLite database is automatically created and seeded on first run at `data/furnico.db` using Node.js built-in `node:sqlite` (Node 22.5+ / Node 24+). Uploaded images are stored under `public/uploads/`.

## Admin Authentication & Environment Variables

Create a `.env.local` file in production to override defaults:

```env
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your-strong-password
ADMIN_SESSION_SECRET=your-random-32-char-secret
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

Default local credentials (override before deploying):
- **Login URL**: `/admin/login`
- **Username**: `admin`
- **Password**: `furnico1987`

## Production Build & Deployment

```bash
npm run build
npm run start
```

Deploy on a Node.js host (VPS, Railway, Render, Fly.io, or Docker) with persistent disk volume mounted at `/app/data` and `/app/public/uploads` so SQLite data and uploaded images persist across deployments.

## Client Handover Quick Guide

1. Sign in at `/admin/login`.
2. Go to **CMS & Showroom** to enter Furnico's active **Showroom Phone Number**, **WhatsApp Number** (with country code `91...`), and optional Email.
3. Go to **Products** to replace representative catalogue items with live showroom inventory, photos, prices (or toggle **Price on Request**), and print **QR** labels for showroom displays.
4. Check **Enquiries** and **Custom Builds** daily to reply to customers via phone or WhatsApp.
