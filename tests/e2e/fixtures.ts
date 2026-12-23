import { test as base } from "@playwright/test";

/** The map is the only thing the site loads from elsewhere: tests answer in its place, and never call OpenStreetMap. */
export const test = base.extend<{ map: undefined }>({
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
