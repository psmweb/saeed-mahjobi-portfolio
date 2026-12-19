"use client";

import { useEffect } from "react";
import { ScrollReel } from "@/components/exhibition/ScrollReel";
import { useLanguage } from "@/context/LanguageContext";
import type { Project } from "@/data/projects";

type CaseStudyProps = {
  project: Project | null;
  onClose: () => void;
};

export function CaseStudy({ project, onClose }: CaseStudyProps) {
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
    <div className="case-study" role="dialog" aria-modal="true" aria-labelledby="case-title">
      <button type="button" className="case-backdrop" aria-label={dictionary.site.work.close} onClick={onClose} />
      <div className="case-panel">
        <header className="case-head">
          <div>
            <p className="kicker">{copy.year}</p>
            <h2 id="case-title">{copy.title}</h2>
            <p className="muted">{copy.role}</p>
          </div>
          <button type="button" className="text-link" onClick={onClose}>
            {dictionary.site.work.close}
          </button>
        </header>
        <p className="case-body">{copy.body}</p>
        <p className="stack-line">{copy.stack}</p>
        {project.live ? (
          <a className="text-link" href={project.live} target="_blank" rel="noreferrer">
            {dictionary.site.work.live}
          </a>
        ) : null}
        {project.reel ? (
          <div className="case-reel">
            <ScrollReel src={project.reel} alt={copy.title} />
          </div>
        ) : null}
      </div>
    </div>
  );
}
