const fs = require("node:fs");
const path = require("node:path");
const { DatabaseSync } = require("node:sqlite");
const config = require("./config");
const { generateSessionToken, hashSessionToken, safeJsonParse, normalizeImageUrl } = require("./security");

fs.mkdirSync(path.dirname(config.dbPath), { recursive: true });

const db = new DatabaseSync(config.dbPath);

db.exec("PRAGMA foreign_keys = ON;");
db.exec("PRAGMA journal_mode = DELETE;");

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT,
    role TEXT NOT NULL DEFAULT 'customer' CHECK (role IN ('customer', 'admin')),
    provider TEXT NOT NULL DEFAULT 'email' CHECK (provider IN ('email', 'google')),
    google_sub TEXT UNIQUE,
    avatar TEXT,
    coins REAL NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    expires_at INTEGER NOT NULL,
    created_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    category TEXT NOT NULL,
    brand TEXT NOT NULL,
    price INTEGER NOT NULL,
    original_price INTEGER,
    discount TEXT,
    rating REAL NOT NULL DEFAULT 4.8,
    reviews INTEGER NOT NULL DEFAULT 0,
    badge TEXT,
    badge_class TEXT DEFAULT 'bg-brand-primary text-white',
    image TEXT NOT NULL,
    gallery_json TEXT,
    video TEXT,
    description TEXT NOT NULL DEFAULT '',
    specs_json TEXT NOT NULL DEFAULT '[]',
    stock INTEGER NOT NULL DEFAULT 25,
    active INTEGER NOT NULL DEFAULT 1,
    earning_points_enabled INTEGER NOT NULL DEFAULT 1,
    earning_points REAL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    order_code TEXT NOT NULL UNIQUE,
    user_id TEXT,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    delivery_address TEXT NOT NULL,
    items_json TEXT NOT NULL,
    subtotal REAL NOT NULL,
    discount_amount REAL NOT NULL DEFAULT 0,
    shipping_amount REAL NOT NULL DEFAULT 0,
    coins_redeemed REAL NOT NULL DEFAULT 0,
    grand_total REAL NOT NULL,
    coupon_code TEXT,
    status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')),
    notes TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
  );

  CREATE TABLE IF NOT EXISTS repairs (
    id TEXT PRIMARY KEY,
    ticket_code TEXT NOT NULL UNIQUE,
    customer_name TEXT NOT NULL,
    customer_phone TEXT NOT NULL,
    brand TEXT NOT NULL,
    model TEXT NOT NULL,
    issue TEXT NOT NULL,
    notes TEXT NOT NULL DEFAULT '',
    estimated_price INTEGER NOT NULL DEFAULT 0,
    status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'diagnosing', 'repairing', 'ready', 'completed', 'cancelled')),
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS blog_posts (
    id TEXT PRIMARY KEY,
    category TEXT NOT NULL,
    title TEXT NOT NULL,
    excerpt TEXT NOT NULL,
    author TEXT NOT NULL,
    date_label TEXT NOT NULL,
    read_time TEXT NOT NULL,
    image TEXT NOT NULL,
    body_json TEXT NOT NULL,
    tips_json TEXT NOT NULL DEFAULT '[]',
    published INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS faqs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
  );

  CREATE TABLE IF NOT EXISTS care_videos (
    id TEXT PRIMARY KEY,
    section TEXT NOT NULL DEFAULT 'care' CHECK (section IN ('care', 'repair')),
    title TEXT NOT NULL,
    video_url TEXT NOT NULL,
    youtube_id TEXT NOT NULL DEFAULT '',
    thumb_url TEXT NOT NULL DEFAULT '',
    sort_order INTEGER NOT NULL DEFAULT 0,
    published INTEGER NOT NULL DEFAULT 1,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
  CREATE INDEX IF NOT EXISTS idx_sessions_exp ON sessions(expires_at);
  CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at);
  CREATE INDEX IF NOT EXISTS idx_repairs_created ON repairs(created_at);
  CREATE INDEX IF NOT EXISTS idx_care_videos_section ON care_videos(section, sort_order);
