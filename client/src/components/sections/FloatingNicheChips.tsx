import { motion, useReducedMotion, type MotionValue, useTransform } from "framer-motion";
import { Cloud, Cpu, Headphones, Plane } from "lucide-react";

const CHIPS = [
  { id: "ai", label: "AI Tools", icon: Cpu, modifier: "ai", mobileTone: "lilac", delay: 0, depth: 22 },
  { id: "saas", label: "SaaS", icon: Cloud, modifier: "saas", mobileTone: "peach", delay: 0.6, depth: -26 },
  { id: "tech", label: "Tech", icon: Headphones, modifier: "tech", mobileTone: "sage", delay: 1.2, depth: 18 },
  { id: "travel", label: "Travel", icon: Plane, modifier: "travel", mobileTone: "sky", delay: 1.8, depth: -20 },
] as const;

interface FloatingNicheChipsProps {
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
}

interface SingleChipProps {
  chip: (typeof CHIPS)[number];
  parallaxX: MotionValue<number>;
  parallaxY: MotionValue<number>;
  shouldReduceMotion: boolean | null;
}

function FloatingChipItem({
  chip,
  parallaxX,
  parallaxY,
  shouldReduceMotion,
}: SingleChipProps) {
  const Icon = chip.icon;
  const x = useTransform(parallaxX, [-1, 1], [-chip.depth, chip.depth]);
  const y = useTransform(parallaxY, [-1, 1], [-chip.depth * 0.72, chip.depth * 0.72]);

  return (
    <motion.div
      className={`floating-chip-parallax floating-chip--${chip.modifier}`}
      style={shouldReduceMotion ? undefined : { x, y }}
    >
      <motion.div
        className={`floating-chip floating-chip-inner--${chip.modifier}`}
        initial={{ opacity: 0, scale: 0.92 }}
        animate={
          shouldReduceMotion
            ? { opacity: 1, scale: 1 }
            : {
                opacity: 1,
                scale: 1,
                y: [0, -7, 0],
              }
        }
        whileHover={shouldReduceMotion ? undefined : { scale: 1.07, y: -4 }}
        transition={
          shouldReduceMotion
            ? { duration: 0.3 }
            : {
                opacity: { duration: 0.45, delay: 0.25 + chip.delay * 0.08 },
                scale: { type: "spring", stiffness: 320, damping: 20 },
                y: {
                  duration: 6.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: chip.delay,
                },
              }
        }
      >
        <span className="floating-chip-icon" aria-hidden="true">
          <Icon size={14} strokeWidth={2.2} />
        </span>
        <span>{chip.label}</span>
      </motion.div>
    </motion.div>
  );
}

export function FloatingNicheChips({ parallaxX, parallaxY }: FloatingNicheChipsProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      {CHIPS.map((chip) => (
        <FloatingChipItem
          key={chip.id}
          chip={chip}
          parallaxX={parallaxX}
          parallaxY={parallaxY}
          shouldReduceMotion={shouldReduceMotion}
        />
      ))}
    </>
  );
}

export function MobileNicheChips() {
  return (
    <div className="hero-mobile-chips" aria-label="Content niches">
      {CHIPS.map((chip) => {
        const Icon = chip.icon;
        return (
          <span
            key={chip.id}
            className={`niche-pill-static niche-pill-static--${chip.mobileTone}`}
          >
            <Icon size={13} strokeWidth={2.2} aria-hidden="true" />
            <span>{chip.label}</span>
          </span>
        );
      })}
    </div>
  );
}
