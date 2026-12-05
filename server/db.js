import mongoose from "mongoose";
import config from "../config/config.js";
import { ensureAdmin, seedContent } from "./seed.js";

// Connects to MongoDB once and creates the admin account and starter content.
// On Vercel every request may run in a fresh or a reused function instance:
// the promise is kept so a warm instance reuses its connection instead of
// reconnecting on every request.
let ready;

export function connectDatabase() {
  if (!ready) {
    ready = (async () => {
      await mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 10000 });
      await ensureAdmin();
      await seedContent();
    })().catch((error) => {
      ready = undefined; // let the next request try again
      throw error;
    });
  }
  return ready;
}
