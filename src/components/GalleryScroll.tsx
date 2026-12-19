"use client";

import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { mirrorX } from "@/lib/direction";
import { scrollTuning } from "@/lib/motion";
import {
  canvasClockIsLive,
  registerScrollDriver,
  registerScroller,
  scrollProgress,
  setScrollProgress,
  snapScrollProgress,
  stepSmoothed,
  syncReducedMotion,
} from "@/lib/scrollProgress";

/** Lenis is the only smoother. The WebGL frame calls the registered driver. */
export function GalleryScroll() {
  const { dir } = useLanguage();

  useEffect(() => {
    syncReducedMotion();
    const reduced = scrollProgress.reducedMotion;
    const lenis = new Lenis({
      autoRaf: false,
      anchors: true,
      smoothWheel: !reduced,
      lerp: reduced ? 1 : scrollTuning.lerp,
      wheelMultiplier: scrollTuning.wheelMultiplier,
      touchMultiplier: scrollTuning.touchMultiplier,
      virtualScroll: (data) => {
        data.deltaX = mirrorX(data.deltaX, dir);
        return true;
      },
    });

    const publish = () => setScrollProgress(lenis.progress);
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const applyMotion = (next: boolean) => {
      syncReducedMotion(next);
      lenis.options.lerp = next ? 1 : scrollTuning.lerp;
      lenis.options.smoothWheel = !next;
      if (next) {
        lenis.scrollTo(window.scrollY, { immediate: true, force: true });
        publish();
        snapScrollProgress();
      }
    };

    let lastTick = Number.NaN;
    const tick = (time: number) => {
      if (media.matches !== scrollProgress.reducedMotion) applyMotion(media.matches);
      if (Math.abs(time - lastTick) < 2) return;
      lastTick = time;
      lenis.raf(time);
      publish();
      stepSmoothed();
    };

    const unsubscribe = lenis.on("scroll", publish);
    registerScrollDriver(tick);
    registerScroller({
      scrollTo(target, options) {
        const immediate = options?.immediate || scrollProgress.reducedMotion;
        lenis.scrollTo(target, {
          offset: options?.offset ?? 0,
          immediate,
          force: true,
        });
        if (immediate) {
          publish();
          snapScrollProgress();
        }
      },
    });

    const onMotion = () => applyMotion(media.matches);
    media.addEventListener("change", onMotion);

    let raf = 0;
    const boot = (now: number) => {
      if (canvasClockIsLive()) {
        raf = 0;
        return;
      }
      tick(now);
      raf = requestAnimationFrame(boot);
    };
    raf = requestAnimationFrame(boot);
    publish();
    snapScrollProgress();

    return () => {
      if (raf) cancelAnimationFrame(raf);
      media.removeEventListener("change", onMotion);
      registerScrollDriver(null);
      registerScroller(null);
      unsubscribe();
      lenis.destroy();
    };
  }, [dir]);

  return null;
}
