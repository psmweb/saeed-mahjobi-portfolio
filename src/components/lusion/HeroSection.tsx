"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { SplitReveal } from "@/components/lusion/SplitLetters";
import { useLanguage } from "@/context/LanguageContext";

const JackScene = dynamic(() => import("./JackScene").then((mod) => mod.JackScene), {
  ssr: false,
  loading: () => <div className="jack-fallback" />,
});

export function HeroSection() {
  const { dictionary } = useLanguage();
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const node = stageRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: "80px", threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="hero" className="hero-lusion">
      <SplitReveal as="h1" className="hero-headline" text={dictionary.site.hero.headline} />
      <div ref={stageRef} className="hero-stage-lusion">
        <JackScene active={active} />
      </div>
      <div className="hero-ruler" aria-hidden="true">
        <span>+</span>
        <span>+</span>
        <p>{dictionary.site.hero.scroll}</p>
        <span>+</span>
        <span>+</span>
      </div>
    </section>
  );
}
