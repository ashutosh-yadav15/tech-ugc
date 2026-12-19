import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Check } from "lucide-react";
import { useRef, type PointerEvent } from "react";
import { HERO_TRUST_ITEMS } from "../../data/content";
import { SITE_CONFIG } from "../../data/siteConfig";
import { PrimaryButton } from "../ui/PrimaryButton";
import { FloatingNicheChips, MobileNicheChips } from "./FloatingNicheChips";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const visualWrapRef = useRef<HTMLDivElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 160, damping: 20, mass: 0.45 });
  const smoothY = useSpring(rawY, { stiffness: 160, damping: 20, mass: 0.45 });

  const rotateY = useTransform(smoothX, [-1, 1], [-5.5, 5.5]);
  const rotateX = useTransform(smoothY, [-1, 1], [4.5, -4.5]);
  const imgX = useTransform(smoothX, [-1, 1], [-8, 8]);
  const imgY = useTransform(smoothY, [-1, 1], [-6, 6]);
  const loopRotate = useTransform(smoothX, [-1, 1], [-4, 4]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || event.pointerType !== "mouse" || !visualWrapRef.current) return;
    const rect = visualWrapRef.current.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    rawX.set(Math.max(-1, Math.min(1, nx)));
    rawY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const fadeUp = (delay = 0) => ({
    initial: shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: shouldReduceMotion ? 0 : 0.48, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <section id="top" className="hero-section" aria-labelledby="hero-heading">
      <div className="hero-bg-wash" aria-hidden="true" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <motion.div className="hero-eyebrow-pill" {...fadeUp(0)}>
            <span className="hero-eyebrow-dot" aria-hidden="true" />
            <span>
              {SITE_CONFIG.positioning} · {SITE_CONFIG.location}
            </span>
          </motion.div>

          <motion.h1 id="hero-heading" className="hero-title hero-title-interactive" {...fadeUp(0.06)}>
            <span className="hero-title-line">{SITE_CONFIG.heroHeadlineTop}</span>
            <br />
            <span className="editorial-italic hero-title-italic">
              {SITE_CONFIG.heroHeadlineItalic}
            </span>
          </motion.h1>

          <motion.p className="hero-description hero-description-interactive" {...fadeUp(0.12)}>
            {SITE_CONFIG.heroSupportingLine}
          </motion.p>

          <motion.div className="hero-actions" {...fadeUp(0.18)}>
            <PrimaryButton href="#work" variant="primary" withArrow>
              View selected work
            </PrimaryButton>
            <PrimaryButton href="#contact" variant="secondary" withArrow>
              Let&apos;s talk
            </PrimaryButton>
          </motion.div>

          <motion.div className="hero-trust-strip" {...fadeUp(0.24)}>
            {HERO_TRUST_ITEMS.map((item) => (
              <span key={item.id} className="hero-trust-item">
                <Check size={15} strokeWidth={2.5} aria-hidden="true" />
                <span>{item.label}</span>
              </span>
            ))}
          </motion.div>

          <MobileNicheChips />
        </div>

        <motion.div
          ref={visualWrapRef}
          className="hero-visual-wrap"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.56, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Decorative editorial loop line */}
          <motion.svg
            className="hero-loop-decor"
            viewBox="0 0 600 480"
            fill="none"
            aria-hidden="true"
            style={shouldReduceMotion ? undefined : { rotate: loopRotate }}
          >
            <path
              d="M36 392 C110 470, 290 468, 438 386 C560 318, 594 176, 514 82 C448 4, 298 18, 224 88"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </motion.svg>

          <motion.div
            className="hero-photo-frame"
            style={
              shouldReduceMotion
                ? undefined
                : {
                    rotateX,
                    rotateY,
                    transformPerspective: 1000,
                  }
            }
          >
            <motion.img
              src={SITE_CONFIG.heroImageUrl}
              alt={SITE_CONFIG.heroImageAlt}
              className="hero-photo"
              width={800}
              height={600}
              decoding="async"
              style={shouldReduceMotion ? undefined : { x: imgX, y: imgY, scale: 1.05 }}
            />
            <span className="hero-photo-caption">Creator workspace visual</span>
          </motion.div>

          <FloatingNicheChips parallaxX={smoothX} parallaxY={smoothY} />
        </motion.div>
      </div>
    </section>
  );
}
