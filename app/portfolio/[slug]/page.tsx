import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ScrollReveal from "@/components/ScrollReveal";
import { CONCEPTS, getConcept } from "@/lib/concepts";

export function generateStaticParams() {
  return CONCEPTS.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getConcept(slug);
  if (!c) return {};
  const title = `${c.title}, Konzept ${c.category}`;
  return {
    title,
    description: `Website-Konzept von Renyx: ${c.summary}`,
    alternates: { canonical: `/portfolio/${slug}` },
    openGraph: { title, images: [{ url: c.cover.src, width: c.cover.width, height: c.cover.height, alt: c.cover.alt }] },
  };
}

export default async function ConceptDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getConcept(slug);
  if (!c) notFound();

  const idx = CONCEPTS.findIndex((x) => x.slug === slug);
  const prev = CONCEPTS[(idx - 1 + CONCEPTS.length) % CONCEPTS.length];
  const next = CONCEPTS[(idx + 1) % CONCEPTS.length];
  const [first, second] = c.views;

  return (
    <>
      <header className="wrap pb-12 pt-32 sm:pt-44">
        <ScrollReveal>
          <Link href="/portfolio" className="arrow-link label hover:text-text">
            <span aria-hidden>←</span> Portfolio
          </Link>
          <h1 className="display display-lg mt-6 max-w-[16ch] text-balance">{c.title}</h1>
          <p className="lead mt-6 max-w-2xl">
            {c.category}. Ein Konzept von Renyx, kein Kundenprojekt: Namen, Bilder und Angebote darin sind Beispielinhalte.
          </p>
        </ScrollReveal>
      </header>

      <section className="wrap">
        <ScrollReveal>
          <figure>
            <div className="overflow-hidden rounded-xl border border-border">
              <Image src={first.src} alt={first.alt} width={first.width} height={first.height} priority sizes="(min-width: 1600px) 1520px, 100vw" className="h-auto w-full" />
            </div>
          </figure>
        </ScrollReveal>
      </section>

      <section className="wrap section grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <ScrollReveal>
          <h2 className="display display-md">Die Idee</h2>
          <p className="lead mt-6 !text-text">{c.summary}</p>
          <p className="mt-6 text-lg leading-snug text-text-muted">
            <span className="text-text">Aufgabe der Besucher:</span> {c.task}
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.06}>
          <p className="text-[clamp(1.25rem,1.8vw,1.6rem)] leading-[1.35] tracking-[-0.01em]">{c.decision}</p>
          <Link href={`/kontakt?konzept=${c.slug}`} className="btn btn-primary mt-8">
            Ein ähnliches Projekt anfragen
          </Link>
        </ScrollReveal>
      </section>

      <section className="wrap pb-[clamp(5rem,10vw,9rem)]">
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_auto]">
          {second && (
            <ScrollReveal>
              <figure>
                <div className="overflow-hidden rounded-xl border border-border">
                  <Image src={second.src} alt={second.alt} width={second.width} height={second.height} sizes="(min-width: 1024px) 70vw, 100vw" className="h-auto w-full" />
                </div>
              </figure>
            </ScrollReveal>
          )}
          {c.phone && (
            <ScrollReveal delay={0.06} className="mx-auto w-[min(72vw,300px)] lg:w-[min(22vw,320px)]">
              <figure>
                <div className="overflow-hidden rounded-[1.75rem] border border-border">
                  <Image src={c.phone.src} alt={c.phone.alt} width={c.phone.width} height={c.phone.height} sizes="320px" className="h-auto w-full" />
                </div>
                <figcaption className="label mt-3 text-center !text-sm">Auf dem Handy</figcaption>
              </figure>
            </ScrollReveal>
          )}
        </div>
      </section>

      <nav aria-label="Weitere Konzepte" className="grid border-t sm:grid-cols-2">
        <Link href={`/portfolio/${prev.slug}`} className="row-link wrap block py-12 sm:border-r sm:py-16">
          <span className="label block">Vorheriges Konzept</span>
          <span className="row-title display display-md mt-3 block">
            <span aria-hidden>←</span> {prev.title}
          </span>
        </Link>
        <Link href={`/portfolio/${next.slug}`} className="row-link wrap block border-t py-12 sm:border-t-0 sm:py-16 sm:text-right">
          <span className="label block">Nächstes Konzept</span>
          <span className="row-title display display-md mt-3 block">
            {next.title} <span aria-hidden>→</span>
          </span>
        </Link>
      </nav>
    </>
  );
}
