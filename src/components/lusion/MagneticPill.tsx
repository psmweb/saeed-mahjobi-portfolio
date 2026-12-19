"use client";

import { useRef, type ButtonHTMLAttributes, type PointerEvent, type ReactNode } from "react";

type MagneticPillProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  tone?: "talk" | "menu" | "blue" | "light" | "dark" | "lang" | "see";
};

export function MagneticPill({
  children,
  tone = "talk",
  className,
  ...props
}: MagneticPillProps) {
  const ref = useRef<HTMLButtonElement>(null);

  const onMove = (event: PointerEvent<HTMLButtonElement>) => {
    const node = ref.current;
    if (!node) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = node.getBoundingClientRect();
    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;
    node.style.transform = `translate3d(${x * 0.18}px, ${y * 0.22 - 3}px, 0)`;
  };

  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "translate3d(0, 0, 0)";
  };

  return (
    <button
      ref={ref}
      type="button"
      className={`pill-btn pill-${tone} magnetic ${className ?? ""}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      {...props}
    >
      <span className="pill-label">{children}</span>
      <span className="pill-dot" aria-hidden="true">
        →
      </span>
    </button>
  );
}
