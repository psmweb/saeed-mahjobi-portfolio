"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { sectionProgress, useNativeScroll } from "@/components/lusion/useNativeScroll";
import { useLanguage } from "@/context/LanguageContext";

const CenterpieceScene = dynamic(() => import("./CenterpieceScene").then((mod) => mod.CenterpieceScene), {
  ssr: false,
  loading: () => <div className="scene-fallback centerpiece-fallback" />,
});

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.min(1, Math.max(0, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function CenterpieceSection() {
  const { dictionary } = useLanguage();
  const copy = dictionary.site.centerpiece;
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), {
      rootMargin: "80px",
      threshold: 0.02,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useNativeScroll(() => {
    const sticky = stickyRef.current;
    if (!sticky) return;
    const progress = sectionProgress("centerpiece");
    const zoom = 1 + progress * 2.15;
    const fade = 1 - smoothstep(0.52, 0.96, progress);
    const halo = 0.28 + progress * 2.6;
    sticky.style.setProperty("--zoom", zoom.toFixed(3));
    sticky.style.setProperty("--fade", fade.toFixed(3));
    sticky.style.setProperty("--halo", halo.toFixed(3));
  });

  return (
    <section id="centerpiece" ref={sectionRef} className="centerpiece-lusion">
      <div ref={stickyRef} className="centerpiece-sticky">
        {active ? <CenterpieceScene active={active} /> : <div className="scene-fallback centerpiece-fallback" />}
        <div className="center-halo" aria-hidden="true" />
        <div className="centerpiece-copy">
          <p className="micro-tags">{copy.kicker}</p>
          <h2>{copy.title}</h2>
        </div>
      </div>
    </section>
  );
}
