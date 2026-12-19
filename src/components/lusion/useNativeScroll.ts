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

export type NavTheme = "light" | "dark" | "cobalt";

export function readNavTheme(): NavTheme {
  const probe = 72;
  const cobalt = document.getElementById("cobalt");
  const tunnel = document.getElementById("tunnel");
  const next = document.getElementById("next-page");
  if (next) {
    const rect = next.getBoundingClientRect();
    if (rect.top < probe && rect.bottom > probe) return "dark";
  }
  if (cobalt) {
    const rect = cobalt.getBoundingClientRect();
    if (rect.top < probe && rect.bottom > probe) return "cobalt";
  }
  if (tunnel) {
    const rect = tunnel.getBoundingClientRect();
    if (rect.top < probe && rect.bottom > probe) return "dark";
  }
  return "light";
}
