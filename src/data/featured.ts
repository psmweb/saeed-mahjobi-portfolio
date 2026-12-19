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
    tags: "AI MARKETPLACE • LARAVEL • FASTAPI • LLM STATE MACHINE",
  },
  {
    id: "yadaki",
    reel: "/assets/reel-yadaki.webp",
    live: "https://yadaki-go.vercel.app",
    tags: "OFFLINE-FIRST POS • FASTAPI • POSTGRESQL",
  },
  {
    id: "sandoq",
    reel: "/assets/reel-sandoq-app.webp",
    tags: "OFFLINE CHECKOUT • PWA • FASTAPI • INDEXEDDB",
  },
  {
    id: "battery",
    reel: "/assets/reel-battery.webp",
    tags: "NEXT.JS • NESTJS • POSTGRESQL • REDIS",
  },
  {
    id: "trader",
    reel: "/assets/reel-trader.webp",
    tags: "PYTHON • BACKTESTING • PAPER TRADING",
  },
  {
    id: "hadi",
    reel: "/assets/reel-hadi.jpg",
    live: "https://hadi-groom-site.vercel.app",
    tags: "PSMWEB STUDIO • NEXT.JS • PAYLOAD CMS",
  },
  {
    id: "honar",
    reel: "/assets/reel-honar.webp",
    live: "https://honarmarket.com",
    tags: "LIVE STORE • ART SUPPLIES • 1,450+ DESIGNS",
  },
  {
    id: "legacy",
    reel: "/assets/reel-legacy.webp",
    tags: "2020 ARCHIVE • HTML • BOOTSTRAP 4 • JQUERY",
  },
];

export const archiveProjects: readonly ArchiveId[] = ["xchange", "soghat", "candle", "rap"];
