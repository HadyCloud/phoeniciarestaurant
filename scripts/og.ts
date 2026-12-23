/**
 * Favicons and share image: `pnpm assets:og`
 * public/icon.svg, favicon.ico (16, 32, 48), apple-touch-icon.png (180) and og.jpg (1200 × 630), all drawn from the
 * logo files in public/brand and the house colours. Run `pnpm assets:photos` first: the share image uses a dish photo.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";
import { openBrowser } from "./browser.ts";

const ROOT = new URL("..", import.meta.url).pathname;
const PUBLIC = join(ROOT, "public");
const read = (file: string) => readFileSync(join(ROOT, file), "utf8");
const base64 = (file: string) => readFileSync(join(ROOT, file)).toString("base64");

const css = read("src/app/globals.css");
const token = (name: string) => css.match(new RegExp(`--color-${name}: (#[0-9a-f]{6})`))?.[1] ?? "";
const [charbon, or] = [token("charbon"), token("or")];
const cedar = read("public/brand/cedre.svg");
const cedarPaths = cedar.replace(/<svg[^>]*>|<\/svg>/g, "").replace(/fill="[^"]*"/g, "");
const [, , cw = 868, ch = 728] = (cedar.match(/viewBox="([^"]+)"/)?.[1] ?? "0 0 868 728")
  .split(/\s+/)
  .map(Number);

/** The cedar in gold on the logo's black disc (or on a full square, for iOS, which rounds the corners itself). */
function icon(size: number, disc: boolean): string {
  const width = size * (disc ? 0.7 : 0.66);
  const k = width / cw;
  const x = (size - width) / 2;
  const y = (size - ch * k) / 2 - size * 0.015;
  const ground = disc
    ? `<circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="${charbon}"/>`
    : `<rect width="${size}" height="${size}" fill="${charbon}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">${ground}<g fill="${or}" transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${k.toFixed(5)})">${cedarPaths}</g></svg>`;
}

/** An .ico file is a small directory followed by PNG files. */
function ico(pngs: { size: number; data: Buffer }[]): Buffer {
  const head = Buffer.alloc(6 + 16 * pngs.length);
  head.writeUInt16LE(1, 2);
  head.writeUInt16LE(pngs.length, 4);
  let offset = head.length;
  pngs.forEach(({ size, data }, i) => {
    const at = 6 + 16 * i;
    head.writeUInt8(size, at);
    head.writeUInt8(size, at + 1);
    head.writeUInt16LE(1, at + 4);
    head.writeUInt16LE(32, at + 6);
    head.writeUInt32LE(data.length, at + 8);
    head.writeUInt32LE(offset, at + 12);
    offset += data.length;
  });
  return Buffer.concat([head, ...pngs.map((p) => p.data)]);
}

const png = (svg: string, size: number) =>
  sharp(Buffer.from(svg), { density: 300 }).resize(size, size).png().toBuffer();

writeFileSync(join(PUBLIC, "icon.svg"), icon(512, true));
writeFileSync(join(PUBLIC, "apple-touch-icon.png"), await png(icon(512, false), 180));
writeFileSync(
  join(PUBLIC, "favicon.ico"),
  ico(
    await Promise.all([16, 32, 48].map(async (size) => ({ size, data: await png(icon(512, true), size) }))),
  ),
);

const metal = css.match(/--metal-clair: (.*?);\n/)?.[1] ?? or;
const paper = css.match(/\.papier-noir \{\s*background-image: ([\s\S]*?);\s*background-size/)?.[1] ?? "none";
const html = `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Josefin; src: url(data:font/woff2;base64,${base64("src/fonts/josefin-sans-latin.woff2")}); font-weight: 400 600 }
* { margin: 0; box-sizing: border-box }
body { width: 1200px; height: 630px; display: grid; grid-template-columns: 600px 600px; background-color: ${charbon} }
.nom { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 34px; background-image: ${paper} }
.logo { width: 440px; aspect-ratio: 2096 / 1245; background-image: ${metal}; -webkit-mask: url(data:image/svg+xml;base64,${base64("public/brand/logo.svg")}) center / 100% 100% no-repeat }
p { font: 600 21px Josefin; letter-spacing: 0.15em; text-transform: uppercase; color: ${token("creme")} }
.plat { background: url(data:image/webp;base64,${base64("public/images/assiette-mezzes-1600.webp")}) 72% 50% / cover }
</style><div class="nom"><div class="logo"></div><p>Restaurant libanais · Lille</p></div><div class="plat"></div>`;

const browser = await openBrowser();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
const shot = await page.screenshot({ type: "png" });
await browser.close();
await sharp(shot).resize(1200, 630).jpeg({ quality: 84, mozjpeg: true }).toFile(join(PUBLIC, "og.jpg"));
console.log("icon.svg, favicon.ico, apple-touch-icon.png, og.jpg");
