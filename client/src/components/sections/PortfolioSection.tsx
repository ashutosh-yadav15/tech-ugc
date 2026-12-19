import { useMemo, useState } from "react";
import { portfolioItems } from "../../data/portfolio";
import type { PortfolioFilter, PortfolioItem } from "../../types";
import { PortfolioFilters } from "../portfolio/PortfolioFilters";
import { PortfolioGrid } from "../portfolio/PortfolioGrid";
import { VideoDialog } from "../portfolio/VideoDialog";
import { SectionEyebrow } from "../ui/SectionEyebrow";

interface PortfolioSectionProps {
  activeFilter: PortfolioFilter;
  onFilterChange: (filter: PortfolioFilter) => void;
}

export function PortfolioSection({ activeFilter, onFilterChange }: PortfolioSectionProps) {
  const [selectedVideo, setSelectedVideo] = useState<PortfolioItem | null>(null);
  const [returnFocusEl, setReturnFocusEl] = useState<HTMLElement | null>(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === "All") {
      return portfolioItems;
    }
    return portfolioItems.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const handleOpenVideo = (item: PortfolioItem, trigger: HTMLElement | null) => {
    if (!item.videoUrl) return;
    setReturnFocusEl(trigger);
    setSelectedVideo(item);
  };

  const handleCloseVideo = () => {
    setSelectedVideo(null);
  };

  return (
    <section
      id="work"
      className="section section-divider"
      aria-labelledby="portfolio-heading"
    >
      <div className="container">
        <div className="portfolio-header">
          <div>
            <SectionEyebrow>03. Portfolio</SectionEyebrow>
            <h2 id="portfolio-heading" className="section-title">
              Videos built to <span className="editorial-italic">stop the scroll.</span>
            </h2>
          </div>

          <PortfolioFilters activeFilter={activeFilter} onChange={onFilterChange} />
        </div>

        <PortfolioGrid
          items={filteredItems}
          activeFilter={activeFilter}
          onOpenVideo={handleOpenVideo}
        />

        <div className="portfolio-note-bar">
          <span>
            <strong>Transparent launch portfolio:</strong> Current cards are labeled{" "}
            <strong>Spec Concept</strong> / independent samples while filmed video previews
            are in production. No invented client logos or views.
          </span>
          <a href="#contact" style={{ color: "var(--color-primary)", fontWeight: 600 }}>
            Request a custom concept →
          </a>
        </div>
      </div>

      <VideoDialog
        item={selectedVideo}
        onClose={handleCloseVideo}
        returnFocusEl={returnFocusEl}
      />
    </section>
  );
}
