import { motion, useReducedMotion } from "framer-motion";
import { ABOUT_CHIPS } from "../../data/content";
import { SITE_CONFIG } from "../../data/siteConfig";
import { SectionEyebrow } from "../ui/SectionEyebrow";
import { StrengthsSection } from "./StrengthsSection";

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();
  const hasPortrait = Boolean(SITE_CONFIG.portraitUrl && SITE_CONFIG.portraitUrl.trim().length > 0);

  return (
    <section
      id="about"
      className="section section-divider"
      aria-labelledby="about-heading"
    >
      <div className="container about-grid">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="about-portrait-frame">
            {hasPortrait ? (
              <img
                src={SITE_CONFIG.portraitUrl}
                alt={SITE_CONFIG.portraitAlt}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "22px",
                }}
              />
            ) : (
              <>
                <div className="about-portrait-circle" aria-label="Portrait placeholder for Ashutosh">
                  <span className="about-portrait-monogram" aria-hidden="true">
                    {SITE_CONFIG.brandMark}
                  </span>
                  <span className="about-portrait-label">Your Photo</span>
                </div>
                <span className="about-portrait-caption">
                  Replace with a real creator portrait
                </span>
              </>
            )}
          </div>
        </motion.div>

        <motion.div
          className="about-copy"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.45,
            delay: shouldReduceMotion ? 0 : 0.08,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <SectionEyebrow>04. About</SectionEyebrow>
          <h2 id="about-heading" className="section-title">
            An engineer who{" "}
            <span className="editorial-italic">explains tech like a friend.</span>
          </h2>

          <p className="about-bio">
            Hi, I&apos;m {SITE_CONFIG.publicName}. I&apos;m an engineering graduate with a
            curiosity for AI, SaaS, technology and travel. I create clear, honest
            short-form videos that help people understand what a product does and why it
            may be useful — in natural Hinglish and English.
          </p>

          <div className="about-chips" aria-label="Creator profile highlights">
            {ABOUT_CHIPS.map((chip) => (
              <span
                key={chip.id}
                className={`identity-chip identity-chip--${chip.tone}`}
              >
                {chip.label}
              </span>
            ))}
          </div>

          <StrengthsSection />
        </motion.div>
      </div>
    </section>
  );
}
