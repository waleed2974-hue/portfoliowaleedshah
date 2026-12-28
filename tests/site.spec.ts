import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const base = process.env.TEST_URL ?? "http://localhost:3000";

for (const path of ["/", "/about", "/contact", "/privacy", "/work/luxury-beauty"]) {
  test(`${path} has no detectable accessibility problems`, async ({ page }) => {
    await page.goto(base + path);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}
