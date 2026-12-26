import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CONCEPTS } from "@/lib/concepts";
import CtaBand from "@/components/CtaBand";
import ScrollReveal from "@/components/ScrollReveal";
import { TEAM } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Über uns",
  description:
    "Noah und Elia Kramer, zwei Brüder und Co-Founder von Renyx: Elia ist dein erster Kontakt, Noah leitet das Projekt, gestaltet die Website und setzt sie im CMS um.",
  alternates: { canonical: "/ueber-uns" },
};

const FLOW = [
  { t: "Elia klärt die Anfrage", d: "Elia nimmt die Anfrage auf, plant das Gespräch und organisiert die nächsten Schritte." },
  { t: "Noah gestaltet und setzt um", d: "Noah prüft den Buchungsdienst, gestaltet den Weg vom Besuch zum Termin und setzt die vereinbarte Lösung im CMS um." },
  { t: "Du prüfst und übernimmst", d: "Du siehst dir das Ergebnis an, bevor es online geht, und bekommst die Zugänge und eine Einführung." },
];

const VALUES = [
  { t: "Ehrlich", d: "Wir versprechen nichts, was wir nicht halten können." },
  { t: "Persönlich", d: "Du schreibst direkt mit denen, die deine Website bauen." },
  { t: "Lokal", d: "Wir kennen die Region und wie kleine Unternehmen hier arbeiten." },
];

export default function UeberUns() {
  const [noah, elia] = TEAM;
  const who = [elia, noah, null];
  return (
    <>
      <header className="relative overflow-hidden">
        <div aria-hidden className="hero-drift pointer-events-none absolute inset-y-0 right-0 w-full md:w-[70%]">
          <picture>
            <source type="image/avif" srcSet="/hero/falte-960.avif 960w, /hero/falte-1600.avif 1600w, /hero/falte-2400.avif 2400w" sizes="70vw" />
            <source type="image/webp" srcSet="/hero/falte-960.webp 960w, /hero/falte-1600.webp 1600w, /hero/falte-2400.webp 2400w" sizes="70vw" />
            <img src="/hero/falte-1600.jpg" alt="" width={1600} height={1000} loading="eager" className="about-art h-full w-full -scale-x-100 object-cover object-[0%_35%] opacity-90" />
          </picture>
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-bg/95 via-bg/60 to-transparent" />
        <div className="wrap relative pb-16 pt-32 sm:pb-24 sm:pt-44">
          <ScrollReveal>
            <h1 className="display hero-title max-w-[15ch] text-balance">Zwei Gründer, ein Weg zu deiner Website.</h1>
            <p className="mt-7 max-w-[46ch] text-lg leading-relaxed text-text/85 sm:text-xl">
              Elia ist dein erster Kontakt und hält die Organisation zusammen. Noah gestaltet und setzt um. Du hast immer jemanden, der dein Projekt kennt.
            </p>
          </ScrollReveal>
        </div>
      </header>

      <section className="wrap" aria-label="Team">
        <div className="grid gap-16 md:grid-cols-2 md:gap-8 lg:gap-14">
          {TEAM.map((m, i) => (
            <ScrollReveal key={m.id} delay={i * 0.08} className={i === 1 ? "md:mt-24" : ""}>
              <article aria-labelledby={`p-${m.id}`}>
                <div className="portrait relative aspect-[4/5] overflow-hidden rounded-2xl bg-gradient-to-b from-[#2a231d] to-bg-elevated">
                  <Image src={m.photo} alt={`Porträt von ${m.fullName}`} fill sizes="(min-width: 768px) 45vw, 100vw" className="portrait-img object-cover object-top" />
                </div>
                <h2 id={`p-${m.id}`} className="display mt-7 text-[clamp(2.2rem,3.6vw,3.4rem)]">
                  {m.fullName}
                </h2>
                <p className="mt-3 text-lg">
                  <span className="font-medium text-accent">{m.role}</span>
                  <span className="text-text-muted">, {m.focus}</span>
                </p>
                <p className="mt-5 max-w-[40ch] text-lg leading-snug text-text/85">{m.line}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="section overflow-hidden" aria-labelledby="entwuerfe">
        <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <ScrollReveal>
            <h2 id="entwuerfe" className="display display-lg max-w-[16ch]">Gemeinsam entworfen.</h2>
            <p className="lead mt-6 max-w-xl">Elia sammelt, was eine Branche braucht, Noah gestaltet daraus eine Website. So sind unsere Konzepte entstanden.</p>
          </ScrollReveal>
          <Link href="/portfolio" className="arrow-link">
            Alle Konzepte <span aria-hidden>→</span>
          </Link>
        </div>
        <div className="about-strip mt-14">
          <ul className="about-strip-track">
            {CONCEPTS.map((c) => (
              <li key={c.slug}>
                <Link href={`/portfolio/${c.slug}`} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-bg-elevated">
                    <Image src={c.views[0].src} alt={c.views[0].alt} fill sizes="(min-width: 1024px) 34vw, 80vw" className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                  <p className="mt-4 text-lg font-medium">
                    {c.title} <span className="text-text-muted">· {c.category}</span>
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap section pt-0">
        <ScrollReveal>
          <h2 className="display display-lg max-w-[14ch]">So arbeiten wir zusammen.</h2>
          <p className="lead mt-6 max-w-xl">Ein Beispiel: ein Betrieb möchte eine Website mit Terminbuchung.</p>
        </ScrollReveal>
        <ol className="flow-path mt-16">
          {FLOW.map((f, i) => {
            const p = who[i];
            return (
              <li key={f.t} className="flow-step items-start">
                <span className="flow-face">
                  {p ? (
                    <Image src={p.photo} alt="" width={96} height={96} className="h-full w-full object-cover object-top" />
                  ) : (
                    <span className="text-lg font-medium">Du</span>
                  )}
                </span>
                <div>
                  <h3 className="text-2xl font-medium tracking-[-0.02em]">{f.t}</h3>
                  <p className="mt-3 max-w-[34ch] text-[1.0625rem] leading-snug text-text-muted">{f.d}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="bg-bone text-ink">
        <div className="wrap section">
          <ScrollReveal>
            <h2 className="sr-only">Wofür wir stehen</h2>
            <p aria-hidden className="display text-[clamp(3rem,8.5vw,8rem)] leading-[0.95]">
              Ehrlich. Persönlich. <span className="text-[#c2410c]">Lokal.</span>
            </p>
          </ScrollReveal>
          <dl className="mt-14 grid gap-8 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <ScrollReveal key={v.t} delay={i * 0.06}>
                <dt className="text-lg font-medium">{v.t}</dt>
                <dd className="mt-1 max-w-[32ch] text-lg leading-snug text-ink/70">{v.d}</dd>
              </ScrollReveal>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand title="Lernen wir uns kennen." />
    </>
  );
}
