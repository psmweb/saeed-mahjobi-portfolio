"use client";

import { useRef } from "react";
import { readProgressTone, useNativeScroll } from "@/components/lusion/useNativeScroll";
import { useLanguage } from "@/context/LanguageContext";

export function ScrollProgress() {
  const { dictionary } = useLanguage();
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLElement>(null);

  useNativeScroll(() => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / max));
    if (fillRef.current) fillRef.current.style.transform = `scaleY(${progress})`;
    if (trackRef.current) {
      trackRef.current.dataset.tone = readProgressTone();
    }
  });

  return (
    <div
      ref={trackRef}
      className="scroll-pill"
      data-tone="light"
      role="progressbar"
      aria-label={dictionary.site.progress.label}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <i ref={fillRef} />
    </div>
  );
}
