"use client";

import { useEffect, useMemo, useState } from "react";
import { LandingReel } from "@/components/lusion/LandingReel";
import { useLanguage } from "@/context/LanguageContext";
import { featuredProjects, type FeaturedId, type FeaturedProject } from "@/data/featured";

const FRAME_IDS: readonly FeaturedId[] = ["yadaki", "mikham", "sandoq"];

export function ReelStage() {
  const { dictionary } = useLanguage();
  const work = dictionary.site.work;
  const reel = dictionary.site.reel;
  const frames = useMemo(
    () => FRAME_IDS.map((id) => featuredProjects.find((project) => project.id === id)).filter(Boolean) as FeaturedProject[],
    [],
  );
  const [playing, setPlaying] = useState(true);
  const [open, setOpen] = useState<FeaturedProject | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section id="reel" className="reel-lusion">
      <div className="reel-stage">
        <div className="reel-frames">
          {frames.map((project) => {
            const copy = work.projects[project.id];
            return (
              <button
                key={project.id}
                type="button"
                className="reel-phone"
                onClick={() => setOpen(project)}
                aria-label={`${work.open}: ${copy.title}`}
              >
                <LandingReel src={project.reel} alt={copy.title} liveLabel={work.liveScroll} playing={playing} />
              </button>
            );
          })}
        </div>
        <div className="reel-overlay">
          <span className="reel-word">{reel.playWord}</span>
          <button
            type="button"
            className="reel-play"
            onClick={() => setPlaying((value) => !value)}
            aria-label={playing ? reel.pause : reel.play}
          >
            <i aria-hidden="true" className="is-play" />
          </button>
          <span className="reel-word">{reel.reelWord}</span>
        </div>
      </div>
      {open ? (
        <div className="reel-lightbox" role="dialog" aria-modal="true" aria-labelledby="reel-lightbox-title">
          <button type="button" className="case-backdrop" aria-label={work.close} onClick={() => setOpen(null)} />
          <div className="reel-lightbox-panel">
            <header className="case-head">
              <div>
                <p className="micro-tags">{open.tags}</p>
                <h2 id="reel-lightbox-title">{work.projects[open.id].title}</h2>
              </div>
              <button type="button" className="pill-btn pill-light" onClick={() => setOpen(null)}>
                {work.close}
              </button>
            </header>
            <div className="reel-lightbox-reel">
              <LandingReel
                src={open.reel}
                alt={work.projects[open.id].title}
                liveLabel={work.liveScroll}
                playing
              />
            </div>
            <div className="reel-switcher" role="tablist" aria-label={work.reel}>
              {featuredProjects.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={item.id === open.id}
                  className={item.id === open.id ? "is-on" : ""}
                  onClick={() => setOpen(item)}
                >
                  {work.projects[item.id].title}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
