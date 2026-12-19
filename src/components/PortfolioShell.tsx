"use client";

import dynamic from "next/dynamic";
import { AboutSection, ContactSection, HeroSection, JourneySection, WorkSection } from "./acts/StoryActs";
import { GalleryScroll } from "./GalleryScroll";
import { Marquee } from "./hud/Marquee";
import { SiteNav } from "./hud/SiteNav";
import { SceneBoundary, SceneLoading } from "./scene/SceneBoundary";

const GalleryCanvas = dynamic(
  () => import("./scene/GalleryCanvas").then((mod) => mod.GalleryCanvas),
  { ssr: false, loading: () => <SceneLoading /> },
);

export function PortfolioShell() {
  return (
    <>
      <GalleryScroll />
      <div className="scene-layer">
        <SceneBoundary>
          <GalleryCanvas />
        </SceneBoundary>
      </div>
      <div className="paper-grain" aria-hidden="true" />
      <SiteNav />
      <Marquee />
      <main className="relative z-10">
        <HeroSection />
        <JourneySection />
        <WorkSection />
        <AboutSection />
        <ContactSection />
      </main>
    </>
  );
}
