/**
 * Photos of the site: `pnpm assets:photos [id…]`
 * photos/ (never modified) → public/images/<id>-<width>.{avif,webp}, square menu thumbnails, and
 * src/content/generated/images.ts (dimensions, widths, focal point, blurred preview).
 * Every photo of photos/plats and photos/lieu must be described in src/content/photos.ts, and the other way round.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp, { type Sharp } from "sharp";
import { type Photo, photos } from "../src/content/photos.ts";

const ROOT = new URL("..", import.meta.url).pathname;
const OUT = join(ROOT, "public/images");
const GENERATED = join(ROOT, "src/content/generated/images.ts");
const WIDTHS = [480, 720, 960, 1200, 1600];
const SQUARES = [160, 320, 480];

type Generated = { w: number; h: number; widths: number[]; lqip: string; focal: { x: number; y: number } };

/** The house grade: a little less saturated, deeper blacks. The food keeps its colours. */
const grade = (img: Sharp) =>
  img.modulate({ saturation: 0.9, brightness: 0.98 }).linear([1.02, 1.03, 1.06], [-7, -6, -4]);

/** Square around the focal point, a little tighter than the photo so the dish fills the thumbnail. */
function square({ focal }: Photo, w: number, h: number) {
  const side = Math.round(Math.min(w, h) * 0.94);
  const within = (centre: number, size: number) =>
    Math.round(Math.min(Math.max(centre * size - side / 2, 0), size - side));
  return { left: within(focal.x, w), top: within(focal.y, h), width: side, height: side };
}

const save = (img: Sharp, name: string) =>
  Promise.all([
    img
      .clone()
      .avif({ quality: 52, effort: 4 })
      .toFile(join(OUT, `${name}.avif`)),
    img
      .clone()
      .webp({ quality: 76, effort: 5 })
      .toFile(join(OUT, `${name}.webp`)),
  ]);

async function build(photo: Photo): Promise<Generated> {
  const { data, info } = await grade(sharp(join(ROOT, "photos", photo.file)).rotate())
    .toColourspace("srgb")
    .raw()
    .toBuffer({ resolveWithObject: true });
  const graded = () =>
    sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } });
  const top = Math.min(photo.max, info.width);
  const widths = [...new Set([...WIDTHS.filter((w) => w < top), top])];
  await Promise.all(widths.map((w) => save(graded().resize({ width: w }), `${photo.id}-${w}`)));
  if (photo.square) {
    const crop = square(photo, info.width, info.height);
    await Promise.all(SQUARES.map((s) => save(graded().extract(crop).resize(s, s), `${photo.id}-sq-${s}`)));
  }
  const tiny = await graded().resize(16).blur(0.6).webp({ quality: 40 }).toBuffer();
  return {
    w: info.width,
    h: info.height,
    widths,
    lqip: `data:image/webp;base64,${tiny.toString("base64")}`,
    focal: photo.focal,
  };
}

const described = new Set(photos.map((p) => p.file));
const found = ["plats", "lieu"].flatMap((d) => readdirSync(join(ROOT, "photos", d)).map((f) => `${d}/${f}`));
const missing = [
  ...found.filter((f) => !described.has(f)),
  ...[...described].filter((f) => !found.includes(f)),
];
if (missing.length) throw new Error(`photos/ and src/content/photos.ts do not match: ${missing.join(", ")}`);

mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);
const previous = existsSync(GENERATED)
  ? readFileSync(GENERATED, "utf8").match(/= (\{[\s\S]*\});/)?.[1]
  : undefined;
const result: Record<string, Generated> = only.length && previous ? JSON.parse(previous) : {};
for (const photo of photos.filter((p) => !only.length || only.includes(p.id))) {
  result[photo.id] = await build(photo);
  console.log(photo.id, result[photo.id]?.widths.join("/"));
}
const ordered = Object.fromEntries(photos.map((p) => [p.id, result[p.id]]));
writeFileSync(
  GENERATED,
  `// Written by scripts/photos.ts: run \`pnpm assets:photos\` instead of editing.
export type GeneratedImage = { w: number; h: number; widths: number[]; lqip: string; focal: { x: number; y: number } };
export const images: Record<string, GeneratedImage> = ${JSON.stringify(ordered, null, 2)};
`,
);
