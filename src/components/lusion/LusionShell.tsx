"use client";

import { HeroSection } from "@/components/lusion/HeroSection";
import { LusionNav } from "@/components/lusion/LusionNav";
import { Preloader } from "@/components/lusion/Preloader";
import { ReelStage } from "@/components/lusion/ReelStage";
import { ScrollParallax } from "@/components/lusion/ScrollParallax";
import {
  CobaltSection,
  ContactSection,
  StatementSection,
  StudioAnchor,
  TunnelSection,
  WorkSection,
} from "@/components/lusion/StorySections";

export function LusionShell() {
  return (
    <>
      <Preloader />
      <ScrollParallax />
      <LusionNav />
      <main className="lusion-page">
        <HeroSection />
        <StatementSection />
        <ReelStage />
        <WorkSection />
        <TunnelSection />
        <CobaltSection />
        <StudioAnchor />
        <ContactSection />
      </main>
    </>
  );
}
