"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Concept } from "@/lib/concepts";

type Item = Pick<Concept, "slug" | "title" | "category" | "summary" | "views" | "phone">;

/**
 * Portfolio als Schaufenster: links bleibt die Liste der Konzepte stehen, rechts scrollen die Ansichten
 * (Computer mit überlappendem Handy). Das Konzept in der Bildmitte ist links hervorgehoben.
 * Auf dem Handy: einfach untereinander, Titel unter dem Bild.
 */
export default function ConceptShowcase({ items }: { items: Item[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const cur = items[active];

  return (
    <div className="grid gap-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
      <div className="hidden lg:block">
        <div className="sticky top-28">
          <ol className="flex flex-col gap-1">
            {items.map((c, i) => (
              <li key={c.slug}>
                <Link
                  href={`/portfolio/${c.slug}`}
                  className={`showcase-name block text-[clamp(2.2rem,3.6vw,3.6rem)] font-medium leading-[1.05] tracking-[-0.03em] ${i === active ? "is-active" : ""}`}
                  aria-current={i === active ? "true" : undefined}
                >
                  {c.title}
                </Link>
              </li>
            ))}
          </ol>
          <div key={cur.slug} className="showcase-detail mt-10 max-w-[40ch]">
            <p className="text-lg font-medium text-accent">{cur.category}</p>
            <p className="mt-2 text-lg leading-snug text-text/85">{cur.summary}</p>
            <Link href={`/portfolio/${cur.slug}`} className="arrow-link mt-6 inline-flex">
              Konzept ansehen <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-20 lg:gap-28">
        {items.map((c, i) => (
          <article
            key={c.slug}
            data-i={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            aria-labelledby={`k-${c.slug}`}
          >
            <Link href={`/portfolio/${c.slug}`} className="group relative block pb-[12%] pr-[7%]">
              <div className="tile-cover relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-bg-elevated">
                <Image
                  src={c.views[0].src}
                  alt={c.views[0].alt}
                  fill
                  priority={i === 0}
                  sizes="(min-width: 1024px) 55vw, 100vw"
                  className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025]"
                />
              </div>
              {c.phone && (
                <div className="showcase-phone absolute bottom-0 right-0 aspect-[585/1266] w-[24%] overflow-hidden rounded-[1.1rem] border-[5px] border-[#1f1b18] bg-bg shadow-[0_30px_60px_-20px_rgba(0,0,0,0.85)]">
                  <Image src={c.phone.src} alt={c.phone.alt} fill sizes="(min-width: 1024px) 14vw, 25vw" className="object-cover object-top" />
                </div>
              )}
            </Link>
            <div className="mt-6 lg:sr-only">
              <h2 id={`k-${c.slug}`} className="text-2xl font-medium tracking-[-0.02em]">
                {c.title} <span className="text-text-muted">· {c.category}</span>
              </h2>
              <p className="mt-2 max-w-[46ch] text-[1.0625rem] leading-snug text-text-muted">{c.summary}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
