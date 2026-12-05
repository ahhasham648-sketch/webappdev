import "dotenv/config";

const env = process.env.NODE_ENV || "development";

// In production (the deployed site) these must come from the host's
// environment settings, never from the development defaults below.
if (env === "production") {
  const missing = ["MONGODB_URI", "JWT_SECRET", "ADMIN_EMAIL", "ADMIN_PASSWORD"].filter(
    (name) => !process.env[name],
  );
  if (missing.length) {
    throw new Error(`Missing environment variables in production: ${missing.join(", ")}`);
  }
}

const config = {
  env,
  port: Number(process.env.PORT) || 5000,
  jwtSecret: process.env.JWT_SECRET || "development-only-secret-change-this",
  mongoUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/Portfolio",
  // The admin account is created ("hardcoded") in MongoDB on server start.
  // Override these in .env (or the host's settings) for your own admin login.
  adminName: process.env.ADMIN_NAME || "Portfolio Admin",
  adminEmail: process.env.ADMIN_EMAIL || "admin@portfolio.com",
  adminPassword: process.env.ADMIN_PASSWORD || "Admin@123",
};

export default config;
