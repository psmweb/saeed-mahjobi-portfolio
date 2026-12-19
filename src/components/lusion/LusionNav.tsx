"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { MagneticPill } from "@/components/lusion/MagneticPill";
import { TransitionLink, usePageTransition } from "@/components/lusion/PageTransition";
import { readNavTheme, useNativeScroll, type NavTheme } from "@/components/lusion/useNativeScroll";
import { useLanguage } from "@/context/LanguageContext";
import { contact } from "@/data/projects";
import { resumes } from "@/data/resumes";

function routeActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function LusionNav() {
  const { dictionary, toggleLocale } = useLanguage();
  const pathname = usePathname();
  const { navigate } = usePageTransition();
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState<NavTheme>("light");
  const [copied, setCopied] = useState(false);
  const [sound, setSound] = useState(false);
  const audioRef = useRef<{ ctx: AudioContext; gain: GainNode } | null>(null);
  const nav = dictionary.site.nav;
  const menu = dictionary.site.menu;

  const syncTheme = useCallback(() => {
    setTheme(readNavTheme());
  }, []);
  useNativeScroll(syncTheme);

  useEffect(() => {
    setOpen(false);
    syncTheme();
  }, [pathname, syncTheme]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    return () => {
      void audioRef.current?.ctx.close();
    };
  }, []);

  const toggleSound = async () => {
    if (!audioRef.current) {
      const ctx = new AudioContext();
      const gain = ctx.createGain();
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.value = 110;
      gain.gain.value = 0;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      audioRef.current = { ctx, gain };
    }
    const next = !sound;
    const { ctx, gain } = audioRef.current;
    if (ctx.state === "suspended") await ctx.resume();
    gain.gain.setTargetAtTime(next ? 0.018 : 0, ctx.currentTime, 0.05);
    setSound(next);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      setCopied(false);
    }
  };

  const go = (href: string, label: string) => {
    setOpen(false);
    navigate(href, label);
  };

  return (
    <>
      <header className={`lusion-nav theme-${theme} ${open ? "is-open" : ""}`}>
        <TransitionLink href="/" className="wordmark" label={nav.home}>
          {nav.wordmark}
        </TransitionLink>
        <div className="nav-pills">
          <MagneticPill tone="lang" onClick={toggleLocale} aria-label={dictionary.nav.languageToggle}>
            EN / FA
          </MagneticPill>
          <button
            type="button"
            className={`sound-btn ${sound ? "is-on" : ""}`}
            aria-pressed={sound}
            aria-label={sound ? nav.soundOn : nav.soundOff}
            onClick={() => void toggleSound()}
          >
            <span className="sound-icon" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
          <MagneticPill tone="talk" onClick={() => go("/contact", nav.talk)}>
            {nav.talk}
          </MagneticPill>
          <MagneticPill tone="menu" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
            {open ? nav.close : nav.menu}
          </MagneticPill>
        </div>
      </header>
      {open ? (
        <div className="menu-layer">
          <button type="button" className="menu-dim" aria-label={nav.close} onClick={() => setOpen(false)} />
          <div className="menu-cards" role="dialog" aria-modal="true" aria-label={dictionary.nav.aria}>
            <nav className="menu-card menu-card-links">
              <button
                type="button"
                className={routeActive(pathname, "/") ? "is-active" : ""}
                onClick={() => go("/", nav.home)}
              >
                {nav.home}
                <i />
              </button>
              <button
                type="button"
                className={routeActive(pathname, "/about") ? "is-active" : ""}
                onClick={() => go("/about", nav.journey)}
              >
                {nav.journey}
                <i />
              </button>
              <button
                type="button"
                className={routeActive(pathname, "/projects") ? "is-active" : ""}
                onClick={() => go("/projects", nav.projects)}
              >
                {nav.projects}
                <i />
              </button>
              <button
                type="button"
                className={routeActive(pathname, "/contact") ? "is-active" : ""}
                onClick={() => go("/contact", nav.contact)}
              >
                {nav.contact}
                <i />
              </button>
            </nav>
            <div className="menu-card menu-card-resume">
              <p>{menu.resumeLead}</p>
              <div className="menu-email">
                <span>{contact.email}</span>
                <button type="button" onClick={() => void copyEmail()} aria-label={menu.copy}>
                  {copied ? "✓" : "→"}
                </button>
              </div>
              <div className="menu-resumes">
                <a href={resumes.en} target="_blank" rel="noreferrer">
                  {dictionary.site.contact.resumeEn}
                </a>
                <a href={resumes.fa} target="_blank" rel="noreferrer">
                  {dictionary.site.contact.resumeFa}
                </a>
              </div>
            </div>
            <div className="menu-card menu-card-labs">
              <a href={contact.github} target="_blank" rel="noreferrer">
                <strong>{menu.labs}</strong>
              </a>
              <span>{menu.labsLead}</span>
              <span className="labs-links">
                <a href={contact.mikham} target="_blank" rel="noreferrer">
                  mikham.me
                </a>
                <a href={contact.yadaki} target="_blank" rel="noreferrer">
                  yadaki-go.vercel.app
                </a>
              </span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
