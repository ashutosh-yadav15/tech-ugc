import mongoose from "mongoose";
import { env } from "./env.js";

export async function connectDatabase(): Promise<boolean> {
  try {
    await mongoose.connect(env.mongoUri, {
      serverSelectionTimeoutMS: 5000,
    });
    console.info("[db] Connected to MongoDB.");
    return true;
  } catch (error) {
    console.warn(
      "[db] Could not connect to MongoDB at startup. Health endpoint remains up; contact submissions will retry or return a safe error until MongoDB is reachable."
    );
    if (env.nodeEnv === "development" && error instanceof Error) {
      console.warn(`[db] Reason: ${error.message}`);
    }
    return false;
  }
}

export function isDatabaseConnected(): boolean {
  return mongoose.connection.readyState === 1;
}
