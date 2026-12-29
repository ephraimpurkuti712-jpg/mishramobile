const fs = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const backendDir = path.resolve(__dirname, "..");
const rootDir = path.resolve(backendDir, "..");

// Lightweight built-in .env loader (avoids node_modules issues on cloud-synced drives)
function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim().replace(/^\uFEFF/, "");
    let value = line.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (key && process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

loadEnvFile(path.join(backendDir, ".env"));

const isProd = process.env.NODE_ENV === "production";
const sessionSecret = process.env.SESSION_SECRET || (isProd ? "" : crypto.randomBytes(32).toString("hex"));

if (!sessionSecret) {
  throw new Error("SESSION_SECRET must be set in backend/.env for production.");
}

module.exports = {
  isProd,
  port: Number(process.env.PORT) || 4000,
  corsOrigins: (process.env.CORS_ORIGINS || "http://localhost:4000,http://127.0.0.1:4000")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
  sessionSecret,
  sessionCookieName: "mishra_session",
  sessionTtlMs: 7 * 24 * 60 * 60 * 1000, // 7 days
  googleClientId: (process.env.GOOGLE_CLIENT_ID || "").trim(),
  adminName: (process.env.ADMIN_NAME || "Mishra Admin").trim(),
  adminEmail: (process.env.ADMIN_EMAIL || "admin@mishramobile.local").trim().toLowerCase(),
  adminPassword: process.env.ADMIN_PASSWORD || "",
  dbPath: path.resolve(backendDir, process.env.DB_PATH || "data/mishra.sqlite"),
  rootDir,
  backendDir
};
