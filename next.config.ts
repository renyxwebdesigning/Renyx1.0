import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Alte Adressen führen auf die passende neue Seite. Die früheren Beispielseiten haben kein
    // Gegenstück, sie führen auf die Übersicht der aktuellen Konzepte.
    const oldConcepts = ["florabunt", "mmac-gym", "flow", "schattenhalde", "kalk-ton", "mundart"];
    return [
      { source: "/leistungen/webdesign", destination: "/leistungen/webdesign-ui-ux", permanent: true },
      { source: "/leistungen/ui-ux", destination: "/leistungen/webdesign-ui-ux", permanent: true },
      { source: "/leistungen/zusatzfunktionen", destination: "/leistungen/funktionen-integrationen", permanent: true },
      { source: "/leistungen/wartung-hosting", destination: "/leistungen#preis", permanent: true },
      ...oldConcepts.map((slug) => ({ source: `/portfolio/${slug}`, destination: "/portfolio", permanent: false })),
      // Die alten Demoseiten liegen jetzt im Archiv (Webseite/renyx-archiv), nicht mehr online.
      { source: "/beispiele/:path*", destination: "/portfolio", permanent: false },
    ];
  },
  experimental: {
    // Das Tailwind-CSS ist klein (~7 KB): direkt im HTML statt als eigene Datei,
    // damit der Browser nicht auf eine zweite Anfrage warten muss (Lighthouse: Netzwerk-Abhängigkeitsbaum)
    inlineCss: true,
  },
};

export default nextConfig;
