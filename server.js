// Local / traditional server: `npm start` (production) or `npm run dev`.
// On Vercel the app runs as a serverless function instead (see api/index.js).
import config from "./config/config.js";
import app from "./server/express.js";
import { connectDatabase } from "./server/db.js";

// The database can take a few seconds to accept connections (a CI container
// starting up, or MongoDB Atlas waking up), so retry before giving up.
async function connectWithRetry(attempts = 5, delayMs = 3000) {
  for (let attempt = 1; ; attempt++) {
    try {
      await connectDatabase();
      return;
    } catch (error) {
      if (attempt >= attempts) throw error;
      console.warn(
        "Database not ready (attempt %d of %d): %s. Retrying…",
        attempt,
        attempts,
        error.message,
      );
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
}

try {
  await connectWithRetry();
  console.log("Connected to the Portfolio database.");
  app.listen(config.port, () => {
    console.info("Server started on port %s.", config.port);
  });
} catch (error) {
  console.error("Unable to start the server:", error.message);
  process.exitCode = 1;
}
