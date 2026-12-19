import type { MetricKey, VentureId } from "../ventures";

export const ACT_ORDER = ["command", "evolution", "ventures", "arena", "finale"] as const;

export type ActId = (typeof ACT_ORDER)[number];

export type Locale = "en" | "fa";

export type Direction = "ltr" | "rtl";

export type ActCopy = {
  kicker: string;
  title: string;
  body: string;
};

export type VentureSatellite = {
  id: "xchange" | "rap-historical";
  title: string;
  detail: string;
};

export type VentureStageCopy = {
  id: "mikham-miara" | "battery-store" | "trader-bot" | "honarmarket" | "yadaki-yar" | "sandoq-yar";
  kicker: string;
  title: string;
  body: string;
  stack: string;
  chip: string;
  barcode?: string;
  satellites?: readonly [VentureSatellite, VentureSatellite];
};

export type ArenaTargetCopy = {
  title: string;
  badge: string;
};

export type ArenaCopy = {
  skeletonNote: string;
  slotLabel: string;
  kicker: string;
  headline: string;
  shipTitle: string;
  statusOnline: string;
  statusBuilding: string;
  statusConverging: string;
  statusShipped: string;
  shippedMark: string;
  replay: string;
  replaying: string;
  toast: string;
  queued: string;
  building: string;
  done: string;
  task: string;
  shipLine: string;
  shipVersion: string;
  shipped: string;
  roles: readonly [string, string, string, string, string];
  targets: readonly [ArenaTargetCopy, ArenaTargetCopy, ArenaTargetCopy, ArenaTargetCopy, ArenaTargetCopy];
};

export type FinaleStageCopy = {
  kicker: string;
  name: string;
  closingLead: string;
  closingAccent: string;
  github: string;
  resumeEn: string;
  resumeFa: string;
  approve: string;
};

export type Dictionary = {
  meta: { title: string; description: string };
  brand: { command: string; name: string };
  profile: { english: string; persian: string };
  demoBadge: string;
  nav: { aria: string; languageToggle: string };
  acts: Record<ActId, ActCopy>;
  lanes: { active: string; catalog: string; archive: string };
  ventureNames: Record<VentureId, string>;
  metricLabels: Record<MetricKey, string>;
  metricValues: { liveTrading: string; form: string };
  hud: {
    batteryLabel: string;
    logTitle: string;
    logMark: string;
    logIdle: string;
    brand: string;
    chapters: string[];
    logLines: string[];
  };
  scene: { loading: string; unavailable: string };
  arena: ArenaCopy;
  emptyVentures: string;
  heroPrompt: string;
  resume: { en: string; fa: string };
  finaleStage: FinaleStageCopy;
  heroStage: {
    displayName: string;
    tagline: string;
    prompt: string;
    pills: [string, string, string];
  };
  evolutionStage: {
    kicker: string;
    beats: readonly [
      { year: string; title: string; detail: string; accent?: boolean },
      { year: string; title: string; detail: string; accent?: boolean },
      { year: string; title: string; detail: string; accent?: boolean },
    ];
  };
  ventureStages: readonly [
    VentureStageCopy,
    VentureStageCopy,
    VentureStageCopy,
    VentureStageCopy,
    VentureStageCopy,
    VentureStageCopy,
  ];
  site: SiteCopy;
};

export type SiteProjectCopy = {
  title: string;
  role: string;
  year: string;
  stack: string;
  body: string;
  architecture: string;
  impact: string;
};

export type SiteEraCopy = {
  years: string;
  title: string;
  body: string;
  items: readonly string[];
};

export type SiteCopy = {
  nav: {
    work: string;
    journey: string;
    about: string;
    contact: string;
    cv: string;
    menu: string;
    talk: string;
    close: string;
    resume: string;
    home: string;
    projects: string;
    wordmark: string;
    soundOn: string;
    soundOff: string;
  };
  hero: {
    kicker: string;
    name: string;
    nameLine1: string;
    nameLine2: string;
    alias: string;
    thesis: string;
    scroll: string;
    were: string;
    became: string;
    wereYear: string;
    becameYear: string;
    caption: string;
    seeWork: string;
    studio: string;
    live: string;
    mikhamCaption: string;
    mikhamMeta: string;
    headline: string;
    headlineAccent: string;
    aboutPath: string;
    seeAll: string;
    loading: string;
  };
  journey: {
    kicker: string;
    title: string;
    lead: string;
    origin: string;
    now: string;
    approach: string;
    eras: readonly [SiteEraCopy, SiteEraCopy, SiteEraCopy, SiteEraCopy];
  };
  reel: {
    play: string;
    pause: string;
    playWord: string;
    reelWord: string;
  };
  ideas: {
    title: string;
  };
  centerpiece: {
    kicker: string;
    title: string;
  };
  progress: {
    label: string;
  };
  work: {
    kicker: string;
    title: string;
    lead: string;
    open: string;
    live: string;
    close: string;
    pause: string;
    reel: string;
    liveScroll: string;
    archive: string;
    archiveLead: string;
    seeAll: string;
    projects: Record<string, SiteProjectCopy>;
  };
  filters: {
    all: string;
    ai: string;
    pos: string;
    web: string;
    legacy: string;
  };
  pages: {
    aboutKicker: string;
    aboutTitle: string;
    aboutLead: string;
    portraitAlt: string;
    stackTitle: string;
    stack: readonly string[];
    studioTitle: string;
    studioBody: string;
    projectsKicker: string;
    projectsTitle: string;
    projectsLead: string;
    caseKicker: string;
    architecture: string;
    impact: string;
    nextProject: string;
    contactKicker: string;
    contactTitle: string;
    contactLead: string;
    scopeLabel: string;
    scopes: readonly [string, string, string, string, string];
    sendBrief: string;
    resumeLead: string;
  };
  about: {
    kicker: string;
    title: string;
    lead: string;
    capabilities: readonly { title: string; body: string }[];
  };
  tunnel: {
    kicker: string;
    title: string;
    milestones: readonly [
      { year: string; label: string },
      { year: string; label: string },
      { year: string; label: string },
      { year: string; label: string },
    ];
  };
  cobalt: {
    kicker: string;
    title: string;
  };
  menu: {
    resumeLead: string;
    copy: string;
    copied: string;
    labs: string;
    labsLead: string;
  };
  contact: {
    kicker: string;
    title: string;
    lead: string;
    email: string;
    github: string;
    mikham: string;
    honar: string;
    resumeEn: string;
    resumeFa: string;
    continue: string;
    locationLabel: string;
    location: string;
    socials: string;
    youtube: string;
    direct: string;
    studio: string;
    top: string;
    nextKicker: string;
    nextTitle: string;
    nextProjects: string;
    nextResume: string;
    nextAbout: string;
    nextContact: string;
    nextHome: string;
  };
};
