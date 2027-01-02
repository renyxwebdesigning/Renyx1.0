import Image from "next/image";
import { TEAM } from "@/lib/constants";
import ScrollReveal from "./ScrollReveal";

// Startseite: zwei Porträts nebeneinander, darunter Name, Rolle und Zuständigkeit.
export default function Team() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-6">
      {TEAM.map((m, i) => (
        <ScrollReveal key={m.id} delay={i * 0.08}>
          <div className="relative aspect-[4/5] max-w-lg overflow-hidden rounded-lg bg-gradient-to-b from-[#26211c] to-bg-elevated">
            <Image src={m.photo} alt={`Porträt von ${m.fullName}`} fill sizes="(min-width: 640px) 512px, 50vw" className="object-cover object-top" />
          </div>
          <p className="mt-4 text-lg font-medium tracking-[-0.01em]">{m.name}</p>
          <p className="label">{m.role}</p>
          <p className="label !text-[0.875rem] opacity-80">{m.focus}</p>
        </ScrollReveal>
      ))}
    </div>
  );
}
