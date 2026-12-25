import type { Metadata } from "next";
import ConceptTile from "@/components/ConceptTile";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
import ScrollReveal from "@/components/ScrollReveal";
import { CONCEPTS, conceptCountWord, leadsLarge as lead } from "@/lib/concepts";

const count = conceptCountWord();

export const metadata: Metadata = {
  title: "Portfolio",
  description: `${count[0].toUpperCase() + count.slice(1)} Website-Konzepte von Renyx für Mode, Immobilien, Kanzlei, Autohandel und Portfolio. Eigene Entwürfe, keine Kundenprojekte.`,
  alternates: { canonical: "/portfolio" },
};

export default function Portfolio() {
  return (
    <>
      <PageHeader
        label="Portfolio"
        title="Konzepte für verschiedene Branchen."
        lead={`Diese ${count} Entwürfe zeigen, wie wir Websites für unterschiedliche Branchen gestalten. Es sind eigene Vorlagen, keine Kundenprojekte. Namen und Inhalte darin sind erfunden.`}
      />
      <section className="wrap pb-[clamp(5rem,11vw,11rem)]">
        <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">
          {CONCEPTS.map((c, i) => (
            <ScrollReveal key={c.slug} delay={(i % 2) * 0.06} className={lead(i) ? "md:col-span-2" : ""}>
              <ConceptTile c={c} heading="h2" priority={i < 2} large={lead(i)} />
            </ScrollReveal>
          ))}
        </div>
      </section>
      <CtaBand title="Etwas anderes im Kopf?" />
    </>
  );
}
