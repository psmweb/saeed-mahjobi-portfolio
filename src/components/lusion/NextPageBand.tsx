"use client";

import { TransitionLink } from "@/components/lusion/PageTransition";
import { useLanguage } from "@/context/LanguageContext";

export function NextPageBand({
  href,
  title,
  kicker,
}: {
  href: string;
  title: string;
  kicker?: string;
}) {
  const { dictionary } = useLanguage();
  return (
    <section id="next-page" className="next-page">
      <p className="micro-tags">{kicker ?? dictionary.site.contact.nextKicker}</p>
      <h2>{title}</h2>
      <div className="next-progress" aria-hidden="true">
        <i />
        <span>→</span>
      </div>
      <div className="next-actions">
        <TransitionLink href={href} className="next-page-link" label={title}>
          {title}
        </TransitionLink>
      </div>
      <div className="next-crosses" aria-hidden="true">
        <span>+</span>
        <span>+</span>
        <span>+</span>
        <span>+</span>
        <span>+</span>
      </div>
    </section>
  );
}
