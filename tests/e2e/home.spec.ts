import { telHref } from "../../src/config/site";
import { expectNoA11yViolations } from "./axe";
import { expect, test } from "./fixtures";
import { contrasts, places } from "./table";

test("hero: the poster first, then the silent film", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/^Phoenicia/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(/Phoenicia, restaurant libanais à Lille/);
  const video = page.getByTestId("hero-video");
  await expect(video).toHaveAttribute("data-playing", "true", { timeout: 20_000 });
  expect(await video.evaluate((v: HTMLVideoElement) => v.muted && v.loop && v.playsInline)).toBe(true);
  expect(await video.evaluate((v: HTMLVideoElement) => v.currentSrc)).toContain("/video/hero-1080.");
});

test("the page holds the five sections, live hours and no accessibility violation", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("main > section")).toHaveCount(5);
  await expect(page.getByTestId("status-pill")).toHaveAttribute("data-status", /open|closed/);
  await expect(page.getByTestId("reserve-phone")).toHaveAttribute("href", telHref());
  await expectNoA11yViolations(page);
});

test("a computer gets the phone number of the booking section, a phone would call", async ({ page }) => {
  await page.goto("/carte");
  await page.getByTestId("nav-reserve").filter({ visible: true }).click();
  await expect(page).toHaveURL(/\/#reserver$/);
  await expect(page.getByTestId("reserve-phone")).toBeInViewport();
});

test("signatures: five plates on one table, a dish unfolds its ingredients and leads to the menu", async ({
  page,
}) => {
  await page.goto("/#signatures");
  const dishes = page.getByTestId("signature");
  await expect(dishes).toHaveCount(5);
  await expect.poll(() => dishes.evaluateAll(places)).toEqual(["below", "above", "below", "above", "below"]);

  const ingredients = (i: number) => dishes.nth(i).getByTestId("ingredients");
  await expect(ingredients(2)).toBeHidden();
  await dishes.nth(2).hover();
  await expect(ingredients(2)).toBeVisible();

  await dishes.nth(2).getByRole("link").focus();
  await page.keyboard.press("Tab");
  await expect(ingredients(3)).toBeVisible();
  const dish = (await dishes.nth(3).getByRole("link").getAttribute("href"))?.split("#")[1];
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(new RegExp(`/carte#${dish}$`));
  await expect(page.locator(`#${dish}`)).toBeInViewport({ ratio: 1 });
  await expect(page.getByTestId("curtain")).toHaveCount(0);
});

for (const lang of ["fr", "en", "ar"]) {
  test(`signatures: every word stays readable next to the photos (${lang})`, async ({ page, visit }) => {
    const table = page.getByTestId("table");
    const unreadable: string[] = [];
    const read = async (where: string) => {
      const words = await contrasts(table);
      expect(words.length, where).toBeGreaterThanOrEqual(12); // the title in two parts, five names, five prices
      for (const { text, ratio, min } of words)
        if (ratio < min) unreadable.push(`${where}: ${text}, ${ratio.toFixed(1)} instead of ${min}`);
    };
    for (const width of [320, 390, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 1600 });
      await visit("/?motion=reduce", lang);
      await table.scrollIntoViewIfNeeded();
      await table.evaluate((t) => Promise.all([...t.querySelectorAll("img")].map((img) => img.decode())));
      await read(`${width}`);
      if (width !== 1024) continue; // the narrowest screen where the ingredients unfold
      for (const dish of await page.getByTestId("signature").all()) {
        await dish.hover();
        await expect(dish.getByTestId("ingredients")).toBeVisible();
        const name = await dish.locator(".display").first().innerText();
        await read(`${width}, ${name} pointed at`);
      }
    }
    expect(unreadable).toEqual([]);
  });
}

test("the map loads when it gets close, and an address card replaces it when it cannot", async ({
  page,
  context,
}) => {
  await page.goto("/");
  const map = page.getByTestId("map");
  await expect(map).toHaveAttribute("data-state", "far");
  await map.scrollIntoViewIfNeeded();
  await expect(map).toHaveAttribute("data-state", "ready");

  const directions = map.getByRole("link", { name: /Itinéraire/ });
  await context.unroute("https://www.openstreetmap.org/**");
  await context.route("https://www.openstreetmap.org/**", (route) => route.abort()); // blocked, or no network
  await page.reload();
  await map.scrollIntoViewIfNeeded();
  await expect(map).toHaveAttribute("data-state", "failed");
  await expect(map.locator("iframe")).toHaveCount(0);
  await expect(directions).toHaveAttribute("href", /google\.com\/maps\/dir/);

  await context.unroute("https://www.openstreetmap.org/**");
  await context.route("https://www.openstreetmap.org/**", () => {}); // never answers
  await page.reload();
  await map.scrollIntoViewIfNeeded();
  await expect(map).toHaveAttribute("data-state", "failed", { timeout: 12_000 });
  await expect(directions).toBeVisible();
});

test("keyboard: the second stop is a switch that stops everything that moves, and is remembered", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByTestId("hero-video")).toBeAttached({ timeout: 20_000 });
  const running = () =>
    page.evaluate(
      () =>
        document
          .getAnimations()
          .filter(
            (a) =>
              a.playState === "running" &&
              a.effect?.getComputedTiming().iterations === Number.POSITIVE_INFINITY,
          ).length,
    );
  expect(await running()).toBeGreaterThan(0);
  const pause = page.getByRole("button", { name: "Mettre les animations en pause" });
  const size = () => pause.evaluate((e) => Math.round(e.getBoundingClientRect().height));
  expect(await size()).toBe(1); // out of sight
  await page.keyboard.press("Tab");
  await page.keyboard.press("Tab");
  await expect(pause).toBeFocused();
  await expect(pause).toBeInViewport({ ratio: 1 });
  expect(await size()).toBeGreaterThanOrEqual(44);
  await page.keyboard.press("Enter");
  await expect(page.getByTestId("hero-video")).toHaveCount(0);
  expect(await running()).toBe(0);
  await page.reload();
  await page.getByRole("button", { name: "Relancer les animations" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByTestId("hero-video")).toHaveAttribute("data-playing", "true", { timeout: 20_000 });
});

for (const [how, url, reducedMotion] of [
  ["system setting", "/", "reduce"],
  ["?motion=reduce", "/?motion=reduce", "no-preference"],
] as const) {
  test(`reduced motion (${how}): no film, no loop, every title visible at once`, async ({
    browser,
    baseURL,
  }) => {
    const context = await browser.newContext({ reducedMotion, ...(baseURL ? { baseURL } : {}) });
    const page = await context.newPage();
    await page.goto(url);
    await page.waitForTimeout(3000);
    await expect(page.locator("video")).toHaveCount(0);
    const { loops, hidden } = await page.evaluate(() => ({
      loops: document.getAnimations().filter((a) => a.playState === "running").length,
      hidden: [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter((e) => {
        const s = getComputedStyle(e);
        return s.transform !== "none" || s.clipPath !== "none" || s.opacity !== "1";
      }).length,
    }));
    expect({ loops, hidden }).toEqual({ loops: 0, hidden: 0 });
    await context.close();
  });
}
