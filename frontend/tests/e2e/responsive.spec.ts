import { expect, test } from "@playwright/test";

const pages = [
  "./",
  "trayectoria/",
  "trabaja-con-nosotros/",
  "trabaja-con-nosotros/ingeniero-propulsion/",
  "contacto/",
  "no-existe/",
];
const widths = [320, 390, 768, 1440, 2560];

test("all public routes fit at narrow, tablet and wide viewport sizes", async ({ page }) => {
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of pages) {
      await page.goto(route);
      await expect(page.locator("main h1")).toBeVisible();
      const dimensions = await page.evaluate(() => ({
        document: document.documentElement.scrollWidth,
        viewport: window.innerWidth,
      }));
      expect(dimensions.document, `${route} overflows at ${width}px`).toBeLessThanOrEqual(dimensions.viewport);
    }
  }
});