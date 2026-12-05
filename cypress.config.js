import { defineConfig } from "cypress";

// End-to-end tests run against the full app (React + Express + MongoDB).
// Start it first (`npm run build && npm start`, or `npm run dev`), then `npm run e2e`.
export default defineConfig({
  e2e: {
    baseUrl: process.env.CYPRESS_BASE_URL || "http://localhost:5000",
    specPattern: "cypress/e2e/**/*.cy.js",
    supportFile: "cypress/support/e2e.js",
    viewportWidth: 1280,
    viewportHeight: 800,
    video: true, // records a video of each spec in cypress/videos
    screenshotOnRunFailure: true,
    defaultCommandTimeout: 8000,
  },
  env: {
    // Same defaults as config/config.js; override with CYPRESS_ADMIN_EMAIL / CYPRESS_ADMIN_PASSWORD.
    adminEmail: process.env.CYPRESS_ADMIN_EMAIL || "admin@portfolio.com",
    adminPassword: process.env.CYPRESS_ADMIN_PASSWORD || "Admin@123",
  },
});
