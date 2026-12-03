import config from "./config/config.js";
import app from "./server/express.js";
import mongoose from "mongoose";
import { ensureAdmin, seedContent } from "./server/seed.js";

app.get("/", (req, res) => {
  res.json({ message: "Portfolio API is running." });
});

try {
  await mongoose.connect(config.mongoUri);
  console.log("Connected to the Portfolio database.");
  await ensureAdmin();
  await seedContent();
  app.listen(config.port, () => {
    console.info("Server started on port %s.", config.port);
  });
} catch (error) {
  console.error("Unable to start the server:", error.message);
  process.exitCode = 1;
}
