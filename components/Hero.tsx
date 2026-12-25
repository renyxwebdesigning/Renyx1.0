import Link from "next/link";
import { LAUNCH_LABEL, START_PRICE_LABEL } from "@/lib/offer";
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
            className="hero-art h-full w-full object-cover object-[30%_0%]"
          />
        </picture>
        <span className="hero-sweep" />
      </HeroParallax>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-bg to-transparent" />

      <div className="wrap relative pb-14 pt-36 sm:pb-20">
        <h1 id="hero-title" className="display hero-title max-w-[13ch] text-balance md:max-w-[24ch] md:[text-wrap:wrap]">
          Webdesign, das zu deinem Unternehmen passt.
        </h1>
        <div className="glass hero-panel mt-8 max-w-[38rem] sm:mt-10">
          <p className="max-w-[44ch] text-[1.0625rem] leading-relaxed text-text/90 sm:text-[1.125rem]">
            Wir gestalten deine Website, setzen sie in einem bewährten CMS um und integrieren die Funktionen, die du brauchst.
          </p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-6">
            <Link href="/kontakt" className="btn btn-primary btn-lg">
              Projekt starten
            </Link>
            <Link href="#konzepte" className="arrow-link justify-center text-text/90 hover:text-text sm:justify-start">
              Konzepte ansehen <span aria-hidden>↓</span>
            </Link>
          </div>
          <dl className="hero-facts mt-7 grid grid-cols-2 pt-5">
            <div>
              <dt className="sr-only">Preis</dt>
              <dd className="text-[1.0625rem] font-medium tracking-[-0.01em]">ab {START_PRICE_LABEL}</dd>
              <dd className="mt-0.5 text-[0.8125rem] text-text-muted">pro Website</dd>
            </div>
            <div className="border-l pl-5 sm:pl-6">
              <dt className="sr-only">Dauer</dt>
              <dd className="text-[1.0625rem] font-medium tracking-[-0.01em]">{LAUNCH_LABEL}</dd>
              <dd className="mt-0.5 text-[0.8125rem] text-text-muted">meist bis online</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
