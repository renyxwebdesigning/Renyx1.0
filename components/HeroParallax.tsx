"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Das Material folgt dem Zeiger um höchstens 6 px. Nur mit feinem Zeiger, ohne «reduzierte Bewegung»
 * und solange der Tab sichtbar ist. Ein einziger geplanter Frame pro Änderung, Rechteck wird beim Betreten zwischengespeichert.
 */
export default function HeroParallax({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;

    const host = el.parentElement!;
    let rect = host.getBoundingClientRect();
    let tx = 0, ty = 0, x = 0, y = 0, frame = 0;
    const MAX = 6;

    const tick = () => {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      frame = Math.abs(tx - x) > 0.05 || Math.abs(ty - y) > 0.05 ? requestAnimationFrame(tick) : 0;
    };
    const schedule = () => {
      if (!frame && !document.hidden) frame = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      tx = ((e.clientX - rect.left) / rect.width - 0.5) * 2 * MAX;
      ty = ((e.clientY - rect.top) / rect.height - 0.5) * 2 * MAX;
      schedule();
    };
    const onLeave = () => {
      tx = 0;
      ty = 0;
      schedule();
    };
    const onResize = () => (rect = host.getBoundingClientRect());

    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    host.addEventListener("pointerenter", onResize);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      host.removeEventListener("pointerenter", onResize);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div aria-hidden className="hero-drift absolute -inset-2">
      <div ref={ref} className="h-full w-full will-change-transform">
        {children}
      </div>
    </div>
  );
}
