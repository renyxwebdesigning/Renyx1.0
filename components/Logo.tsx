// Renyx-Wortmarke: «renyx» klein geschrieben mit orangem Punkt
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-baseline text-[1.6rem] leading-none font-bold tracking-[-0.045em] ${className}`} role="img" aria-label="Renyx">
      <span aria-hidden>renyx</span>
      <span aria-hidden className="text-accent">.</span>
    </span>
  );
}
