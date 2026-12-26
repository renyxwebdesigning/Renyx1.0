import type { Metadata } from "next";
import ConceptShowcase from "@/components/ConceptShowcase";
import CtaBand from "@/components/CtaBand";
import ScrollReveal from "@/components/ScrollReveal";
import { CONCEPTS, conceptCountWord } from "@/lib/concepts";

const count = conceptCountWord();

export const metadata: Metadata = {
  title: "Portfolio",
  description: `${count[0].toUpperCase() + count.slice(1)} Website-Konzepte von Renyx für Mode, Immobilien, Kanzlei, Autohandel und Portfolio. Eigene Entwürfe, keine Kundenprojekte.`,
  alternates: { canonical: "/portfolio" },
};

export default function Portfolio() {
  const items = CONCEPTS.map(({ slug, title, category, summary, views, phone }) => ({ slug, title, category, summary, views, phone }));
  return (
    <>
      <header className="relative overflow-hidden">
        <div aria-hidden className="hero-drift pointer-events-none absolute inset-y-0 right-0 w-full md:w-[70%]">
          <picture>
            <source type="image/avif" srcSet="/hero/falte-960.avif 960w, /hero/falte-1600.avif 1600w, /hero/falte-2400.avif 2400w" sizes="70vw" />
            <source type="image/webp" srcSet="/hero/falte-960.webp 960w, /hero/falte-1600.webp 1600w, /hero/falte-2400.webp 2400w" sizes="70vw" />
            <img src="/hero/falte-1600.jpg" alt="" width={1600} height={1000} loading="eager" className="about-art h-full w-full object-cover object-[70%_20%] opacity-90" />
          </picture>
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-bg/95 via-bg/60 to-transparent" />
        <div className="wrap relative pb-14 pt-32 sm:pb-20 sm:pt-44">
          <ScrollReveal>
            <h1 className="display hero-title max-w-[14ch] text-balance">Konzepte für verschiedene Branchen.</h1>
            <p className="mt-7 max-w-[48ch] text-lg leading-relaxed text-text/85 sm:text-xl">
              {`${count[0].toUpperCase() + count.slice(1)} eigene Entwürfe, die zeigen, wie wir Websites für unterschiedliche Branchen gestalten. Keine Kundenprojekte, Namen und Inhalte sind erfunden.`}
            </p>
          </ScrollReveal>
        </div>
      </header>
      <section className="wrap pb-[clamp(5rem,11vw,11rem)]" aria-label="Konzepte">
        <ConceptShowcase items={items} />
      </section>
      <CtaBand title="Etwas anderes im Kopf?" />
    </>
  );
}
