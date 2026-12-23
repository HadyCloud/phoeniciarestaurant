import AxeBuilder from "@axe-core/playwright";
import { expect, type Page } from "@playwright/test";

/** WCAG 2.2 A/AA scan, on the final colours: transitions and reveals are stopped first. The grain is decorative. */
export async function expectNoA11yViolations(page: Page) {
  await page.addStyleTag({
    content:
      "*,*::before,*::after{transition:none!important;animation:none!important}[data-reveal]{transform:none!important;clip-path:none!important;opacity:1!important}",
  });
  await page.waitForTimeout(150);
  const { violations } = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"])
    .exclude(".grain")
    .exclude("iframe")
    .analyze();
  const summary = violations.map(
    (v) =>
      `${v.id} (${v.impact}): ${v.nodes
        .slice(0, 3)
        .map((n) => `${n.target.join(" ")} ${n.failureSummary}`)
        .join(" | ")}`,
  );
  expect(summary, summary.join("\n")).toEqual([]);
}
