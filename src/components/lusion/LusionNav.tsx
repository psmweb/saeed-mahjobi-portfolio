"use client";

import { useState } from "react";
import { MagneticPill } from "@/components/lusion/MagneticPill";
import { useLanguage } from "@/context/LanguageContext";
import { resumes } from "@/data/resumes";

const LINKS = [
  { id: "work", key: "work" },
  { id: "journey", key: "journey" },
  { id: "studio", key: "about" },
  { id: "resume", key: "resume" },
  { id: "contact", key: "contact" },
] as const;

function goTo(id: string) {
  if (id === "resume") return;
  document.getElementById(id)?.scrollIntoView({ block: "start" });
}

export function LusionNav() {
  const { locale, dictionary, toggleLocale } = useLanguage();
  const [open, setOpen] = useState(false);
  const nav = dictionary.site.nav;

  return (
    <>
      <header className="lusion-nav">
        <a
          href="#hero"
          className="wordmark"
          onClick={(event) => {
            event.preventDefault();
            goTo("hero");
          }}
        >
          {locale === "fa" ? "سعید محجوبی" : "SAEED MAHJOBI"}
        </a>
        <div className="nav-pills">
          <MagneticPill tone="lang" onClick={toggleLocale} aria-label={dictionary.nav.languageToggle}>
            EN / FA
          </MagneticPill>
          <MagneticPill tone="talk" onClick={() => goTo("contact")}>
            {nav.talk}
          </MagneticPill>
          <MagneticPill tone="menu" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
            {open ? nav.close : nav.menu}
          </MagneticPill>
        </div>
      </header>
      <div className={`menu-drawer ${open ? "is-open" : ""}`} hidden={!open}>
        <nav aria-label={dictionary.nav.aria}>
          {LINKS.map((link) =>
            link.id === "resume" ? (
              <a
                key={link.id}
                href={locale === "fa" ? resumes.fa : resumes.en}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
              >
                {nav.resume}
              </a>
            ) : (
              <button
                key={link.id}
                type="button"
                onClick={() => {
                  goTo(link.id);
                  setOpen(false);
                }}
              >
                {link.key === "journey"
                  ? locale === "fa"
                    ? "۲۰۲۰ ← ۲۰۲۶"
                    : "2020 → 2026"
                  : nav[link.key]}
              </button>
            ),
          )}
        </nav>
      </div>
    </>
  );
}
