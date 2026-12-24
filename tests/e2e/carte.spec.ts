import { menuItems } from "../../src/content/menu";
import { expectNoA11yViolations } from "./axe";
import { expect, test } from "./fixtures";

test("the tabs follow the scroll, jump to a category and put it in the address", async ({ page }) => {
  await page.goto("/carte");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("La Carte");
  const tabs = page.getByTestId("menu-tabs");
  await expect(tabs.getByRole("link")).toHaveCount(
    await page.getByRole("main").getByRole("heading", { level: 2 }).count(),
  );
  await tabs.getByRole("link", { name: "Desserts" }).click();
  await expect(page).toHaveURL(/\/carte\?cat=desserts$/);
  await expect(tabs.getByRole("link", { name: "Desserts" })).toHaveAttribute("aria-current", "true");
  await expect(page.locator("#desserts").getByTestId("dish").first()).toBeInViewport();
  await expect(tabs).toBeInViewport();
});

test("a link can open the menu on a category", async ({ page }) => {
  await page.goto("/carte?cat=grillades");
  const tabs = page.getByTestId("menu-tabs");
  await expect(tabs.getByRole("link", { name: "Grillades" })).toHaveAttribute("aria-current", "true");
  await expect(page.getByRole("heading", { level: 2, name: "Grillades" })).toBeInViewport();
  const below = await page.evaluate(() => {
    const title = document.querySelector("#titre-grillades")?.getBoundingClientRect().top ?? 0;
    const bar = document.querySelector("[data-testid=menu-tabs]")?.getBoundingClientRect().bottom ?? 0;
    return title - bar;
  });
  expect(below).toBeGreaterThan(0);
});

test("the photo viewer goes through every dish, keeps the focus and gives it back", async ({ page }) => {
  await page.goto("/carte");
  const total = await page.getByTestId("dish").getByRole("button").count();
  const dish = page
    .getByTestId("dish")
    .filter({ has: page.getByRole("button") })
    .first();
  const name = await dish.getByRole("heading").innerText();
  const thumb = dish.getByRole("button");
  await thumb.click();
  const viewer = page.getByTestId("viewer");
  await expect(viewer).toBeVisible();
  await expect(viewer).toContainText(`${name} · `);
  await expect(viewer).toContainText(`1/${total}`);
  await page.keyboard.press("ArrowLeft");
  await expect(viewer).toContainText(`${total}/${total}`);
  await page.keyboard.press("ArrowRight");
  await page.keyboard.press("ArrowRight");
  await expect(viewer).toContainText(`2/${total}`);
  for (let i = 0; i < 5; i++) await page.keyboard.press("Tab");
  expect(
    await page.evaluate(
      () => !!document.activeElement?.closest("dialog") || document.activeElement === document.body,
    ),
  ).toBe(true);
  await expectNoA11yViolations(page);
  await page.keyboard.press("Escape");
  await expect(viewer).toHaveCount(0);
  await expect(thumb).toBeFocused();
});

test("every dish is there with a price, and no accessibility violation", async ({ page }) => {
  await page.goto("/carte");
  const dishes = page.getByTestId("dish");
  const texts = await dishes.allTextContents();
  expect(texts).toHaveLength(menuItems.length);
  for (const t of texts) expect(t).toMatch(/€|Prix sur place/);
  await expectNoA11yViolations(page);
});
