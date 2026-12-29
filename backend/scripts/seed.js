const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");
const config = require("../src/config");
const { db } = require("../src/db");
const { hashPassword } = require("../src/security");

function extractStorefrontData() {
  const bundlePath = path.join(config.rootDir, "assets", "app.bundle.js");
  const src = fs.readFileSync(bundlePath, "utf8");

  const extractConst = (name, nextMarker) => {
    const start = src.indexOf(`const ${name} =`);
    const end = src.indexOf(nextMarker, start);
    if (start === -1 || end === -1) {
      throw new Error(`Could not locate ${name} in assets/app.bundle.js`);
    }
    const mod = { exports: {} };
    new Function("module", `${src.slice(start, end)}\nmodule.exports = ${name};`)(mod);
    return mod.exports;
  };

  const products = extractConst("PRODUCTS", "const VIDEO_REELS =");
  const careVideos = extractConst("CARE_VIDEOS", "const REPAIRING_VIDEOS =");
  const repairingVideos = extractConst("REPAIRING_VIDEOS", "const BLOG_POSTS =");
  const blogPosts = extractConst("BLOG_POSTS", "const FAQS =");
  const faqs = extractConst("FAQS", "// --- MAIN APP COMPONENT ---");
  return { products, careVideos, repairingVideos, blogPosts, faqs };
}

function seedDatabase({ silent = false } = {}) {
  const now = new Date().toISOString();
  const { products, careVideos, repairingVideos, blogPosts, faqs } = extractStorefrontData();

  const insertProduct = db.prepare(`
    INSERT OR IGNORE INTO products (
      id, name, category, brand, price, original_price, discount,
      rating, reviews, badge, badge_class, image, gallery_json, video,
      description, specs_json, stock, active, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
  `);

  let prodCount = 0;
  for (const p of products) {
    const res = insertProduct.run(
      p.id,
      p.name,
      p.category,
      p.brand || "Mishra Care",
      Number(p.price) || 0,
      p.originalPrice != null ? Number(p.originalPrice) : null,
      p.discount || "",
      Number(p.rating) || 4.8,
      Number(p.reviews) || 0,
      p.badge || "",
      p.badgeClass || "bg-brand-primary text-white",
      p.image || "assets/logo/Poster.png",
      p.gallery ? JSON.stringify(p.gallery) : null,
      p.video || null,
      p.desc || "",
      JSON.stringify(Array.isArray(p.specs) ? p.specs : []),
      25,
      now,
      now
    );
    prodCount += res.changes;
  }

  const insertBlog = db.prepare(`
    INSERT OR IGNORE INTO blog_posts (
      id, category, title, excerpt, author, date_label, read_time,
      image, body_json, tips_json, published, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
  `);

  let blogCount = 0;
  for (const b of blogPosts) {
    const res = insertBlog.run(
      b.id,
      b.category || "Tech Guides",
      b.title,
      b.excerpt || "",
      b.author || "Mishra Tech Team",
      b.date || "",
      b.readTime || "3 min read",
      b.image || "assets/logo/Poster.png",
      JSON.stringify(Array.isArray(b.body) ? b.body : []),
      JSON.stringify(Array.isArray(b.tips) ? b.tips : []),
      now,
      now
    );
    blogCount += res.changes;
  }

  const existingFaqs = db.prepare("SELECT COUNT(*) AS c FROM faqs").get().c;
  let faqCount = 0;
  if (existingFaqs === 0) {
    const insertFaq = db.prepare("INSERT INTO faqs (question, answer, sort_order) VALUES (?, ?, ?)");
    faqs.forEach((f, idx) => {
      insertFaq.run(f.q, f.a, idx);
      faqCount += 1;
    });
  }

  const insertCareVideo = db.prepare(`
    INSERT OR IGNORE INTO care_videos (
      id, section, title, video_url, youtube_id, thumb_url,
      sort_order, published, created_at, updated_at
    ) VALUES (?, ?, ?, ?, '', ?, ?, 1, ?, ?)
  `);

  let careCount = 0;
  careVideos.forEach((v, idx) => {
    const res = insertCareVideo.run(
      v.id,
      "care",
      v.title,
      String(v.video || "").replace(/^\.\//, ""),
      String(v.thumb || "").replace(/^\.\//, ""),
      idx + 1,
      now,
      now
    );
    careCount += res.changes;
  });
  repairingVideos.forEach((v, idx) => {
    const res = insertCareVideo.run(
      v.id,
      "repair",
      v.title,
      String(v.video || "").replace(/^\.\//, ""),
      String(v.thumb || "").replace(/^\.\//, ""),
      idx + 1,
      now,
      now
    );
    careCount += res.changes;
  });

  // Bootstrap admin account from backend/.env if no admin exists yet
  const existingAdmin = db.prepare("SELECT id, email FROM users WHERE role = 'admin' LIMIT 1").get();
  let adminCreated = false;
  if (!existingAdmin) {
    const adminPassword = config.adminPassword || crypto.randomBytes(12).toString("base64url");
    if (!config.adminPassword) {
      console.warn("[seed] ADMIN_PASSWORD not set in .env; generated temporary password:", adminPassword);
    }
    db.prepare(`
      INSERT INTO users (id, name, email, password_hash, role, provider, coins, created_at)
      VALUES (?, ?, ?, ?, 'admin', 'email', 0, ?)
    `).run(
      "admin_" + crypto.randomUUID(),
      config.adminName,
      config.adminEmail,
      hashPassword(adminPassword),
      now
    );
    adminCreated = true;
  }

  if (!silent) {
    console.log(`[seed] Done. Products added: ${prodCount}, Care videos added: ${careCount}, Blogs added: ${blogCount}, FAQs added: ${faqCount}, Admin created: ${adminCreated}`);
    console.log(`[seed] Database: ${config.dbPath}`);
    console.log(`[seed] Admin email: ${existingAdmin ? existingAdmin.email : config.adminEmail}`);
  }
}

if (require.main === module) {
  seedDatabase();
}

module.exports = { seedDatabase };
