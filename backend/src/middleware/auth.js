const config = require("../config");
const { getSessionUser } = require("../db");
const { sendJson, createRateLimiter } = require("../http");

function attachUser(req) {
  const token = req.cookies && req.cookies[config.sessionCookieName];
  req.user = token ? getSessionUser(token) : null;
}

function requireAuth(req, res) {
  if (!req.user) {
    sendJson(res, 401, { error: "Authentication required." });
    return false;
  }
  return true;
}

function requireAdmin(req, res) {
  if (!req.user) {
    sendJson(res, 401, { error: "Admin login required." });
    return false;
  }
  if (req.user.role !== "admin") {
    sendJson(res, 403, { error: "Admin access only." });
    return false;
  }
  return true;
}

const authLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 30,
  message: "Too many authentication attempts. Please try again in a few minutes."
});

const writeLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  max: 60,
  message: "Too many requests. Please slow down and try again."
});

module.exports = {
  attachUser,
  requireAuth,
  requireAdmin,
  authLimiter,
  writeLimiter
};
