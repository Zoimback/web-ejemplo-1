import { expect, test } from "@playwright/test";

test.describe("site navigation", () => {
  test("moves between the four public pages and marks the active route", async ({ page }) => {
    await page.goto("./");
    await expect(page.getByRole("link", { name: "Meridian Orbital, inicio" })).toBeVisible();
    const mobileMenu = page.locator(".site-navigation__mobile, .hero-navigation__mobile");
    const nav = page.getByRole("navigation", { name: "Principal" });
    const openMobileMenu = async () => {
      if (await mobileMenu.isVisible() && !(await mobileMenu.getAttribute("open"))) {
        await mobileMenu.locator("summary").click();
      }
    };
    const navigate = async (label: string) => {
      await openMobileMenu();
      await nav.getByRole("link", { name: label }).click();
    };

    await navigate("Trayectoria");
    await expect(page).toHaveTitle("Trayectoria — Meridian Orbital");
    await openMobileMenu();
    await expect(nav.getByRole("link", { name: "Trayectoria" })).toHaveAttribute("aria-current", "page");
    await navigate("Trabaja con nosotros");
    await expect(page).toHaveTitle("Trabaja con nosotros — Meridian Orbital");
    await navigate("Contacto");
    await expect(page).toHaveTitle("Contacto — Meridian Orbital");
  });

  test("opens the compact menu and closes it with Escape", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("contacto/");
    const menu = page.locator(".site-navigation__mobile");
    await menu.locator("summary").click();
    await expect(menu).toHaveAttribute("open", "");
    await page.keyboard.press("Escape");
    await expect(menu).not.toHaveAttribute("open", "");
  });

  test("provides a skip link, static deep routes, and a branded 404", async ({ page }) => {
    await page.goto("./");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Saltar al contenido" })).toBeFocused();

    await page.goto("trayectoria/");
    await page.reload();
    await expect(page.getByRole("heading", { name: "Nuestra trayectoria" })).toBeVisible();

    await page.goto("no-existe/");
    await expect(page.getByRole("heading", { name: "Esta órbita no existe" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Volver al inicio" })).toBeVisible();
  });
});