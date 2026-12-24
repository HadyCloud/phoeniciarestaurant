import { test as base, expect } from "@playwright/test";

export const test = base.extend<{ map: undefined; visit: (path: string, lang: string) => Promise<void> }>({
  /** Opens a page in a language, and makes sure the site under test, wherever it is, does answer in it. */
  visit: async ({ page, baseURL }, use) => {
    await use(async (path, lang) => {
      await page.context().addCookies([{ name: "lang", value: lang, url: baseURL ?? "" }]);
      await page.goto(path);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
    });
  },
  /** The map is the only thing the site loads from elsewhere: tests answer in its place, and never call it. */
  map: [
    async ({ context }, use) => {
      await context.route("https://www.openstreetmap.org/**", (route) =>
        route.fulfill({ contentType: "text/html", body: "<!doctype html><title>map</title>" }),
      );
      await use(undefined);
    },
    { auto: true },
  ],
});
export { expect } from "@playwright/test";
