import Image from "next/image";
import Link from "next/link";
import type { Concept } from "@/lib/concepts";

/** Ein Konzept: Titelbild im Kartenformat 4:3, Titel und Branche darunter, ausserhalb des Bilds. */
export default function ConceptTile({ c, heading = "h3", priority = false, large = false }: { c: Concept; heading?: "h2" | "h3"; priority?: boolean; large?: boolean }) {
  const Title = heading;
  return (
    <Link href={`/portfolio/${c.slug}`} className="tile group block">
      <div className={`relative w-full ${large ? "aspect-[4/3] md:aspect-[16/9]" : "aspect-[4/3]"}`} >
        <div className="tile-cover absolute inset-0 overflow-hidden rounded-lg border border-border bg-bg-elevated">
        <Image
          src={large ? c.views[0].src : c.cover.src}
          alt={large ? c.views[0].alt : c.cover.alt}
          fill
          priority={priority}
          sizes={large ? "(min-width: 1600px) 1520px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
          className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
        />
        </div>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <Title className="text-lg font-medium tracking-[-0.01em]">
          {c.title} <span className="text-text-muted">· {c.category}</span>
        </Title>
        <span aria-hidden className="tile-arrow shrink-0 text-text-muted">
          →
        </span>
      </div>
      <p className="mt-1 max-w-[46ch] text-[0.9375rem] leading-snug text-text-muted">{c.summary}</p>
    </Link>
  );
}
