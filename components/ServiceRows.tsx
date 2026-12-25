import Link from "next/link";
import { SERVICES } from "@/lib/services";

// Startseite: die drei Leistungen als ruhige Zeilen, jede führt auf ihre eigene Seite.
export default function ServiceRows() {
  return (
    <ul className="service-rows">
      {SERVICES.map((s) => (
        <li key={s.slug}>
          <Link
            href={`/leistungen/${s.slug}`}
            className="row-link grid gap-2 py-7 sm:py-9 md:grid-cols-[1.25fr_1fr] md:items-center md:gap-10"
          >
            <span className="row-title text-[clamp(1.75rem,3.4vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.025em]">{s.title}</span>
            <span className="flex items-center justify-between gap-6 text-[1.0625rem] leading-snug text-text-muted">
              <span className="max-w-[38ch]">{s.short}</span>
              <span aria-hidden className="row-arrow text-xl">→</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
