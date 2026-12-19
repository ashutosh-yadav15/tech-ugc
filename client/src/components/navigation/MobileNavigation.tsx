import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { NAV_ITEMS, SITE_CONFIG } from "../../data/siteConfig";
import type { Theme } from "../../types";
import { PrimaryButton } from "../ui/PrimaryButton";
import { SocialLinks } from "../ui/SocialLinks";
import { ThemeToggle } from "../ui/ThemeToggle";

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
  theme: Theme;
  onToggleTheme: () => void;
}

export function MobileNavigation({
  isOpen,
  onClose,
  activeSection,
  theme,
  onToggleTheme,
}: MobileNavigationProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="mobile-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            id="mobile-navigation-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            className="mobile-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.24,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div>
              <div className="mobile-drawer-top">
                <a
                  href="#top"
                  className="brand-mark"
                  onClick={onClose}
                  aria-label={`${SITE_CONFIG.wordmark} home`}
                >
                  <span className="brand-monogram">{SITE_CONFIG.brandMark}</span>
                  <span className="brand-wordmark">{SITE_CONFIG.wordmark}</span>
                </a>
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="dialog-close-btn"
                  onClick={onClose}
                  aria-label="Close navigation menu"
                >
                  <X size={20} strokeWidth={2} />
                </button>
              </div>

              <nav className="mobile-nav-list" aria-label="Mobile sections">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={onClose}
                      className={`mobile-nav-link ${isActive ? "is-active" : ""}`.trim()}
                      aria-current={isActive ? "location" : undefined}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight size={20} strokeWidth={1.7} aria-hidden="true" />
                    </a>
                  );
                })}
              </nav>
            </div>

            <div className="mobile-drawer-footer">
              <div className="mobile-theme-row">
                <span>Appearance ({theme === "dark" ? "Dark" : "Light"})</span>
                <ThemeToggle theme={theme} onToggle={onToggleTheme} />
              </div>

              <PrimaryButton href="#contact" withArrow onClick={onClose}>
                Let&apos;s Talk
              </PrimaryButton>

              <SocialLinks includeEmail />
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
