# Mishra Mobile Care — Backend & Admin Portal

Zero-dependency **Node.js + SQLite (`node:sqlite`)** backend serving the storefront API, authentication, SQLite database, and `/admin` management portal.

> Built with zero external `node_modules` dependencies so it installs/runs cleanly on Windows and cloud-synced drives (Google Drive) with no native build failures.

## Requirements
- **Node.js >= 22.5.0** (verified on Node `v26.15.1`)

## Folder Layout
```
backend/
├── .env                  # Local secrets & bootstrap admin credentials (git-ignored)
├── .env.example          # Safe template
├── package.json
├── data/mishra.sqlite    # Self-contained SQLite database (auto-created & seeded)
├── scripts/seed.js       # Idempotent seeder (imports products/blog/FAQs from assets/app.bundle.js)
├── public/admin/         # Secure /admin login & dashboard UI
│   ├── index.html
│   ├── admin.css
│   └── admin.js
└── src/
    ├── config.js         # Env loader & defaults
    ├── http.js           # Cookie parser, CORS, security headers, rate limiter, safe static server
    ├── security.js       # scrypt password hashing + HMAC-SHA256 session tokens
    ├── db.js             # SQLite schema & session helpers
    ├── middleware/auth.js
    ├── routes/
    │   ├── auth.js       # /api/auth/*
    │   ├── public.js     # /api/health, /api/config, /api/products, /api/blog, /api/faqs, /api/orders, /api/repairs
    │   └── admin.js      # /api/admin/* (admin role required)
    └── server.js         # HTTP entrypoint
```

## Quick Start
```powershell
cd "h:\My Drive\Websites\Mishra Website\backend"
node src/server.js
```
(Or `npm.cmd start` / `npm.cmd run dev` for watch mode.)

- **Storefront:** http://localhost:4000/
- **Admin Portal:** http://localhost:4000/admin
- **Health Check:** http://localhost:4000/api/health

Your initial Admin email & randomly generated password are stored in `backend/.env` (`ADMIN_EMAIL` / `ADMIN_PASSWORD`).

## Re-seed Database
```powershell
cd "h:\My Drive\Websites\Mishra Website\backend"
node scripts/seed.js
```

## Enable Real Google Sign-In
1. Create an **OAuth 2.0 Web Client ID** in Google Cloud Console.
2. Add `http://localhost:4000` (and your live HTTPS domain) under **Authorized JavaScript origins**.
3. Paste the public Client ID into `GOOGLE_CLIENT_ID=` inside `backend/.env` and restart the server.
