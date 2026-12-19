import { PORTFOLIO_FILTERS } from "../../data/portfolio";
import type { PortfolioFilter } from "../../types";

interface PortfolioFiltersProps {
  activeFilter: PortfolioFilter;
  onChange: (filter: PortfolioFilter) => void;
}

export function PortfolioFilters({ activeFilter, onChange }: PortfolioFiltersProps) {
  return (
    <div
      className="portfolio-filters"
      role="group"
      aria-label="Filter portfolio samples by category"
    >
      {PORTFOLIO_FILTERS.map((filter) => {
        const isActive = activeFilter === filter.value;
        return (
          <button
            key={filter.value}
            type="button"
            onClick={() => onChange(filter.value)}
            className={`filter-chip ${isActive ? "is-active" : ""}`.trim()}
            aria-pressed={isActive}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}
