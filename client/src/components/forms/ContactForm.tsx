import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { CONTACT_CATEGORIES } from "../../data/content";
import { SITE_CONFIG } from "../../data/siteConfig";
import { submitContactEnquiry } from "../../lib/api";
import type { ContactPayload } from "../../types";

const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid work email address.")
    .max(160, "Email must be 160 characters or fewer."),
  company: z
    .string()
    .trim()
    .max(120, "Brand / company name must be 120 characters or fewer.")
    .optional(),
  category: z.enum(["AI", "SaaS", "Tech", "Travel", "Other"]),
  message: z
    .string()
    .trim()
    .min(12, "Please share a few details about your project (at least 12 characters).")
    .max(2000, "Message must be 2000 characters or fewer."),
  website: z.string().optional(), // honeypot
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export function ContactForm() {
  const [submitState, setSubmitState] = useState<{
    status: "idle" | "submitting" | "success" | "error";
    message: string;
  }>({ status: "idle", message: "" });

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      category: "AI",
      message: "",
      website: "",
    },
  });

  const isBusy = isSubmitting || submitState.status === "submitting";

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitState({ status: "submitting", message: "" });

    try {
      const payload: ContactPayload = {
        name: values.name,
        email: values.email,
        company: values.company || undefined,
        category: values.category,
        message: values.message,
        website: values.website || "",
      };

      const result = await submitContactEnquiry(payload);

      if (!result.ok) {
        if (result.errors && result.errors.length > 0) {
          result.errors.forEach((err) => {
            if (
              err.field === "name" ||
              err.field === "email" ||
              err.field === "company" ||
              err.field === "category" ||
              err.field === "message"
            ) {
              setError(err.field, { message: err.message });
            }
          });
        }
        setSubmitState({
          status: "error",
          message: result.message,
        });
        return;
      }

      setSubmitState({
        status: "success",
        message:
          result.message ||
          "Thanks for reaching out! Your brief has been saved and Ashutosh will reply soon.",
      });
      reset();
    } catch {
      setSubmitState({
        status: "error",
        message: `Could not reach the server right now. You can email Ashutosh directly at ${SITE_CONFIG.email}.`,
      });
    }
  };

  return (
    <div className="contact-form-card">
      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        {/* Honeypot field — visually hidden, ignored by real visitors */}
        <div className="form-honeypot" aria-hidden="true">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            id="contact-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register("website")}
          />
        </div>

        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="contact-name" className="form-label">
              Your name *
            </label>
            <input
              id="contact-name"
              type="text"
              autoComplete="name"
              placeholder="e.g. Ashutosh Yadav"
              className="form-input"
              aria-invalid={errors.name ? "true" : "false"}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              {...register("name")}
            />
            {errors.name && (
              <p id="contact-name-error" role="alert" className="form-error">
                {errors.name.message}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="contact-email" className="form-label">
              Work email *
            </label>
            <input
              id="contact-email"
              type="email"
              autoComplete="email"
              placeholder="you@company.com"
              className="form-input"
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              {...register("email")}
            />
            {errors.email && (
              <p id="contact-email-error" role="alert" className="form-error">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="contact-company" className="form-label">
              Brand / company <span className="form-optional">(optional)</span>
            </label>
            <input
              id="contact-company"
              type="text"
              autoComplete="organization"
              placeholder="Your brand or product"
              className="form-input"
              aria-invalid={errors.company ? "true" : "false"}
              aria-describedby={errors.company ? "contact-company-error" : undefined}
              {...register("company")}
            />
            {errors.company && (
              <p id="contact-company-error" role="alert" className="form-error">
                {errors.company.message}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="contact-category" className="form-label">
              Project category *
            </label>
            <select
              id="contact-category"
              className="form-select"
              aria-invalid={errors.category ? "true" : "false"}
              {...register("category")}
            >
              {CONTACT_CATEGORIES.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field form-field--full">
            <label htmlFor="contact-message" className="form-label">
              Project details *
            </label>
            <textarea
              id="contact-message"
              placeholder="Tell me about your product, goal, video format (face / voiceover / screen demo) and ideal timeline..."
              className="form-textarea"
              aria-invalid={errors.message ? "true" : "false"}
              aria-describedby={errors.message ? "contact-message-error" : undefined}
              {...register("message")}
            />
            {errors.message && (
              <p id="contact-message-error" role="alert" className="form-error">
                {errors.message.message}
              </p>
            )}
          </div>
        </div>

        <div className="form-submit-row">
          <p className="form-helper-note">Saved securely via API · Reply via email</p>
          <button type="submit" className="btn btn-primary" disabled={isBusy}>
            {isBusy ? (
              <>
                <Loader2 size={16} className="icon-spin" aria-hidden="true" />
                <span>Sending...</span>
              </>
            ) : (
              <>
                <span>Send enquiry</span>
                <Send size={15} strokeWidth={2.2} aria-hidden="true" />
              </>
            )}
          </button>
        </div>

        <div aria-live="polite">
          {submitState.status === "success" && (
            <div className="form-status-banner form-status-banner--success" role="status">
              <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <span>{submitState.message}</span>
            </div>
          )}

          {submitState.status === "error" && (
            <div className="form-status-banner form-status-banner--error" role="alert">
              <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <span>
                {submitState.message}{" "}
                <a
                  href={SITE_CONFIG.emailHref}
                  style={{ fontWeight: 700, textDecoration: "underline" }}
                >
                  Email directly
                </a>
                .
              </span>
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
