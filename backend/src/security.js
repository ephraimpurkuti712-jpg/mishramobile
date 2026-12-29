const crypto = require("node:crypto");
const config = require("./config");

const SCRYPT_PARAMS = { N: 16384, r: 8, p: 1, keyLen: 64 };

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, SCRYPT_PARAMS.keyLen, {
    N: SCRYPT_PARAMS.N,
    r: SCRYPT_PARAMS.r,
    p: SCRYPT_PARAMS.p
  }).toString("hex");
  return `scrypt$${SCRYPT_PARAMS.N}$${SCRYPT_PARAMS.r}$${SCRYPT_PARAMS.p}$${salt}$${hash}`;
}

function verifyPassword(password, stored) {
  if (!password || !stored || typeof stored !== "string") return false;
  const parts = stored.split("$");
  if (parts.length !== 6 || parts[0] !== "scrypt") return false;
  const [, nStr, rStr, pStr, salt, expectedHex] = parts;
  const derived = crypto.scryptSync(password, salt, expectedHex.length / 2, {
    N: Number(nStr),
    r: Number(rStr),
    p: Number(pStr)
  });
  const expected = Buffer.from(expectedHex, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function generateSessionToken() {
  return crypto.randomBytes(32).toString("base64url");
}

function hashSessionToken(token) {
  return crypto
    .createHmac("sha256", config.sessionSecret)
    .update(String(token))
    .digest("hex");
}

function getCookieOptions(maxAgeMs = config.sessionTtlMs) {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: config.isProd,
    path: "/",
    maxAge: maxAgeMs
  };
}

function sanitizeUser(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    role: row.role,
    provider: row.provider,
    avatar: row.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(row.name || "U")}&background=003376&color=fff&bold=true`,
    coins: Number(row.coins) || 0,
    joined: row.created_at
      ? new Date(row.created_at).toLocaleDateString("en-US", { month: "short", year: "numeric" })
      : ""
  };
}

function safeJsonParse(raw, fallback) {
  try {
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

function extractGoogleDriveId(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return "";
  const trimmed = rawUrl.trim();
  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return "";
  }
  const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
  if (host !== "drive.google.com" && host !== "drive.usercontent.google.com" && host !== "docs.google.com") {
    return "";
  }
  const fileMatch = /\/file\/d\/([A-Za-z0-9_-]{10,})/.exec(parsed.pathname);
  if (fileMatch) return fileMatch[1];
  const dMatch = /\/d\/([A-Za-z0-9_-]{10,})/.exec(parsed.pathname);
  if (dMatch) return dMatch[1];
  const idParam = parsed.searchParams.get("id");
  if (idParam && /^[A-Za-z0-9_-]{10,}$/.test(idParam)) return idParam;
  return "";
}

function normalizeImageUrl(url) {
  if (!url || typeof url !== "string") return "";
  const trimmed = url.trim();
  const driveId = extractGoogleDriveId(trimmed);
  if (driveId) {
    return `https://drive.google.com/thumbnail?id=${driveId}&sz=w1000`;
  }
  return trimmed;
}

function isSafeImagePath(url) {
  if (!url || typeof url !== "string") return false;
  const trimmed = url.trim();
  if (/^(assets\/|\.\/assets\/|\/assets\/)/.test(trimmed)) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function isSafeVideoPath(url) {
  return isSafeImagePath(url);
}

function extractYouTubeId(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return "";
  const trimmed = rawUrl.trim();
  if (/^[A-Za-z0-9_-]{11}$/.test(trimmed)) return trimmed;
  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return "";
  }
  const host = parsed.hostname.toLowerCase().replace(/^www\./, "");
  let id = "";
  if (host === "youtu.be") {
    id = parsed.pathname.split("/").filter(Boolean)[0] || "";
  } else if (
    host === "youtube.com" ||
    host === "m.youtube.com" ||
    host === "music.youtube.com" ||
    host === "youtube-nocookie.com"
  ) {
    const parts = parsed.pathname.split("/").filter(Boolean);
    if (parsed.pathname === "/watch") {
      id = parsed.searchParams.get("v") || "";
    } else if (parts[0] === "embed" || parts[0] === "shorts" || parts[0] === "live" || parts[0] === "v") {
      id = parts[1] || "";
    }
  }
  return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : "";
}

function isValidEmail(email) {
  return typeof email === "string" && email.length <= 160 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

module.exports = {
  hashPassword,
  verifyPassword,
  generateSessionToken,
  hashSessionToken,
  getCookieOptions,
  sanitizeUser,
  safeJsonParse,
  extractGoogleDriveId,
  normalizeImageUrl,
  isSafeImagePath,
  isSafeVideoPath,
  extractYouTubeId,
  isValidEmail
};
