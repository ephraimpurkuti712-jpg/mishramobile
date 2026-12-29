const crypto = require("node:crypto");
const config = require("../config");
const { db, createSession, deleteSession } = require("../db");
const { hashPassword, verifyPassword, getCookieOptions, sanitizeUser, isValidEmail } = require("../security");
const { sendJson, readJsonBody, serializeCookie } = require("../http");
const { authLimiter } = require("../middleware/auth");

async function handleAuth(req, res, pathname) {
  // GET /api/auth/me
  if (req.method === "GET" && pathname === "/api/auth/me") {
    return sendJson(res, 200, { user: sanitizeUser(req.user) });
  }

  // POST /api/auth/register
  if (req.method === "POST" && pathname === "/api/auth/register") {
    if (!authLimiter(req, res)) return true;
    const body = await readJsonBody(req);
    const name = String(body.name || "").trim().slice(0, 100);
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!name) return sendJson(res, 400, { error: "Please enter your full name." });
    if (!isValidEmail(email)) return sendJson(res, 400, { error: "Please enter a valid email address." });
    if (password.length < 6 || password.length > 128) {
      return sendJson(res, 400, { error: "Password must be between 6 and 128 characters." });
    }

    const exists = db.prepare("SELECT id FROM users WHERE email = ?").get(email);
    if (exists) {
      return sendJson(res, 409, { error: "An account with this email already exists. Please log in." });
    }

    const id = "usr_" + crypto.randomUUID();
    const now = new Date().toISOString();
    const avatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=003376&color=fff&bold=true`;

    db.prepare(`
      INSERT INTO users (id, name, email, password_hash, role, provider, avatar, coins, created_at)
      VALUES (?, ?, ?, ?, 'customer', 'email', ?, 0, ?)
    `).run(id, name, email, hashPassword(password), avatar, now);

    const token = createSession(id);
    res.setHeader("Set-Cookie", serializeCookie(config.sessionCookieName, token, getCookieOptions()));
    const userRow = db.prepare("SELECT * FROM users WHERE id = ?").get(id);
    return sendJson(res, 201, { user: sanitizeUser(userRow) });
  }

  // POST /api/auth/login
  if (req.method === "POST" && pathname === "/api/auth/login") {
    if (!authLimiter(req, res)) return true;
    const body = await readJsonBody(req);
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!isValidEmail(email) || !password) {
      return sendJson(res, 400, { error: "Please enter a valid email and password." });
    }

    const row = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
    if (!row || !row.password_hash || !verifyPassword(password, row.password_hash)) {
      return sendJson(res, 401, { error: "Invalid email or password." });
    }

    const token = createSession(row.id);
    res.setHeader("Set-Cookie", serializeCookie(config.sessionCookieName, token, getCookieOptions()));
    return sendJson(res, 200, { user: sanitizeUser(row) });
  }

  // POST /api/auth/google (verifies access token server-side against Google endpoints)
  if (req.method === "POST" && pathname === "/api/auth/google") {
    if (!authLimiter(req, res)) return true;
    if (!config.googleClientId) {
      return sendJson(res, 503, { error: "Google OAuth is not configured on the server yet (set GOOGLE_CLIENT_ID in backend/.env)." });
    }
    const body = await readJsonBody(req);
    const accessToken = String(body.accessToken || "").trim();
    if (!accessToken) {
      return sendJson(res, 400, { error: "Missing Google access token." });
    }

    try {
      // Verify token audience matches our configured OAuth Client ID
      const tokenInfoRes = await fetch(
        `https://oauth2.googleapis.com/tokeninfo?access_token=${encodeURIComponent(accessToken)}`
      );
      if (!tokenInfoRes.ok) {
        return sendJson(res, 401, { error: "Invalid or expired Google token." });
      }
      const tokenInfo = await tokenInfoRes.json();
      if (tokenInfo.aud !== config.googleClientId && tokenInfo.azp !== config.googleClientId) {
        return sendJson(res, 401, { error: "Google token does not belong to this application." });
      }

      const infoRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
        headers: { Authorization: `Bearer ${accessToken}` }
      });
      if (!infoRes.ok) {
        return sendJson(res, 401, { error: "Could not verify Google account profile." });
      }
      const info = await infoRes.json();
      if (!info.email || info.email_verified !== true) {
        return sendJson(res, 401, { error: "Google account email is not verified." });
      }

      const email = String(info.email).toLowerCase();
      let row = db.prepare("SELECT * FROM users WHERE google_sub = ? OR email = ?").get(String(info.sub), email);
      if (!row) {
        const id = "usr_" + crypto.randomUUID();
        const now = new Date().toISOString();
        db.prepare(`
          INSERT INTO users (id, name, email, role, provider, google_sub, avatar, coins, created_at)
          VALUES (?, ?, ?, 'customer', 'google', ?, ?, 0, ?)
        `).run(id, info.name || email, email, String(info.sub), info.picture || "", now);
        row = db.prepare("SELECT * FROM users WHERE id = ?").get(id);
      } else if (!row.google_sub) {
        db.prepare("UPDATE users SET google_sub = ?, avatar = COALESCE(NULLIF(?, ''), avatar) WHERE id = ?")
          .run(String(info.sub), info.picture || "", row.id);
        row = db.prepare("SELECT * FROM users WHERE id = ?").get(row.id);
      }

      const token = createSession(row.id);
      res.setHeader("Set-Cookie", serializeCookie(config.sessionCookieName, token, getCookieOptions()));
      return sendJson(res, 200, { user: sanitizeUser(row) });
    } catch {
      return sendJson(res, 502, { error: "Unable to verify Google account right now." });
    }
  }

  // POST /api/auth/logout
  if (req.method === "POST" && pathname === "/api/auth/logout") {
    const token = req.cookies && req.cookies[config.sessionCookieName];
    if (token) deleteSession(token);
    res.setHeader("Set-Cookie", serializeCookie(config.sessionCookieName, "", getCookieOptions(0)));
    return sendJson(res, 200, { ok: true });
  }

  return false;
}

module.exports = { handleAuth };
