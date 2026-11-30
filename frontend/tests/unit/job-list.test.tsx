import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { jobs } from "@/content/jobs";
import { JobList } from "@/components/careers/job-list";

afterEach(cleanup);

describe("JobList", () => {
  it("shows all jobs, filters by area, and updates the live count", () => {
    render(<JobList jobs={jobs} />);

    expect(screen.getAllByTestId("job-card")).toHaveLength(jobs.length);
    expect(screen.getByRole("status")).toHaveTextContent(`${jobs.length} vacantes`);

    fireEvent.click(screen.getByRole("button", { name: "Software" }));

    const cards = screen.getAllByTestId("job-card");
    expect(cards.length).toBeGreaterThan(0);
    expect(cards.every((card) => card.textContent?.includes("Software"))).toBe(true);
    expect(screen.getByRole("button", { name: "Software" })).toHaveAttribute("aria-pressed", "true");
  });
});