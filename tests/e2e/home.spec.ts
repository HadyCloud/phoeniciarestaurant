import { telHref } from "../../src/config/site";
import { expectNoA11yViolations } from "./axe";
import { expect, test } from "./fixtures";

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

test("signatures: pointing or tabbing opens a panel, a click goes to the dish on the menu", async ({
  page,
}) => {
  await page.goto("/#signatures");
  const panels = page.getByTestId("signature-panel");
  await expect(panels).toHaveCount(5);
  await panels.nth(2).hover();
  await expect(panels.nth(2)).toHaveAttribute("data-open", "true");
  const link = panels.nth(3).getByRole("link");
  await link.focus();
  await expect(panels.nth(3)).toHaveAttribute("data-open", "true");
  const dish = (await link.getAttribute("href"))?.split("#")[1];
  await link.press("Enter");
  await expect(page).toHaveURL(new RegExp(`/carte#${dish}$`));
  await expect(page.locator(`#${dish}`)).toBeInViewport({ ratio: 1 });
  await expect(page.getByTestId("curtain")).toHaveCount(0);
});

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

test("the switch in the footer stops everything that moves, and is remembered", async ({ page }) => {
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
  await page.getByRole("button", { name: "Mettre les animations en pause" }).click();
  await expect(page.getByTestId("hero-video")).toHaveCount(0);
  expect(await running()).toBe(0);
  await page.reload();
  await expect(page.getByRole("button", { name: "Relancer les animations" })).toBeAttached();
  await page.getByTestId("motion-toggle").click();
  // The reload kept the page at its foot, and the film only loads close to the screen.
  await page.keyboard.press("Home");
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
