import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string({ required_error: "Please enter your name." })
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string({ required_error: "Please enter your email address." })
    .trim()
    .toLowerCase()
    .email("Please enter a valid email address.")
    .max(160, "Email must be 160 characters or fewer."),
  company: z
    .string()
    .trim()
    .max(120, "Brand / company name must be 120 characters or fewer.")
    .optional()
    .transform((value) => (value && value.length > 0 ? value : undefined)),
  category: z.enum(["AI", "SaaS", "Tech", "Travel", "Other"], {
    errorMap: () => ({ message: "Please choose a valid project category." }),
  }),
  message: z
    .string({ required_error: "Please share your project details." })
    .trim()
    .min(12, "Please share a few details about your project (at least 12 characters).")
    .max(2000, "Message must be 2000 characters or fewer."),
  // Honeypot field — never persisted to MongoDB
  website: z.string().max(300).optional(),
});

export type ValidatedContactInput = z.infer<typeof contactSchema>;
