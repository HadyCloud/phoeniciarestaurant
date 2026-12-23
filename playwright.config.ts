import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.E2E_PORT ?? 3300);
/** A published address to test, instead of the build on this machine. */
const published = process.env.E2E_URL;
/** An installed browser, when Playwright has not downloaded its own (see scripts/browser.ts). */
const executablePath = process.env.CHROMIUM_PATH;

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 45_000,
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: {
    baseURL: published ?? `http://localhost:${PORT}`,
    trace: "retain-on-failure",
    ...(executablePath ? { launchOptions: { executablePath } } : {}),
  },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
      testIgnore: /mobile\.spec\.ts/,
    },
    { name: "mobile", use: { ...devices["Pixel 7"] }, testMatch: /mobile\.spec\.ts/ },
  ],
  // Runs against the production build: `pnpm build` first.
  ...(published
    ? {}
    : {
        webServer: {
          command: `pnpm start --port ${PORT}`,
          port: PORT,
          reuseExistingServer: !process.env.CI,
          timeout: 60_000,
        },
      }),
});
