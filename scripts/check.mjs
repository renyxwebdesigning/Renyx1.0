// Prüfung vor jedem Push, wie check() im build.py der axeba-Seiten:
//   npm run check
// 1. keine ungenutzten Komponenten oder lib-Dateien
// 2. keine ungenutzten Dateien in public/
// 3. jedes Bild, das im Code steht, gibt es auch
// Danach laufen TypeScript, ESLint und die Tests (siehe package.json).
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { join, relative, basename, extname } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const walk = (dir) =>
  readdirSync(join(root, dir)).flatMap((n) => {
    const p = join(dir, n);
    return statSync(join(root, p)).isDirectory() ? walk(p) : [p];
  });

const code = [...walk("app"), ...walk("components"), ...walk("lib"), "next.config.ts"].filter((f) =>
  /\.(tsx?|css|mjs)$/.test(f),
);
const src = Object.fromEntries(code.map((f) => [f, readFileSync(join(root, f), "utf8")]));
const all = Object.values(src).join("\n");
const errors = [];

// 1. Komponenten und lib-Dateien, die niemand importiert
for (const f of [...walk("components"), ...walk("lib")]) {
  const name = basename(f, extname(f));
  const used = Object.entries(src).some(
    ([other, text]) => other !== f && new RegExp(`(components|lib|\\.)/${name}["']`).test(text),
  );
  if (!used) errors.push(`ungenutzt: ${f}`);
}

// 2. Dateien in public/, die nirgends vorkommen (Konzeptbilder werden aus dem Slug gebaut)
const slugs = [...all.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
for (const f of walk("public")) {
  const rel = relative("public", f);
  const [dir, slug] = rel.split("/");
  if (dir === "konzepte" && slugs.includes(slug)) continue;
  if (!all.includes(basename(f))) errors.push(`ungenutzt: ${f}`);
}

// 3. Pfade auf Bilder, die es nicht gibt
for (const [f, text] of Object.entries(src)) {
  for (const m of text.matchAll(/["'(](\/(?:bilder|hero|team|konzepte)\/[^"')\s${}]+\.\w+)/g)) {
    if (!existsSync(join(root, "public", m[1]))) errors.push(`fehlt: public${m[1]} (in ${f})`);
  }
}

if (errors.length) {
  console.error(errors.map((e) => "  " + e).join("\n"));
  console.error(`\nPrüfung fehlgeschlagen: ${errors.length} Problem(e).`);
  process.exit(1);
}
console.log(`Prüfung ok: ${code.length} Quelldateien, nichts Ungenutztes, keine fehlenden Bilder.`);
