import type { Metadata } from "next";
import ConceptShowcase from "@/components/ConceptShowcase";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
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
      <PageHeader title="Konzepte für verschiedene Branchen." titleWidth="max-w-[14ch]" lead={`${count[0].toUpperCase() + count.slice(1)} eigene Entwürfe, die zeigen, wie wir Websites für unterschiedliche Branchen gestalten. Keine Kundenprojekte, Namen und Inhalte sind erfunden.`} photo={{ src: "/bilder/fenster-arbeitsplatz.jpg", position: "50% 45%" }} />
      <section className="wrap pb-[clamp(5rem,11vw,11rem)]" aria-label="Konzepte">
        <ConceptShowcase items={items} />
      </section>
      <CtaBand title="Etwas anderes im Kopf?" />
    </>
  );
}
