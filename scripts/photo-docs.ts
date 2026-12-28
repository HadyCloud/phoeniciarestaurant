/**
 * Table of docs/PHOTO_SOURCES.md, between its two markers: `pnpm assets:docs`
 * Written from src/content/photos.ts and the menu, so the document cannot disagree with the site.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { menuItems } from "../src/content/menu.ts";
import { photos } from "../src/content/photos.ts";

const ROOT = new URL("..", import.meta.url).pathname;
const DOC = join(ROOT, "docs/PHOTO_SOURCES.md");
const MARKERS = /(<!-- photos:début -->\n)[\s\S]*?(<!-- photos:fin -->)/;

const rows = await Promise.all(
  photos.map(async (photo) => {
    const { width, height } = await sharp(join(ROOT, "photos", photo.file)).metadata();
    const dishes = menuItems.filter((i) => i.photo === photo.id);
    const home = dishes.some((i) => i.home) ? "Accueil et La Carte" : "La Carte";
    const where = dishes.length
      ? `${home} : ${dishes.map((i) => i.name.fr).join(", ")}`
      : photo.file.startsWith("lieu/")
        ? "Accueil : réserver"
        : "Plus sur la carte";
    return `| \`photos/${photo.file}\` | ${where} | ${width} × ${height} | ${photo.source} |`;
  }),
);

const doc = readFileSync(DOC, "utf8");
if (!MARKERS.test(doc)) throw new Error("Markers missing in docs/PHOTO_SOURCES.md");
writeFileSync(
  DOC,
  doc.replace(
    MARKERS,
    (_, start: string, end: string) =>
      `${start}\n| Fichier | Où | Taille | Source |\n|---|---|---|---|\n${rows.join("\n")}\n\n${end}`,
  ),
);
console.log(`${rows.length} photos`);
