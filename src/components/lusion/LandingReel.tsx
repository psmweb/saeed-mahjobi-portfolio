"use client";

type LandingReelProps = {
  src: string;
  alt: string;
  liveLabel: string;
  playing?: boolean;
};

export function LandingReel({ src, alt, liveLabel, playing = true }: LandingReelProps) {
  return (
    <div className={`landing-reel ${playing ? "is-playing" : ""}`}>
      {/* Native img keeps the tall landing capture at its own aspect. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className="landing-reel-image" draggable={false} />
      <span className="live-pill">
        <i />
        {liveLabel}
      </span>
    </div>
  );
}
