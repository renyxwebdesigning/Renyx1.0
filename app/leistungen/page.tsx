import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PriceCount from "@/components/PriceCount";
import ProcessSteps from "@/components/ProcessSteps";
import ScrollReveal from "@/components/ScrollReveal";
import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "@/lib/services";
import {
  COST_DRIVERS,
  EXTERNAL_COSTS,
  LAUNCH_CAVEAT,
  LAUNCH_LINE,
  LAUNCH_START,
  MORE_SERVICES,
  NOT_INCLUDED,
  PRICE_TEXT,
  START_PRICE,
  START_PRICE_LABEL,
} from "@/lib/offer";

export const metadata: Metadata = {
  title: "Leistungen",
  description: `Webdesign & UI/UX, Funktionen & Integrationen und die Umsetzung im CMS mit Übergabe. Websites ab ${START_PRICE_LABEL}, in der Regel in 2–3 Wochen online.`,
  alternates: { canonical: "/leistungen" },
};

const SHOTS: Record<string, { src: string; alt: string }> = {
  "webdesign-ui-ux": { src: "/konzepte/northvale/desktop-1.jpg", alt: "Startseite des Konzepts NORTHVALE am Computer" },
  "funktionen-integrationen": { src: "/konzepte/apex-lane/desktop-2.jpg", alt: "Fahrzeugsuche mit Filtern im Konzept APEX LANE" },
  "cms-umsetzung": { src: "/konzepte/aurel-rowe/desktop-2.jpg", alt: "Übersicht der Rechtsgebiete im Konzept AUREL & ROWE" },
};

export default function Leistungen() {
  return (
    <>
      <header className="relative overflow-hidden">
        <div aria-hidden className="hero-drift pointer-events-none absolute inset-y-0 right-0 w-full md:w-[70%]">
          <picture>
            <source type="image/avif" srcSet="/hero/falte-960.avif 960w, /hero/falte-1600.avif 1600w, /hero/falte-2400.avif 2400w" sizes="70vw" />
            <source type="image/webp" srcSet="/hero/falte-960.webp 960w, /hero/falte-1600.webp 1600w, /hero/falte-2400.webp 2400w" sizes="70vw" />
            <img src="/hero/falte-1600.jpg" alt="" width={1600} height={1000} loading="eager" className="about-art h-full w-full object-cover object-[100%_30%] opacity-90" />
          </picture>
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-bg/95 via-bg/60 to-transparent" />
        <div className="wrap relative pb-14 pt-32 sm:pb-20 sm:pt-44">
          <ScrollReveal>
            <h1 className="display hero-title max-w-[13ch] text-balance">Drei Bereiche, eine Website.</h1>
            <p className="mt-7 max-w-[46ch] text-lg leading-relaxed text-text/85 sm:text-xl">
              Wir gestalten deine Website, binden die nötigen Funktionen ein und setzen alles in einem bewährten CMS um, das du selbst pflegen kannst.
            </p>
          </ScrollReveal>
        </div>
      </header>

      <section className="wrap pb-[clamp(5rem,10vw,9rem)]" aria-label="Die drei Leistungen">
        <ol className="service-stack">
          {SERVICES.map((s, i) => (
            <li key={s.slug} className="service-card" style={{ ["--i" as string]: i }}>
              <div className="grid h-full gap-8 rounded-2xl bg-bg-elevated-2 p-6 sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-14 lg:p-12">
                <div>
                  <h2 className="display text-[clamp(2rem,3.6vw,3.4rem)] leading-[1.02]">{s.title}</h2>
                  <p className="mt-5 max-w-[42ch] text-lg leading-snug text-text/85">{s.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {s.covers.slice(0, 4).map((c) => (
                      <li key={c.t} className="rounded-full border border-white/10 px-3.5 py-1.5 text-[0.9375rem] text-text-muted">
                        {c.t}
                      </li>
                    ))}
                  </ul>
                  <Link href={`/leistungen/${s.slug}`} className="arrow-link mt-8 inline-flex" aria-label={`Mehr zu ${s.title}`}>
                    Mehr dazu <span aria-hidden>→</span>
                  </Link>
                </div>
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10">
                  <Image src={SHOTS[s.slug].src} alt={SHOTS[s.slug].alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-top" />
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="wrap pb-[clamp(5rem,10vw,9rem)]">
        <ScrollReveal>
          <p className="display max-w-[24ch] text-[clamp(1.75rem,3.2vw,3rem)] leading-[1.12]">
            Das <span className="text-accent">Design</span> bestimmt Reihenfolge und Bedienung. Eine <span className="text-accent">Integration</span> schickt die Anfrage dorthin, wo sie hingehört. Im <span className="text-accent">CMS</span> änderst du Angaben später selbst.
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-snug text-text-muted">
            Der Auftrag wird grösser, wenn mehrere Standorte, ein bestehender Buchungsdienst oder zusätzliche Abstimmungsrunden dazukommen.
          </p>
        </ScrollReveal>
      </section>
      <section id="preis" className="wrap scroll-mt-24 pb-[clamp(5rem,10vw,9rem)]">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <ScrollReveal>
            <h2 className="display text-[clamp(2.8rem,6vw,6.25rem)] leading-[0.95]">
              Websites ab{" "}
              <span className="whitespace-nowrap">
                CHF&nbsp;<PriceCount to={START_PRICE} />
              </span>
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
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <ScrollReveal>
            <h2 className="display display-md">Was wir nicht machen</h2>
            <ul className="mt-7 flex flex-wrap gap-2">
              {NOT_INCLUDED.map((x) => (
                <li key={x} className="rounded-full border border-white/10 px-4 py-2 text-[1.0625rem] text-text-muted">
                  {x}
                </li>
              ))}
            </ul>
          </ScrollReveal>
          <ScrollReveal delay={0.06}>
            <h2 className="display display-md">Weitere Leistungen</h2>
            <dl className="mt-7 grid gap-6 sm:grid-cols-2">
              {MORE_SERVICES.map((m) => (
                <div key={m.t} className="border-l-2 border-accent pl-5">
                  <dt className="text-xl font-medium">{m.t}</dt>
                  <dd className="mt-2 text-lg leading-snug text-text-muted">{m.d}</dd>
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
