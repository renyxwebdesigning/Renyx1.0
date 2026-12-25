import type { ReactNode } from "react";
import ScrollReveal from "./ScrollReveal";

// Kopf für Unterseiten: grosse Headline, höchstens ein Satz dazu. Keine kleine Einordnung darüber.
// `label` bleibt als Name der Seite im Code erhalten, wird aber nicht angezeigt.
export default function PageHeader({ title, lead }: { label: string; title: ReactNode; lead?: ReactNode }) {
  return (
    <header className="wrap pb-16 pt-36 sm:pb-24 sm:pt-48">
      <ScrollReveal>
        <h1 className="display display-lg max-w-[14ch] text-balance">{title}</h1>
        {lead && <p className="lead mt-8 max-w-xl">{lead}</p>}
      </ScrollReveal>
    </header>
  );
}
