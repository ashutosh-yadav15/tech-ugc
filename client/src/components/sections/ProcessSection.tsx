import { motion, useReducedMotion } from "framer-motion";
import { PROCESS_STEPS } from "../../data/content";
import { SectionEyebrow } from "../ui/SectionEyebrow";

export function ProcessSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="process"
      className="section section-tight"
      aria-labelledby="process-heading"
    >
      <div className="container">
        <motion.div
          className="process-band"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.48, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="process-header">
            <div>
              <SectionEyebrow>05. Process</SectionEyebrow>
              <h2 id="process-heading" className="section-title">
                How it works
              </h2>
            </div>
            <p className="process-subtitle">
              A straightforward four-step workflow — from your first brief to final
              ready-to-post video files.
            </p>
          </div>

          <ol className="process-timeline" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {PROCESS_STEPS.map((step) => (
              <li key={step.number} className="process-step">
                <span className="process-step-num" aria-hidden="true">
                  {step.number}
                </span>
                <div>
                  <h3 className="process-step-title">{step.title}</h3>
                  <p className="process-step-desc">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}
