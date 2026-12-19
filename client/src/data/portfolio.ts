import type { PortfolioFilter, PortfolioItem } from "../types";

export const PORTFOLIO_FILTERS: Array<{ value: PortfolioFilter; label: string }> = [
  { value: "All", label: "All" },
  { value: "AI", label: "AI Tools" },
  { value: "SaaS", label: "SaaS" },
  { value: "Tech", label: "Gadgets / Tech" },
  { value: "Travel", label: "Travel" },
];

/**
 * Portfolio items.
 * Keep status="spec" for independent / concept samples until a real paid collaboration
 * exists and you have permission to display it.
 * To enable the video modal for an item, add a valid videoUrl (e.g. "/videos/ai-demo.mp4"
 * or a hosted MP4 URL) and optionally replace thumbnail with your real poster image.
 */
export const portfolioItems: PortfolioItem[] = [
  {
    id: "spec-ai-tool-demo",
    title: "AI Tool Demo",
    category: "AI",
    format: "Screen demo + face hook",
    language: "Hinglish + English",
    thumbnail: "/images/portfolio-ai-demo.svg",
    thumbnailAlt:
      "Editorial preview card illustrating an AI prompt workflow interface on a dark window over lilac background",
    tone: "lilac",
    videoUrl: "",
    description:
      "Prompt-to-result workflow explainer showing how a real everyday task becomes faster and clearer.",
    status: "spec",
    featured: true,
  },
  {
    id: "spec-saas-walkthrough",
    title: "SaaS Dashboard Walkthrough",
    category: "SaaS",
    format: "Screen recording + voiceover",
    language: "English",
    thumbnail: "/images/portfolio-saas-demo.svg",
    thumbnailAlt:
      "Editorial preview card illustrating a clean SaaS dashboard layout on a soft peach backdrop",
    tone: "peach",
    videoUrl: "",
    description:
      "Feature-to-benefit software walkthrough turning key screens into simple, relatable takeaways.",
    status: "spec",
    featured: true,
  },
  {
    id: "spec-tech-gadget-story",
    title: "Gadget / Accessory Demo",
    category: "Tech",
    format: "Hands-on unboxing + demo",
    language: "Hinglish + English",
    thumbnail: "/images/portfolio-tech-demo.svg",
    thumbnailAlt:
      "Editorial preview card illustrating minimalist matte wireless earbuds and charging case on a sage backdrop",
    tone: "sage",
    videoUrl: "",
    description:
      "First-impression product story focused on build feel, practical everyday use and honest details.",
    status: "spec",
    featured: true,
  },
  {
    id: "spec-travel-app-showcase",
    title: "Travel App Walkthrough",
    category: "Travel",
    format: "Product demo + explainer",
    language: "Hinglish + English",
    thumbnail: "/images/portfolio-travel-demo.svg",
    thumbnailAlt:
      "Editorial preview card illustrating a travel itinerary smartphone app in front of scenic mountains",
    tone: "sky",
    videoUrl: "",
    description:
      "Trip-planning workflow showing how travel tech helps map routes, organize stays and move smarter.",
    status: "spec",
    featured: true,
  },
];
