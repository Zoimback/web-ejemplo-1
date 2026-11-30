import { describe, expect, it } from "vitest";
import { imageNames } from "@/content/images";
import { milestones } from "@/content/milestones";

describe("milestone content", () => {
  it("has at least ten unique milestones ordered by year and month", () => {
    expect(milestones.length).toBeGreaterThanOrEqual(10);
    expect(new Set(milestones.map(({ id }) => id)).size).toBe(milestones.length);
    expect(milestones[0]).toMatchObject({ year: 2011, category: "fundacion" });
    expect(milestones).toEqual([...milestones].sort((a, b) =>
      a.year - b.year || (a.month ?? 0) - (b.month ?? 0)));
  });

  it("keeps each milestone within the fictional date, text, category, and image bounds", () => {
    for (const milestone of milestones) {
      expect(milestone.year).toBeGreaterThanOrEqual(2011);
      expect(milestone.year).toBeLessThanOrEqual(2026);
      if (milestone.month !== undefined) expect(milestone.month).toBeGreaterThanOrEqual(1);
      if (milestone.month !== undefined) expect(milestone.month).toBeLessThanOrEqual(12);
      expect(milestone.title.length).toBeGreaterThan(0);
      expect(milestone.title.length).toBeLessThanOrEqual(80);
      expect(milestone.description.length).toBeGreaterThanOrEqual(40);
      expect(milestone.description.length).toBeLessThanOrEqual(280);
      expect(["fundacion", "financiacion", "infraestructura", "lanzamiento", "mision"])
        .toContain(milestone.category);
      if (milestone.image) expect(imageNames).toContain(milestone.image);
    }
  });
});