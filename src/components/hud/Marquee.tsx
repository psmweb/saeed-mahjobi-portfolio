"use client";

const ITEMS = [
  { fa: "میکهام و میارا", en: "AI Marketplace", star: "#C8FF2E" },
  { fa: "یدکی‌یار", en: "Offline-First POS", star: "#FF4D2E" },
  { fa: "صندوق‌یار", en: "Sandoq-yar", star: "#7C9BFF" },
  { fa: "استودیو", en: "PSMWeb", star: "#C8FF2E" },
] as const;

export function Marquee() {
  const loop = [...ITEMS, ...ITEMS, ...ITEMS];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {loop.map((item, index) => (
          <span className="marquee-item" key={`${item.en}-${index}`}>
            <span>{item.fa}</span>
            <span className="marquee-lat">{item.en}</span>
            <span className="marquee-star" style={{ color: item.star }}>
              ✳
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
