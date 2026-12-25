import { STEPS } from "@/lib/offer";

/**
 * Vier Schritte als ein Pfad: Desktop nebeneinander mit durchgehender Linie, Handy untereinander.
 * Funktioniert ohne JavaScript. detail=true zeigt die ausführliche Fassung.
 */
export default function ProcessSteps({ detail = false, tone = "light" }: { detail?: boolean; tone?: "light" | "dark" }) {
  const muted = tone === "light" ? "text-ink/70" : "text-text-muted";
  return (
    <ol className={`process ${tone === "light" ? "process-light" : "process-dark"} grid gap-y-10 lg:grid-cols-4 lg:gap-x-8`}>
      {STEPS.map((s) => (
        <li key={s.t} className="process-step relative pl-10 lg:pl-0 lg:pt-10">
          <span aria-hidden className="process-dot" />
          <h3 className="text-[clamp(1.6rem,2.2vw,2.1rem)] font-medium tracking-[-0.02em]">{s.t}</h3>
          <p className={`mt-3 max-w-[34ch] text-[1.0625rem] leading-snug ${muted}`}>{s.short}</p>
          {detail && <p className={`mt-3 max-w-[38ch] text-[0.9875rem] leading-snug ${muted}`}>{s.detail}</p>}
        </li>
      ))}
    </ol>
  );
}
