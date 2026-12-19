"use client";

import { NextPageBand } from "@/components/lusion/NextPageBand";
import { useLanguage } from "@/context/LanguageContext";
import { heroPortrait } from "@/data/portraits";

export function AboutPage() {
  const { dictionary } = useLanguage();
  const pages = dictionary.site.pages;
  const journey = dictionary.site.journey;
  const about = dictionary.site.about;

  return (
    <main className="inner-page about-page" data-nav-theme="light">
      <section className="inner-hero">
        <p className="micro-tags">{pages.aboutKicker}</p>
        <h1>{pages.aboutTitle}</h1>
        <p className="lead">{pages.aboutLead}</p>
      </section>
      <section className="about-portrait-row">
        <figure>
          {/* Native img keeps the approved editorial cutout untouched. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={heroPortrait.src}
            alt={pages.portraitAlt}
            width={heroPortrait.width}
            height={heroPortrait.height}
          />
        </figure>
        <div>
          <p className="micro-tags">{about.kicker}</p>
          <h2>{about.title}</h2>
          <p className="lead">{about.lead}</p>
        </div>
      </section>
      <section className="statement-lusion">
        <ol className="milestone-rows">
          {journey.eras.map((item) => (
            <li key={item.years}>
              <div className="era-row">
                <span>{item.years}</span>
                <strong>{item.title}</strong>
              </div>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </section>
      <section className="about-stack">
        <h2>{pages.stackTitle}</h2>
        <ul>
          {pages.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="capability-grid">
          {about.capabilities.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
        <div className="studio-profile">
          <p className="micro-tags">{pages.studioTitle}</p>
          <p className="lead">{pages.studioBody}</p>
        </div>
      </section>
      <NextPageBand href="/projects" title={dictionary.site.contact.nextProjects} />
    </main>
  );
}
