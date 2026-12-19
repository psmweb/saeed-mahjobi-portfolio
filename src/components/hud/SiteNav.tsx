"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { resumes } from "@/data/resumes";
import { scrollToAct } from "@/lib/scrollProgress";

const LINKS = [
  { id: "work", key: "work" },
  { id: "journey", key: "journey" },
  { id: "about", key: "about" },
  { id: "contact", key: "contact" },
] as const;

export function SiteNav() {
  const { locale, dictionary, toggleLocale } = useLanguage();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("hero");
  const nav = dictionary.site.nav;

  useEffect(() => {
    const ids = ["hero", "work", "journey", "about", "contact"];
    const onScroll = () => {
      const mark = window.scrollY + window.innerHeight * 0.35;
      let current = "hero";
      for (const id of ids) {
        const node = document.getElementById(id);
        if (node && node.offsetTop <= mark) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    scrollToAct(id);
    setOpen(false);
  };

  return (
    <header className="site-nav">
      <a
        href="#hero"
        className="nav-brand"
        onClick={(event) => {
          event.preventDefault();
          go("hero");
        }}
      >
        <span className="nav-logo">SM</span>
        <span className="nav-who">
          {dictionary.brand.name} · {dictionary.site.hero.alias}
        </span>
      </a>
      <nav className={`nav-links ${open ? "is-open" : ""}`} aria-label={dictionary.nav.aria}>
        {LINKS.map((link) => (
          <button
            key={link.id}
            type="button"
            className={active === link.id ? "is-on" : ""}
            onClick={() => go(link.id)}
          >
            {nav[link.key]}
          </button>
        ))}
      </nav>
      <div className="nav-end">
        <button type="button" className="lang-toggle" onClick={toggleLocale} aria-label={dictionary.nav.languageToggle}>
          <span className={locale === "en" ? "is-on" : ""}>EN</span>
          <span aria-hidden>/</span>
          <span className={locale === "fa" ? "is-on" : ""}>FA</span>
        </button>
        <a className="cv-link" href={locale === "fa" ? resumes.fa : resumes.en} target="_blank" rel="noreferrer">
          {nav.cv} ↓
        </a>
        <button type="button" className="menu-toggle" aria-label={nav.menu} onClick={() => setOpen((value) => !value)}>
          {open ? "×" : "☰"}
        </button>
      </div>
    </header>
  );
}
