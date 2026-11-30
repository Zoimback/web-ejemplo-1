import { expect, test } from "@playwright/test";

test.describe("contact", () => {
  test("shows department contacts and validates required fields accessibly", async ({ page }) => {
    await page.goto("contacto/");
    await expect(page).toHaveTitle("Contacto — Meridian Orbital");
    await expect(page.getByRole("complementary", { name: "Contactos por departamento" })
      .getByRole("link", { name: /@meridian-orbital\.example/ })).toHaveCount(4);
    await expect(page.locator("address")).toHaveCount(2);

    await page.getByRole("button", { name: "Enviar mensaje" }).click();
    await expect(page.getByText(/Introduce un nombre/i)).toBeVisible();
    await expect(page.getByLabel("Email")).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByLabel("Nombre")).toBeFocused();

    await page.getByLabel("Nombre").fill("Ada Lovelace");
    await page.getByLabel("Email").fill("a@b");
    await page.getByLabel("Motivo").selectOption("prensa");
    await page.getByLabel("Mensaje").fill("Necesito contactar con el equipo de prensa.");
    await page.getByRole("button", { name: "Enviar mensaje" }).click();
    await expect(page.getByText(/formato.*nombre@dominio/i)).toBeVisible();
  });
});