import { motion, useReducedMotion } from "framer-motion";
import { Instagram, Mail, Youtube } from "lucide-react";
import { SITE_CONFIG } from "../../data/siteConfig";
import { ContactForm } from "../forms/ContactForm";
import { SectionEyebrow } from "../ui/SectionEyebrow";

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="section section-tight"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <motion.div
          className="contact-band"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="contact-grid">
            <div>
              <SectionEyebrow>06. Contact</SectionEyebrow>
              <h2 id="contact-heading" className="section-title">
                Let&apos;s create something{" "}
                <span className="editorial-italic">useful</span> together.
              </h2>
              <p className="contact-lead">
                Have a product or campaign in mind? Tell me what you&apos;re building and
                I&apos;ll reply with next steps.
              </p>

              <div className="contact-direct-list">
                <a href={SITE_CONFIG.emailHref} className="contact-direct-card">
                  <span className="contact-direct-icon" aria-hidden="true">
                    <Mail size={19} strokeWidth={2} />
                  </span>
                  <span>
                    <span className="contact-direct-label">Email</span>
                    <span className="contact-direct-value">{SITE_CONFIG.email}</span>
                  </span>
                </a>

                <a
                  href={SITE_CONFIG.social.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-direct-card"
                >
                  <span
                    className="contact-direct-icon"
                    style={{ background: "var(--color-peach)", color: "var(--color-text)" }}
                    aria-hidden="true"
                  >
                    <Instagram size={19} strokeWidth={2} />
                  </span>
                  <span>
                    <span className="contact-direct-label">Instagram</span>
                    <span className="contact-direct-value">
                      {SITE_CONFIG.social.instagram.handle}
                    </span>
                  </span>
                </a>

                <a
                  href={SITE_CONFIG.social.youtube.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-direct-card"
                >
                  <span
                    className="contact-direct-icon"
                    style={{ background: "var(--color-sky)", color: "var(--color-primary)" }}
                    aria-hidden="true"
                  >
                    <Youtube size={20} strokeWidth={2} />
                  </span>
                  <span>
                    <span className="contact-direct-label">YouTube</span>
                    <span className="contact-direct-value">
                      {SITE_CONFIG.social.youtube.handle}
                    </span>
                  </span>
                </a>
              </div>
            </div>

            <ContactForm />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
