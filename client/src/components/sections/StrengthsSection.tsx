import { Code2, MessageCircle, Sparkles, Video } from "lucide-react";
import { STRENGTHS } from "../../data/content";

const STRENGTH_ICONS = {
  technical: Code2,
  hinglish: MessageCircle,
  formats: Video,
  details: Sparkles,
} as const;

export function StrengthsSection() {
  return (
    <div className="strengths-block" aria-labelledby="strengths-heading">
      <h3 id="strengths-heading" className="strengths-heading">
        Why work with me
      </h3>
      <div className="strengths-grid">
        {STRENGTHS.map((item) => {
          const Icon = STRENGTH_ICONS[item.id as keyof typeof STRENGTH_ICONS] ?? Sparkles;
          return (
            <div key={item.id} className="strength-card">
              <span className="strength-icon" aria-hidden="true">
                <Icon size={18} strokeWidth={2} />
              </span>
              <div>
                <h4 className="strength-title">{item.title}</h4>
                <p className="strength-desc">{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
