import express from "express";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import cookieParser from "cookie-parser";
import compress from "compression";
import cors from "cors";
import helmet from "helmet";
import userRoutes from "./routes/user.routes.js";
import authRoutes from "./routes/auth.routes.js";
import contactRoutes from "./routes/contact.routes.js";
import projectRoutes from "./routes/project.routes.js";
import qualificationRoutes from "./routes/qualification.routes.js";

const app = express();

// Render (and most cloud hosts) put the app behind a proxy; needed for secure cookies.
app.set("trust proxy", 1);
app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(compress());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Portfolio API is running." });
});
app.use(userRoutes);
app.use(authRoutes);
app.use(contactRoutes);
app.use(projectRoutes);
app.use(qualificationRoutes);

// Unknown API routes return JSON instead of the React page.
app.use(["/api", "/auth"], (req, res) => {
  res.status(404).json({ error: "Not found." });
});

// In production the built React app (client/dist) is served by this same server.
const clientDist = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../client/dist",
);
if (fs.existsSync(path.join(clientDist, "index.html"))) {
  // Vite gives built files a content hash, so they can be cached for a year.
  app.use(
    "/assets",
    express.static(path.join(clientDist, "assets"), { immutable: true, maxAge: "1y" }),
  );
  app.use(
    "/images",
    express.static(path.join(clientDist, "images"), { maxAge: "30d" }),
  );
  app.use(express.static(clientDist, { maxAge: "1h", index: false }));
  // Any other page (e.g. /project, /signin) is handled by React Router.
  app.get("/{*splat}", (req, res) => {
    res.set("Cache-Control", "no-cache");
    res.sendFile(path.join(clientDist, "index.html"));
  });
}

app.use((err, req, res, next) => {
  if (err.name === "UnauthorizedError") {
    return res.status(401).json({ error: "Invalid or missing authentication token." });
  }
  console.error(err);
  return res.status(err.status || 500).json({
    error: err.status ? err.message : "Internal server error.",
  });
});

export default app;
