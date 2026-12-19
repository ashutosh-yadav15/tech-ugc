import type { ContactCategory, PastelTone, ProcessStep, StrengthItem } from "../types";

export const HERO_TRUST_ITEMS = [
  { id: "eng", label: "Engineering background" },
  { id: "lang", label: "Hinglish + English" },
  { id: "fmt", label: "Face + faceless formats" },
] as const;

export const ABOUT_CHIPS: Array<{ id: string; label: string; tone: PastelTone }> = [
  { id: "grad", label: "Engineering graduate", tone: "lilac" },
  { id: "ai-saas", label: "AI & SaaS enthusiast", tone: "peach" },
  { id: "tech", label: "Tech explorer", tone: "sage" },
  { id: "travel", label: "Travel curious", tone: "sky" },
];

export const STRENGTHS: StrengthItem[] = [
  {
    id: "technical",
    title: "Technical understanding",
    description:
      "I can learn a product quickly and explain the part that actually matters.",
  },
  {
    id: "hinglish",
    title: "Clear Hinglish storytelling",
    description:
      "Relatable hooks, natural pacing and practical takeaways in Hinglish or English.",
  },
  {
    id: "formats",
    title: "Face + faceless formats",
    description:
      "Face-to-camera, voiceover, screen recordings and hands-on product demos.",
  },
  {
    id: "details",
    title: "Detail-first product demos",
    description:
      "Honest, uncluttered visuals that keep attention on how the product works.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Brief",
    description: "Understand the product, audience, objective and deliverables.",
  },
  {
    number: "02",
    title: "Concept",
    description: "Develop the hook, script and shot plan.",
  },
  {
    number: "03",
    title: "Create",
    description: "Record, edit and quality-check the content.",
  },
  {
    number: "04",
    title: "Deliver",
    description: "Share final files and agreed variations.",
  },
];

export const CONTACT_CATEGORIES: Array<{ value: ContactCategory; label: string }> = [
  { value: "AI", label: "AI Tool / Product" },
  { value: "SaaS", label: "SaaS Software" },
  { value: "Tech", label: "Tech / Gadgets" },
  { value: "Travel", label: "Travel Tech" },
  { value: "Other", label: "Other" },
];
