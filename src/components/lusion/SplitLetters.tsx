"use client";

import { useEffect, useRef, type ElementType } from "react";
import { useLanguage } from "@/context/LanguageContext";

export function SplitLetters({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const { locale } = useLanguage();
  if (locale === "fa") {
    return (
      <span className={className} aria-label={text}>
        {text.split(" ").map((word, index) => (
          <span
            key={`${word}-${index}`}
            className="split-word"
            aria-hidden="true"
            style={{ transitionDelay: `${index * 0.055}s` }}
          >
            {word}
          </span>
        ))}
      </span>
    );
  }

  let charIndex = 0;
  return (
    <span className={className} aria-label={text}>
      {text.split(" ").map((word, wordIndex) => (
        <span key={`${word}-${wordIndex}`} className="split-latin-word" aria-hidden="true">
          {word.split("").map((char) => {
            const index = charIndex;
            charIndex += 1;
            return (
              <span
                key={`${char}-${index}`}
                className="split-char"
                style={{ transitionDelay: `${index * 0.016}s` }}
              >
                {char}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

export function SplitReveal({
  text,
  as: Tag = "h2",
  className,
}: {
  text: string;
  as?: ElementType;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.classList.add("is-in");
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.classList.add("is-in");
          observer.disconnect();
        }
      },
      { threshold: 0.28, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [text]);

  return (
    <Tag ref={ref as never} className={`split-reveal ${className ?? ""}`} aria-label={text}>
      <SplitLetters text={text} />
    </Tag>
  );
}
