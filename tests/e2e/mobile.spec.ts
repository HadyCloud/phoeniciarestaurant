import { telHref } from "../../src/config/site";
import { expectNoA11yViolations } from "./axe";
import { checkerboard } from "./checkerboard";
import { expect, test } from "./fixtures";

test("phone: every link, the call and the way there are in the header, with no burger", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Navigation principale" });
  for (const name of ["Accueil", "La Carte", "Infos"])
    await expect(nav.getByRole("link", { name })).toBeVisible();
  await expect(page.getByTestId("nav-reserve-call").filter({ visible: true })).toHaveAttribute(
    "href",
    telHref(),
  );
  await expect(page.getByTestId("nav-directions")).toHaveAttribute("href", /google\.com\/maps\/dir/);
  await expect(page.getByRole("banner").getByTestId("lang-ar")).toBeVisible();
  await expect(page.getByRole("button", { name: /menu/i })).toHaveCount(0);
  await expectNoA11yViolations(page);
});

for (const width of [320, 360, 390, 430, 768]) {
  test(`nothing overflows and every target is at least 44 px high at ${width}`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    for (const path of ["/", "/carte"]) {
      for (const lang of ["fr", "en", "ar"]) {
        await page.context().addCookies([{ name: "lang", value: lang, url: "http://localhost" }]);
        await page.goto(path);
        const { overflow, small, gap, cut } = await page.evaluate(() => ({
          overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          // Text beyond the edges of the screen, or a word broken in two. The rows made to slide sideways are exempt.
          cut: [...document.querySelectorAll("h1, h2, h3, h4, p, a, button, td, th, li, span, em")]
            .filter(
              (e) =>
                e.checkVisibility() && !e.closest(".marquee, .ticker, [data-testid=menu-tabs], .sr-only"),
            )
            .flatMap((e) =>
              [...e.childNodes].filter((n) => n.nodeType === Node.TEXT_NODE && n.textContent?.trim()),
            )
            .flatMap((n) => {
              const text = n.textContent?.trim() ?? "";
              const range = document.createRange();
              range.selectNodeContents(n);
              const rects = [...range.getClientRects()].filter((r) => r.width > 0);
              const lines = new Set(rects.map((r) => Math.round(r.top))).size;
              const out = rects.some((r) => r.left < 4 || r.right > document.documentElement.clientWidth - 4);
              return out || lines > text.split(/[\s\u00a0\u202f'’–-]+/).length ? [text] : [];
            }),
          // Smallest space between two links of the header, and between the last one and the edge of the screen.
          gap: Math.min(
            ...[...document.querySelectorAll("header nav li")]
              .map((e) => e.getBoundingClientRect())
              .sort((a, b) => a.left - b.left)
              .map((r, i, all) => (all[i + 1]?.left ?? document.documentElement.clientWidth) - r.right),
          ),
          // Links inside a sentence are exempt (WCAG 2.5.8).
          small: [...document.querySelectorAll<HTMLElement>("a, button")]
            .filter(
              (e) => e.checkVisibility() && !e.closest("p, address") && !e.classList.contains("sr-only"),
            )
            .map((e) => ({ r: e.getBoundingClientRect(), t: e.textContent?.trim().slice(0, 30) }))
            .filter(({ r }) => r.width > 0 && r.height < 43.5)
            .map(({ r, t }) => `${t} ${Math.round(r.width)}×${Math.round(r.height)}`),
        }));
        expect({ path, lang, overflow, small, cut }).toEqual({ path, lang, overflow: 0, small: [], cut: [] });
        expect(gap, `${lang} ${path}: space between the links of the header`).toBeGreaterThanOrEqual(8);
      }
    }
  });
}

test("phone: the five signatures form a checkerboard, the other way round in Arabic", async ({ page }) => {
  for (const [lang, first, second] of [
    ["fr", "left", "right"],
    ["ar", "right", "left"],
  ] as const) {
    await page.context().addCookies([{ name: "lang", value: lang, url: "http://localhost" }]);
    await page.goto("/");
    const dishes = page.getByTestId("signature");
    await expect(dishes).toHaveCount(5);
    for (const dish of await dishes.all()) await dish.scrollIntoViewIfNeeded();
    await expect
      .poll(() => dishes.evaluateAll(checkerboard), { message: lang })
      .toEqual([first, second, first, second, first]);
  }
});

test("phone: without motion, the page keeps the width of the screen and passes axe", async ({ page }) => {
  for (const lang of ["fr", "ar"]) {
    await page.context().addCookies([{ name: "lang", value: lang, url: "http://localhost" }]);
    await page.goto("/?motion=reduce");
    await expect(page.locator("html")).toHaveAttribute("data-motion", "reduce");
    expect(
      await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]),
      `${lang}: page and window`,
    ).toEqual([412, 412]);
    await expectNoA11yViolations(page);
  }
});

test("phone: the film cut for upright screens, and the menu tabs under the header", async ({ page }) => {
  await page.goto("/");
  const video = page.getByTestId("hero-video");
  await expect(video).toBeAttached({ timeout: 20_000 });
  expect(await video.locator("source").first().getAttribute("src")).toBe("/video/hero-tel-720.webm");

  await page.goto("/carte");
  await page.locator("#grillades").scrollIntoViewIfNeeded();
  const tabs = page.getByTestId("menu-tabs");
  await expect(tabs).toBeInViewport({ ratio: 1 });
  await expect(tabs.locator("[aria-current=true]")).toBeInViewport();
});
