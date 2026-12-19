export type ProjectId =
  | "mikham"
  | "yadaki"
  | "sandoq"
  | "battery"
  | "trader"
  | "honar"
  | "hadi"
  | "studio"
  | "fitness"
  | "xchange"
  | "soghat"
  | "candle"
  | "rap";

export type Project = {
  id: ProjectId;
  reel?: string;
  gpu?: string;
  live?: string;
  exhibit: boolean;
};

/** Flagship and studio work with a verified landing capture, plus catalog entries without a reel. */
export const projects: readonly Project[] = [
  {
    id: "mikham",
    reel: "/assets/reel-mikham.webp",
    gpu: "/assets/gpu/mikham.webp",
    live: "https://mikham.me",
    exhibit: true,
  },
  {
    id: "yadaki",
    reel: "/assets/reel-yadaki.webp",
    gpu: "/assets/gpu/yadaki.webp",
    live: "https://yadaki-go.vercel.app",
    exhibit: true,
  },
  {
    id: "sandoq",
    reel: "/assets/reel-sandoq-app.webp",
    gpu: "/assets/gpu/sandoq.webp",
    exhibit: true,
  },
  {
    id: "battery",
    reel: "/assets/reel-battery.webp",
    gpu: "/assets/gpu/battery.webp",
    exhibit: true,
  },
  {
    id: "trader",
    reel: "/assets/reel-trader.webp",
    gpu: "/assets/gpu/trader.webp",
    exhibit: true,
  },
  {
    id: "honar",
    reel: "/assets/reel-honar.webp",
    gpu: "/assets/gpu/honar.webp",
    live: "https://honarmarket.com",
    exhibit: true,
  },
  {
    id: "hadi",
    reel: "/assets/reel-hadi.jpg",
    gpu: "/assets/gpu/hadi.webp",
    live: "https://hadi-groom-site.vercel.app",
    exhibit: true,
  },
  {
    id: "studio",
    reel: "/assets/reel-studio.webp",
    gpu: "/assets/gpu/studio.webp",
    exhibit: true,
  },
  {
    id: "fitness",
    reel: "/assets/reel-fitness.webp",
    gpu: "/assets/gpu/fitness.webp",
    exhibit: true,
  },
  { id: "xchange", exhibit: false },
  { id: "soghat", exhibit: false },
  { id: "candle", exhibit: false },
  { id: "rap", exhibit: false },
];

export const exhibitProjects = projects.filter((project) => project.exhibit && project.reel);

export const catalogProjects = projects.filter((project) => !project.exhibit);

export const contact = {
  email: "psmsaeed223@gmail.com",
  github: "https://github.com/psmweb",
  mikham: "https://mikham.me",
  honar: "https://honarmarket.com",
  yadaki: "https://yadaki-go.vercel.app",
  hadi: "https://hadi-groom-site.vercel.app",
  youtube: "https://www.youtube.com/@RapHistorical",
} as const;
