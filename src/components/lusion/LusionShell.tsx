"use client";

import { CenterpieceSection } from "@/components/lusion/CenterpieceSection";
import { HeroSection } from "@/components/lusion/HeroSection";
import { IdeasTransition } from "@/components/lusion/IdeasTransition";
import { LusionNav } from "@/components/lusion/LusionNav";
import { Preloader } from "@/components/lusion/Preloader";
import { ReelStage } from "@/components/lusion/ReelStage";
import { ScrollParallax } from "@/components/lusion/ScrollParallax";
import { ScrollProgress } from "@/components/lusion/ScrollProgress";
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
      <ScrollProgress />
      <LusionNav />
      <main className="lusion-page">
        <HeroSection />
        <StatementSection />
        <ReelStage />
        <WorkSection />
        <IdeasTransition />
        <CenterpieceSection />
        <TunnelSection />
        <CobaltSection />
        <StudioAnchor />
        <ContactSection />
      </main>
    </>
  );
}
