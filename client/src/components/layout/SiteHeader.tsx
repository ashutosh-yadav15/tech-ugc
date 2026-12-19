import { Menu, Phone } from "lucide-react";
import { useState } from "react";
import { NAV_ITEMS, SITE_CONFIG } from "../../data/siteConfig";
import { useScrollPast } from "../../hooks/useScroll";
import type { Theme } from "../../types";
import { MobileNavigation } from "../navigation/MobileNavigation";
import { ThemeToggle } from "../ui/ThemeToggle";

interface SiteHeaderProps {
  activeSection: string;
  theme: Theme;
  onToggleTheme: () => void;
}

export function SiteHeader({ activeSection, theme, onToggleTheme }: SiteHeaderProps) {
  const isScrolled = useScrollPast(24);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className={`site-header ${isScrolled ? "is-scrolled" : ""}`.trim()}>
        <div className="container header-inner">
          <a
            href="#top"
            className="brand-mark"
            aria-label={`${SITE_CONFIG.wordmark} — back to top`}
          >
            <span className="brand-monogram" aria-hidden="true">
              {SITE_CONFIG.brandMark}
            </span>
            <span className="brand-wordmark">{SITE_CONFIG.wordmark}</span>
          </a>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`nav-link ${isActive ? "is-active" : ""}`.trim()}
                  aria-current={isActive ? "location" : undefined}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="header-actions">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <a href="#contact" className="header-cta">
              <Phone className="header-cta-icon" size={15} strokeWidth={2.2} aria-hidden="true" />
              <span>Let&apos;s Talk</span>
            </a>

            <div className="mobile-controls">
              <ThemeToggle theme={theme} onToggle={onToggleTheme} />
              <button
                type="button"
                className="menu-toggle-btn"
                onClick={() => setMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation-drawer"
              >
                <Menu size={20} strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
        <div className="header-scroll-progress" aria-hidden="true" />
      </header>

      <MobileNavigation
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />
    </>
  );
}
