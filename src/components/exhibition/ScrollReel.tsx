"use client";

import { useEffect, useRef, useState } from "react";

type ScrollReelProps = {
  src: string;
  alt: string;
  paused?: boolean;
  className?: string;
};

export function ScrollReel({ src, alt, paused = false, className }: ScrollReelProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const offsetRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [short, setShort] = useState(false);

  useEffect(() => {
    offsetRef.current = 0;
    setProgress(0);
    const image = imageRef.current;
    setReady(Boolean(image?.complete && image.naturalHeight > 0));
  }, [src]);

  useEffect(() => {
    const frame = frameRef.current;
    const image = imageRef.current;
    if (!frame || !image) return;

    let raf = 0;
    let last = performance.now();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const travel = () => Math.max(0, image.clientHeight - frame.clientHeight);
    setShort(travel() === 0 && image.clientHeight > 0);

    const paint = () => {
      const max = travel();
      if (image.clientHeight > 0) setShort(max === 0);
      if (max === 0) {
        image.style.transform = "translate3d(0, 0, 0)";
        setProgress(0);
        return;
      }
      const y = offsetRef.current % (max + 36);
      image.style.transform = `translate3d(0, ${-Math.min(y, max)}px, 0)`;
      setProgress(Math.min(1, y / max));
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const max = travel();
      if (!paused && !reduced && ready && max > 0) {
        const speed = Math.max(42, max / 14);
        offsetRef.current += speed * dt;
        if (offsetRef.current > max + 36) offsetRef.current = 0;
      }
      paint();
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused, ready, src]);

  return (
    <div
      ref={frameRef}
      className={`reel-frame ${short ? "is-short" : ""} ${className ?? ""}`}
      data-reel-progress={progress.toFixed(3)}
    >
      {/* Native img keeps the tall capture at its own aspect while the frame clips it. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        className="reel-image"
        draggable={false}
        onLoad={() => setReady(true)}
      />
      <span className="reel-progress" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
