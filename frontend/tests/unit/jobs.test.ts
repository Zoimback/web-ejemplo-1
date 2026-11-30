import { describe, expect, it } from "vitest";
import { jobs } from "@/content/jobs";
import { sites } from "@/content/company";

describe("job content", () => {
  it("has at least six unique vacancies and every area is represented", () => {
    expect(jobs.length).toBeGreaterThanOrEqual(6);
    expect(new Set(jobs.map(({ slug }) => slug)).size).toBe(jobs.length);
    expect(new Set(jobs.map(({ reference }) => reference)).size).toBe(jobs.length);
    expect(jobs.map(({ area }) => area)).toEqual(expect.arrayContaining([
      "ingenieria", "operaciones", "software", "negocio",
    ]));
  });

  it("keeps every job aligned to the data model", () => {
    const cities = sites.map(({ city }) => city);
    for (const job of jobs) {
      expect(job.slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      expect(job.reference).toMatch(/^MO-\d{4}-\d{3}$/);
      expect(job.title.length).toBeGreaterThan(0);
      expect(job.title.length).toBeLessThanOrEqual(80);
      expect(job.summary.length).toBeLessThanOrEqual(200);
      expect([...cities, "Remoto (UE)"]).toContain(job.location);
      expect(["Jornada completa", "Media jornada", "Prácticas"]).toContain(job.employment);
      expect(job.responsibilities.length).toBeGreaterThanOrEqual(3);
      expect(job.responsibilities.length).toBeLessThanOrEqual(8);
      expect(job.requirements.length).toBeGreaterThanOrEqual(3);
      expect(job.requirements.length).toBeLessThanOrEqual(8);
    }
  });
});