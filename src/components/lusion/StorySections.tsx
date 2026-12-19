"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { CaseDrawer } from "@/components/lusion/CaseDrawer";
import { LandingReel } from "@/components/lusion/LandingReel";
import { LineReveal } from "@/components/lusion/LineReveal";
import { MagneticPill } from "@/components/lusion/MagneticPill";
import { SplitReveal } from "@/components/lusion/SplitLetters";
import { useNativeScroll, sectionProgress } from "@/components/lusion/useNativeScroll";
import { useLanguage } from "@/context/LanguageContext";
import { archiveProjects, featuredProjects, type FeaturedProject } from "@/data/featured";
import { contact } from "@/data/projects";
import { resumes } from "@/data/resumes";

const TunnelScene = dynamic(() => import("./TunnelScene").then((mod) => mod.TunnelScene), {
  ssr: false,
  loading: () => <div className="scene-fallback tunnel-fallback" />,
});

const CobaltScene = dynamic(() => import("./CobaltScene").then((mod) => mod.CobaltScene), {
  ssr: false,
  loading: () => <div className="scene-fallback cobalt-fallback" />,
});

export function StatementSection() {
  const { dictionary } = useLanguage();
  const journey = dictionary.site.journey;
  return (
    <section id="journey" className="statement-lusion">
      <div className="editorial-split">
        <LineReveal as="h2">{journey.title}</LineReveal>
        <div>
          <p className="lead">{journey.lead}</p>
          <MagneticPill
            tone="light"
            onClick={() => document.getElementById("studio")?.scrollIntoView({ block: "start" })}
          >
            {journey.approach}
          </MagneticPill>
        </div>
      </div>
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
  );
}

export function WorkSection() {
  const { dictionary } = useLanguage();
  const work = dictionary.site.work;
  const [open, setOpen] = useState<FeaturedProject | null>(null);

  return (
    <section id="work" className="work-lusion">
      <div className="work-head">
        <SplitReveal as="h2" text={work.title} />
        <p className="micro-tags">{work.kicker}</p>
      </div>
      <div className="work-grid">
        {featuredProjects.map((project, index) => {
          const copy = work.projects[project.id];
          return (
            <article
              key={project.id}
              className={`work-card ${index % 2 === 1 ? "is-shift" : ""}`}
            >
              <button type="button" className="work-frame" onClick={() => setOpen(project)}>
                <LandingReel
                  src={project.reel}
                  alt={copy.title}
                  liveLabel={work.liveScroll}
                  playing
                />
              </button>
              <p className="micro-tags">{project.tags}</p>
              <div className="work-meta">
                <SplitReveal as="h3" text={copy.title} />
              </div>
            </article>
          );
        })}
      </div>
      <div className="work-cta">
        <MagneticPill tone="see" onClick={() => document.getElementById("archive")?.scrollIntoView({ block: "start" })}>
          {work.seeAll}
        </MagneticPill>
      </div>
      <div id="archive" className="archive-row">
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

export function TunnelSection() {
  const { dictionary } = useLanguage();
  const tunnel = dictionary.site.tunnel;
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), {
      rootMargin: "80px",
      threshold: 0.02,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useNativeScroll(() => setProgress(sectionProgress("tunnel")));
  const milestone = Math.min(3, Math.floor(progress * 4));

  return (
    <section id="tunnel" ref={ref} className="tunnel-lusion">
      <div className="tunnel-sticky">
        <div className="tunnel-chroma" aria-hidden="true" />
        <div className="css-grain" aria-hidden="true" />
        {active ? <TunnelScene active={active} /> : <div className="scene-fallback tunnel-fallback" />}
        <div className="tunnel-copy">
          <p className="micro-tags">{tunnel.kicker}</p>
          <h2>{tunnel.title}</h2>
          <ol>
            {tunnel.milestones.map((item, index) => (
              <li key={item.year} className={index === milestone ? "is-on" : ""}>
                <strong>{item.year}</strong>
                <span>{item.label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function CobaltSection() {
  const { dictionary } = useLanguage();
  const cobalt = dictionary.site.cobalt;
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), {
      rootMargin: "80px",
      threshold: 0.02,
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="cobalt" ref={ref} className="cobalt-lusion">
      <div className="cobalt-sticky">
        {active ? <CobaltScene active={active} /> : <div className="scene-fallback cobalt-fallback" />}
        <div className="cobalt-copy">
          <p className="micro-tags">{cobalt.kicker}</p>
          <h2>{cobalt.title}</h2>
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  const { dictionary, locale } = useLanguage();
  const copy = dictionary.site.contact;
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <section id="contact" className="contact-lusion">
        <div className="contact-cta">
          <SplitReveal as="h2" text={copy.title} />
          <SplitReveal as="p" className="lead" text={copy.lead} />
          <p className="micro-tags">{copy.continue}</p>
        </div>
        <div className="contact-foot">
          <div>
            <strong>{dictionary.site.nav.wordmark}</strong>
            <span>{copy.studio}</span>
          </div>
          <div>
            <p className="micro-tags">{copy.locationLabel}</p>
            <span>{copy.location}</span>
          </div>
          <div>
            <p className="micro-tags">{copy.socials}</p>
            <a href={contact.github} target="_blank" rel="noreferrer">
              {copy.github}
            </a>
            <a href={contact.youtube} target="_blank" rel="noreferrer">
              {copy.youtube}
            </a>
            <a href={contact.mikham} target="_blank" rel="noreferrer">
              {copy.mikham}
            </a>
            <a href={contact.honar} target="_blank" rel="noreferrer">
              {copy.honar}
            </a>
          </div>
          <div>
            <p className="micro-tags">{copy.direct}</p>
            <div className="menu-email">
              <span>{contact.email}</span>
              <button type="button" onClick={() => void copyEmail()} aria-label={dictionary.site.menu.copy}>
                {copied ? "✓" : "→"}
              </button>
            </div>
          </div>
        </div>
        <div className="contact-base">
          <span>©2026 SAEED MAHJOBI</span>
          <span>{copy.studio}</span>
          <span>{locale === "fa" ? dictionary.profile.persian : dictionary.profile.english}</span>
          <button
            type="button"
            className="back-top"
            aria-label={copy.top}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            ↑
          </button>
        </div>
      </section>
      <section id="next-page" className="next-page">
        <p className="micro-tags">{copy.nextKicker}</p>
        <h2>{copy.nextTitle}</h2>
        <div className="next-progress" aria-hidden="true">
          <i />
          <span>→</span>
        </div>
        <div className="next-actions">
          <button type="button" onClick={() => document.getElementById("work")?.scrollIntoView({ block: "start" })}>
            {copy.nextProjects}
          </button>
          <a href={locale === "fa" ? resumes.fa : resumes.en} target="_blank" rel="noreferrer">
            {copy.nextResume}
          </a>
        </div>
        <div className="next-crosses" aria-hidden="true">
          <span>+</span>
          <span>+</span>
          <span>+</span>
          <span>+</span>
          <span>+</span>
        </div>
      </section>
    </>
  );
}

export function StudioAnchor() {
  return <div id="studio" className="studio-anchor" />;
}
