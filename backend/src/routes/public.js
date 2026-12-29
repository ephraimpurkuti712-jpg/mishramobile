const crypto = require("node:crypto");
const config = require("../config");
const { db, getSetting, formatProduct, formatBlog, formatCareVideo } = require("../db");
const { sendJson, readJsonBody } = require("../http");
const { writeLimiter } = require("../middleware/auth");

async function handlePublic(req, res, pathname, url) {
  // GET /api/health
  if (req.method === "GET" && pathname === "/api/health") {
    const productCount = db.prepare("SELECT COUNT(*) AS c FROM products WHERE active = 1").get().c;
    const orderCount = db.prepare("SELECT COUNT(*) AS c FROM orders").get().c;
    const repairCount = db.prepare("SELECT COUNT(*) AS c FROM repairs").get().c;
    return sendJson(res, 200, {
      ok: true,
      service: "mishra-mobile-care-backend",
      googleOAuthConfigured: Boolean(config.googleClientId),
      counts: { products: productCount, orders: orderCount, repairs: repairCount },
      time: new Date().toISOString()
    });
  }

  // GET /api/config (public storefront config only — never secrets!)
  if (req.method === "GET" && pathname === "/api/config") {
    return sendJson(res, 200, {
      googleClientId: config.googleClientId || "",
      earningPointsEnabled: getSetting("earning_points_enabled", "1") !== "0"
    });
  }

  // GET /api/products
  if (req.method === "GET" && pathname === "/api/products") {
    const search = (url.searchParams.get("search") || "").trim().toLowerCase();
    const category = (url.searchParams.get("category") || "").trim().toLowerCase();
    let rows = db.prepare("SELECT * FROM products WHERE active = 1 ORDER BY created_at DESC").all();
    if (category && category !== "all") {
      rows = rows.filter((r) => r.category.toLowerCase() === category);
    }
    if (search) {
      rows = rows.filter(
        (r) =>
          r.name.toLowerCase().includes(search) ||
          r.brand.toLowerCase().includes(search) ||
          r.description.toLowerCase().includes(search)
      );
    }
    return sendJson(res, 200, { products: rows.map(formatProduct) });
  }

  // GET /api/products/:id
  const prodMatch = /^\/api\/products\/([^/]+)$/.exec(pathname);
  if (req.method === "GET" && prodMatch) {
    const id = decodeURIComponent(prodMatch[1]);
    const row = db.prepare("SELECT * FROM products WHERE id = ? AND active = 1").get(id);
    if (!row) return sendJson(res, 404, { error: "Product not found." });
    return sendJson(res, 200, { product: formatProduct(row) });
  }

  // GET /api/care-videos
  if (req.method === "GET" && pathname === "/api/care-videos") {
    const rows = db.prepare(
      "SELECT * FROM care_videos WHERE published = 1 ORDER BY sort_order ASC, created_at DESC"
    ).all();
    const videos = rows.map(formatCareVideo);
    return sendJson(res, 200, {
      videos,
      care: videos.filter((v) => v.section === "care"),
      repair: videos.filter((v) => v.section === "repair")
    });
  }

  // GET /api/blog
  if (req.method === "GET" && pathname === "/api/blog") {
    const rows = db.prepare("SELECT * FROM blog_posts WHERE published = 1 ORDER BY created_at DESC").all();
    return sendJson(res, 200, { posts: rows.map(formatBlog) });
  }

  // GET /api/faqs
  if (req.method === "GET" && pathname === "/api/faqs") {
    const rows = db.prepare("SELECT id, question AS q, answer AS a FROM faqs ORDER BY sort_order ASC, id ASC").all();
    return sendJson(res, 200, { faqs: rows });
  }

  // GET /api/track?code=MMC-... or REP-...
  if (req.method === "GET" && pathname === "/api/track") {
    const code = (url.searchParams.get("code") || "").trim().toUpperCase();
    if (!code) {
      return sendJson(res, 400, { error: "Please enter an order code (MMC-...) or repair ticket (REP-...)." });
    }
    const order = db.prepare("SELECT order_code, status, grand_total, items_json, created_at, updated_at FROM orders WHERE UPPER(order_code) = ?").get(code);
    if (order) {
      let items = [];
      try { items = JSON.parse(order.items_json || "[]"); } catch {}
      return sendJson(res, 200, {
        type: "order",
        code: order.order_code,
        status: order.status,
        total: Number(order.grand_total) || 0,
        items: items.map((it) => ({ name: it.name, qty: it.qty })),
        createdAt: order.created_at,
        updatedAt: order.updated_at
      });
    }
    const repair = db.prepare("SELECT ticket_code, status, brand, model, issue, estimated_price, created_at, updated_at FROM repairs WHERE UPPER(ticket_code) = ?").get(code);
    if (repair) {
      return sendJson(res, 200, {
        type: "repair",
        code: repair.ticket_code,
        status: repair.status,
        device: `${repair.brand} ${repair.model}`.trim(),
        issue: repair.issue,
        estimatedPrice: Number(repair.estimated_price) || 0,
        createdAt: repair.created_at,
        updatedAt: repair.updated_at
      });
    }
    return sendJson(res, 404, { error: `No order or repair ticket found for "${code}".` });
  }

  // POST /api/orders
  if (req.method === "POST" && pathname === "/api/orders") {
    if (!writeLimiter(req, res)) return true;
    const body = await readJsonBody(req);
    const customerName = String(body.customerName || "").trim().slice(0, 120);
    const customerPhone = String(body.customerPhone || "").trim().slice(0, 40);
    const deliveryAddress = String(body.deliveryAddress || "").trim().slice(0, 300);
    const rawItems = Array.isArray(body.items) ? body.items : [];

    if (rawItems.length === 0) {
      return sendJson(res, 400, { error: "Order must contain at least one item." });
    }

    // Recompute prices server-side from the database where products exist
    const normalizedItems = [];
    let subtotal = 0;
    const getProd = db.prepare("SELECT id, name, price FROM products WHERE id = ?");
    for (const item of rawItems.slice(0, 50)) {
      const qty = Math.max(1, Math.min(99, Number(item.qty) || 1));
      const dbProd = item.id ? getProd.get(String(item.id)) : null;
      const unitPrice = dbProd ? Number(dbProd.price) : Math.max(0, Number(item.price) || 0);
      const name = dbProd ? dbProd.name : String(item.name || "Item").slice(0, 140);
      subtotal += unitPrice * qty;
      normalizedItems.push({ id: dbProd ? dbProd.id : String(item.id || ""), name, price: unitPrice, qty });
    }

    const couponCode = String(body.couponCode || "").trim().toUpperCase().slice(0, 40);
    const discountAmount = couponCode === "MISHRA2083" ? Math.round(subtotal * 0.1) : 0;
    const shippingAmount = body.shipping === "pickup" ? 0 : (subtotal >= 999 ? 0 : 100);
    const coinsRedeemed = Math.max(0, Math.min(subtotal * 100, Number(body.coinsRedeemed) || 0));
    const coinsDiscount = Math.min(Math.max(0, subtotal - discountAmount + shippingAmount), Math.round((coinsRedeemed / 100) * 100) / 100);
    const grandTotal = Math.max(0, Math.round((subtotal - discountAmount + shippingAmount - coinsDiscount) * 100) / 100);

    const id = "ord_" + crypto.randomUUID();
    const orderCode = "MMC-" + String(Date.now()).slice(-6) + crypto.randomBytes(1).toString("hex").toUpperCase();
    const now = new Date().toISOString();

    db.prepare(`
      INSERT INTO orders (
        id, order_code, user_id, customer_name, customer_phone, delivery_address,
        items_json, subtotal, discount_amount, shipping_amount, coins_redeemed,
        grand_total, coupon_code, status, notes, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending', ?, ?, ?)
    `).run(
      id,
      orderCode,
      req.user ? req.user.id : null,
      customerName || (req.user ? req.user.name : "WhatsApp Customer"),
      customerPhone || "Not specified",
      deliveryAddress || "Not specified",
      JSON.stringify(normalizedItems),
      subtotal,
      discountAmount,
      shippingAmount,
      coinsRedeemed,
      grandTotal,
      couponCode,
      String(body.notes || "").trim().slice(0, 400),
      now,
      now
    );

    return sendJson(res, 201, {
      order: { id, orderCode, grandTotal, status: "pending", createdAt: now }
    });
  }

  // POST /api/repairs
  if (req.method === "POST" && pathname === "/api/repairs") {
    if (!writeLimiter(req, res)) return true;
    const body = await readJsonBody(req);
    const customerName = String(body.customerName || "").trim().slice(0, 120);
    const customerPhone = String(body.customerPhone || "").trim().slice(0, 40);
    const brand = String(body.brand || "").trim().slice(0, 80);
    const model = String(body.model || "").trim().slice(0, 120);
    const issue = String(body.issue || "").trim().slice(0, 240);
    const notes = String(body.notes || "").trim().slice(0, 600);
    const estimatedPrice = Math.max(0, Number(body.estimatedPrice) || 0);

    if (!customerName || !customerPhone || !issue) {
      return sendJson(res, 400, { error: "Name, phone number, and issue description are required." });
    }

    const id = "rep_" + crypto.randomUUID();
    const ticketCode = "REP-" + String(Date.now()).slice(-6) + crypto.randomBytes(1).toString("hex").toUpperCase();
    const now = new Date().toISOString();

    db.prepare(`
      INSERT INTO repairs (
        id, ticket_code, customer_name, customer_phone, brand, model,
        issue, notes, estimated_price, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', ?, ?)
    `).run(id, ticketCode, customerName, customerPhone, brand || "Other", model || "Unspecified", issue, notes, estimatedPrice, now, now);

    return sendJson(res, 201, {
      repair: { id, ticketCode, status: "new", createdAt: now }
    });
  }

  return false;
}

module.exports = { handlePublic };
