"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export function Preloader() {
  const { dictionary } = useLanguage();
  const [count, setCount] = useState(0);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("psm-preloaded") === "1") {
        setGone(true);
        return;
      }
    } catch {
      /* ignore */
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const started = performance.now();
    const duration = reduced ? 180 : 1800;
    let raf = 0;
    let goneTimer = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - started) / duration);
      setCount(Math.round(t * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        goneTimer = window.setTimeout(() => {
          try {
            sessionStorage.setItem("psm-preloaded", "1");
          } catch {
            /* ignore */
          }
          setGone(true);
        }, reduced ? 40 : 120);
      }
    };

    raf = requestAnimationFrame(tick);
    const failSafe = window.setTimeout(() => {
      setCount(100);
      setGone(true);
    }, 2200);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(goneTimer);
      window.clearTimeout(failSafe);
    };
  }, []);

  if (gone) return null;

  const label = String(count).padStart(3, "0");

  return (
    <div
      className="preloader"
      role="status"
      aria-live="polite"
      aria-label={dictionary.site.hero.loading}
    >
      <p className="preloader-count">{label}</p>
      <div className="preloader-bar" aria-hidden="true">
        <i style={{ transform: `scaleX(${count / 100})` }} />
      </div>
    </div>
  );
}
