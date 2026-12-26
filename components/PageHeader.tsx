import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

type Props = {
  title: string;
  lead: string;
  photo: { src: string; position?: string };
  titleWidth?: string;
};

/**
 * Kopf der Unterseiten: Titel links, ein ruhiges Foto rechts.
 * Die Falte bleibt der Startseite vorbehalten.
 */
export default function PageHeader({ title, lead, photo, titleWidth = "max-w-[14ch]" }: Props) {
  return (
    <header className="wrap grid gap-10 pb-[clamp(4rem,8vw,7rem)] pt-28 sm:pt-32 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-end lg:gap-16">
      <ScrollReveal className="lg:pb-4">
        <h1 className={`display hero-title text-balance ${titleWidth}`}>{title}</h1>
        <p className="mt-7 max-w-[46ch] text-lg leading-relaxed text-text/85 sm:text-xl">{lead}</p>
      </ScrollReveal>
      <div className="page-photo relative aspect-[4/3] overflow-hidden rounded-2xl bg-bg-elevated sm:aspect-[16/10] lg:aspect-auto lg:h-[clamp(26rem,68svh,42rem)]">
        <Image
          src={photo.src}
          alt=""
          fill
          priority
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="page-photo-img object-cover"
          style={{ objectPosition: photo.position ?? "50% 50%" }}
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/[0.06]" />
      </div>
    </header>
  );
}
