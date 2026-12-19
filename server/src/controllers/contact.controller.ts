import type { Request, Response } from "express";
import { isDatabaseConnected } from "../config/db.js";
import { ContactEnquiry } from "../models/ContactEnquiry.js";
import { contactSchema } from "../schemas/contact.schema.js";
import { sendContactNotification } from "../services/email.service.js";

export async function createContactEnquiry(
  req: Request,
  res: Response
): Promise<void> {
  const parsed = contactSchema.safeParse(req.body);

  if (!parsed.success) {
    const errors = parsed.error.issues.map((issue) => ({
      field: String(issue.path[0] ?? "form"),
      message: issue.message,
    }));

    res.status(400).json({
      ok: false,
      message: "Please check the highlighted fields and try again.",
      errors,
    });
    return;
  }

  const { name, email, company, category, message, website } = parsed.data;

  // Honeypot spam protection: silently acknowledge without persisting or notifying
  if (website && website.trim().length > 0) {
    res.status(200).json({
      ok: true,
      message: "Thanks for reaching out! Your message has been received.",
    });
    return;
  }

  if (!isDatabaseConnected()) {
    res.status(503).json({
      ok: false,
      message:
        "The enquiry database is temporarily unavailable. Please email Ashutosh directly at talk.to.asy@gmail.com.",
    });
    return;
  }

  try {
    const saved = await ContactEnquiry.create({
      name,
      email,
      company,
      category,
      message,
      status: "new",
    });

    const id = String(saved._id);
    const emailNotified = await sendContactNotification({
      id,
      name,
      email,
      company,
      category,
      message,
    });

    res.status(201).json({
      ok: true,
      id,
      emailNotified,
      message:
        "Thanks for reaching out! Your enquiry has been saved and Ashutosh will reply soon.",
    });
  } catch (error) {
    console.error(
      "[contact] Failed to persist enquiry:",
      error instanceof Error ? error.message : "unknown error"
    );
    res.status(500).json({
      ok: false,
      message:
        "Could not save your enquiry right now. Please try again shortly or email talk.to.asy@gmail.com.",
    });
  }
}
