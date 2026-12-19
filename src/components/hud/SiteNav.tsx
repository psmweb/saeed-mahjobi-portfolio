"use client";

import { useState } from "react";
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
  const nav = dictionary.site.nav;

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
        SM
      </a>
      <nav className={`nav-links ${open ? "is-open" : ""}`} aria-label={dictionary.nav.aria}>
        {LINKS.map((link) => (
          <button key={link.id} type="button" onClick={() => go(link.id)}>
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
          {nav.cv}
        </a>
        <button type="button" className="menu-toggle" aria-label={nav.menu} onClick={() => setOpen((value) => !value)}>
          {open ? "×" : "☰"}
        </button>
      </div>
    </header>
  );
}
