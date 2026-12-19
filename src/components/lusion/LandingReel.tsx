"use client";

type LandingReelProps = {
  src: string;
  alt: string;
  liveLabel: string;
};

export function LandingReel({ src, alt, liveLabel }: LandingReelProps) {
  return (
    <div className="landing-reel">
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
