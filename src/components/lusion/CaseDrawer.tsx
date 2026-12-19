"use client";

import { useEffect } from "react";
import { LandingReel } from "@/components/lusion/LandingReel";
import { useLanguage } from "@/context/LanguageContext";
import type { FeaturedProject } from "@/data/featured";

type CaseDrawerProps = {
  project: FeaturedProject | null;
  onClose: () => void;
};

export function CaseDrawer({ project, onClose }: CaseDrawerProps) {
  const { dictionary } = useLanguage();
  const copy = project ? dictionary.site.work.projects[project.id] : null;

  useEffect(() => {
    if (!project) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project || !copy) return null;

  return (
    <div className="case-drawer" role="dialog" aria-modal="true" aria-labelledby="case-title">
      <button type="button" className="case-backdrop" aria-label={dictionary.site.work.close} onClick={onClose} />
      <div className="case-panel">
        <header className="case-head">
          <div>
            <p className="micro-tags">{project.tags}</p>
            <h2 id="case-title">{copy.title}</h2>
            <p className="muted">
              {copy.role} · {copy.year}
            </p>
          </div>
          <button type="button" className="pill-btn pill-light" onClick={onClose}>
            {dictionary.site.work.close}
          </button>
        </header>
        <p className="case-body">{copy.body}</p>
        <p className="stack-line">{copy.stack}</p>
        {project.live ? (
          <a className="pill-btn pill-blue" href={project.live} target="_blank" rel="noreferrer">
            {dictionary.site.work.live}
          </a>
        ) : null}
        <div className="case-reel">
          <LandingReel src={project.reel} alt={copy.title} liveLabel={dictionary.site.work.liveScroll} />
        </div>
      </div>
    </div>
  );
}
