export type FeaturedId =
  | "mikham"
  | "yadaki"
  | "sandoq"
  | "battery"
  | "trader"
  | "hadi"
  | "honar"
  | "legacy";

export type ArchiveId = "xchange" | "soghat" | "candle" | "rap";

export type FeaturedProject = {
  id: FeaturedId;
  reel: string;
  live?: string;
  tags: string;
};

export const featuredProjects: readonly FeaturedProject[] = [
  {
    id: "mikham",
    reel: "/assets/reel-mikham.webp",
    live: "https://mikham.me",
    tags: "CONCEPT • WEB • AI • FULL-STACK",
  },
  {
    id: "yadaki",
    reel: "/assets/reel-yadaki.webp",
    live: "https://yadaki-go.vercel.app",
    tags: "WEB • POS • FULL-STACK",
  },
  {
    id: "sandoq",
    reel: "/assets/reel-sandoq-app.webp",
    tags: "POS • FULL-STACK • CONCEPT",
  },
  {
    id: "battery",
    reel: "/assets/reel-battery.webp",
    tags: "WEB • FULL-STACK • CONCEPT",
  },
  {
    id: "trader",
    reel: "/assets/reel-trader.webp",
    tags: "AI • FULL-STACK • CONCEPT",
  },
  {
    id: "hadi",
    reel: "/assets/reel-hadi.jpg",
    live: "https://hadi-groom-site.vercel.app",
    tags: "CONCEPT • WEB • 3D",
  },
  {
    id: "honar",
    reel: "/assets/reel-honar.webp",
    live: "https://honarmarket.com",
    tags: "WEB • CONCEPT • FULL-STACK",
  },
  {
    id: "legacy",
    reel: "/assets/reel-legacy.webp",
    tags: "CONCEPT • WEB • 2020 ARCHIVE",
  },
];

export const archiveProjects: readonly ArchiveId[] = ["xchange", "soghat", "candle", "rap"];
