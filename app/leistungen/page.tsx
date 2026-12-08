import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
import ScrollReveal from "@/components/ScrollReveal";
import ServiceRows from "@/components/ServiceRows";
import { AFTER_HANDOVER, INCLUDED, NOT_INCLUDED, PACKAGES, PACKAGE_ORDER, type PackageId } from "@/lib/packages";

export const metadata: Metadata = {
  title: "Leistungen",
  description:
    "Von der Beratung bis zur Sichtbarkeit bei Google: So entsteht deine Website bei Renyx — eine Website für CHF 500, mit Terminplaner CHF 550.",
  alternates: { canonical: "/leistungen" },
};

const STEPS = [
  { title: "Gespräch & Entwurf", desc: "Kurz kennenlernen, dann ein Entwurf für deine Website." },
  { title: "Aufbau", desc: "Wir gestalten und programmieren alles in HTML und CSS." },
  { title: "Einbau", desc: "Die Website kommt in deine Plattform, alle Konten laufen auf deinen Namen." },
  { title: "Übergabe", desc: "Live schalten, kurze Anleitung, fertig. Danach gehört alles dir." },
];

const PLAN_DETAILS: Record<PackageId, { features: string[]; highlighted?: boolean }> = {
  website: { features: INCLUDED },
  "website-termin": { features: [...INCLUDED, "Dazu: Online-Terminplaner"], highlighted: true },
};

const PLANS = PACKAGE_ORDER.map((id) => ({ id, ...PACKAGES[id], ...PLAN_DETAILS[id] }));

export default function Leistungen() {
  return (
    <>
      <PageHeader label="Leistungen" title="Klare Preise." />

      <section className="wrap">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
          {PLANS.map((p, i) => (
            <ScrollReveal key={p.id} delay={i * 0.08} className="flex">
              <div className={`flex w-full flex-col border-t pt-6 ${p.highlighted ? "border-accent" : ""}`}>
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="text-lg font-medium">{p.label}</h2>
                  {p.highlighted && <p className="text-sm text-accent">Für Termine</p>}
                </div>
                <p className="display mt-10 text-[clamp(2.5rem,3.9vw,4.75rem)] whitespace-nowrap">{p.price}</p>
                <p className="label mt-2">einmalig</p>
                <ul className="mt-8 flex flex-1 flex-col gap-2 text-text-muted">
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <Link
                  href={`/kontakt?paket=${p.id}`}
                  className={`btn mt-10 w-full ${p.highlighted ? "btn-primary" : "btn-ghost"}`}
                  aria-label={`${p.label} anfragen`}
                >
                  Anfragen
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="wrap pt-16 sm:pt-24">
        <ScrollReveal>
          <div className="grid gap-8 rounded-lg bg-bg-elevated-2 p-6 sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:items-start lg:gap-16 lg:p-14">
            <div>
              <h2 className="display display-md">Was wir nicht machen</h2>
              <p className="lead mt-4 max-w-lg">Damit der Preis klar bleibt. {AFTER_HANDOVER}</p>
            </div>
            <ul className="flex flex-col gap-2 text-text-muted">
              {NOT_INCLUDED.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      </section>

      <section className="wrap section">
        <ScrollReveal>
          <h2 className="display display-md">Unsere Leistungen</h2>
        </ScrollReveal>
        <div className="mt-10">
          <ServiceRows />
        </div>
      </section>

      <section className="bg-bone text-ink">
        <div className="wrap section grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <ScrollReveal>
            <h2 className="display display-md">Der Ablauf</h2>
          </ScrollReveal>
          <ol className="border-b border-ink/25">
            {STEPS.map((s) => (
              <li key={s.title} className="grid gap-1 border-t border-ink/25 py-6 md:grid-cols-[1fr_1.4fr] md:gap-8">
                <h3 className="text-xl font-medium tracking-[-0.01em]">{s.title}</h3>
                <p className="text-lg leading-snug text-ink/70">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand title="Bereit für deine Website?" />
    </>
  );
}
