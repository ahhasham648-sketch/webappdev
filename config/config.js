import "dotenv/config";

const env = process.env.NODE_ENV || "development";

if (env === "production" && !process.env.JWT_SECRET) {
  throw new Error("JWT_SECRET must be set in production.");
}

const config = {
  env,
  port: Number(process.env.PORT) || 5000,
  jwtSecret: process.env.JWT_SECRET || "development-only-secret-change-this",
  mongoUri: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/Portfolio",
  // The admin account is created ("hardcoded") in MongoDB on server start.
  // Override these in .env if you want different admin credentials.
  adminName: process.env.ADMIN_NAME || "Portfolio Admin",
  adminEmail: process.env.ADMIN_EMAIL || "admin@portfolio.com",
  adminPassword: process.env.ADMIN_PASSWORD || "Admin@123",
};

export default config;
