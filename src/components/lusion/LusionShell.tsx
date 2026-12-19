"use client";

import { CenterpieceSection } from "@/components/lusion/CenterpieceSection";
import { HeroSection } from "@/components/lusion/HeroSection";
import { IdeasTransition } from "@/components/lusion/IdeasTransition";
import { NextPageBand } from "@/components/lusion/NextPageBand";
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
import { useLanguage } from "@/context/LanguageContext";

export function LusionShell() {
  const { dictionary } = useLanguage();
  return (
    <>
      <ScrollParallax />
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
        <NextPageBand href="/about" title={dictionary.site.contact.nextAbout} />
      </main>
    </>
  );
}
