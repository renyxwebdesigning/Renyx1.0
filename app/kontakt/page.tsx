import type { Metadata } from "next";
import { Suspense } from "react";
import ContactForm from "@/components/ContactForm";
import ScrollReveal from "@/components/ScrollReveal";
import { CONTACT, TEAM } from "@/lib/constants";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Kontakt",
  description:
    "Meld dich unverbindlich bei Renyx: per Formular, WhatsApp, Telefon oder E-Mail. Wir melden uns meist innerhalb eines Werktags.",
  alternates: { canonical: "/kontakt" },
};

const NEXT = [
  { t: "Antwort", d: "Wir melden uns meist innerhalb eines Werktags." },
  { t: "Gespräch", d: "Wir klären Angebot, Inhalte, Funktionen und das passende CMS." },
  { t: "Offerte", d: "Danach bekommst du eine schriftliche Offerte, Websites ab CHF 800." },
];

export default function Kontakt() {
  return (
    <div className="relative overflow-hidden">
      <div aria-hidden className="hero-drift pointer-events-none absolute inset-x-0 top-0 h-[38rem] w-full md:w-[70%]">
        <picture>
          <source type="image/avif" srcSet="/hero/falte-960.avif 960w, /hero/falte-1600.avif 1600w" sizes="70vw" />
          <source type="image/webp" srcSet="/hero/falte-960.webp 960w, /hero/falte-1600.webp 1600w" sizes="70vw" />
          <img src="/hero/falte-1600.jpg" alt="" width={1600} height={1000} loading="eager" className="about-art h-full w-full object-cover object-[0%_25%] opacity-80" />
        </picture>
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-bg/95 via-bg/60 to-transparent" />

      <div className="wrap relative grid gap-14 pb-24 pt-32 sm:pb-32 sm:pt-44 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <div className="lg:sticky lg:top-28">
            <ScrollReveal>
              <h1 className="display hero-title max-w-[11ch] text-balance">Erzähl uns von deinem Projekt.</h1>
              <div className="mt-8 flex items-center gap-4">
                <div className="flex -space-x-3">
                  {TEAM.map((m) => (
                    <Image key={m.id} src={m.photo} alt="" width={96} height={96} className="h-12 w-12 rounded-full object-cover object-top ring-2 ring-bg" />
                  ))}
                </div>
                <p className="text-lg leading-snug text-text/85">Du schreibst direkt mit {TEAM[1].name} und {TEAM[0].name}.</p>
              </div>
            </ScrollReveal>

            <ol className="contact-next mt-12">
              {NEXT.map((n, i) => (
                <ScrollReveal key={n.t} delay={0.05 * i}>
                  <li className="contact-next-step">
                    <span aria-hidden className="contact-next-dot" />
                    <p className="text-lg font-medium">{n.t}</p>
                    <p className="mt-1 max-w-[36ch] text-[1.0625rem] leading-snug text-text-muted">{n.d}</p>
                  </li>
                </ScrollReveal>
              ))}
            </ol>

            <div className="mt-12 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              <a href={CONTACT.mailto} className="contact-chip">
                <span className="text-[0.875rem] text-text-muted">E-Mail</span>
                <span className="font-medium">{CONTACT.email}</span>
              </a>
              <a href={CONTACT.tel} className="contact-chip">
                <span className="text-[0.875rem] text-text-muted">Telefon</span>
                <span className="font-medium whitespace-nowrap">{CONTACT.phoneDisplay}</span>
              </a>
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="contact-chip">
                <span className="text-[0.875rem] text-text-muted">Chat</span>
                <span className="font-medium">WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        <ScrollReveal delay={0.1}>
          <div className="glass contact-panel p-6 sm:p-10">
            <h2 className="mb-8 text-2xl font-medium tracking-[-0.02em]">Projektanfrage</h2>
            <Suspense fallback={null}>
              <ContactForm />
            </Suspense>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}
