import type { NavItem } from "../types";

export const SITE_CONFIG = {
  fullName: "Ashutosh Singh Yadav",
  publicName: "Ashutosh",
  brandMark: "AY",
  wordmark: "Build by Ashu",
  positioning: "Tech UGC Creator",
  location: "India",
  nichesLine: "AI · SaaS · Tech · Travel",
  heroHeadlineTop: "Tech UGC that",
  heroHeadlineItalic: "feels human.",
  heroSupportingLine:
    "AI, SaaS, technology and travel — made clear through honest, engaging short-form video.",
  shortMetaDescription:
    "I'm Ashutosh, an engineering graduate and tech UGC creator making clear, relatable videos about AI tools, SaaS products, technology and travel.",
  email: "talk.to.asy@gmail.com",
  emailHref: "mailto:talk.to.asy@gmail.com",
  social: {
    instagram: {
      label: "Instagram",
      handle: "@buildby.ashu",
      url: "https://www.instagram.com/buildby.ashu/",
    },
    youtube: {
      label: "YouTube",
      handle: "@build.byashu",
      url: "https://www.youtube.com/@build.byashu",
    },
  },
  // Replace with your real portrait file (e.g. "/images/ashutosh-portrait.webp") once supplied.
  portraitUrl: "" as string,
  portraitAlt: "Portrait of Ashutosh Singh Yadav, Tech UGC Creator",
  // Replace with your own studio photo (e.g. "/images/hero-workspace.webp") if desired.
  heroImageUrl: "/images/hero-workspace.svg",
  heroImageAlt:
    "Minimalist sunlit creator desk with laptop, compact camera, wireless earbuds, plant, and notebook",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: "work", label: "Work", href: "#work" },
  { id: "services", label: "Services", href: "#services" },
  { id: "about", label: "About", href: "#about" },
  { id: "process", label: "Process", href: "#process" },
  { id: "contact", label: "Contact", href: "#contact" },
];
