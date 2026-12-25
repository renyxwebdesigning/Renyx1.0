import Link from "next/link";
import { SERVICES } from "@/lib/services";

/** Die drei Leistungen nebeneinander (Handy: untereinander), gleiche Grundlinie für die Titel. */
export default function ServiceTrio({ heading = "h3" }: { heading?: "h2" | "h3" }) {
  const Title = heading;
  return (
    <ol className="grid gap-x-10 gap-y-12 md:grid-cols-3">
      {SERVICES.map((s) => (
        <li key={s.slug} className="flex flex-col">
          <Title className="text-[clamp(1.6rem,2.3vw,2.25rem)] font-medium leading-[1.08] tracking-[-0.02em]">{s.title}</Title>
          <p className="mt-4 flex-1 text-lg leading-snug text-text-muted">{s.summary}</p>
          <Link href={`/leistungen/${s.slug}`} className="arrow-link mt-5 self-start" aria-label={`Mehr zu ${s.title}`}>
            Mehr dazu <span aria-hidden>→</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
