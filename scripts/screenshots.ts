/**
 * Captures for checking by eye: `pnpm screens [baseUrl] [fr,en,ar] [390,1440]` (needs `pnpm start` running)
 * One image per section, at 390 × 844 and 1440 × 900, in reports/screens. Also reports horizontal overflow,
 * console errors, failed requests and leftover placeholders.
 */
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import type { Browser } from "@playwright/test";
import { openBrowser } from "./browser.ts";

const [base = "http://localhost:3000", langs = "fr,en,ar", widths = "390,1440"] = process.argv.slice(2);
const OUT = new URL("../reports/screens", import.meta.url).pathname;
const HEIGHT: Record<string, number> = { "390": 844, "1440": 900 };
const PAGES = [
  { name: "accueil", path: "/", stops: ["top", "signatures", "avis", "reserver", "infos", "bottom"] },
  {
    name: "carte",
    path: "/carte",
    stops: [
      "top",
      "mezzes",
      "assiettes-mezzes",
      "salades",
      "grillades",
      "sandwichs",
      "burgers",
      "formules",
      "pieces",
      "accompagnements",
      "desserts",
      "boissons",
      "bottom",
    ],
  },
  { name: "mentions", path: "/mentions-legales", stops: ["top", "bottom"] },
  { name: "404", path: "/large", stops: ["top"] },
];

const issues: string[] = [];

async function shoot(browser: Browser, lang: string, width: number) {
  const context = await browser.newContext({
    viewport: { width, height: HEIGHT[width] ?? 900 },
    reducedMotion: "no-preference",
    ...(width < 768 ? { hasTouch: true, isMobile: true } : {}),
  });
  await context.addCookies([{ name: "lang", value: lang, url: base }]);
  for (const { name, path, stops } of PAGES) {
    const page = await context.newPage();
    const where = `${lang} ${name} ${width}`;
    page.on(
      "console",
      (m) =>
        m.type() === "error" &&
        !(name === "404" && m.text().includes("404")) &&
        issues.push(`${where}: ${m.text()}`),
    );
    page.on("pageerror", (e) => issues.push(`${where}: ${e.message}`));
    page.on(
      "requestfailed",
      (r) => !r.url().includes("/video/") && issues.push(`${where}: ${r.url()} ${r.failure()?.errorText}`),
    );
    await page.goto(base + path, { waitUntil: "load" });
    await page.waitForTimeout(900);
    for (const [i, stop] of stops.entries()) {
      await page.evaluate((id) => {
        // Sections stop where a click on their link stops: under the header.
        if (id === "top" || id === "bottom")
          window.scrollTo({
            top: id === "top" ? 0 : document.documentElement.scrollHeight,
            behavior: "instant",
          });
        else document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
      }, stop);
      await page.waitForTimeout(stop === "top" ? 600 : 1500);
      await page.screenshot({
        path: join(OUT, `${lang}-${name}-${width}-${i}-${stop}.jpg`),
        type: "jpeg",
        quality: 82,
      });
    }
    const { overflow, placeholders } = await page.evaluate(() => ({
      // On a phone, content that is too wide widens the window itself: hence innerWidth.
      overflow:
        Math.max(document.documentElement.scrollWidth, innerWidth) - document.documentElement.clientWidth,
      placeholders: [...document.querySelectorAll("[role=img]")].filter((e) =>
        e.textContent?.startsWith("Photo ·"),
      ).length,
    }));
    if (overflow > 0) issues.push(`${where}: ${overflow}px of horizontal overflow`);
    if (placeholders) issues.push(`${where}: ${placeholders} photo placeholder(s)`);
    await page.close();
  }
  await context.close();
}

mkdirSync(OUT, { recursive: true });
const browser = await openBrowser();
await Promise.all(
  langs.split(",").flatMap((lang) => widths.split(",").map((w) => shoot(browser, lang, Number(w)))),
);
await browser.close();
console.log(
  issues.length ? [...new Set(issues)].join("\n") : "No overflow, no console error, no placeholder.",
);
