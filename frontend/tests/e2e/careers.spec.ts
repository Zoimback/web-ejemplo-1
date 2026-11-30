import { expect, test } from "@playwright/test";

test.describe("careers", () => {
  test("filters vacancies by area and exposes a static detail page", async ({ page }) => {
    await page.goto("trabaja-con-nosotros/");
    await expect(page).toHaveTitle("Trabaja con nosotros — Meridian Orbital");
    await expect(page.getByRole("heading", { name: "Beneficios" })).toBeVisible();

    const cards = page.getByTestId("job-card");
    expect(await cards.count()).toBeGreaterThanOrEqual(6);
    await page.getByRole("button", { name: "Software" }).click();
    await expect(page.getByRole("status")).toContainText("vacantes");
    for (const card of await cards.all()) await expect(card).toContainText("Software");

    await cards.first().getByRole("link", { name: "Ver vacante" }).click();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Responsabilidades" })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Requisitos" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Enviar candidatura" })).toHaveAttribute("href", /^mailto:/);
  });
});