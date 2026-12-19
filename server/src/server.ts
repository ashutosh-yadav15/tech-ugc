import mongoose from "mongoose";
import { createApp } from "./app.js";
import { connectDatabase } from "./config/db.js";
import { env } from "./config/env.js";

async function startServer() {
  await connectDatabase();

  const app = createApp();
  const server = app.listen(env.port, () => {
    console.info(`[server] Build by Ashu API listening on http://localhost:${env.port}`);
  });

  const shutdown = async (signal: string) => {
    console.info(`[server] Received ${signal}. Shutting down gracefully...`);
    server.close(async () => {
      await mongoose.disconnect().catch(() => undefined);
      process.exit(0);
    });
  };

  process.on("SIGINT", () => void shutdown("SIGINT"));
  process.on("SIGTERM", () => void shutdown("SIGTERM"));
}

void startServer();
