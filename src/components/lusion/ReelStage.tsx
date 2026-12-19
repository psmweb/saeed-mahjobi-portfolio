"use client";

import { useState } from "react";
import { LandingReel } from "@/components/lusion/LandingReel";
import { SplitReveal } from "@/components/lusion/SplitLetters";
import { useLanguage } from "@/context/LanguageContext";
import { featuredProjects } from "@/data/featured";

export function ReelStage() {
  const { dictionary } = useLanguage();
  const work = dictionary.site.work;
  const reel = dictionary.site.reel;
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const project = featuredProjects[active];
  const copy = work.projects[project.id];

  return (
    <section id="reel" className="reel-lusion">
      <div className="reel-stage">
        <LandingReel src={project.reel} alt={copy.title} liveLabel={work.liveScroll} playing={playing} />
        <button
          type="button"
          className="reel-overlay"
          onClick={() => setPlaying((value) => !value)}
          aria-label={playing ? reel.pause : reel.play}
        >
          <SplitReveal as="span" className="reel-word" text={reel.playWord} />
          <span className="reel-play" aria-hidden="true">
            {playing ? "❚❚" : "▶"}
          </span>
          <SplitReveal as="span" className="reel-word" text={reel.reelWord} />
        </button>
      </div>
      <div className="reel-switcher" role="tablist" aria-label={work.reel}>
        {featuredProjects.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={index === active}
            className={index === active ? "is-on" : ""}
            onClick={() => {
              setActive(index);
              setPlaying(true);
            }}
          >
            {work.projects[item.id].title}
          </button>
        ))}
      </div>
    </section>
  );
}
