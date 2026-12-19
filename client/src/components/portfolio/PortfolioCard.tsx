import { motion } from "framer-motion";
import { Clock, Play } from "lucide-react";
import { forwardRef } from "react";
import type { PortfolioItem } from "../../types";

interface PortfolioCardProps {
  item: PortfolioItem;
  onOpenVideo: (item: PortfolioItem, trigger: HTMLElement | null) => void;
}

export const PortfolioCard = forwardRef<HTMLElement, PortfolioCardProps>(
  function PortfolioCard({ item, onOpenVideo }, ref) {
    const hasVideo = Boolean(item.videoUrl && item.videoUrl.trim().length > 0);
    const statusLabel = item.status === "spec" ? "SPEC CONCEPT" : "CLIENT WORK";

    return (
      <motion.article
        ref={ref}
        layout
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="portfolio-card"
      >
        <div className={`portfolio-thumb-wrap portfolio-thumb-wrap--${item.tone}`}>
          <img
            src={item.thumbnail}
            alt={item.thumbnailAlt}
            className="portfolio-thumb"
            width={640}
            height={400}
            loading="lazy"
            decoding="async"
          />
          <div className="portfolio-thumb-scrim" aria-hidden="true" />

          <span
            className={`portfolio-status-badge ${
              item.status === "client" ? "portfolio-status-badge--client" : ""
            }`.trim()}
          >
            {statusLabel}
          </span>

          {hasVideo ? (
            <button
              type="button"
              className="portfolio-play-btn"
              onClick={(event) => onOpenVideo(item, event.currentTarget)}
              aria-label={`Watch video: ${item.title}`}
            >
              <Play size={22} fill="currentColor" aria-hidden="true" />
            </button>
          ) : (
            <div className="portfolio-preview-tag">
              <span className="preview-soon-pill">
                <Clock size={12} strokeWidth={2.4} aria-hidden="true" />
                <span>Preview coming soon</span>
              </span>
            </div>
          )}
        </div>

        <div className="portfolio-card-body">
          <div className="portfolio-card-meta">
            <span className="portfolio-category-tag">{item.category}</span>
            <span className="portfolio-lang-tag">{item.language}</span>
          </div>

          <h3 className="portfolio-card-title">{item.title}</h3>
          <p className="portfolio-card-desc">{item.description}</p>

          <div className="portfolio-card-footer">
            <span>
              {item.format}
              {item.duration ? ` · ${item.duration}` : ""}
            </span>
            {hasVideo ? (
              <button
                type="button"
                className="portfolio-watch-trigger"
                onClick={(event) => onOpenVideo(item, event.currentTarget)}
              >
                <span>Watch</span>
                <Play size={12} fill="currentColor" aria-hidden="true" />
              </button>
            ) : (
              <span>Independent sample</span>
            )}
          </div>
        </div>
      </motion.article>
    );
  }
);
