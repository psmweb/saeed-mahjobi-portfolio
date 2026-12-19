"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";

type Phase = "idle" | "cover" | "hold" | "reveal";

type TransitionContextValue = {
  navigate: (href: string, label?: string) => void;
  phase: Phase;
};

const TransitionContext = createContext<TransitionContextValue | null>(null);

function wait(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function normalizePath(href: string) {
  const url = new URL(href, window.location.origin);
  return url.pathname.replace(/\/$/, "") || "/";
}

function destinationLabel(href: string, dictionary: ReturnType<typeof useLanguage>["dictionary"]) {
  const path = href.split("?")[0];
  if (path === "/") return dictionary.site.nav.home;
  if (path === "/about") return dictionary.site.nav.journey;
  if (path === "/projects") return dictionary.site.nav.projects;
  if (path.startsWith("/projects/")) return dictionary.site.pages.caseKicker;
  if (path === "/contact") return dictionary.site.nav.contact;
  return dictionary.site.nav.home;
}

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { dictionary } = useLanguage();
  const [phase, setPhase] = useState<Phase>("idle");
  const [label, setLabel] = useState(dictionary.site.nav.home);
  const [progress, setProgress] = useState(0);
  const busy = useRef(false);
  const pendingPath = useRef<string | null>(null);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.__SPA_ALIVE = true;
  }, []);

  const finishReveal = useCallback(async () => {
    if (!busy.current) return;
    busy.current = false;
    pendingPath.current = null;
    window.scrollTo(0, 0);
    setProgress(100);
    setPhase("reveal");
    await wait(reduced.current ? 40 : 280);
    setPhase("idle");
    setProgress(0);
  }, []);

  useEffect(() => {
    if (!pendingPath.current) return;
    const current = pathname.replace(/\/$/, "") || "/";
    if (current !== pendingPath.current) return;
    void finishReveal();
  }, [pathname, finishReveal]);

  const navigate = useCallback(
    async (href: string, nextLabel?: string) => {
      const target = normalizePath(href);
      const current = pathname.replace(/\/$/, "") || "/";
      if (busy.current || target === current) return;
      busy.current = true;
      pendingPath.current = target;
      setLabel(nextLabel ?? destinationLabel(target, dictionary));
      setProgress(12);
      setPhase("cover");
      const coverMs = reduced.current ? 40 : 280;
      const started = performance.now();
      await new Promise<void>((resolve) => {
        const tick = (now: number) => {
          const t = Math.min(1, (now - started) / coverMs);
          setProgress(Math.round(12 + t * 58));
          if (t < 1) requestAnimationFrame(tick);
          else resolve();
        };
        requestAnimationFrame(tick);
      });
      setPhase("hold");
      setProgress(78);
      router.push(target);
      window.scrollTo(0, 0);
      window.setTimeout(() => {
        if (pendingPath.current === target && busy.current) {
          void finishReveal();
        }
      }, 900);
    },
    [dictionary, finishReveal, pathname, router],
  );

  useEffect(() => {
    const onPop = () => {
      const target = window.location.pathname.replace(/\/$/, "") || "/";
      if (busy.current) return;
      busy.current = true;
      pendingPath.current = target;
      setLabel(destinationLabel(target, dictionary));
      setPhase("cover");
      setProgress(40);
      window.setTimeout(() => {
        void finishReveal();
      }, reduced.current ? 40 : 280);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [dictionary, finishReveal]);

  const value = useMemo(() => ({ navigate, phase }), [navigate, phase]);
  const visible = phase !== "idle";

  return (
    <TransitionContext.Provider value={value}>
      {children}
      <div
        className={`page-curtain ${visible ? "is-on" : ""} phase-${phase}`}
        data-page-transition={phase}
        aria-hidden={!visible}
      >
        <div className="page-curtain-panel page-curtain-cobalt" />
        <div className="page-curtain-panel page-curtain-obsidian" />
        <div className="page-curtain-copy">
          <p className="micro-tags">{dictionary.site.hero.loading}</p>
          <strong>{label}</strong>
          <div className="page-curtain-bar" aria-hidden="true">
            <i style={{ transform: `scaleX(${progress / 100})` }} />
          </div>
          <span>{String(progress).padStart(3, "0")}</span>
        </div>
      </div>
    </TransitionContext.Provider>
  );
}

export function usePageTransition() {
  const value = useContext(TransitionContext);
  if (!value) throw new Error("usePageTransition must be used within PageTransitionProvider");
  return value;
}

type TransitionLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  label?: string;
  children: ReactNode;
};

export function TransitionLink({ href, label, children, onClick, ...props }: TransitionLinkProps) {
  const { navigate } = usePageTransition();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    event.preventDefault();
    navigate(href, label);
  };

  return (
    <a href={href} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}

declare global {
  interface Window {
    __SPA_ALIVE?: boolean;
  }
}
