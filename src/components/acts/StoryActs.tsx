"use client";

import { useEffect, useMemo, useState } from "react";
import { CaseStudy } from "@/components/exhibition/CaseStudy";
import { ScrollReel } from "@/components/exhibition/ScrollReel";
import { useLanguage } from "@/context/LanguageContext";
import { heroPortrait } from "@/data/portraits";
import { catalogProjects, contact, exhibitProjects, type Project } from "@/data/projects";
import { resumes } from "@/data/resumes";

export function HeroSection() {
  const { dictionary, locale } = useLanguage();
  const hero = dictionary.site.hero;
  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <section id="hero" className="act hero-act">
      <div className="hero-stage">
        <div className="portrait-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={heroPortrait.src} alt={dictionary.brand.name} />
          <figure className="preview-card preview-yadaki">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/reel-yadaki.webp" alt="" />
          </figure>
          <figure className="preview-card preview-mikham">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/reel-mikham.webp" alt="" />
            <figcaption className="preview-caption">
              <span>
                <strong>{hero.mikhamCaption}</strong>
                <small>{hero.mikhamMeta}</small>
              </span>
              <em>
                <i />
                {hero.live}
              </em>
            </figcaption>
          </figure>
        </div>
      </div>
      <div className="hero-copy">
        <p className="eyebrow">
          <span className="eyebrow-dot" />
          {hero.kicker}
          <span className="webgl-pill">WEBGL · 3D</span>
        </p>
        <h1 className={locale === "en" ? "hero-name is-latin" : "hero-name"}>
          <span>{hero.nameLine1}</span>
          <span className="hero-name-swipe">
            <span>{hero.nameLine2}</span>
          </span>
        </h1>
        <div className="hero-meta">
          <p className="hero-role">
            <i />
            {hero.alias}
          </p>
          <p className="hero-thesis">{hero.thesis}</p>
        </div>
        <div className="hero-evolution">
          <div className="evo-block">
            <strong>{hero.wereYear}</strong>
            <span>{hero.were}</span>
          </div>
          <span className="evo-arrow" aria-hidden="true">
            ←
          </span>
          <div className="evo-block is-now">
            <strong>{hero.becameYear}</strong>
            <span>{hero.became}</span>
          </div>
          <p className="evo-caption">{hero.caption}</p>
        </div>
        <div className="hero-cta">
          <button type="button" className="btn-primary" onClick={() => go("work")}>
            <span className="btn-knob">←</span>
            {hero.seeWork}
          </button>
          <button type="button" className="btn-ghost" onClick={() => go("about")}>
            {hero.studio}
          </button>
        </div>
      </div>
    </section>
  );
}

