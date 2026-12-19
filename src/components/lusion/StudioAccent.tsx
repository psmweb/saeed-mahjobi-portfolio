"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const JackScene = dynamic(() => import("./JackScene").then((mod) => mod.JackScene), {
  ssr: false,
  loading: () => <div className="jack-fallback" />,
});

export function StudioAccent() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: "60px", threshold: 0.08 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="studio-accent" aria-hidden="true">
      <JackScene active={active} compact />
    </div>
  );
}
