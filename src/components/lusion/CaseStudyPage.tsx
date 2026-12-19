"use client";

import { LandingReel } from "@/components/lusion/LandingReel";
import { NextPageBand } from "@/components/lusion/NextPageBand";
import { TransitionLink } from "@/components/lusion/PageTransition";
import { useLanguage } from "@/context/LanguageContext";
import { caseBySlug, nextCase } from "@/data/caseStudies";

export function CaseStudyPage({ slug }: { slug: string }) {
  const { dictionary } = useLanguage();
  const study = caseBySlug(slug);
  const pages = dictionary.site.pages;
  const work = dictionary.site.work;

  if (!study) {
    return (
      <main className="inner-page" data-nav-theme="light">
        <section className="inner-hero">
          <h1>{pages.projectsTitle}</h1>
          <TransitionLink href="/projects">{dictionary.site.nav.projects}</TransitionLink>
        </section>
      </main>
    );
  }

  const copy = work.projects[study.copyId];
  const upcoming = nextCase(study.slug);
  const nextCopy = work.projects[upcoming.copyId];

  return (
    <main className="inner-page case-page" data-nav-theme="light">
      <section className="inner-hero">
        <p className="micro-tags">{pages.caseKicker}</p>
        <h1>{copy.title}</h1>
        <p className="muted">
          {copy.role} · {copy.year}
        </p>
        <p className="stack-line">{copy.stack}</p>
        <p className="lead">{copy.body}</p>
        {study.live ? (
          <a className="pill-btn pill-blue" href={study.live} target="_blank" rel="noreferrer">
            {work.live}
          </a>
        ) : null}
      </section>
      <section className="case-reel-stage">
        <LandingReel src={study.reel} alt={copy.title} liveLabel={work.liveScroll} playing />
      </section>
      <section className="case-breakdown">
        <article>
          <p className="micro-tags">{pages.architecture}</p>
          <p>{copy.architecture}</p>
        </article>
        <article>
          <p className="micro-tags">{pages.impact}</p>
          <p>{copy.impact}</p>
        </article>
      </section>
      <NextPageBand href={`/projects/${upcoming.slug}`} title={`${pages.nextProject} ${nextCopy.title}`} />
    </main>
  );
}
