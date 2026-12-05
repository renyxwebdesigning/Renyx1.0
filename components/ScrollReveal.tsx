import type { CSSProperties, ReactNode } from "react";

// Einblenden beim Scrollen ganz ohne JavaScript: CSS-Scroll-Animation (.reveal in globals.css).
// Was beim Laden schon im Bild ist, steht sofort da (gut für Lighthouse: Speed Index, LCP);
// Browser ohne Scroll-Animationen oder mit «reduzierter Bewegung» zeigen alles ohne Effekt.
export default function ScrollReveal({
  children,
  delay = 0,
  className,
  y = 20,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  // Die Verzögerung wird zu einem späteren Start im Scroll-Bereich (gestaffelte Kacheln bleiben gestaffelt)
  const style = {
    "--reveal-y": `${y}px`,
    "--reveal-shift": `${Math.round(delay * 400)}px`,
  } as CSSProperties;

  return (
    <div className={className ? `reveal ${className}` : "reveal"} style={style}>
      {children}
    </div>
  );
}
