import nodemailer from "nodemailer";
import { env } from "../config/env.js";

interface NotificationPayload {
  id: string;
  name: string;
  email: string;
  company?: string;
  category: string;
  message: string;
}

function isSmtpConfigured(): boolean {
  return Boolean(
    env.smtp.host &&
      env.smtp.user &&
      env.smtp.pass &&
      env.smtp.notificationTo
  );
}

export async function sendContactNotification(
  payload: NotificationPayload
): Promise<boolean> {
  if (!isSmtpConfigured()) {
    return false;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: env.smtp.host,
      port: env.smtp.port,
      secure: env.smtp.port === 465,
      auth: {
        user: env.smtp.user,
        pass: env.smtp.pass,
      },
    });

    const lines = [
      `New portfolio enquiry (${payload.category})`,
      `Reference ID: ${payload.id}`,
      `Name: ${payload.name}`,
      `Email: ${payload.email}`,
      payload.company ? `Brand / Company: ${payload.company}` : null,
      "",
      "Message:",
      payload.message,
    ].filter((line): line is string => line !== null);

    await transporter.sendMail({
      from: env.smtp.from || env.smtp.user,
      to: env.smtp.notificationTo,
      replyTo: payload.email,
      subject: `[Build by Ashu] New ${payload.category} enquiry from ${payload.name}`,
      text: lines.join("\n"),
    });

    return true;
  } catch (error) {
    console.warn("[email] Optional SMTP notification failed.");
    if (env.nodeEnv === "development" && error instanceof Error) {
      console.warn(`[email] Reason: ${error.message}`);
    }
    return false;
  }
}
