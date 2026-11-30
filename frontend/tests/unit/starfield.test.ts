import { describe, expect, it } from "vitest";
import { clampDpr, createStars, starCountFor } from "@/components/home/starfield";

describe("starfield helpers", () => {
  it("creates deterministic stars for a fixed seed and viewport", () => {
    expect(createStars(42, 900, 600)).toEqual(createStars(42, 900, 600));
  });

  it("scales star count with canvas area and caps the total", () => {
    expect(starCountFor(400, 300)).toBeLessThan(starCountFor(1200, 900));
    expect(starCountFor(10000, 10000)).toBe(900);
  });

  it("limits device pixel ratio to two", () => {
    expect(clampDpr(1)).toBe(1);
    expect(clampDpr(3)).toBe(2);
  });
});