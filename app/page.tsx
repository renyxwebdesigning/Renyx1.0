import type { Metadata } from "next";
import Link from "next/link";
import ConceptTile from "@/components/ConceptTile";
import CtaBand from "@/components/CtaBand";
import Hero from "@/components/Hero";
import PhotoBand from "@/components/PhotoBand";
import ProcessSteps from "@/components/ProcessSteps";
import ScrollReveal from "@/components/ScrollReveal";
import ServiceRows from "@/components/ServiceRows";
import Team from "@/components/Team";
import { CONCEPTS, leadsLarge as lead } from "@/lib/concepts";
import { SITE } from "@/lib/constants";
import { LAUNCH_CAVEAT, LAUNCH_LABEL, PRICE_TEXT, START_PRICE_LABEL } from "@/lib/offer";

const HOME_TITLE = `Webdesign Zürich für Kleinunternehmen — ${SITE.name}`;
const HOME_DESCRIPTION = `Webdesign, UI/UX und Umsetzung im CMS für dein Unternehmen. Entdecke unsere Konzepte und starte deine Projektanfrage. Websites ab ${START_PRICE_LABEL}.`;

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { title: HOME_TITLE, description: HOME_DESCRIPTION },
  twitter: { title: HOME_TITLE, description: HOME_DESCRIPTION },
};

export default function Home() {
  return (
    <>
      <Hero />

      <section id="konzepte" className="wrap scroll-mt-20 pb-[clamp(5rem,10vw,9rem)] pt-[clamp(3.5rem,7vw,6rem)]">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
            <div>
              <h2 className="display display-lg">Konzepte</h2>
              <p className="lead mt-5 max-w-xl">
                Eigene Entwürfe, die zeigen, wie wir Websites für unterschiedliche Branchen gestalten. Keine Kundenprojekte.
              </p>
            </div>
            <Link href="/portfolio" className="arrow-link">
              Portfolio ansehen <span aria-hidden>→</span>
            </Link>
          </div>
        </ScrollReveal>
        <div className="mt-12 grid gap-x-6 gap-y-14 sm:mt-16 md:grid-cols-2">
          {CONCEPTS.map((c, i) => (
            <ScrollReveal key={c.slug} delay={(i % 2) * 0.06} className={lead(i) ? "md:col-span-2" : ""}>
              <ConceptTile c={c} large={lead(i)} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="wrap pb-[clamp(5rem,10vw,9rem)]">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
            <h2 className="display display-md">Leistungen</h2>
            <Link href="/leistungen" className="arrow-link label hover:text-text">
              Alle Details <span aria-hidden>→</span>
            </Link>
          </div>
        </ScrollReveal>
        <div className="mt-8 sm:mt-10">
          <ServiceRows />
        </div>
      </section>

      <PhotoBand src="/bilder/schreibtisch-abend.jpg" alt="Arbeitsplatz am Abend mit Schreibtischlampe, Bildschirm und Pflanze" position="50% 55%" />

      <section className="wrap pb-[clamp(5rem,10vw,9rem)]">
        <ScrollReveal>
          <div className="grid gap-10 rounded-xl bg-bg-elevated-2 p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:p-14">
            <div>
              <p className="display text-[clamp(2.6rem,5.4vw,5.5rem)] leading-[0.95]">
                ab <span className="whitespace-nowrap">{START_PRICE_LABEL}</span>
              </p>
              <p className="mt-6 max-w-[44ch] text-lg leading-snug text-text-muted">{PRICE_TEXT[0]}</p>
              <Link href="/leistungen#preis" className="arrow-link mt-4">
                Was den Preis beeinflusst <span aria-hidden>→</span>
              </Link>
            </div>
            <div className="lg:border-l lg:pl-16">
              <p className="display text-[clamp(2.6rem,5.4vw,5.5rem)] leading-[0.95]">{LAUNCH_LABEL}</p>
              <p className="mt-6 max-w-[40ch] text-lg leading-snug text-text-muted">
                In der Regel ist deine Website so schnell online. {LAUNCH_CAVEAT}
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      <section className="bg-bone text-ink">
        <div className="wrap section">
          <ScrollReveal>
            <h2 className="display display-lg max-w-[13ch]">So läuft es ab.</h2>
          </ScrollReveal>
          <div className="mt-14 sm:mt-20">
            <ProcessSteps />
          </div>
          <Link href="/kontakt" className="btn btn-ink mt-14 sm:mt-16">
            Projekt starten
          </Link>
        </div>
      </section>

      <section className="wrap section">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <ScrollReveal>
            <h2 className="display display-lg">Noah &amp; Elia</h2>
            <p className="lead mt-6 max-w-sm">Zwei Brüder. Kein Projektmanager dazwischen.</p>
            <Link href="/ueber-uns" className="arrow-link mt-6">
              Über uns <span aria-hidden>→</span>
            </Link>
          </ScrollReveal>
          <Team />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
