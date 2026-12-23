import { type Browser, chromium } from "@playwright/test";

/** Chromium for the scripts. CHROMIUM_PATH points to an installed browser when Playwright has not downloaded its own. */
export function openBrowser(): Promise<Browser> {
  const executablePath = process.env.CHROMIUM_PATH;
  return chromium.launch(executablePath ? { executablePath } : {});
}
