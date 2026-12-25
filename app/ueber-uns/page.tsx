import type { Metadata } from "next";
import Image from "next/image";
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
  { t: "Elia klärt die Anfrage", d: "Ein Betrieb möchte eine Website mit Terminbuchung. Elia klärt die Anfrage, plant das Gespräch und organisiert die nächsten Schritte." },
  { t: "Noah gestaltet und setzt um", d: "Noah prüft den Buchungsdienst, gestaltet den Weg vom Besuch zum Termin und setzt die vereinbarte Lösung im CMS um." },
  { t: "Du prüfst und übernimmst", d: "Du siehst dir das Ergebnis an, bevor es online geht, und bekommst die Zugänge und eine Einführung." },
];

const VALUES = [
  { t: "Ehrlich", d: "Wir versprechen nichts, was wir nicht halten können." },
  { t: "Persönlich", d: "Du schreibst direkt mit denen, die deine Website bauen." },
  { t: "Lokal", d: "Wir kennen die Region und wie kleine Unternehmen hier arbeiten." },
];

export default function UeberUns() {
  return (
    <>
      <header className="relative overflow-hidden">
        <picture>
          <source type="image/avif" srcSet="/hero/falte-960.avif 960w, /hero/falte-1600.avif 1600w" sizes="60vw" />
          <source type="image/webp" srcSet="/hero/falte-960.webp 960w, /hero/falte-1600.webp 1600w" sizes="60vw" />
          <img
            src="/hero/falte-1600.jpg"
            alt=""
            width={1600}
            height={1000}
            loading="eager"
            className="about-art pointer-events-none absolute -right-[18%] top-0 h-full w-[78%] -scale-x-100 object-cover object-left-top opacity-70"
          />
        </picture>
        <div className="wrap relative pb-20 pt-36 sm:pb-28 sm:pt-48">
          <ScrollReveal>
            <h1 className="display display-lg max-w-[13ch] text-balance">Zwei Gründer. Ein gemeinsamer Weg zu deiner Website.</h1>
            <p className="lead mt-8 max-w-xl !text-text">
              Elia ist dein erster Kontakt und hält die Organisation zusammen. Noah übernimmt ab dem Gespräch die Gestaltung und die Umsetzung. Du hast
              immer jemanden, der dein Projekt kennt.
            </p>
          </ScrollReveal>
        </div>
      </header>

      <section className="wrap" aria-label="Team">
        <div className="grid gap-16 md:grid-cols-2 md:gap-8 lg:gap-14">
          {TEAM.map((m, i) => (
            <ScrollReveal key={m.id} delay={i * 0.08} className={i === 1 ? "md:mt-20" : ""}>
              <article aria-labelledby={`p-${m.id}`}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-gradient-to-b from-[#26211c] to-bg-elevated">
                  <Image src={m.photo} alt={`Porträt von ${m.fullName}`} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover object-top" />
                </div>
                <h2 id={`p-${m.id}`} className="display mt-7 text-[clamp(2.4rem,4vw,3.75rem)]">
                  {m.fullName}
                </h2>
                <p className="mt-3 text-lg font-medium text-accent">{m.role}</p>
                <p className="label mt-1 !text-base">{m.focus}</p>
                <p className="mt-5 max-w-[38ch] text-lg leading-snug text-text-muted">{m.line}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="wrap section">
        <ScrollReveal>
          <h2 className="display display-lg max-w-[14ch]">So arbeiten wir zusammen.</h2>
          <p className="lead mt-6 max-w-xl">Ein Beispiel, wie ein Projekt bei uns typischerweise läuft.</p>
        </ScrollReveal>
        <ol className="about-flow mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {FLOW.map((f, i) => (
            <li key={f.t}>
              <ScrollReveal delay={i * 0.07} className="h-full rounded-xl bg-bg-elevated-2 p-6 sm:p-8">
                <h3 className="text-2xl font-medium tracking-[-0.02em]">{f.t}</h3>
                <p className="mt-3 text-[1.0625rem] leading-snug text-text-muted">{f.d}</p>
              </ScrollReveal>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-bone text-ink">
        <div className="wrap section">
          <ScrollReveal>
            <h2 className="display display-md">Wofür wir stehen</h2>
          </ScrollReveal>
          <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
            {VALUES.map((v, i) => (
              <ScrollReveal key={v.t} delay={i * 0.06}>
                <h3 className="text-[clamp(1.6rem,2.2vw,2.1rem)] font-medium tracking-[-0.02em]">{v.t}</h3>
                <p className="mt-2 max-w-[30ch] text-lg leading-snug text-ink/70">{v.d}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand title="Lernen wir uns kennen." />
    </>
  );
}
