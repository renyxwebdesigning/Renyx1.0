import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Das Tailwind-CSS ist klein (~7 KB): direkt im HTML statt als eigene Datei,
    // damit der Browser nicht auf eine zweite Anfrage warten muss (Lighthouse: Netzwerk-Abhängigkeitsbaum)
    inlineCss: true,
  },
};

export default nextConfig;
