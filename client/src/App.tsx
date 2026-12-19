import { MotionConfig } from "framer-motion";
import { Mail } from "lucide-react";
import { useMemo, useState } from "react";
import { SiteFooter } from "./components/layout/SiteFooter";
import { SiteHeader } from "./components/layout/SiteHeader";
import { AboutSection } from "./components/sections/AboutSection";
import { ContactSection } from "./components/sections/ContactSection";
import { HeroSection } from "./components/sections/HeroSection";
import { PortfolioSection } from "./components/sections/PortfolioSection";
import { ProcessSection } from "./components/sections/ProcessSection";
import { ServicesSection } from "./components/sections/ServicesSection";
import { NAV_ITEMS } from "./data/siteConfig";
import { useGsapScrollEffects } from "./hooks/useGsapScrollEffects";
import { useActiveSection, useScrollPast } from "./hooks/useScroll";
import { useTheme } from "./hooks/useTheme";
import type { NicheCategory, PortfolioFilter } from "./types";

export function App() {
  useGsapScrollEffects();
  const { theme, toggleTheme } = useTheme();
  const [portfolioFilter, setPortfolioFilter] = useState<PortfolioFilter>("All");
  const sectionIds = useMemo(() => NAV_ITEMS.map((item) => item.id), []);
  const activeSection = useActiveSection(sectionIds);
  const showMobileStickyCta = useScrollPast(540);

  const handleSelectServiceCategory = (category: NicheCategory) => {
    setPortfolioFilter(category);
    const workEl = document.getElementById("work");
    if (workEl) {
      workEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <SiteHeader
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content">
        <HeroSection />
        <ServicesSection onSelectCategory={handleSelectServiceCategory} />
        <PortfolioSection
          activeFilter={portfolioFilter}
          onFilterChange={setPortfolioFilter}
        />
        <AboutSection />
        <ProcessSection />
        <ContactSection />
      </main>

      <SiteFooter />

      {showMobileStickyCta && activeSection !== "contact" && (
        <a
          href="#contact"
          className="mobile-sticky-cta"
          aria-label="Jump to contact form"
        >
          <Mail size={16} strokeWidth={2.2} aria-hidden="true" />
          <span>Let&apos;s Talk</span>
        </a>
      )}
    </MotionConfig>
  );
}

export default App;
