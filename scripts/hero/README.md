# Startbild «Falte»

Das Startbild ist eine gerenderte Szene in three.js (gerippte, gefaltete Fläche in den Renyx-Farben).

Neu rendern:

```bash
cd scripts/hero
npm init -y && npm i three@0.170.0     # einmalig, nicht ins Repo
node render.cjs "arc=g&exp=1.3&ib=9&t0=-1.5&t1=1.5" 3840 2400 big-d.png   # Desktop
node render.cjs "arc=g&exp=1.3&ib=9&t0=-1.5&t1=1.5&v=phone&cy=-1.2&cz=13" 1170 2532 big-p.png   # Handy
```

`render.cjs` erwartet Playwright (`npm i playwright`) und `/usr/bin/chromium` (Pfad oben in der Datei anpassen).
Danach mit ImageMagick verkleinern, wie die Dateien in `public/hero/falte-*`:

```bash
for w in 960 1600 2400; do magick big-d.png -resize ${w}x -quality 72 ../../public/hero/falte-$w.webp; magick big-d.png -resize ${w}x -quality 55 ../../public/hero/falte-$w.avif; done
magick big-d.png -resize 1600x -quality 80 ../../public/hero/falte-1600.jpg
magick big-p.png -resize 780x -quality 72 ../../public/hero/falte-phone-780.webp; magick big-p.png -resize 780x -quality 55 ../../public/hero/falte-phone-780.avif
```