`);

// Idempotent migration for existing SQLite databases created before Earning Points columns
const productCols = new Set(db.prepare("PRAGMA table_info(products)").all().map((c) => c.name));
if (!productCols.has("earning_points_enabled")) {
  db.exec("ALTER TABLE products ADD COLUMN earning_points_enabled INTEGER NOT NULL DEFAULT 1;");
}
if (!productCols.has("earning_points")) {
  db.exec("ALTER TABLE products ADD COLUMN earning_points REAL;");
}
db.prepare("INSERT OR IGNORE INTO settings (key, value, updated_at) VALUES (?, ?, ?)").run(
  "earning_points_enabled",
  "1",
  new Date().toISOString()
);

function getSetting(key, fallback = "") {
  const row = db.prepare("SELECT value FROM settings WHERE key = ?").get(String(key));
  return row ? row.value : fallback;
}

function setSetting(key, value) {
  db.prepare(`
    INSERT INTO settings (key, value, updated_at)
    VALUES (?, ?, ?)
    ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at
  `).run(String(key), String(value), new Date().toISOString());
}

function formatProduct(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    brand: row.brand,
    price: Number(row.price),
    originalPrice: row.original_price != null ? Number(row.original_price) : null,
    discount: row.discount || "",
    rating: Number(row.rating),
    reviews: Number(row.reviews),
    badge: row.badge || "",
    badgeClass: row.badge_class || "bg-brand-primary text-white",
    image: normalizeImageUrl(row.image),
    gallery: row.gallery_json ? safeJsonParse(row.gallery_json, []).map(normalizeImageUrl) : undefined,
    video: row.video || undefined,
    desc: row.description || "",
    specs: safeJsonParse(row.specs_json, []),
    stock: Number(row.stock),
    active: Boolean(row.active),
    earningPointsEnabled: row.earning_points_enabled !== 0,
    earningPoints: row.earning_points != null ? Number(row.earning_points) : null,
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function formatBlog(row) {
  if (!row) return null;
  return {
    id: row.id,
    category: row.category,
    title: row.title,
    excerpt: row.excerpt,
    author: row.author,
    date: row.date_label,
    readTime: row.read_time,
    image: normalizeImageUrl(row.image),
    body: safeJsonParse(row.body_json, []),
    tips: safeJsonParse(row.tips_json, []),
    published: Boolean(row.published),
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function formatOrder(row) {
  if (!row) return null;
  return {
    id: row.id,
    orderCode: row.order_code,
    userId: row.user_id,
    customerName: row.customer_name,
    customerPhone: row.customer_phone,
    deliveryAddress: row.delivery_address,
    items: safeJsonParse(row.items_json, []),
    subtotal: Number(row.subtotal),
    discountAmount: Number(row.discount_amount),
    shippingAmount: Number(row.shipping_amount),
    coinsRedeemed: Number(row.coins_redeemed),
    grandTotal: Number(row.grand_total),
    couponCode: row.coupon_code || "",
    status: row.status,
    notes: row.notes || "",
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function formatCareVideo(row) {
  if (!row) return null;
  const ytId = row.youtube_id || "";
  return {
    id: row.id,
    section: row.section,
    title: row.title,
    video: row.video_url,
    youtubeId: ytId,
    thumb: row.thumb_url || (ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : "assets/logo/Poster.png"),
    sortOrder: Number(row.sort_order) || 0,
    published: Boolean(row.published),
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

function createSession(userId) {
  // Clean up expired sessions opportunistically
  db.prepare("DELETE FROM sessions WHERE expires_at < ?").run(Date.now());
  const token = generateSessionToken();
  const tokenHash = hashSessionToken(token);
  const now = Date.now();
  db.prepare(
    "INSERT INTO sessions (token_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)"
  ).run(tokenHash, userId, now + config.sessionTtlMs, new Date(now).toISOString());
  return token;
}

function getSessionUser(token) {
  if (!token || typeof token !== "string") return null;
  const tokenHash = hashSessionToken(token);
  const row = db.prepare(`
    SELECT u.*
    FROM sessions s
    JOIN users u ON u.id = s.user_id
    WHERE s.token_hash = ? AND s.expires_at > ?
  `).get(tokenHash, Date.now());
  return row || null;
}

function deleteSession(token) {
  if (!token || typeof token !== "string") return;
  db.prepare("DELETE FROM sessions WHERE token_hash = ?").run(hashSessionToken(token));
}

module.exports = {
  db,
  getSetting,
  setSetting,
  formatProduct,
  formatBlog,
  formatOrder,
  formatCareVideo,
  createSession,
  getSessionUser,
  deleteSession
};
