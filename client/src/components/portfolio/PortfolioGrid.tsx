import { AnimatePresence } from "framer-motion";
import type { PortfolioFilter, PortfolioItem } from "../../types";
import { PortfolioCard } from "./PortfolioCard";

interface PortfolioGridProps {
  items: PortfolioItem[];
  activeFilter: PortfolioFilter;
  onOpenVideo: (item: PortfolioItem, trigger: HTMLElement | null) => void;
}

export function PortfolioGrid({ items, activeFilter, onOpenVideo }: PortfolioGridProps) {
  const isAllView = activeFilter === "All";

  return (
    <div
      className={`portfolio-grid ${isAllView ? "is-all-view" : ""}`.trim()}
      aria-live="polite"
    >
      <AnimatePresence mode="popLayout">
        {items.map((item) => (
          <PortfolioCard key={item.id} item={item} onOpenVideo={onOpenVideo} />
        ))}
      </AnimatePresence>
    </div>
  );
}
