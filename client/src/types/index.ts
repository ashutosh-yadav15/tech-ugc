export type Theme = "light" | "dark";

export type NicheCategory = "AI" | "SaaS" | "Tech" | "Travel";

export type PortfolioFilter = "All" | NicheCategory;

export type ContactCategory = NicheCategory | "Other";

export type PastelTone = "lilac" | "peach" | "sage" | "sky";

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  category: NicheCategory;
  tone: PastelTone;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: NicheCategory;
  format: string;
  language: string;
  duration?: string;
  thumbnail: string;
  thumbnailAlt: string;
  tone: PastelTone;
  videoUrl?: string;
  description: string;
  status: "spec" | "client";
  featured: boolean;
  publishedAt?: string;
}

export interface StrengthItem {
  id: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ContactPayload {
  name: string;
  email: string;
  company?: string;
  category: ContactCategory;
  message: string;
  website?: string; // honeypot
}

export interface ContactResponse {
  ok: boolean;
  message: string;
  id?: string;
  emailNotified?: boolean;
  errors?: Array<{ field: string; message: string }>;
}
