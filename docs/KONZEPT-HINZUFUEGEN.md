# Ein neues Konzept hinzufügen

Alle Konzepte stehen in **`lib/concepts.ts`** in einer einzigen Liste. Startseite, Portfolio,
Detailseite `/portfolio/<slug>`, Sitemap und das Feld «Konzept als Vorlage» im Formular lesen
von dort. Die Anzahl («fünf Konzepte») wird automatisch gezählt.

## 1. Bilder ablegen

Ordner `public/konzepte/<slug>/` mit genau diesen vier Dateien (JPG):

| Datei          | Grösse        | Inhalt                                             |
|----------------|---------------|----------------------------------------------------|
| `cover.jpg`    | 1440 × 1080   | Titelbild 4:3: Kopfzeile, erstes Bild, Anfang des nächsten Abschnitts |
| `desktop-1.jpg`| 1600 × 1000   | Startseite am Computer                             |
| `desktop-2.jpg`| 1600 × 1000   | eine zweite Ansicht, die die Aufgabe zeigt (Shop, Liste, Team …) |
| `handy.jpg`    | 585 × 1266    | Startseite auf dem Handy                           |

Beispiel mit den Etsy-Bildern einer Framer-Vorlage (so wurden die ersten fünf erstellt):

```bash
SRC=../../Produkte/stillform-framer-template/quelle/etsy-bilder/img
DST=public/konzepte/stillform
mkdir -p $DST
fw=$(identify -format %w $SRC/full-page.jpg); ch=$((fw*3/4))
magick $SRC/full-page.jpg -crop ${fw}x${ch}+0+0 +repage -resize 1440x1080! -quality 82 -strip $DST/cover.jpg
magick $SRC/d-hero.jpg     -resize 1600x -quality 82 -strip $DST/desktop-1.jpg
magick $SRC/d-selected.jpg -resize 1600x -quality 82 -strip $DST/desktop-2.jpg
magick $SRC/m-hero.jpg     -resize 585x  -quality 82 -strip $DST/handy.jpg
```

## 2. Eintrag in `lib/concepts.ts`

Ein neues Objekt in die Liste `ALL` einfügen. Die Position bestimmt die Reihenfolge
(helle und dunkle Bilder abwechseln). Der `slug` ist die Adresse und darf sich später nicht ändern.

```ts
{
  slug: "neues-konzept",
  title: "NEUES KONZEPT",
  category: "Branche",
  summary: "Ein Satz, was die Website leistet.",
  decision: "Eine konkrete Gestaltungsentscheidung und warum.",
  task: "Was Besucher auf dieser Website erledigen.",
  status: "entwurf", // erst auf "veroeffentlicht" stellen, wenn alle vier Bilder da sind
  ...files("neues-konzept", "NEUES KONZEPT", "Beschreibung Bild 1", "Beschreibung Bild 2", "Beschreibung Handy"),
},
```

Nur Einträge mit `status: "veroeffentlicht"` erscheinen auf der Website. Entwürfe bleiben unsichtbar.

## 3. Prüfen

```bash
npm run build && npx next start -p 3000
```

- Startseite: Kachel da, Raster ohne Lücke (bei ungerader Anzahl ist das erste Konzept breit)
- `/portfolio`: Kachel da, Anzahl im Text stimmt
- `/portfolio/<slug>`: alle drei Ansichten, «Ein ähnliches Projekt anfragen»
- `/kontakt?konzept=<slug>`: das Konzept ist im Formular vorausgewählt
- Handy (390 px): Titelbild und Handy-Ansicht sauber zugeschnitten

## Reihenfolge ändern oder Konzept entfernen

- Reihenfolge: Einträge in `ALL` verschieben. Adressen bleiben gleich.
- Entfernen: `status: "entwurf"` setzen, statt den Eintrag zu löschen. Hatte das Konzept eine
  geteilte Adresse, in `next.config.ts` eine Weiterleitung auf `/portfolio` ergänzen
  (wie bei den alten Beispielen florabunt, mmac-gym usw.).
