// Vercel serverless function: every /api/* and /auth/* request is rewritten
// here (see vercel.json) and handled by the same Express app used locally.
import app from "../server/express.js";
import { connectDatabase } from "../server/db.js";

export default async function handler(req, res) {
  try {
    await connectDatabase();
  } catch (error) {
    console.error("Database connection failed:", error.message);
    res.statusCode = 503;
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify({ error: "The database is not available. Please try again." }));
    return;
  }
  return app(req, res);
}
