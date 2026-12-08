import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/leistungen/wartung-hosting", destination: "/leistungen/zusatzfunktionen", permanent: true }];
  },
  experimental: {
    // Das Tailwind-CSS ist klein (~7 KB): direkt im HTML statt als eigene Datei,
    // damit der Browser nicht auf eine zweite Anfrage warten muss (Lighthouse: Netzwerk-Abhängigkeitsbaum)
    inlineCss: true,
  },
};

export default nextConfig;
