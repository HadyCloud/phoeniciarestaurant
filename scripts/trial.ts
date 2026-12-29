/**
 * Publishes a trial version when the Cloudflare connection at hand cannot upload static files.
 *
 * Claude Code sessions are in that case: they replace the one-time upload token Cloudflare expects with the
 * account key, so `pnpm cf:deploy` stops on "401 Unauthorized". Here the files travel inside the Worker
 * (64 MiB at most, code included). The real site keeps `pnpm cf:deploy`: Cloudflare then serves the files itself.
 *
 *   NEXT_PUBLIC_SITE_URL=https://… pnpm cf:trial              builds and publishes
 *   NEXT_PUBLIC_SITE_URL=https://… pnpm cf:trial --dry-run    everything but the publishing
 */
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { extname, join } from "node:path";

const ASSETS = ".open-next/assets";
const OUT = ".open-next/trial";
const TYPES: Record<string, string> = {
  ".avif": "image/avif",
  ".css": "text/css; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json",
  ".mp4": "video/mp4",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webm": "video/webm",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
};

/** The rules of public/_headers, which Cloudflare applies by itself on the real site. */
const rules: { path: RegExp; headers: [string, string][] }[] = [];
for (const line of readFileSync(join(ASSETS, "_headers"), "utf8").split("\n")) {
  if (!line.trim() || line.startsWith("#")) continue;
  const [, name, value] = /^\s+([\w-]+): (.+)$/.exec(line) ?? [];
  if (name && value) rules.at(-1)?.headers.push([name, value]);
  // The rule for workers.dev addresses always applies: a trial lives nowhere else.
  else {
    const path = line
      .replace(/^https:\/\/[^/]+/, "")
      .replaceAll(".", "\\.")
      .replaceAll("*", ".*");
    rules.push({ path: new RegExp(`^${path}$`), headers: [] });
  }
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, "files"), { recursive: true });
const sets: string[] = [];
const files: string[] = [];
let total = 0;
for (const entry of readdirSync(ASSETS, { recursive: true, withFileTypes: true })) {
  const type = TYPES[extname(entry.name)];
  if (!entry.isFile() || !extname(entry.name)) continue;
  const source = join(entry.parentPath, entry.name);
  if (!type) throw new Error(`Unknown kind of file: ${source}`);
  const bytes = readFileSync(source);
  const hash = createHash("sha256").update(bytes).digest("hex").slice(0, 20);
  copyFileSync(source, join(OUT, "files", `${hash}.bin`));
  const path = source.slice(ASSETS.length).replaceAll("\\", "/");
  const headers = JSON.stringify(
    Object.fromEntries(rules.filter((rule) => rule.path.test(path)).flatMap((rule) => rule.headers)),
  );
  if (!sets.includes(headers)) sets.push(headers);
  const row = [type, `"${hash}"`, sets.indexOf(headers)].map((value) => JSON.stringify(value)).join(", ");
  files.push(`  ${JSON.stringify(path)}: [${row}, () => import("./files/${hash}.bin")],`);
  total += bytes.length;
}
writeFileSync(
  join(OUT, "files.js"),
  `export const headerSets = [\n  ${sets.join(",\n  ")},\n];\nexport const files = {\n${files.join("\n")}\n};\n`,
);
copyFileSync("scripts/trial-worker.js", join(OUT, "worker.js"));

const { $schema, assets, build, ...config } = JSON.parse(
  readFileSync("wrangler.jsonc", "utf8").replace(/^\s*\/\/.*$/gm, ""),
);
writeFileSync(
  join(OUT, "wrangler.json"),
  JSON.stringify(
    {
      ...config,
      main: "worker.js",
      workers_dev: true,
      preview_urls: false,
    },
    null,
    2,
  ),
);
console.log(
  `Trial: ${files.length} files, ${(total / 1e6).toFixed(1)} MB inside the Worker "${config.name}"`,
);

execFileSync(
  "pnpm",
  ["exec", "wrangler", "deploy", "--config", join(OUT, "wrangler.json"), ...process.argv.slice(2)],
  // Without this, Wrangler hands over to the OpenNext adapter, which uploads the files separately.
  { stdio: "inherit", env: { ...process.env, OPEN_NEXT_DEPLOY: "true" } },
);
