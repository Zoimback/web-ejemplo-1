import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { KeyFigure } from "@/content/company";
import { StatCounter } from "@/components/home/stat-counter";

const figure: KeyFigure = { value: 37, suffix: "+", label: "satélites en órbita" };

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("StatCounter", () => {
  it("renders the final value and accessible label before animation", () => {
    const { getByText } = render(<StatCounter figure={figure} />);

    expect(getByText("37+")).toBeVisible();
    expect(getByText("37+ satélites en órbita")).toBeInTheDocument();
  });

  it("keeps the final value static when reduced motion is requested", () => {
    vi.stubGlobal("matchMedia", vi.fn().mockReturnValue({ matches: true }));
    const { getByText } = render(<StatCounter figure={figure} />);

    expect(getByText("37+")).toBeVisible();
    expect(getByText("37+ satélites en órbita")).toBeInTheDocument();
  });
});