export function JourneySection() {
  const { dictionary } = useLanguage();
  const journey = dictionary.site.journey;
  const [era, setEra] = useState(0);

  useEffect(() => {
    const node = document.getElementById("journey");
    if (!node) return;
    const onScroll = () => {
      const rect = node.getBoundingClientRect();
      const travel = Math.max(1, node.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      setEra(Math.min(3, Math.floor(progress * 4)));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const current = journey.eras[era];

  return (
    <section id="journey" className="act journey-act">
      <div className="journey-sticky">
        <div className="journey-photos">
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/me-2020.jpg" alt={journey.origin} />
            <figcaption>{journey.origin}</figcaption>
          </figure>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={heroPortrait.src} alt={journey.now} />
            <figcaption>{journey.now}</figcaption>
          </figure>
        </div>
        <div className="journey-copy">
          <p className="kicker">{journey.kicker}</p>
          <h2>{journey.title}</h2>
          <p className="lead">{journey.lead}</p>
          <ol className="era-index">
            {journey.eras.map((item, index) => (
              <li key={item.years} className={index === era ? "is-active" : ""}>
                <span>{item.years}</span>
                {item.title}
              </li>
            ))}
          </ol>
          <article className="era-card">
            <p className="kicker">{current.years}</p>
            <h3>{current.title}</h3>
            <p>{current.body}</p>
            <ul>
              {current.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

export function WorkSection() {
  const { dictionary } = useLanguage();
  const work = dictionary.site.work;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [open, setOpen] = useState<Project | null>(null);
  const project = exhibitProjects[active];
  const copy = work.projects[project.id];

  useEffect(() => {
    const node = document.getElementById("work");
    if (!node) return;
    const onScroll = () => {
      if (window.innerWidth < 900) return;
      const rect = node.getBoundingClientRect();
      const travel = Math.max(1, node.offsetHeight - window.innerHeight);
      const progress = Math.min(0.999, Math.max(0, -rect.top / travel));
      setActive(Math.floor(progress * exhibitProjects.length));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const neighbors = useMemo(() => {
    const prev = exhibitProjects[(active - 1 + exhibitProjects.length) % exhibitProjects.length];
    const next = exhibitProjects[(active + 1) % exhibitProjects.length];
    return { prev, next };
  }, [active]);

  return (
    <section id="work" className="act work-act" style={{ ["--work-travel" as string]: `${exhibitProjects.length * 100}svh` }}>
      <div className="work-sticky">
        <div className="work-head">
          <p className="kicker">{work.kicker}</p>
          <h2>{work.title}</h2>
          <p className="lead">{work.lead}</p>
        </div>
        <div className="exhibit-stage">
          <button
            type="button"
            className="exhibit-side"
            onClick={() => setActive((value) => (value - 1 + exhibitProjects.length) % exhibitProjects.length)}
          >
            {work.projects[neighbors.prev.id].title}
          </button>
          <article
            className="exhibit-frame"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <ScrollReel src={project.reel!} alt={copy.title} paused={paused} />
            <div className="exhibit-meta">
              <p className="live-badge">
                <i />
                {paused ? work.pause : dictionary.site.hero.live}
              </p>
              <p className="kicker">{copy.year}</p>
              <h3>{copy.title}</h3>
              <p>{copy.role}</p>
              <p className="stack-line">{copy.stack}</p>
              <div className="exhibit-actions">
                <button type="button" onClick={() => setOpen(project)}>
                  {work.open}
                </button>
                {project.live ? (
                  <a href={project.live} target="_blank" rel="noreferrer">
                    {work.live}
                  </a>
                ) : null}
              </div>
            </div>
          </article>
          <button
            type="button"
            className="exhibit-side"
            onClick={() => setActive((value) => (value + 1) % exhibitProjects.length)}
          >
            {work.projects[neighbors.next.id].title}
          </button>
        </div>
        <div className="work-mobile-list">
          {exhibitProjects.map((item) => {
            const itemCopy = work.projects[item.id];
            return (
              <article key={item.id} className="mobile-exhibit">
                <ScrollReel src={item.reel!} alt={itemCopy.title} />
                <h3>{itemCopy.title}</h3>
                <p>{itemCopy.role}</p>
                <p className="stack-line">{itemCopy.stack}</p>
                <button type="button" onClick={() => setOpen(item)}>
                  {work.open}
                </button>
              </article>
            );
          })}
        </div>
        <ul className="project-pills">
          {exhibitProjects.map((item, index) => (
            <li key={item.id}>
              <button type="button" className={index === active ? "is-on" : ""} onClick={() => setActive(index)}>
                {work.projects[item.id].title}
              </button>
            </li>
          ))}
        </ul>
        <ul className="catalog-row">
          {catalogProjects.map((item) => (
            <li key={item.id}>
              <strong>{work.projects[item.id].title}</strong>
              <span>{work.projects[item.id].stack}</span>
            </li>
          ))}
        </ul>
      </div>
      <CaseStudy project={open} onClose={() => setOpen(null)} />
    </section>
  );
}

export function AboutSection() {
  const { dictionary } = useLanguage();
  const about = dictionary.site.about;
  return (
    <section id="about" className="act about-act">
      <p className="kicker">{about.kicker}</p>
      <h2>{about.title}</h2>
      <p className="lead">{about.lead}</p>
      <div className="capability-grid">
        {about.capabilities.map((item) => (
          <article key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ContactSection() {
  const { dictionary, locale } = useLanguage();
  const copy = dictionary.site.contact;
  return (
    <section id="contact" className="act contact-act">
      <p className="kicker">{copy.kicker}</p>
      <h2>{copy.title}</h2>
      <p className="lead">{copy.lead}</p>
      <div className="contact-links">
        <a href={`mailto:${contact.email}`}>
          {copy.email}
          <span>{contact.email}</span>
        </a>
        <a href={contact.github} target="_blank" rel="noreferrer">
          {copy.github}
          <span>github.com/psmweb</span>
        </a>
        <a href={contact.mikham} target="_blank" rel="noreferrer">
          {copy.mikham}
          <span>mikham.me</span>
        </a>
        <a href={contact.honar} target="_blank" rel="noreferrer">
          {copy.honar}
          <span>honarmarket.com</span>
        </a>
      </div>
      <div className="resume-row">
        <a href={resumes.en} target="_blank" rel="noreferrer">
          {copy.resumeEn}
        </a>
        <a href={resumes.fa} target="_blank" rel="noreferrer">
          {copy.resumeFa}
        </a>
        <span className="muted">{locale === "fa" ? dictionary.profile.persian : dictionary.profile.english}</span>
      </div>
    </section>
  );
}
