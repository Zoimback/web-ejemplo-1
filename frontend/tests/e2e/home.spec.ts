import { expect, test } from "@playwright/test";

test.describe("home page", () => {
  test("shows the star field, Earth horizon, mission offer and primary routes in the first viewport", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("./");

    await expect(page).toHaveTitle("Meridian Orbital — Acceso al espacio, desde Europa");
    await expect(page.getByTestId("starfield")).toBeVisible();
    await expect(page.getByTestId("starfield")).toHaveAttribute("aria-hidden", "true");
    await expect(page.getByRole("heading", { level: 1, name: "Acceso al espacio, desde Europa" })).toBeVisible();
    await expect(page.getByRole("region", { name: "Meridian Orbital" })
      .getByRole("link", { name: "Hablemos de tu proyecto" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Explora la trayectoria" })).toHaveAttribute("href", /trayectoria/);
    await expect(page.locator(".home-capability")).toHaveCount(3);
    await expect(page.locator(".home-figures__list > div")).toHaveCount(4);
    await expect(page.getByRole("link", { name: "Hablemos de tu proyecto" }).last()).toHaveAttribute("href", /contacto/);
  });

  test("keeps the first viewport legible at mobile width", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("./");

    await expect(page.getByRole("heading", { level: 1, name: "Acceso al espacio, desde Europa" })).toBeVisible();
    await expect(page.getByRole("region", { name: "Meridian Orbital" })
      .getByRole("link", { name: "Hablemos de tu proyecto" })).toBeVisible();
    expect(await page.locator("html").evaluate((element) => element.scrollWidth <= window.innerWidth)).toBe(true);
  });

  test("keeps a still star field when reduced motion is requested", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("./");

    const canvas = page.getByTestId("starfield");
    await expect.poll(() => canvas.evaluate((element: HTMLCanvasElement) => element.width)).toBeGreaterThan(300);
    const firstFrame = await canvas.evaluate((element: HTMLCanvasElement) => element.toDataURL());
    await page.waitForTimeout(500);
    const secondFrame = await canvas.evaluate((element: HTMLCanvasElement) => element.toDataURL());

    expect(secondFrame).toBe(firstFrame);
  });
});