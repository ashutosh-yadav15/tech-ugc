import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentDir = path.dirname(fileURLToPath(import.meta.url));
// Load server/.env first if present, then root .env without overwriting already-set vars
dotenv.config({ path: path.resolve(currentDir, "../../.env") });
dotenv.config({ path: path.resolve(currentDir, "../../../.env") });

function parseAllowedOrigins(raw: string | undefined): string[] {
  if (!raw || !raw.trim()) {
    return ["http://localhost:5173", "http://127.0.0.1:5173"];
  }
  return raw
    .split(",")
    .map((origin) => origin.trim().replace(/\/$/, ""))
    .filter(Boolean);
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number.parseInt(process.env.PORT ?? "5000", 10) || 5000,
  mongoUri: process.env.MONGODB_URI ?? "mongodb://127.0.0.1:27017/buildbyashu_portfolio",
  allowedOrigins: parseAllowedOrigins(process.env.CLIENT_ORIGIN),
  smtp: {
    host: process.env.SMTP_HOST?.trim() || "",
    port: Number.parseInt(process.env.SMTP_PORT ?? "587", 10) || 587,
    user: process.env.SMTP_USER?.trim() || "",
    pass: process.env.SMTP_PASS?.trim() || "",
    from: process.env.SMTP_FROM?.trim() || "",
    notificationTo: process.env.CONTACT_NOTIFICATION_TO?.trim() || "",
  },
} as const;
