"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Zählt den Startpreis einmal kurz hoch, sobald er sichtbar ist (unter einer Sekunde), danach steht er fest.
 * Ohne JavaScript oder bei «reduzierter Bewegung» steht die Zahl sofort da. Bildschirmleser hören nur den Endwert.
 */
export default function PriceCount({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(to);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) return; // schon sichtbar: nicht nachträglich zählen
    let raf = 0;
    setN(0);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / 900);
          const eased = 1 - Math.pow(1 - p, 3);
          setN(Math.round(to * eased));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.8 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);

  return (
    <span ref={ref} className="tabular-nums" aria-label={String(to)}>
      <span aria-hidden>{n}</span>
    </span>
  );
}
