import { expectNoA11yViolations } from "./axe";
import { expect, test } from "./fixtures";

test("French by default; the language changes in place and is remembered", async ({ page, context }) => {
  await page.goto("/carte");
  const html = page.locator("html");
  await expect(html).toHaveAttribute("lang", "fr");
  expect(await context.cookies()).toEqual([]);

  const header = page.getByRole("banner");
  await header.getByTestId("lang-en").click();
  await expect(html).toHaveAttribute("lang", "en");
  await expect(page).toHaveURL(/\/carte$/);
  await page.reload();
  await expect(html).toHaveAttribute("lang", "en");

  await header.getByTestId("lang-ar").click();
  await expect(html).toHaveAttribute("dir", "rtl");
  await expectNoA11yViolations(page);
  await page.goto("/");
  await expect(html).toHaveAttribute("lang", "ar");
  await expectNoA11yViolations(page);
});

test("the header is light over the film and dark on paper once the page scrolls", async ({ page }) => {
  await page.goto("/");
  const header = page.getByTestId("header");
  await expect(header).toHaveAttribute("data-scrolled", "false");
  await page.mouse.wheel(0, 600);
  await expect(header).toHaveAttribute("data-scrolled", "true");
});

test("a visitor who scrolls before the scripts arrive stays where they are", async ({ page }) => {
  let release = () => {};
  const scripts = new Promise<void>((done) => {
    release = done;
  });
  await page.route("**/_next/static/chunks/*.js", async (route) => {
    await scripts;
    await route.continue();
  });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.mouse.wheel(0, 600);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(500);
  release();
  await expect(page.getByTestId("header")).toHaveAttribute("data-scrolled", "true");
  await page.waitForTimeout(500);
  expect(await page.evaluate(() => window.scrollY)).toBeGreaterThan(500);
});

test("a new page starts at the top; back returns to the place the visitor left", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/lenis/);
  await page.mouse.wheel(0, 1800);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(1500);
  await page.getByRole("banner").getByRole("link", { name: "La Carte", exact: true }).click();
  await expect(page).toHaveURL(/\/carte$/);
  await expect(page.getByTestId("curtain")).toHaveCount(0);
  expect(await page.evaluate(() => window.scrollY)).toBeLessThan(5);
  await page.goBack();
  await expect(page.locator("#hero-title")).toBeAttached();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(1500);
});

test("keyboard: the first stop is the skip link, and it works", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Aller au contenu" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page.locator("#contenu")).toBeFocused();
});

test("unknown page: 404 in the house voice, with a way back", async ({ page }) => {
  const response = await page.goto("/large");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Cette page a pris le large.");
  await expectNoA11yViolations(page);
  await page.getByRole("main").getByRole("link", { name: "Voir la carte" }).click();
  await expect(page).toHaveURL(/\/carte$/);
});

test("legal notice: one tap from the foot of the page, with the company and the host, in three languages", async ({
  page,
  visit,
}) => {
  await page.goto("/");
  await page.getByTestId("legal-link").click();
  await expect(page).toHaveURL(/\/mentions-legales$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Mentions légales");
  for (const lang of ["fr", "en", "ar"]) {
    await visit("/mentions-legales", lang);
    const main = page.getByRole("main");
    for (const fact of [
      "LINA",
      "922 466 305 00013",
      "RCS Lille Métropole 922 466 305",
      "FR82 922466305",
      "Nicolas Greige",
      "Cloudflare, Inc.",
      "+1 650 319 8930",
    ])
      await expect(main).toContainText(fact);
    await expectNoA11yViolations(page);
  }
});

test("search engines: canonical, share image, structured data, sitemap", async ({ page, request }) => {
  for (const path of ["/", "/carte", "/mentions-legales"]) {
    await page.goto(path);
    const canonical = await page.locator("link[rel=canonical]").getAttribute("href");
    expect(new URL(canonical ?? "").pathname).toBe(path);
    const og = await page.locator("meta[property='og:image']").getAttribute("content");
    expect((await request.get(new URL(og ?? "").pathname)).headers()["content-type"]).toBe("image/jpeg");
    const blocks = await page.locator("script[type='application/ld+json']").allTextContents();
    const types = blocks.map((b) => JSON.parse(b)["@type"]);
    expect(types).toContain("Restaurant");
    if (path === "/carte") expect(types).toContain("Menu");
  }
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap.match(/<loc>/g)).toHaveLength(3);
  expect(await (await request.get("/robots.txt")).text()).toContain("Sitemap: http");
  for (const icon of ["/favicon.ico", "/icon.svg", "/apple-touch-icon.png"])
    expect((await request.get(icon)).status()).toBe(200);
});

test("test addresses stay out of search engines, the real one does not", async ({ request }) => {
  test.skip(!!process.env.E2E_URL, "a published address answers to its own name only");
  for (const path of ["/", "/carte", "/mentions-legales"]) {
    const tried = await request.get(path, { headers: { host: "phoenicia.essai.workers.dev" } });
    expect(tried.headers()["x-robots-tag"], path).toBe("noindex");
    const real = await request.get(path, { headers: { host: "phoenicia.example" } });
    expect(real.headers()["x-robots-tag"], path).toBeUndefined();
  }
});

test("every link of the site leads somewhere", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const path of ["/", "/carte", "/mentions-legales"]) {
    await page.goto(path);
    for (const href of await page
      .locator("a[href]")
      .evaluateAll((all) => all.map((a) => (a as HTMLAnchorElement).href)))
      seen.add(href);
  }
  const here = new URL(page.url()).origin;
  const own = [...seen].filter((h) => new URL(h).origin === here);
  const other = [...seen].filter((h) => new URL(h).origin !== here);
  expect(own.length).toBeGreaterThan(2);
  for (const href of own) {
    const url = new URL(href);
    expect((await request.get(url.pathname)).status(), href).toBe(200);
    if (url.hash) {
      await page.goto(url.pathname);
      await expect(page.locator(`[id="${url.hash.slice(1)}"]`), href).toHaveCount(1);
    }
  }
  for (const href of other) expect(href).toMatch(/^(https:\/\/|tel:\+(33|16503198930))/);
  // The restaurant's old domain now redirects to a gambling site (docs/CONTENT_TO_CONFIRM.md).
  expect(other.filter((h) => /restaurant-phoenicia\.fr/.test(h))).toEqual([]);
});
