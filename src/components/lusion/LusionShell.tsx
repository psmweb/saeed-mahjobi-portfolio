"use client";

import { HeroSection } from "@/components/lusion/HeroSection";
import { LusionNav } from "@/components/lusion/LusionNav";
import { Preloader } from "@/components/lusion/Preloader";
import { ScrollParallax } from "@/components/lusion/ScrollParallax";
import {
  ContactSection,
  JourneySection,
  StatementSection,
  StudioSection,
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
        <JourneySection />
        <WorkSection />
        <StudioSection />
        <ContactSection />
      </main>
    </>
  );
}
