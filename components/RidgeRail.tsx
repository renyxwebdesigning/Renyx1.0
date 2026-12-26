"use client";

import { useEffect, useRef } from "react";

/**
 * Rillen-Leiste am rechten Rand: eine Spalte kleiner Rillen wie in der Falte des Startbilds.
 * Beim Scrollen kippen sie als Welle mit (je schneller, desto stärker) und beruhigen sich danach.
 * Die orange Rille zeigt, wie weit man auf der Seite ist. Sie erscheint erst nach dem Startbild, damit sie die Falte nicht kreuzt.
 *
 * - nur ab 1024 px Breite; bei «reduzierter Bewegung» bleibt nur die Fortschrittsanzeige, ohne Welle
 * - ein Canvas, gezeichnet nur solange sich etwas bewegt; der Scroll-Listener plant nur einen Frame
 */
const N = 44;

export default function RidgeRail() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const mq = window.matchMedia("(min-width: 1024px)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const u = new Float32Array(N); // Auslenkung je Rille
    const v = new Float32Array(N);
    let w = 0, h = 0, dpr = 1;
    let lastY = window.scrollY, lastT = 0, frame = 0, progress = 0, shown = 0;

    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      draw();
    };

    // erst einblenden, wenn das Startbild bzw. der Seitenkopf zur Hälfte weggescrollt ist: dort liegt die Falte
    const updateShown = () => {
      canvas.classList.toggle("is-on", window.scrollY > window.innerHeight * 0.55);
    };
    const readProgress = () => {
      updateShown();
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const gap = h / N;
      const cx = w / 2;
      const active = shown * (N - 1);
      for (let i = 0; i < N; i++) {
        const y = gap * (i + 0.5);
        const d = Math.abs(i - active);
        const near = Math.max(0, 1 - d / 2.2); // Nähe zur Fortschritts-Rille
        const a = u[i];
        const len = (w * 0.5) * (1 + Math.min(1.2, Math.abs(a)) * 0.9 + near * 0.35);
        const tilt = Math.max(-0.9, Math.min(0.9, a * 0.7));
        const th = Math.max(2, gap * 0.34);
        ctx.save();
        ctx.translate(cx, y);
        ctx.rotate(tilt);
        // Rille: dunkle Bronze mit Lichtkante oben, die orange Rille markiert den Fortschritt
        const g = ctx.createLinearGradient(0, -th / 2, 0, th / 2);
        if (near > 0.01) {
          const k = near;
          g.addColorStop(0, `rgba(255, ${170 - 40 * (1 - k)}, ${110 - 40 * (1 - k)}, ${0.55 + 0.45 * k})`);
          g.addColorStop(1, `rgba(${180 + 69 * k}, ${70 + 45 * k}, 22, ${0.55 + 0.45 * k})`);
        } else {
          const lift = Math.min(1, Math.abs(a));
          g.addColorStop(0, `rgba(${150 + 70 * lift}, ${120 + 50 * lift}, ${100 + 30 * lift}, ${0.55 + 0.3 * lift})`);
          g.addColorStop(1, `rgba(70, 56, 46, ${0.6 + 0.3 * lift})`);
        }
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.roundRect(-len / 2, -th / 2, len, th, th / 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const loop = (t: number) => {
      const dt = Math.min(0.033, lastT ? (t - lastT) / 1000 : 0.016);
      lastT = t;
      const y = window.scrollY;
      const vel = (y - lastY) / Math.max(dt, 0.001); // px/s
      lastY = y;
      readProgress();
      shown += (progress - shown) * Math.min(1, dt * 10);

      let energy = Math.abs(progress - shown) * 50;
      if (!calm) {
        // Scrollgeschwindigkeit stösst die Rillen rund um die Fortschritts-Rille an, die Kette trägt die Welle weiter
        const push = Math.max(-1, Math.min(1, vel / 2400));
        const active = shown * (N - 1);
        for (let s = 0; s < 3; s++) {
          const sdt = dt / 3;
          for (let i = 0; i < N; i++) {
            const d = i - active;
            const force = push * 60 * Math.exp(-(d * d) / 18);
            const left = i > 0 ? u[i - 1] : u[i], right = i < N - 1 ? u[i + 1] : u[i];
            v[i] += (180 * (left + right - 2 * u[i]) - 22 * u[i] - 4 * v[i] + force) * sdt;
          }
          for (let i = 0; i < N; i++) u[i] += v[i] * sdt;
        }
        for (let i = 0; i < N; i++) energy += u[i] * u[i] + v[i] * v[i] * 0.01;
      }
      draw();
      if (energy > 1e-4 && !document.hidden) frame = requestAnimationFrame(loop);
      else { frame = 0; lastT = 0; }
    };
    const wake = () => {
      updateShown();
      if (!frame && mq.matches) frame = requestAnimationFrame(loop);
    };

    readProgress();
    shown = progress;
    size();
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    mq.addEventListener("change", size);
    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      mq.removeEventListener("change", size);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="ridge-rail" />;
}
