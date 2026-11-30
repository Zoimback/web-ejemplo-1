import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const pages = [
  "./",
  "trayectoria/",
  "trabaja-con-nosotros/",
  "trabaja-con-nosotros/ingeniero-propulsion/",
  "contacto/",
  "no-existe/",
];

test("public routes have no serious or critical axe violations", async ({ page }) => {
  for (const route of pages) {
    await page.goto(route);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();
    const serious = results.violations.filter(({ impact }) => impact === "serious" || impact === "critical");

    expect(serious, `${route}: ${serious.map(({ id }) => id).join(", ")}`).toEqual([]);
    await expect(page.locator("main h1")).toHaveCount(1);
    for (const image of await page.locator("img").all()) {
      await expect(image).toHaveAttribute("alt");
    }
  }
});