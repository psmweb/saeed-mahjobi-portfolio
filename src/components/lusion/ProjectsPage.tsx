"use client";

import { useMemo, useState } from "react";
import { LandingReel } from "@/components/lusion/LandingReel";
import { NextPageBand } from "@/components/lusion/NextPageBand";
import { TransitionLink } from "@/components/lusion/PageTransition";
import { useLanguage } from "@/context/LanguageContext";
import { caseFilters, caseStudies, type CaseFilter } from "@/data/caseStudies";

export function ProjectsPage() {
  const { dictionary } = useLanguage();
  const pages = dictionary.site.pages;
  const work = dictionary.site.work;
  const [filter, setFilter] = useState<CaseFilter>("all");

  const items = useMemo(
    () => (filter === "all" ? caseStudies : caseStudies.filter((item) => item.filters.includes(filter))),
    [filter],
  );

  return (
    <main className="inner-page projects-page" data-nav-theme="light">
      <section className="inner-hero">
        <p className="micro-tags">{pages.projectsKicker}</p>
        <h1>{pages.projectsTitle}</h1>
        <p className="lead">{pages.projectsLead}</p>
      </section>
      <div className="filter-row" role="tablist" aria-label={pages.projectsTitle}>
        {caseFilters.map((id) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={filter === id}
            className={filter === id ? "is-on" : ""}
            onClick={() => setFilter(id)}
          >
            {dictionary.site.filters[id]}
          </button>
        ))}
      </div>
      <div className="work-grid archive-grid">
        {items.map((project, index) => {
          const copy = work.projects[project.copyId];
          return (
            <article key={project.slug} className={`work-card ${index % 2 === 1 ? "is-shift" : ""}`}>
              <TransitionLink href={`/projects/${project.slug}`} className="work-frame" label={copy.title}>
                <LandingReel src={project.reel} alt={copy.title} liveLabel={work.liveScroll} playing />
              </TransitionLink>
              <p className="micro-tags">{project.tags}</p>
              <div className="work-meta">
                <h3>{copy.title}</h3>
              </div>
            </article>
          );
        })}
      </div>
      <NextPageBand href="/contact" title={dictionary.site.contact.nextContact} />
    </main>
  );
}
