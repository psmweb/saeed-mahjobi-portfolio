"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export function Preloader() {
  const { locale, dictionary } = useLanguage();
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"load" | "exit" | "gone">("load");

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const started = performance.now();
    const duration = reduced ? 140 : 620;
    let raf = 0;
    let failSafe = 0;
    let exitTimer = 0;
    let goneTimer = 0;

    const finish = () => {
      setCount(100);
      setPhase("exit");
      goneTimer = window.setTimeout(() => setPhase("gone"), reduced ? 40 : 280);
    };

    const tick = (now: number) => {
      const t = Math.min(1, (now - started) / duration);
      setCount(Math.round(t * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        finish();
      }
    };

    raf = requestAnimationFrame(tick);
    failSafe = window.setTimeout(finish, 1000);
    exitTimer = window.setTimeout(() => setPhase("gone"), 1150);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(failSafe);
      window.clearTimeout(exitTimer);
      window.clearTimeout(goneTimer);
    };
  }, []);

  if (phase === "gone") return null;

  const label = String(count).padStart(2, "0");

  return (
    <div
      className={`preloader ${phase === "exit" ? "is-exit" : ""}`}
      role="status"
      aria-live="polite"
      aria-label={dictionary.site.hero.loading}
    >
      <p className="preloader-brand">{locale === "fa" ? "سعید محجوبی" : "SAEED MAHJOBI"}</p>
      <p className="preloader-count">{label}</p>
      <div className="preloader-bar" aria-hidden="true">
        <i style={{ transform: `scaleX(${count / 100})` }} />
      </div>
    </div>
  );
}
