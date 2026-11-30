import { expect, test } from "@playwright/test";

test.describe("trajectory timeline", () => {
  test("shows at least ten milestones in chronological order", async ({ page }) => {
    await page.goto("trayectoria/");
    await expect(page).toHaveTitle("Trayectoria — Meridian Orbital");

    const items = page.getByTestId("milestone");
    await expect(items).toHaveCount(await items.count());
    expect(await items.count()).toBeGreaterThanOrEqual(10);
    const years = await items.locator("time").allTextContents();
    expect(years.map(Number)).toEqual([...years].map(Number).sort((a, b) => a - b));
  });

  test("timeline progress responds to scroll and reduced motion leaves milestones visible", async ({ page }) => {
    await page.goto("trayectoria/");
    const progress = page.getByTestId("timeline-progress");
    const scaleAtTop = await progress.evaluate((element) => getComputedStyle(element).transform);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight / 2));
    await page.waitForTimeout(100);
    const scaleAtMiddle = await progress.evaluate((element) => getComputedStyle(element).transform);
    expect(scaleAtMiddle).not.toBe(scaleAtTop);

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("trayectoria/");
    for (const item of await page.getByTestId("milestone").all()) {
      await expect(item).toBeVisible();
    }
  });
});