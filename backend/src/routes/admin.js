const crypto = require("node:crypto");
const fs = require("node:fs");
const path = require("node:path");
const config = require("../config");
const { db, getSetting, setSetting, formatProduct, formatBlog, formatOrder, formatCareVideo } = require("../db");
const { sanitizeUser, normalizeImageUrl, isSafeImagePath, isSafeVideoPath, extractYouTubeId } = require("../security");
const { sendJson, readJsonBody } = require("../http");
const { requireAdmin } = require("../middleware/auth");

const ORDER_STATUSES = ["pending", "confirmed", "shipped", "delivered", "cancelled"];
const REPAIR_STATUSES = ["new", "diagnosing", "repairing", "ready", "completed", "cancelled"];

function slugifyId(text, prefix) {
  const base = String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return base || `${prefix}-${crypto.randomBytes(3).toString("hex")}`;
}

async function handleAdmin(req, res, pathname) {
  if (!pathname.startsWith("/api/admin")) return false;
  if (!requireAdmin(req, res)) return true;

  // GET /api/admin/stats
  if (req.method === "GET" && pathname === "/api/admin/stats") {
    const products = db.prepare("SELECT COUNT(*) AS c FROM products").get().c;
    const activeProducts = db.prepare("SELECT COUNT(*) AS c FROM products WHERE active = 1").get().c;
    const orders = db.prepare("SELECT COUNT(*) AS c FROM orders").get().c;
    const pendingOrders = db.prepare("SELECT COUNT(*) AS c FROM orders WHERE status = 'pending'").get().c;
    const revenue = db.prepare("SELECT COALESCE(SUM(grand_total), 0) AS total FROM orders WHERE status != 'cancelled'").get().total;
    const repairs = db.prepare("SELECT COUNT(*) AS c FROM repairs").get().c;
    const openRepairs = db.prepare("SELECT COUNT(*) AS c FROM repairs WHERE status IN ('new', 'diagnosing', 'repairing', 'ready')").get().c;
    const careVideos = db.prepare("SELECT COUNT(*) AS c FROM care_videos").get().c;
    const publishedCareVideos = db.prepare("SELECT COUNT(*) AS c FROM care_videos WHERE published = 1").get().c;
    const blogs = db.prepare("SELECT COUNT(*) AS c FROM blog_posts").get().c;
    const users = db.prepare("SELECT COUNT(*) AS c FROM users").get().c;

    return sendJson(res, 200, {
      stats: {
        products,
        activeProducts,
        orders,
        pendingOrders,
        revenue: Number(revenue) || 0,
        repairs,
        openRepairs,
        careVideos,
        publishedCareVideos,
        blogs,
        users,
        earningPointsEnabled: getSetting("earning_points_enabled", "1") !== "0"
      }
    });
  }

  // --- STORE SETTINGS ---
  if (req.method === "GET" && pathname === "/api/admin/settings") {
    return sendJson(res, 200, {
      settings: {
        earningPointsEnabled: getSetting("earning_points_enabled", "1") !== "0"
      }
    });
  }

  if (req.method === "PUT" && pathname === "/api/admin/settings") {
    const body = await readJsonBody(req);
    if (body.earningPointsEnabled !== undefined) {
      setSetting("earning_points_enabled", body.earningPointsEnabled ? "1" : "0");
    }
    return sendJson(res, 200, {
      settings: {
        earningPointsEnabled: getSetting("earning_points_enabled", "1") !== "0"
      }
    });
  }

  // --- IMAGE UPLOAD (stores safely inside assets/uploads/) ---
  if (req.method === "POST" && pathname === "/api/admin/upload-image") {
    const body = await readJsonBody(req, 8 * 1024 * 1024);
    const dataUrl = String(body.dataUrl || "");
    const match = /^data:(image\/(?:png|jpeg|jpg|webp|gif));base64,([A-Za-z0-9+/=]+)$/i.exec(dataUrl);
    if (!match) {
      return sendJson(res, 400, { error: "Please upload a valid PNG, JPG, WEBP, or GIF image." });
    }
    const mime = match[1].toLowerCase();
    const extMap = { "image/png": ".png", "image/jpeg": ".jpg", "image/jpg": ".jpg", "image/webp": ".webp", "image/gif": ".gif" };
    const ext = extMap[mime] || ".png";
    const buffer = Buffer.from(match[2], "base64");
    if (buffer.length > 5 * 1024 * 1024) {
      return sendJson(res, 400, { error: "Image must be 5 MB or smaller." });
    }
    const uploadsDir = path.join(config.rootDir, "assets", "uploads");
    fs.mkdirSync(uploadsDir, { recursive: true });
    const filename = `img-${Date.now()}-${crypto.randomBytes(4).toString("hex")}${ext}`;
    fs.writeFileSync(path.join(uploadsDir, filename), buffer);
    return sendJson(res, 201, { url: `assets/uploads/${filename}` });
  }

  // --- PRODUCTS CRUD ---
  if (req.method === "GET" && pathname === "/api/admin/products") {
    const rows = db.prepare("SELECT * FROM products ORDER BY created_at DESC").all();
    return sendJson(res, 200, { products: rows.map(formatProduct) });
  }

  if (req.method === "POST" && pathname === "/api/admin/products") {
    const body = await readJsonBody(req);
    const name = String(body.name || "").trim().slice(0, 140);
    const category = String(body.category || "gadgets").trim().slice(0, 40);
    const brand = String(body.brand || "Mishra Care").trim().slice(0, 60);
    const price = Number(body.price);
    const originalPrice = body.originalPrice !== "" && body.originalPrice != null ? Number(body.originalPrice) : null;
    const image = normalizeImageUrl(String(body.image || "assets/logo/Poster.png").trim());

    if (!name || !Number.isFinite(price) || price < 0) {
      return sendJson(res, 400, { error: "Valid product name and price are required." });
    }
    if (!isSafeImagePath(image)) {
      return sendJson(res, 400, { error: "Image path must start with assets/ or be an http(s) URL." });
    }

    let id = slugifyId(body.id || name, "prod");
    if (db.prepare("SELECT id FROM products WHERE id = ?").get(id)) {
      id = `${id}-${crypto.randomBytes(2).toString("hex")}`;
    }

    const specs = Array.isArray(body.specs)
      ? body.specs.map((s) => String(s).trim()).filter(Boolean)
      : String(body.specs || "").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);

    const earningPointsEnabled = body.earningPointsEnabled === false ? 0 : 1;
    let earningPoints = null;
    if (body.earningPoints !== "" && body.earningPoints !== null && body.earningPoints !== undefined) {
      const parsedPts = Number(body.earningPoints);
      if (!Number.isFinite(parsedPts) || parsedPts < 0) {
        return sendJson(res, 400, { error: "Earning points must be a valid non-negative number." });
      }
      earningPoints = Math.round(parsedPts * 100) / 100;
    }

    const now = new Date().toISOString();
    db.prepare(`
      INSERT INTO products (
        id, name, category, brand, price, original_price, discount,
        rating, reviews, badge, badge_class, image, description, specs_json,
        stock, active, earning_points_enabled, earning_points, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      name,
      category,
      brand,
      Math.round(price),
      originalPrice != null && Number.isFinite(originalPrice) ? Math.round(originalPrice) : null,
      String(body.discount || "").trim().slice(0, 24),
      Math.min(5, Math.max(0, Number(body.rating) || 4.8)),
      Math.max(0, Math.round(Number(body.reviews) || 0)),
      String(body.badge || "").trim().slice(0, 30),
      String(body.badgeClass || "bg-brand-primary text-white").trim().slice(0, 80),
      image,
      String(body.desc || "").trim().slice(0, 1000),
      JSON.stringify(specs),
      Math.max(0, Math.round(Number(body.stock) || 0)),
      body.active === false ? 0 : 1,
      earningPointsEnabled,
      earningPoints,
      now,
      now
    );

    const created = db.prepare("SELECT * FROM products WHERE id = ?").get(id);
    return sendJson(res, 201, { product: formatProduct(created) });
  }

  const prodMatch = /^\/api\/admin\/products\/([^/]+)$/.exec(pathname);
  if (prodMatch) {
    const id = decodeURIComponent(prodMatch[1]);
    const existing = db.prepare("SELECT * FROM products WHERE id = ?").get(id);
    if (!existing) return sendJson(res, 404, { error: "Product not found." });

    if (req.method === "PUT") {
      const body = await readJsonBody(req);
      const image = body.image != null ? normalizeImageUrl(String(body.image).trim()) : existing.image;
      if (!isSafeImagePath(image)) {
        return sendJson(res, 400, { error: "Image path must start with assets/ or be an http(s) URL." });
      }
      const price = body.price != null ? Number(body.price) : existing.price;
      if (!Number.isFinite(price) || price < 0) {
        return sendJson(res, 400, { error: "Price must be a valid non-negative number." });
      }
      const originalPrice = body.originalPrice === "" ? null
        : body.originalPrice != null ? Number(body.originalPrice)
          : existing.original_price;
      const specs = body.specs !== undefined
        ? (Array.isArray(body.specs)
            ? body.specs.map((s) => String(s).trim()).filter(Boolean)
            : String(body.specs).split(/\r?\n/).map((s) => s.trim()).filter(Boolean))
        : JSON.parse(existing.specs_json || "[]");

      const earningPointsEnabled = body.earningPointsEnabled !== undefined
        ? (body.earningPointsEnabled ? 1 : 0)
        : (existing.earning_points_enabled !== 0 ? 1 : 0);
      let earningPoints = existing.earning_points != null ? Number(existing.earning_points) : null;
      if (body.earningPoints !== undefined) {
        if (body.earningPoints === "" || body.earningPoints === null) {
          earningPoints = null;
        } else {
          const parsedPts = Number(body.earningPoints);
          if (!Number.isFinite(parsedPts) || parsedPts < 0) {
            return sendJson(res, 400, { error: "Earning points must be a valid non-negative number." });
          }
          earningPoints = Math.round(parsedPts * 100) / 100;
        }
      }

      db.prepare(`
        UPDATE products
        SET name = ?, category = ?, brand = ?, price = ?, original_price = ?, discount = ?,
            badge = ?, image = ?, description = ?, specs_json = ?, stock = ?, active = ?,
            earning_points_enabled = ?, earning_points = ?, updated_at = ?
        WHERE id = ?
      `).run(
        String(body.name ?? existing.name).trim().slice(0, 140),
        String(body.category ?? existing.category).trim().slice(0, 40),
        String(body.brand ?? existing.brand).trim().slice(0, 60),
        Math.round(price),
        originalPrice != null && Number.isFinite(originalPrice) ? Math.round(originalPrice) : null,
        String(body.discount ?? existing.discount).trim().slice(0, 24),
        String(body.badge ?? existing.badge).trim().slice(0, 30),
        image,
        String(body.desc ?? existing.description).trim().slice(0, 1000),
        JSON.stringify(specs),
        Math.max(0, Math.round(Number(body.stock ?? existing.stock) || 0)),
        body.active !== undefined ? (body.active ? 1 : 0) : existing.active,
        earningPointsEnabled,
        earningPoints,
        new Date().toISOString(),
        id
      );

      const updated = db.prepare("SELECT * FROM products WHERE id = ?").get(id);
      return sendJson(res, 200, { product: formatProduct(updated) });
    }

    if (req.method === "DELETE") {
      db.prepare("DELETE FROM products WHERE id = ?").run(id);
      return sendJson(res, 200, { ok: true });
    }
  }

  // --- ORDERS MANAGEMENT ---
  if (req.method === "GET" && pathname === "/api/admin/orders") {
    const rows = db.prepare("SELECT * FROM orders ORDER BY created_at DESC LIMIT 200").all();
    return sendJson(res, 200, { orders: rows.map(formatOrder) });
  }

  const ordMatch = /^\/api\/admin\/orders\/([^/]+)$/.exec(pathname);
  if (ordMatch) {
    const id = decodeURIComponent(ordMatch[1]);
    const existing = db.prepare("SELECT * FROM orders WHERE id = ?").get(id);
    if (!existing) return sendJson(res, 404, { error: "Order not found." });

    if (req.method === "PATCH") {
      const body = await readJsonBody(req);
      const status = body.status != null ? String(body.status) : existing.status;
      if (!ORDER_STATUSES.includes(status)) {
        return sendJson(res, 400, { error: "Invalid order status." });
      }
      const notes = body.notes != null ? String(body.notes).trim().slice(0, 500) : existing.notes;
      db.prepare("UPDATE orders SET status = ?, notes = ?, updated_at = ? WHERE id = ?")
        .run(status, notes, new Date().toISOString(), id);
      const updated = db.prepare("SELECT * FROM orders WHERE id = ?").get(id);
      return sendJson(res, 200, { order: formatOrder(updated) });
    }

    if (req.method === "DELETE") {
      db.prepare("DELETE FROM orders WHERE id = ?").run(id);
      return sendJson(res, 200, { ok: true });
    }
  }

  // --- REPAIRS MANAGEMENT ---
  if (req.method === "GET" && pathname === "/api/admin/repairs") {
    const rows = db.prepare("SELECT * FROM repairs ORDER BY created_at DESC LIMIT 200").all();
    return sendJson(res, 200, { repairs: rows });
  }

  const repMatch = /^\/api\/admin\/repairs\/([^/]+)$/.exec(pathname);
  if (repMatch) {
    const id = decodeURIComponent(repMatch[1]);
    const existing = db.prepare("SELECT * FROM repairs WHERE id = ?").get(id);
    if (!existing) return sendJson(res, 404, { error: "Repair ticket not found." });

    if (req.method === "PATCH") {
      const body = await readJsonBody(req);
      const status = body.status != null ? String(body.status) : existing.status;
      if (!REPAIR_STATUSES.includes(status)) {
        return sendJson(res, 400, { error: "Invalid repair status." });
      }
      const notes = body.notes != null ? String(body.notes).trim().slice(0, 600) : existing.notes;
      const estimatedPrice = body.estimatedPrice != null ? Math.max(0, Math.round(Number(body.estimatedPrice) || 0)) : existing.estimated_price;
      db.prepare("UPDATE repairs SET status = ?, notes = ?, estimated_price = ?, updated_at = ? WHERE id = ?")
        .run(status, notes, estimatedPrice, new Date().toISOString(), id);
      const updated = db.prepare("SELECT * FROM repairs WHERE id = ?").get(id);
      return sendJson(res, 200, { repair: updated });
    }

    if (req.method === "DELETE") {
      db.prepare("DELETE FROM repairs WHERE id = ?").run(id);
      return sendJson(res, 200, { ok: true });
    }
  }

  // --- CARE & REPAIR VIDEOS CRUD ---
  if (req.method === "GET" && pathname === "/api/admin/care-videos") {
    const rows = db.prepare(
      "SELECT * FROM care_videos ORDER BY section ASC, sort_order ASC, created_at DESC"
    ).all();
    return sendJson(res, 200, { videos: rows.map(formatCareVideo) });
  }

  if (req.method === "POST" && pathname === "/api/admin/care-videos") {
    const body = await readJsonBody(req);
    const title = String(body.title || "").trim().slice(0, 160);
    const section = body.section === "repair" ? "repair" : "care";
    const rawVideo = String(body.video || body.youtubeUrl || "").trim();
    const rawThumb = normalizeImageUrl(String(body.thumb || "").trim());
    const sortOrder = Math.max(0, Math.round(Number(body.sortOrder) || 0));

    if (!title || !rawVideo) {
      return sendJson(res, 400, { error: "Video title and YouTube link (or video path) are required." });
    }
    const ytId = extractYouTubeId(rawVideo);
    const looksLikeYouTube = /(youtube\.com|youtu\.be|youtube-nocookie\.com)/i.test(rawVideo);
    if (looksLikeYouTube && !ytId) {
      return sendJson(res, 400, { error: "Could not read a valid YouTube video ID from that link." });
    }
    const videoUrl = ytId ? `https://www.youtube.com/watch?v=${ytId}` : rawVideo;
    if (!ytId && !isSafeVideoPath(videoUrl)) {
      return sendJson(res, 400, { error: "Enter a valid YouTube link or an assets/ video path." });
    }
    if (rawThumb && !isSafeImagePath(rawThumb)) {
      return sendJson(res, 400, { error: "Thumbnail must start with assets/ or be an http(s) URL." });
    }
    const thumbUrl = rawThumb || (ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : "assets/logo/Poster.png");

    let id = slugifyId(body.id || title, section === "repair" ? "rep" : "care");
    if (db.prepare("SELECT id FROM care_videos WHERE id = ?").get(id)) {
      id = `${id}-${crypto.randomBytes(2).toString("hex")}`;
    }
    const now = new Date().toISOString();

    db.prepare(`
      INSERT INTO care_videos (
        id, section, title, video_url, youtube_id, thumb_url,
        sort_order, published, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(id, section, title, videoUrl, ytId, thumbUrl, sortOrder, body.published === false ? 0 : 1, now, now);

    const created = db.prepare("SELECT * FROM care_videos WHERE id = ?").get(id);
    return sendJson(res, 201, { video: formatCareVideo(created) });
  }

  const careMatch = /^\/api\/admin\/care-videos\/([^/]+)$/.exec(pathname);
  if (careMatch) {
    const id = decodeURIComponent(careMatch[1]);
    const existing = db.prepare("SELECT * FROM care_videos WHERE id = ?").get(id);
    if (!existing) return sendJson(res, 404, { error: "Care & Repair video not found." });

    if (req.method === "PUT") {
      const body = await readJsonBody(req);
      const title = String(body.title ?? existing.title).trim().slice(0, 160);
      const section = (body.section ?? existing.section) === "repair" ? "repair" : "care";
      const rawVideo = body.video != null ? String(body.video).trim() : existing.video_url;
      if (!title || !rawVideo) {
        return sendJson(res, 400, { error: "Video title and link are required." });
      }
      const ytId = extractYouTubeId(rawVideo);
      const looksLikeYouTube = /(youtube\.com|youtu\.be|youtube-nocookie\.com)/i.test(rawVideo);
      if (looksLikeYouTube && !ytId) {
        return sendJson(res, 400, { error: "Could not read a valid YouTube video ID from that link." });
      }
      const videoUrl = ytId ? `https://www.youtube.com/watch?v=${ytId}` : rawVideo;
      if (!ytId && !isSafeVideoPath(videoUrl)) {
        return sendJson(res, 400, { error: "Enter a valid YouTube link or an assets/ video path." });
      }
      const rawThumb = body.thumb !== undefined ? normalizeImageUrl(String(body.thumb).trim()) : existing.thumb_url;
      if (rawThumb && !isSafeImagePath(rawThumb)) {
        return sendJson(res, 400, { error: "Thumbnail must start with assets/ or be an http(s) URL." });
      }
      const thumbUrl = rawThumb || (ytId ? `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg` : "assets/logo/Poster.png");
      const sortOrder = body.sortOrder !== undefined ? Math.max(0, Math.round(Number(body.sortOrder) || 0)) : existing.sort_order;
      const published = body.published !== undefined ? (body.published ? 1 : 0) : existing.published;

      db.prepare(`
        UPDATE care_videos
        SET section = ?, title = ?, video_url = ?, youtube_id = ?, thumb_url = ?,
            sort_order = ?, published = ?, updated_at = ?
        WHERE id = ?
      `).run(section, title, videoUrl, ytId, thumbUrl, sortOrder, published, new Date().toISOString(), id);

      const updated = db.prepare("SELECT * FROM care_videos WHERE id = ?").get(id);
      return sendJson(res, 200, { video: formatCareVideo(updated) });
    }

    if (req.method === "DELETE") {
      db.prepare("DELETE FROM care_videos WHERE id = ?").run(id);
      return sendJson(res, 200, { ok: true });
    }
  }

  // --- BLOG CRUD ---
  if (req.method === "GET" && pathname === "/api/admin/blog") {
    const rows = db.prepare("SELECT * FROM blog_posts ORDER BY created_at DESC").all();
    return sendJson(res, 200, { posts: rows.map(formatBlog) });
  }

  if (req.method === "POST" && pathname === "/api/admin/blog") {
    const body = await readJsonBody(req);
    const title = String(body.title || "").trim().slice(0, 160);
    const excerpt = String(body.excerpt || "").trim().slice(0, 400);
    const image = normalizeImageUrl(String(body.image || "assets/logo/Poster.png").trim());
    if (!title || !excerpt) {
      return sendJson(res, 400, { error: "Blog title and excerpt are required." });
    }
    if (!isSafeImagePath(image)) {
      return sendJson(res, 400, { error: "Image path must start with assets/ or be an http(s) URL." });
    }
    let id = slugifyId(body.id || title, "blog");
    if (db.prepare("SELECT id FROM blog_posts WHERE id = ?").get(id)) {
      id = `${id}-${crypto.randomBytes(2).toString("hex")}`;
    }
    const paragraphs = Array.isArray(body.body)
      ? body.body.map((s) => String(s).trim()).filter(Boolean)
      : String(body.body || "").split(/\r?\n\s*\r?\n|\r?\n/).map((s) => s.trim()).filter(Boolean);
    const tips = Array.isArray(body.tips)
      ? body.tips.map((s) => String(s).trim()).filter(Boolean)
      : String(body.tips || "").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
    const now = new Date().toISOString();
    const dateLabel = String(body.date || new Date().toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" })).trim();

    db.prepare(`
      INSERT INTO blog_posts (
        id, category, title, excerpt, author, date_label, read_time,
        image, body_json, tips_json, published, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      id,
      String(body.category || "Tech Guides").trim().slice(0, 40),
      title,
      excerpt,
      String(body.author || "Mishra Tech Team").trim().slice(0, 60),
      dateLabel,
      String(body.readTime || "3 min read").trim().slice(0, 24),
      image,
      JSON.stringify(paragraphs.length ? paragraphs : [excerpt]),
      JSON.stringify(tips),
      body.published === false ? 0 : 1,
      now,
      now
    );

    const created = db.prepare("SELECT * FROM blog_posts WHERE id = ?").get(id);
    return sendJson(res, 201, { post: formatBlog(created) });
  }

  const blogMatch = /^\/api\/admin\/blog\/([^/]+)$/.exec(pathname);
  if (blogMatch) {
    const id = decodeURIComponent(blogMatch[1]);
    const existing = db.prepare("SELECT * FROM blog_posts WHERE id = ?").get(id);
    if (!existing) return sendJson(res, 404, { error: "Blog post not found." });

    if (req.method === "PUT") {
      const body = await readJsonBody(req);
      const image = body.image != null ? normalizeImageUrl(String(body.image).trim()) : existing.image;
      if (!isSafeImagePath(image)) {
        return sendJson(res, 400, { error: "Image path must start with assets/ or be an http(s) URL." });
      }
      const paragraphs = body.body !== undefined
        ? (Array.isArray(body.body)
            ? body.body.map((s) => String(s).trim()).filter(Boolean)
            : String(body.body).split(/\r?\n\s*\r?\n|\r?\n/).map((s) => s.trim()).filter(Boolean))
        : JSON.parse(existing.body_json || "[]");
      const tips = body.tips !== undefined
        ? (Array.isArray(body.tips)
            ? body.tips.map((s) => String(s).trim()).filter(Boolean)
            : String(body.tips).split(/\r?\n/).map((s) => s.trim()).filter(Boolean))
        : JSON.parse(existing.tips_json || "[]");

      db.prepare(`
        UPDATE blog_posts
        SET category = ?, title = ?, excerpt = ?, author = ?, date_label = ?,
            read_time = ?, image = ?, body_json = ?, tips_json = ?, published = ?, updated_at = ?
        WHERE id = ?
      `).run(
        String(body.category ?? existing.category).trim().slice(0, 40),
        String(body.title ?? existing.title).trim().slice(0, 160),
        String(body.excerpt ?? existing.excerpt).trim().slice(0, 400),
        String(body.author ?? existing.author).trim().slice(0, 60),
        String(body.date ?? existing.date_label).trim().slice(0, 40),
        String(body.readTime ?? existing.read_time).trim().slice(0, 24),
        image,
        JSON.stringify(paragraphs),
        JSON.stringify(tips),
        body.published !== undefined ? (body.published ? 1 : 0) : existing.published,
        new Date().toISOString(),
        id
      );

      const updated = db.prepare("SELECT * FROM blog_posts WHERE id = ?").get(id);
      return sendJson(res, 200, { post: formatBlog(updated) });
    }

    if (req.method === "DELETE") {
      db.prepare("DELETE FROM blog_posts WHERE id = ?").run(id);
      return sendJson(res, 200, { ok: true });
    }
  }

  // --- USERS LIST ---
  if (req.method === "GET" && pathname === "/api/admin/users") {
    const rows = db.prepare("SELECT * FROM users ORDER BY created_at DESC LIMIT 200").all();
    return sendJson(res, 200, { users: rows.map(sanitizeUser) });
  }

  return sendJson(res, 404, { error: "Admin endpoint not found." });
}

module.exports = { handleAdmin };
