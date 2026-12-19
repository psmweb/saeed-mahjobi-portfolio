"use client";

import { useMemo, useState } from "react";
import { NextPageBand } from "@/components/lusion/NextPageBand";
import { useLanguage } from "@/context/LanguageContext";
import { contact } from "@/data/projects";
import { resumes } from "@/data/resumes";

export function ContactPage() {
  const { dictionary } = useLanguage();
  const pages = dictionary.site.pages;
  const copy = dictionary.site.contact;
  const [copied, setCopied] = useState(false);
  const [scope, setScope] = useState<(typeof pages.scopes)[number]>(pages.scopes[0]);

  const mailto = useMemo(() => {
    const subject = encodeURIComponent(`PSMWeb · ${scope}`);
    const body = encodeURIComponent(`${pages.scopeLabel}: ${scope}\n\n`);
    return `mailto:${contact.email}?subject=${subject}&body=${body}`;
  }, [pages.scopeLabel, scope]);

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
    <main className="inner-page contact-page" data-nav-theme="light">
      <section className="inner-hero">
        <p className="micro-tags">{pages.contactKicker}</p>
        <h1>{pages.contactTitle}</h1>
        <p className="lead">{pages.contactLead}</p>
      </section>
      <section className="contact-brief">
        <div className="menu-email">
          <span>{contact.email}</span>
          <button type="button" onClick={() => void copyEmail()} aria-label={dictionary.site.menu.copy}>
            {copied ? "✓" : "→"}
          </button>
        </div>
        <p className="micro-tags">{pages.scopeLabel}</p>
        <div className="filter-row">
          {pages.scopes.map((item) => (
            <button
              key={item}
              type="button"
              className={scope === item ? "is-on" : ""}
              onClick={() => setScope(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <a className="pill-btn pill-blue" href={mailto}>
          {pages.sendBrief}
        </a>
        <p className="micro-tags">{pages.resumeLead}</p>
        <div className="resume-cards">
          <a href={resumes.en} target="_blank" rel="noreferrer">
            {copy.resumeEn}
          </a>
          <a href={resumes.fa} target="_blank" rel="noreferrer">
            {copy.resumeFa}
          </a>
        </div>
        <p className="micro-tags">{copy.socials}</p>
        <div className="social-row">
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
      </section>
      <NextPageBand href="/" title={copy.nextHome} />
    </main>
  );
}
