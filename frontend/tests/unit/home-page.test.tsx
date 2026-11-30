import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HomePage } from "@/components/home-page";

describe("HomePage", () => {
  it("shows the starter heading and backend health link", () => {
    render(<HomePage />);

    expect(screen.getByRole("heading", { name: "Build something useful." })).toBeVisible();
    expect(screen.getByRole("link", { name: /backend health endpoint/i })).toHaveAttribute(
      "href",
      "http://localhost:4000/health",
    );
  });
});