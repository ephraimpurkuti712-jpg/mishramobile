const http = require("node:http");
const path = require("node:path");
const config = require("./config");
const { db } = require("./db");
const { parseCookies, applySecurityHeaders, applyCors, sendJson, serveFileSafe } = require("./http");
const { attachUser } = require("./middleware/auth");
const { handlePublic } = require("./routes/public");
const { handleAuth } = require("./routes/auth");
const { handleAdmin } = require("./routes/admin");
const { seedDatabase } = require("../scripts/seed");

// Auto-seed database cleanly on startup if tables are empty
seedDatabase({ silent: true });

const adminDir = path.join(config.backendDir, "public", "admin");
const ALLOWED_ROOT_FILES = new Set(["/index.html", "/repair-form.html", "/robots.txt"]);
const CLEAN_PAGE_ROUTES = {
  "/track": "track.html",
  "/about": "about.html",
  "/contact": "contact.html",
  "/warranty-policy": "warranty-policy.html",
  "/return-policy": "return-policy.html",
  "/privacy-policy": "privacy-policy.html"
};

function escapeXml(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function buildSitemapXml(req) {
  const host = req.headers.host || `localhost:${config.port}`;
  const proto = req.headers["x-forwarded-proto"] || (config.isProd ? "https" : "http");
  const base = `${proto}://${host}`;
  const staticPaths = ["/", "/track", "/about", "/contact", "/warranty-policy", "/return-policy", "/privacy-policy", "/repair-form.html"];
  const products = db.prepare("SELECT id, updated_at FROM products WHERE active = 1 ORDER BY created_at DESC").all();
  const posts = db.prepare("SELECT id, updated_at FROM blog_posts WHERE published = 1 ORDER BY created_at DESC").all();
  const urls = [
    ...staticPaths.map((p) => `  <url><loc>${escapeXml(base + p)}</loc><changefreq>${p === "/" ? "daily" : "weekly"}</changefreq></url>`),
    ...products.map((p) => `  <url><loc>${escapeXml(`${base}/?product=${encodeURIComponent(p.id)}`)}</loc><lastmod>${escapeXml(String(p.updated_at || "").slice(0, 10))}</lastmod></url>`),
    ...posts.map((b) => `  <url><loc>${escapeXml(`${base}/?blog=${encodeURIComponent(b.id)}`)}</loc><lastmod>${escapeXml(String(b.updated_at || "").slice(0, 10))}</lastmod></url>`)
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    const pathname = url.pathname;
    const isAdminRoute = pathname === "/admin" || pathname.startsWith("/admin/");

    applySecurityHeaders(res, { isAdmin: isAdminRoute });
    if (!applyCors(req, res)) return;

    req.cookies = parseCookies(req.headers.cookie);
    attachUser(req);

    // 1. API Routes
    if (pathname.startsWith("/api/")) {
      if (await handleAuth(req, res, pathname) || res.headersSent) return;
      if (await handlePublic(req, res, pathname, url) || res.headersSent) return;
      if (await handleAdmin(req, res, pathname) || res.headersSent) return;
      return sendJson(res, 404, { error: "API route not found." });
    }

    // 2. /admin Portal (strictly isolated static directory)
    if (pathname === "/admin") {
      res.writeHead(302, { Location: "/admin/" });
      res.end();
      return;
    }
    if (pathname.startsWith("/admin/")) {
      const sub = pathname.slice("/admin/".length) || "index.html";
      if (serveFileSafe(req, res, adminDir, sub, { cacheControl: "no-store" })) return;
      if (serveFileSafe(req, res, adminDir, "index.html", { cacheControl: "no-store" })) return;
      return sendJson(res, 404, { error: "Admin asset not found." });
    }

    // 2.5 Dynamic XML Sitemap (includes all active products, blog posts & static pages)
    if (req.method === "GET" && pathname === "/sitemap.xml") {
      const xml = buildSitemapXml(req);
      res.writeHead(200, { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "no-cache" });
      res.end(xml);
      return;
    }

    // 3. Explicit public storefront files & assets only (never exposes backend/, .env, data/, or src/)
    if (CLEAN_PAGE_ROUTES[pathname]) {
      if (serveFileSafe(req, res, config.rootDir, CLEAN_PAGE_ROUTES[pathname], { cacheControl: "no-cache" })) return;
    }
    if (pathname === "/" || ALLOWED_ROOT_FILES.has(pathname)) {
      const file = pathname === "/" ? "index.html" : pathname.slice(1);
      if (serveFileSafe(req, res, config.rootDir, file, { cacheControl: "no-cache" })) return;
    }
    if (pathname.startsWith("/assets/")) {
      const rel = pathname.slice("/assets/".length);
      if (serveFileSafe(req, res, path.join(config.rootDir, "assets"), rel, { cacheControl: "public, max-age=3600" })) {
        return;
      }
    }

    return sendJson(res, 404, { error: "Not found." });
  } catch (err) {
    const status = err && err.status ? err.status : 500;
    const message = status >= 500 ? "Internal server error." : err.message;
    if (status >= 500) console.error("[server]", err);
    if (!res.headersSent) {
      sendJson(res, status, { error: message });
    }
  }
});

server.listen(config.port, "127.0.0.1", () => {
  console.log(`Mishra Mobile Care backend running:`);
  console.log(`  Storefront:   http://localhost:${config.port}/`);
  console.log(`  Admin Portal: http://localhost:${config.port}/admin`);
  console.log(`  Health API:   http://localhost:${config.port}/api/health`);
  console.log(`  Database:     ${config.dbPath}`);
});
