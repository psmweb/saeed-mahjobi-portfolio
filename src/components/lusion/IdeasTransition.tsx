"use client";

import { useEffect, useRef } from "react";
import { useNativeScroll } from "@/components/lusion/useNativeScroll";
import { useLanguage } from "@/context/LanguageContext";

const SQUIGGLE =
  "M6 52 C 28 18, 46 78, 74 40 C 96 12, 118 84, 152 46 C 176 18, 198 80, 236 38 C 262 8, 286 86, 328 50 C 356 22, 378 78, 418 36 C 446 10, 470 84, 512 48 C 540 20, 566 76, 608 42 C 636 18, 662 70, 694 44";

export function IdeasTransition() {
  const { dictionary } = useLanguage();
  const pathRef = useRef<SVGPathElement>(null);
  const lengthRef = useRef(1);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const length = path.getTotalLength();
    lengthRef.current = length;
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = `${length}`;
  }, []);

  useNativeScroll(() => {
    const path = pathRef.current;
    if (!path) return;
    const node = document.getElementById("ideas");
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const start = window.innerHeight * 0.92;
    const end = window.innerHeight * 0.18;
    const progress = Math.min(1, Math.max(0, (start - rect.top) / Math.max(1, start - end)));
    path.style.strokeDashoffset = `${lengthRef.current * (1 - progress)}`;
  });

  return (
    <section id="ideas" className="ideas-lusion">
      <h2>{dictionary.site.ideas.title}</h2>
      <svg className="ideas-squiggle" viewBox="0 0 700 92" aria-hidden="true">
        <path ref={pathRef} d={SQUIGGLE} fill="none" stroke="#1A2FFB" strokeWidth="7" strokeLinecap="round" />
      </svg>
    </section>
  );
}
