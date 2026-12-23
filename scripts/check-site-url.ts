/** Stops a deploy that would ship relative or localhost URLs (canonical, sitemap, OG image, JSON-LD). */
const url = process.env.NEXT_PUBLIC_SITE_URL ?? "";
let ok = false;
try {
  const u = new URL(url);
  ok = u.protocol === "https:" && !u.hostname.endsWith("localhost") && u.pathname === "/";
} catch {}
if (!ok) {
  console.error(
    `NEXT_PUBLIC_SITE_URL must be the public https address of the site, without a path (got "${url}").`,
  );
  process.exit(1);
}
console.log(`Site URL: ${url}`);
