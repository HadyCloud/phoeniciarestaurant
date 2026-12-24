/**
 * Lighthouse on a phone (default throttling): `pnpm lighthouse [baseUrl] [runs]` (needs `pnpm start` running)
 * Prints the median of the runs for each page; the full reports go to reports/.
 */
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const [base = "http://localhost:3000", count = "3"] = process.argv.slice(2);
type Report = {
  categories: Record<string, { score: number | null }>;
  audits: Record<string, { displayValue?: string; score: number | null; title: string }>;
};

mkdirSync(join(ROOT, "reports"), { recursive: true });
for (const [name, path] of [
  ["accueil", "/"],
  ["carte", "/carte"],
  ["mentions", "/mentions-legales"],
] as const) {
  const runs = Array.from({ length: Number(count) }, (_, i) => {
    const file = join(ROOT, `reports/lighthouse-${name}-${i + 1}.json`);
    execFileSync(
      join(ROOT, "node_modules/.bin/lighthouse"),
      [
        base + path,
        "--quiet",
        "--chrome-flags=--headless=new --no-sandbox",
        "--only-categories=performance,accessibility,best-practices,seo",
        "--output=json",
        `--output-path=${file}`,
      ],
      {
        stdio: "ignore",
        env: {
          ...process.env,
          ...(process.env.CHROMIUM_PATH ? { CHROME_PATH: process.env.CHROMIUM_PATH } : {}),
        },
      },
    );
    return JSON.parse(readFileSync(file, "utf8")) as Report;
  });
  const score = (r: Report, k: string) => Math.round((r.categories[k]?.score ?? 0) * 100);
  runs.sort((a, b) => score(a, "performance") - score(b, "performance"));
  const median = runs[Math.floor(runs.length / 2)];
  if (!median) continue;
  const value = (k: string) => median.audits[k]?.displayValue ?? "?";
  console.log(
    `${name}: performance ${score(median, "performance")} (${runs.map((r) => score(r, "performance")).join(", ")}) · ` +
      `accessibility ${score(median, "accessibility")} · best practices ${score(median, "best-practices")} · SEO ${score(median, "seo")}\n` +
      `  LCP ${value("largest-contentful-paint")} · CLS ${value("cumulative-layout-shift")} · TBT ${value("total-blocking-time")}`,
  );
  for (const [id, audit] of Object.entries(median.audits)) {
    if (
      audit.score !== null &&
      audit.score < 0.9 &&
      !/^(largest|first|speed|total|interactive|max)/.test(id)
    ) {
      console.log(`  - ${audit.title}${audit.displayValue ? ` (${audit.displayValue})` : ""}`);
    }
  }
}
