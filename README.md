# 📱 Mishra Mobile Care - E-Commerce Web Application

A modern, attractive, SEO-friendly e-commerce platform built for **Mishra Mobile Care** with React, Tailwind CSS, and WhatsApp order automation. Incorporates all product posters, logos, advertisements, and promotional media from `F:\Mishra Mobile's Product Posters`.

---

## ✨ Features & Highlights

- **Branded Design Palette**:
  - Primary Brand Color: `#003376` (Deep Navy / Royal Blue)
  - Secondary Brand Color: `#737373` (Slate Silver)
  - Festive Accent: `#f59e0b` (Amber Gold)
  - Typography: Montserrat & Inter (as specified in `1. Logo Files Details.txt`)

- **High-Impact Hero Carousel**:
  - Dynamic slides with actual brand posters (New Year Offer 2083, Armor AR-401 Smart Watch, Armor B-75 Bass Neckband, VGR Precision Trimmers, Win Get Free).

- **Rich Product Catalog**:
  - High-resolution poster previews, ratings, review counts, discount tags, features lists, and warranty badges.
  - Categories: Smart Watches, Audio & TWS, Fast Chargers & Cables, Microphones & Vlogging, Grooming & Trimmers, Gadgets, Protection & Cases, and Phone Repair.
  - Live search with instant filtering and multiple sorting options (Price, Rating, Discounts).

- **Direct WhatsApp 1-Click Ordering**:
  - Customers can order any item instantly via WhatsApp (`+977 9812380840`). The order message pre-fills with the product name, price, SKU, customer name, and delivery location.

- **Interactive Video Reels Showcase**:
  - In-browser playback for Mishra Mobile video ads (`armor-b75.mp4`, `new-year-offer.mp4`, `mosquito-killer.mp4`).

- **Official Audio Promo Player**:
  - Play/pause Mishra Mobile's official radio jingle and shop announcement audio.

- **Special Custom Order Inquiry (यदि सामान यहाँ छैन भने)**:
  - Highlights the official Nepali inquiry poster (`यदि तपाईंले खोज्नुभएको सामान यहाँ छैन भने, हामीलाई Call वा Message गरेर पनि बुझ्न सक्नुहुन्छ। Whatsapp 9812380840`).
  - Allows customers to request unlisted mobile parts or models directly via WhatsApp.

- **Diagnostic Lab & Mobile Repair Booking**:
  - Dedicated section for screen replacement, battery replacement, water damage repair, and IC micro-soldering with starting cost estimates and WhatsApp booking.

- **Win Get Free - Lucky Scratch Card**:
  - Interactive scratch card modal where visitors can reveal coupon code `MISHRA2083` for 10% off.

- **Shopping Cart Drawer & Checkout**:
  - Real-time cart calculations in Nepali Rupees (Rs. / NPR).
  - Nepal delivery options (Express courier or Free store pickup).
  - eSewa / Mobile Banking QR code scan support.

- **Comprehensive SEO Optimization**:
  - Open Graph tags (`og:title`, `og:image`, `og:description`) for rich Facebook & WhatsApp link previews.
  - Twitter Card metadata.
  - Google Schema.org JSON-LD Structured Data (`MobilePhoneStore`, `AggregateRating`, `OfferCatalog`).
  - Valid `sitemap.xml` and `robots.txt`.

---

## 🚀 How to Run the Website

### Option 1: Direct Instant Launch (Zero Setup)
Simply double-click `index.html` or open it with any web browser (Google Chrome, Microsoft Edge, Mozilla Firefox, Brave). It runs immediately with full interactivity!

### Option 2: Run with Local HTTP Server (Python or Node)
Using Python:
```bash
python -m http.server 3000
```
Then visit `http://localhost:3000`.

### Option 3: Modern Vite Development (Optional)
```bash
npm install
npm run dev
```

---

## 📁 Directory Structure

```
Mishra Website/
├── index.html                   # Master production React application
├── assets/                      # All posters, logos, videos & audio
│   ├── logo/                    # Mishra Mobile Care logos and QR codes
│   ├── posters/                 # Square & portrait high-res posters
│   │   ├── square/              # 1080x1080 product posters
│   │   ├── portrait/            # Portrait banners & posters
│   │   └── banners/             # Hero slider banner images
│   ├── products/                # Product photos & catalog
│   │   ├── featured/            # Clean named product poster images
│   │   └── catalog/             # 50+ numbered WhatsApp catalog images
│   ├── videos/                  # Video ads & reel demos (MP4)
│   ├── audio/                   # Radio jingle (MP3)
│   └── promo/                   # Win Get Free & Nepali inquiry banners
├── src/
│   ├── data/
│   │   └── products.js          # Full product, video & service dataset
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── HeroSlider.jsx
│   │   ├── TrustBadges.jsx
│   │   ├── VideoReelsSection.jsx
│   │   ├── CategoryFilter.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductQuickViewModal.jsx
│   │   ├── CustomInquirySection.jsx
│   │   ├── RepairServiceSection.jsx
│   │   ├── WinGetFreeModal.jsx
│   │   ├── CartDrawer.jsx
│   │   ├── PaymentMethodsSection.jsx
│   │   ├── CustomerReviewsSection.jsx
│   │   ├── FAQSection.jsx
│   │   └── Footer.jsx
│   └── App.jsx
├── robots.txt                   # Search crawler directives
├── sitemap.xml                  # XML sitemap for Google & Bing
├── package.json
├── vite.config.js
└── README.md
```

---

## 📞 Support & Contacts
- **Brand**: Mishra Mobile Care
- **Phone / WhatsApp**: 9812380840 (+977 9812380840)
- **Location**: Nepal
