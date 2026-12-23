/**
 * Contrast of every text and background pair of the site: `pnpm contrast`
 * Colours are read from src/app/globals.css, so a new theme or a changed colour is checked without editing this file.
 * WCAG AA: 4.5 for text, 3 for large display text, stars and the lines that carry meaning.
 */
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const palette = new Map([...css.matchAll(/--color-([\w-]+): (#[0-9a-f]{6})/g)].map((m) => [m[1], m[2]]));

function theme(name: string): Record<string, string> {
  const block = css.match(new RegExp(`\\n\\.theme-${name} \\{([^}]*)\\}`))?.[1] ?? "";
  return Object.fromEntries(
    [...block.matchAll(/--([\w-]+): (?:var\(--color-([\w-]+)\)|(#[0-9a-f]{6}))/g)].map((m) => [
      m[1],
      m[3] ?? palette.get(m[2]) ?? "",
    ]),
  );
}

function luminance(hex: string): number {
  const channel = (i: number) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
}
function ratio(a: string, b: string): number {
  const [hi = 0, lo = 0] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const pairs: { where: string; text: string; ground: string; min: number }[] = [];
const names = [...css.matchAll(/\n\.theme-([\w-]+) \{/g)].map((m) => m[1] ?? "");
for (const name of names) {
  const t = theme(name);
  const add = (text: string, ground: string, min: number) =>
    pairs.push({ where: `${name}: ${text} / ${ground}`, text: t[text] ?? "", ground: t[ground] ?? "", min });
  for (const ground of ["surface", "card"]) {
    for (const text of ["fg", "muted", "accent"]) add(text, ground, 4.5);
  }
  add("surface", "fg", 4.5); // filled buttons, active tab, "Aujourd'hui" pill
}
const colour = (name: string) => palette.get(name) ?? "";
pairs.push(
  { where: "price disc: charbon / or", text: colour("charbon"), ground: colour("or"), min: 4.5 },
  { where: "rating box: or / charbon-deep", text: colour("or"), ground: colour("charbon-deep"), min: 4.5 },
  {
    where: "status dot, open: ouvert / charbon-deep",
    text: colour("ouvert"),
    ground: colour("charbon-deep"),
    min: 3,
  },
  { where: "status dot, open: vert / paper", text: colour("vert"), ground: colour("paper"), min: 3 },
  {
    where: "status dot, open: vert / sable-card",
    text: colour("vert"),
    ground: colour("sable-card"),
    min: 3,
  },
  { where: "address pill: charbon / paper", text: colour("charbon"), ground: colour("paper"), min: 4.5 },
);

let failed = 0;
for (const p of pairs) {
  const value = p.text && p.ground ? ratio(p.text, p.ground) : 0;
  const ok = value >= p.min;
  if (!ok) failed++;
  console.log(`${ok ? "ok " : "NON"} ${value.toFixed(2).padStart(5)} (≥ ${p.min}) ${p.where}`);
}
console.log(failed ? `${failed} pair(s) below WCAG AA` : `${pairs.length} pairs, all WCAG AA`);
process.exit(failed ? 1 : 0);
