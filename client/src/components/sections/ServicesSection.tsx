import { motion, useReducedMotion } from "framer-motion";
import { services } from "../../data/services";
import type { NicheCategory } from "../../types";
import { SectionEyebrow } from "../ui/SectionEyebrow";
import { ServiceCard } from "../ui/ServiceCard";

interface ServicesSectionProps {
  onSelectCategory: (category: NicheCategory) => void;
}

export function ServicesSection({ onSelectCategory }: ServicesSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="services"
      className="section section-tight section-divider"
      aria-labelledby="services-heading"
    >
      <div className="container">
        <div className="services-header">
          <div>
            <SectionEyebrow>02. Services</SectionEyebrow>
            <h2 id="services-heading" className="section-title">
              What I <span className="editorial-italic">make</span>
            </h2>
          </div>
          <p className="section-lead" style={{ marginTop: 0 }}>
            Four focused content lanes built for AI, SaaS, technology and travel brands —
            clear, practical and easy to watch.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.42,
                delay: shouldReduceMotion ? 0 : index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <ServiceCard service={service} onSelectCategory={onSelectCategory} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
