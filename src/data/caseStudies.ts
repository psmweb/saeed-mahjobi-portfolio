export type CaseSlug =
  | "mikham-miara"
  | "yadaki-yar"
  | "sandoq-yar"
  | "hadi-studio"
  | "honarmarket"
  | "batterystore"
  | "trader-bot"
  | "legacy-2020";

export type CaseFilter = "all" | "ai" | "pos" | "web" | "legacy";

export type CaseStudy = {
  slug: CaseSlug;
  copyId: string;
  reel: string;
  live?: string;
  tags: string;
  filters: readonly Exclude<CaseFilter, "all">[];
};

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: "mikham-miara",
    copyId: "mikham",
    reel: "/assets/reel-mikham.webp",
    live: "https://mikham.me",
    tags: "CONCEPT • WEB • AI • FULL-STACK",
    filters: ["ai"],
  },
  {
    slug: "yadaki-yar",
    copyId: "yadaki",
    reel: "/assets/reel-yadaki.webp",
    live: "https://yadaki-go.vercel.app",
    tags: "WEB • POS • FULL-STACK",
    filters: ["pos"],
  },
  {
    slug: "sandoq-yar",
    copyId: "sandoq",
    reel: "/assets/reel-sandoq-app.webp",
    tags: "POS • FULL-STACK • CONCEPT",
    filters: ["pos"],
  },
  {
    slug: "hadi-studio",
    copyId: "hadi",
    reel: "/assets/reel-hadi.jpg",
    live: "https://hadi-groom-site.vercel.app",
    tags: "CONCEPT • WEB • 3D",
    filters: ["web"],
  },
  {
    slug: "honarmarket",
    copyId: "honar",
    reel: "/assets/reel-honar.webp",
    live: "https://honarmarket.com",
    tags: "WEB • CONCEPT • FULL-STACK",
    filters: ["pos"],
  },
  {
    slug: "batterystore",
    copyId: "battery",
    reel: "/assets/reel-battery.webp",
    tags: "WEB • FULL-STACK • CONCEPT",
    filters: ["pos"],
  },
  {
    slug: "trader-bot",
    copyId: "trader",
    reel: "/assets/reel-trader.webp",
    tags: "AI • FULL-STACK • CONCEPT",
    filters: ["ai"],
  },
  {
    slug: "legacy-2020",
    copyId: "legacy",
    reel: "/assets/reel-legacy.webp",
    tags: "CONCEPT • WEB • 2020 ARCHIVE",
    filters: ["legacy"],
  },
];

export const caseFilters: readonly CaseFilter[] = ["all", "ai", "pos", "web", "legacy"];

export function caseBySlug(slug: string) {
  return caseStudies.find((item) => item.slug === slug) ?? null;
}

export function nextCase(slug: string) {
  const index = caseStudies.findIndex((item) => item.slug === slug);
  if (index < 0) return caseStudies[0];
  return caseStudies[(index + 1) % caseStudies.length];
}

export function featuredSlug(id: string) {
  return caseStudies.find((item) => item.copyId === id)?.slug ?? "mikham-miara";
}
