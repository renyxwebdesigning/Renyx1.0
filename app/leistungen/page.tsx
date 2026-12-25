import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PageHeader from "@/components/PageHeader";
import ProcessSteps from "@/components/ProcessSteps";
import ScrollReveal from "@/components/ScrollReveal";
import ServiceTrio from "@/components/ServiceTrio";
import {
  COST_DRIVERS,
  EXTERNAL_COSTS,
  LAUNCH_CAVEAT,
  LAUNCH_LINE,
  LAUNCH_START,
  MORE_SERVICES,
  NOT_INCLUDED,
  PRICE_TEXT,
  START_PRICE_LABEL,
} from "@/lib/offer";

export const metadata: Metadata = {
  title: "Leistungen",
  description: `Webdesign & UI/UX, Funktionen & Integrationen und die Umsetzung im CMS mit Übergabe. Websites ab ${START_PRICE_LABEL}, in der Regel in 2–3 Wochen online.`,
  alternates: { canonical: "/leistungen" },
};

export default function Leistungen() {
  return (
    <>
      <PageHeader
        label="Leistungen"
        title="Drei Bereiche, eine Website."
        lead="Wir gestalten deine Website, binden die nötigen Funktionen ein und setzen alles in einem bewährten CMS um, das du selbst pflegen kannst."
      />

      <section className="wrap pb-[clamp(5rem,10vw,9rem)]">
        <ServiceTrio heading="h2" />
      </section>

      <section className="wrap pb-[clamp(5rem,10vw,9rem)]">
        <ScrollReveal>
          <div className="rounded-xl bg-bg-elevated-2 p-6 sm:p-10 lg:p-14">
            <h2 className="display display-md max-w-[22ch]">So greifen die drei Bereiche ineinander.</h2>
            <p className="lead mt-6 max-w-3xl">
              Ein lokaler Betrieb braucht eine Seite, die das Angebot erklärt, einen Weg zur Anfrage und die Möglichkeit, Öffnungszeiten selbst
              zu ändern. Das Design bestimmt Reihenfolge und Bedienung. Eine Integration schickt die Anfrage dorthin, wo sie hingehört. Im CMS
              können berechtigte Personen die Angaben später selbst bearbeiten.
            </p>
            <p className="mt-4 max-w-3xl text-lg leading-snug text-text-muted">
              Der gleiche Auftrag wird grösser, wenn mehrere Standorte, ein bestehender Buchungsdienst oder zusätzliche Abstimmungsrunden dazukommen.
            </p>
          </div>
        </ScrollReveal>
      </section>

      <section id="preis" className="wrap scroll-mt-24 pb-[clamp(5rem,10vw,9rem)]">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <ScrollReveal>
            <h2 className="display text-[clamp(2.8rem,6vw,6.25rem)] leading-[0.95]">
              Websites ab <span className="whitespace-nowrap">{START_PRICE_LABEL}</span>
            </h2>
            <p className="label mt-5">einmalig, ohne Monatsgebühr von uns</p>
          </ScrollReveal>
          <ScrollReveal delay={0.06}>
            {PRICE_TEXT.map((t) => (
              <p key={t} className="mb-4 max-w-2xl text-lg leading-snug text-text-muted first:text-text">
                {t}
              </p>
            ))}
            <p className="max-w-2xl text-[0.9875rem] leading-snug text-text-muted">{EXTERNAL_COSTS}</p>
          </ScrollReveal>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {COST_DRIVERS.map((c, i) => (
            <ScrollReveal key={c.t} delay={i * 0.06}>
              <h3 className="text-xl font-medium tracking-[-0.01em]">{c.t}</h3>
              <p className="mt-2 text-[1.0625rem] leading-snug text-text-muted">{c.d}</p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="bg-bone text-ink">
        <div className="wrap section">
          <ScrollReveal>
            <h2 className="display display-lg max-w-[14ch]">{LAUNCH_LINE}.</h2>
            <p className="mt-6 max-w-2xl text-[clamp(1.125rem,1.5vw,1.375rem)] leading-snug text-ink/70">
              {LAUNCH_CAVEAT} {LAUNCH_START}
            </p>
          </ScrollReveal>
          <div className="mt-14 sm:mt-20">
            <ProcessSteps detail />
          </div>
        </div>
      </section>

      <section className="wrap section">
        <div className="grid gap-6 lg:grid-cols-2">
          <ScrollReveal className="rounded-xl bg-bg-elevated-2 p-6 sm:p-10">
            <h2 className="display display-md">Was wir nicht machen</h2>
            <ul className="mt-6 flex flex-col gap-2 text-lg leading-snug text-text-muted">
              {NOT_INCLUDED.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </ScrollReveal>
          <ScrollReveal delay={0.06} className="rounded-xl bg-bg-elevated-2 p-6 sm:p-10">
            <h2 className="display display-md">Weitere Leistungen</h2>
            <dl className="mt-6 flex flex-col gap-5">
              {MORE_SERVICES.map((m) => (
                <div key={m.t}>
                  <dt className="text-lg font-medium">{m.t}</dt>
                  <dd className="mt-1 text-lg leading-snug text-text-muted">{m.d}</dd>
                </div>
              ))}
            </dl>
          </ScrollReveal>
        </div>
      </section>

      <CtaBand title="Bereit für deine Website?" />
    </>
  );
}
