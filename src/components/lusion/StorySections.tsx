"use client";

import { useState } from "react";
import { CaseDrawer } from "@/components/lusion/CaseDrawer";
import { LandingReel } from "@/components/lusion/LandingReel";
import { LineReveal } from "@/components/lusion/LineReveal";
import { MagneticPill } from "@/components/lusion/MagneticPill";
import { StudioAccent } from "@/components/lusion/StudioAccent";
import { useLanguage } from "@/context/LanguageContext";
import { archiveProjects, featuredProjects, type FeaturedProject } from "@/data/featured";
import { heroPortrait } from "@/data/portraits";
import { contact } from "@/data/projects";
import { resumes } from "@/data/resumes";

export function StatementSection() {
  const { dictionary } = useLanguage();
  return (
    <section className="statement-lusion">
      <h1>
        <LineReveal as="span">{dictionary.site.hero.headline}</LineReveal>
        <LineReveal as="span">{dictionary.site.hero.headlineAccent}</LineReveal>
      </h1>
      <p>{dictionary.site.hero.thesis}</p>
    </section>
  );
}

export function JourneySection() {
  const { dictionary } = useLanguage();
  const journey = dictionary.site.journey;
  const [era, setEra] = useState(0);

  return (
    <section id="journey" className="journey-lusion">
      <div className="editorial-split">
        <LineReveal as="h2">{journey.title}</LineReveal>
        <div>
          <p className="lead">{journey.lead}</p>
          <MagneticPill
            tone="blue"
            onClick={() => document.getElementById("studio")?.scrollIntoView({ block: "start" })}
          >
            {dictionary.site.hero.aboutPath}
          </MagneticPill>
        </div>
      </div>
      <div className="portrait-pair">
        <figure data-parallax="-0.04">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/me-2020.jpg" alt={journey.origin} />
          <figcaption>
            <strong>2020</strong>
            <span>{journey.origin}</span>
          </figcaption>
        </figure>
        <figure data-parallax="0.05">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={heroPortrait.src} alt={journey.now} />
          <figcaption>
            <strong>2026</strong>
            <span>{journey.now}</span>
          </figcaption>
        </figure>
      </div>
      <ol className="milestone-rows">
        {journey.eras.map((item, index) => (
          <li key={item.years}>
            <button type="button" className={index === era ? "is-on" : ""} onClick={() => setEra(index)}>
              <span>{item.years}</span>
              <strong>{item.title}</strong>
              <em>{index === era ? "−" : "+"}</em>
            </button>
            {index === era ? <p>{item.body}</p> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}

export function WorkSection() {
  const { dictionary } = useLanguage();
  const work = dictionary.site.work;
  const [open, setOpen] = useState<FeaturedProject | null>(null);

  return (
    <section id="work" className="work-lusion">
      <div className="editorial-split">
        <LineReveal as="h2">{work.title}</LineReveal>
        <div>
          <p className="lead">{work.lead}</p>
          <MagneticPill tone="blue" onClick={() => document.getElementById("contact")?.scrollIntoView({ block: "start" })}>
            {dictionary.site.hero.seeAll}
          </MagneticPill>
        </div>
      </div>
      <div className="work-grid">
        {featuredProjects.map((project, index) => {
          const copy = work.projects[project.id];
          return (
            <article
              key={project.id}
              className={`work-card ${index % 2 === 1 ? "is-shift" : ""}`}
              data-parallax={index % 2 === 1 ? "0.035" : "-0.03"}
            >
              <button type="button" className="work-frame" onClick={() => setOpen(project)}>
                <LandingReel src={project.reel} alt={copy.title} liveLabel={work.liveScroll} />
              </button>
              <p className="micro-tags">{project.tags}</p>
              <div className="work-meta">
                <h3>{copy.title}</h3>
                <span>{copy.year}</span>
              </div>
            </article>
          );
        })}
      </div>
      <div className="archive-row">
        <p className="micro-tags">{work.archive}</p>
        <p className="lead">{work.archiveLead}</p>
        <ul>
          {archiveProjects.map((id) => (
            <li key={id}>
              <span>{work.projects[id].title}</span>
              <small>{work.projects[id].stack}</small>
            </li>
          ))}
        </ul>
      </div>
      <CaseDrawer project={open} onClose={() => setOpen(null)} />
    </section>
  );
}

export function StudioSection() {
  const { dictionary } = useLanguage();
  const about = dictionary.site.about;
  return (
    <section id="studio" className="studio-lusion">
      <div className="studio-copy">
        <p className="micro-tags">{about.kicker}</p>
        <LineReveal as="h2">{about.title}</LineReveal>
        <p className="lead">{about.lead}</p>
        <ol className="capability-rows">
          {about.capabilities.map((item, index) => (
            <li key={item.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <StudioAccent />
    </section>
  );
}

export function ContactSection() {
  const { dictionary, locale } = useLanguage();
  const copy = dictionary.site.contact;
  return (
    <section id="contact" className="contact-lusion">
      <div className="contact-cta">
        <p className="micro-tags">{copy.kicker}</p>
        <LineReveal as="h2">{copy.title}</LineReveal>
        <MagneticPill tone="dark" onClick={() => { window.location.href = `mailto:${contact.email}`; }}>
          {dictionary.site.nav.talk}
        </MagneticPill>
      </div>
      <div className="contact-foot">
        <a href={`mailto:${contact.email}`}>{contact.email}</a>
        <a href={contact.github} target="_blank" rel="noreferrer">
          github.com/psmweb
        </a>
        <a href={contact.mikham} target="_blank" rel="noreferrer">
          mikham.me
        </a>
        <a href={contact.honar} target="_blank" rel="noreferrer">
          honarmarket.com
        </a>
        <a href={resumes.en} target="_blank" rel="noreferrer">
          {copy.resumeEn}
        </a>
        <a href={resumes.fa} target="_blank" rel="noreferrer">
          {copy.resumeFa}
        </a>
        <span>{locale === "fa" ? dictionary.profile.persian : dictionary.profile.english}</span>
      </div>
    </section>
  );
}
