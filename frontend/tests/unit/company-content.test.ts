import { describe, expect, it } from "vitest";
import { capabilities, departmentContacts, keyFigures, sites } from "@/content/company";

describe("company content", () => {
  it("defines one reserved-domain contact for each reason", () => {
    const reasons = departmentContacts.map(({ reason }) => reason);

    expect(new Set(reasons).size).toBe(4);
    expect(reasons).toEqual(expect.arrayContaining(["general", "prensa", "comercial", "talento"]));
    expect(departmentContacts.every(({ email }) => email.endsWith("@meridian-orbital.example"))).toBe(true);
    expect(departmentContacts.every(({ description }) => description.length <= 140)).toBe(true);
  });

  it("defines the two fictional sites and three capabilities", () => {
    expect(sites.map(({ city }) => city)).toEqual(expect.arrayContaining(["Madrid", "Toulouse"]));
    expect(capabilities.map(({ id }) => id)).toEqual(["lanzadores", "satelites", "servicios-orbitales"]);
    expect(capabilities.every(({ description }) => description.length <= 240)).toBe(true);
  });

  it("uses non-negative integer key figures", () => {
    expect(keyFigures).toHaveLength(4);
    expect(keyFigures.every(({ value }) => Number.isInteger(value) && value >= 0)).toBe(true);
  });
});