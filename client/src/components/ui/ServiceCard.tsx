import { ArrowRight, Cpu, Headphones, Monitor, Plane } from "lucide-react";
import type { NicheCategory, ServiceItem } from "../../types";

interface ServiceCardProps {
  service: ServiceItem;
  onSelectCategory: (category: NicheCategory) => void;
}

const SERVICE_ICONS = {
  AI: Cpu,
  SaaS: Monitor,
  Tech: Headphones,
  Travel: Plane,
} as const;

export function ServiceCard({ service, onSelectCategory }: ServiceCardProps) {
  const Icon = SERVICE_ICONS[service.category];

  return (
    <button
      type="button"
      className="service-card"
      onClick={() => onSelectCategory(service.category)}
      aria-label={`${service.title} — filter portfolio by ${service.category}`}
    >
      <div>
        <span className={`service-card-icon service-card-icon--${service.tone}`} aria-hidden="true">
          <Icon size={23} strokeWidth={2} />
        </span>
      </div>

      <div>
        <h3 className="service-card-title">{service.title}</h3>
        <p className="service-card-desc">{service.description}</p>
      </div>

      <div className="service-card-footer">
        <span>See examples</span>
        <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
      </div>
    </button>
  );
}
