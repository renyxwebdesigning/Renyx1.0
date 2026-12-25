import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CtaBand from "@/components/CtaBand";
import ScrollReveal from "@/components/ScrollReveal";
import { PRICE_LINE } from "@/lib/offer";
import { SERVICES, getServiceBySlug } from "@/lib/services";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getServiceBySlug(slug);
  if (!s) return {};
  return { title: s.title, description: s.metaDescription, alternates: { canonical: `/leistungen/${slug}` } };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getServiceBySlug(slug);
  if (!s) notFound();

  const idx = SERVICES.findIndex((x) => x.slug === slug);
  const next = SERVICES[(idx + 1) % SERVICES.length];

  return (
    <>
      <header className="wrap pb-16 pt-32 sm:pb-24 sm:pt-44">
        <ScrollReveal>
          <Link href="/leistungen" className="arrow-link label hover:text-text">
            <span aria-hidden>←</span> Leistungen
          </Link>
          <h1 className="display display-lg mt-6 max-w-[16ch] text-balance">{s.title}</h1>
          <p className="lead mt-10 max-w-2xl !text-text">{s.lead}</p>
        </ScrollReveal>
      </header>

      <section className="wrap pb-[clamp(5rem,10vw,9rem)]">
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {s.covers.map((c, i) => (
            <ScrollReveal key={c.t} delay={(i % 3) * 0.06}>
              <h2 className="text-xl font-medium tracking-[-0.01em]">{c.t}</h2>
              <p className="mt-2 text-lg leading-snug text-text-muted">{c.d}</p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="bg-bone text-ink">
        <div className="wrap section">
          <ScrollReveal>
            <h2 className="display display-lg max-w-[16ch] text-balance">{s.example.title}</h2>
            <p className="mt-8 max-w-2xl text-[clamp(1.125rem,1.5vw,1.5rem)] leading-[1.4] text-ink/70">{s.example.text}</p>
            <Link href="/leistungen#preis" className="arrow-link mt-8">
              {PRICE_LINE}: was den Preis beeinflusst <span aria-hidden>→</span>
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <section>
        <Link href={`/leistungen/${next.slug}`} className="row-link wrap block py-14 sm:py-20">
          <span className="label block">Nächste Leistung</span>
          <span className="row-title display display-lg mt-4 block">
            {next.title} <span aria-hidden>→</span>
          </span>
        </Link>
      </section>

      <CtaBand title={s.cta} />
    </>
  );
}
