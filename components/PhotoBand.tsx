import Image from "next/image";

type Props = { src: string; alt: string; position?: string };

/** Breites Foto zwischen zwei Abschnitten, mit leichtem Versatz beim Scrollen. */
export default function PhotoBand({ src, alt, position = "50% 50%" }: Props) {
  return (
    <figure className="wrap pb-[clamp(5rem,10vw,9rem)]">
      <div className="photo-band relative aspect-[4/3] overflow-hidden rounded-2xl bg-bg-elevated sm:aspect-[21/9]">
        <Image src={src} alt={alt} fill sizes="(min-width: 1440px) 1360px, 100vw" className="photo-band-img object-cover" style={{ objectPosition: position }} />
        <div aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/[0.06]" />
      </div>
    </figure>
  );
}
