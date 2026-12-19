"use client";

import { useEffect } from "react";

/** Passive native scroll + rAF. Never hijacks wheel or touch. */
export function useNativeScroll(onFrame: () => void) {
  useEffect(() => {
    let raf = 0;
    const paint = () => {
      raf = 0;
      onFrame();
    };
    const request = () => {
      if (raf) return;
      raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, [onFrame]);
}

export function sectionProgress(id: string) {
  const node = document.getElementById(id);
  if (!node) return 0;
  const rect = node.getBoundingClientRect();
  const travel = Math.max(1, node.offsetHeight - window.innerHeight);
  return Math.min(1, Math.max(0, -rect.top / travel));
}

export type NavTheme = "light" | "dark" | "cobalt" | "red";

function sectionHits(id: string, probe: number) {
  const node = document.getElementById(id);
  if (!node) return false;
  const rect = node.getBoundingClientRect();
  return rect.top < probe && rect.bottom > probe;
}

export function readNavTheme(): NavTheme {
  const probe = 72;
  const pageTheme = document.querySelector("[data-nav-theme]")?.getAttribute("data-nav-theme");
  if (pageTheme === "light" && !sectionHits("next-page", probe)) return "light";
  if (sectionHits("next-page", probe)) return "dark";
  if (sectionHits("cobalt", probe)) return "cobalt";
  if (sectionHits("tunnel", probe) || sectionHits("centerpiece", probe)) return "dark";
  if (sectionHits("reel", probe)) return "red";
  return "light";
}

export function readProgressTone(): "light" | "invert" {
  const probe = window.innerHeight * 0.5;
  if (
    sectionHits("reel", probe) ||
    sectionHits("centerpiece", probe) ||
    sectionHits("tunnel", probe) ||
    sectionHits("cobalt", probe) ||
    sectionHits("next-page", probe)
  ) {
    return "invert";
  }
  return "light";
}
