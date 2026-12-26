import Link from "next/link";
import { LAUNCH_LABEL, START_PRICE_LABEL } from "@/lib/offer";
import HeroFalte from "./HeroFalte";
import HeroParallax from "./HeroParallax";

/**
 * Startbild: gerenderte, gerippte Falte (scripts/hero/falte.html) hinter einer ruhigen Mitte,
 * eine Überschrift und eine einzige Glasfläche mit Erklärung und zwei Wegen.
 * Text und Knöpfe sind ab dem ersten Bild da; Bewegung betrifft nur das Material.
 */
export default function Hero() {
  return (
    <section className="hero relative flex min-h-svh flex-col justify-end overflow-hidden" aria-labelledby="hero-title">
      <HeroParallax>
        <picture>
          <source media="(max-width: 640px)" type="image/avif" srcSet="/hero/falte-phone-780.avif" />
          <source media="(max-width: 640px)" type="image/webp" srcSet="/hero/falte-phone-780.webp" />
          <source type="image/avif" srcSet="/hero/falte-960.avif 960w, /hero/falte-1600.avif 1600w, /hero/falte-2400.avif 2400w" sizes="100vw" />
          <source type="image/webp" srcSet="/hero/falte-960.webp 960w, /hero/falte-1600.webp 1600w, /hero/falte-2400.webp 2400w" sizes="100vw" />
          <img
            src="/hero/falte-1600.jpg"
            alt=""
            width={1600}
            height={1000}
            fetchPriority="high"
            decoding="async"
            className="hero-art h-full w-full object-cover object-[50%_0%]"
          />
        </picture>
        <HeroFalte />
        <span className="hero-sweep" />
      </HeroParallax>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-bg/90 via-bg/50 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-bg to-transparent" />

      <div className="wrap relative pb-28 pt-28 sm:pb-[8.5rem]">
        <h1 id="hero-title" className="display hero-title max-w-[13ch] text-balance md:max-w-[24ch] md:[text-wrap:wrap]">
          Webdesign, das zu deinem Unternehmen passt.
        </h1>
        <div className="glass hero-panel mt-8 grid gap-6 sm:mt-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-12">
          <div>
            <p className="max-w-[48ch] text-[1.0625rem] leading-relaxed text-text/90 sm:text-[1.125rem]">
              Wir gestalten deine Website, setzen sie in einem bewährten CMS um und integrieren die Funktionen, die du brauchst.
            </p>
            <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-[0.9375rem]">
              <div className="flex gap-1.5">
                <dt className="sr-only">Preis</dt>
                <dd className="font-medium">ab {START_PRICE_LABEL}</dd>
                <dd className="text-text-muted">pro Website</dd>
              </div>
              <div className="flex gap-1.5">
                <dt className="sr-only">Dauer</dt>
                <dd className="font-medium">{LAUNCH_LABEL}</dd>
                <dd className="text-text-muted">meist bis online</dd>
              </div>
            </dl>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6 lg:border-l lg:border-white/10 lg:pl-10">
            <Link href="/kontakt" className="btn btn-primary btn-lg">
              Projekt starten
            </Link>
            <Link href="#konzepte" className="arrow-link justify-center whitespace-nowrap text-text/90 hover:text-text sm:justify-start">
              Konzepte ansehen <span aria-hidden>↓</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
