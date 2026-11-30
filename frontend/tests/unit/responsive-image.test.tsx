import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ResponsiveImage } from "@/components/responsive-image";

vi.mock("@/content/image-manifest.json", () => ({
  default: [
    {
      name: "logo-mark",
      width: 1024,
      height: 1024,
      widths: [64, 128],
      formats: ["webp"],
      color: "#f8f8f8",
    },
    {
      name: "hero-earth",
      width: 3840,
      height: 1400,
      widths: [960, 1600, 2560, 3840],
      formats: ["avif", "webp"],
      color: "#090c13",
    },
    {
      name: "hero-earth-mobile",
      width: 1200,
      height: 1800,
      widths: [600, 900, 1200],
      formats: ["avif", "webp"],
      color: "#090c13",
    },
  ],
}));

describe("ResponsiveImage", () => {
  it("keeps the transparent logo mark on a transparent background", () => {
    const { container } = render(<ResponsiveImage name="logo-mark" plateSrc="/plates/logo-mark.png" />);
    const image = container.querySelector("img");

    expect(image).not.toBeNull();
    expect(image?.style.backgroundColor).toBe("transparent");
    expect(container.querySelector('source[type="image/png"]')).toHaveAttribute(
      "srcset",
      expect.stringMatching(/^(\/web-ejemplo-1)?\/plates\/logo-mark\.png$/),
    );
    expect(image).toHaveAttribute("src", expect.stringMatching(/^(\/web-ejemplo-1)?\/plates\/logo-mark\.png$/));
  });

  it("renders optimized sources, dimensions, and art direction", () => {
    render(
      <ResponsiveImage
        name="hero-earth"
        alt=""
        sizes="100vw"
        priority
        artDirection={{ media: "(max-width: 767px)", name: "hero-earth-mobile" }}
      />,
    );

    const image = screen.getByRole("presentation");
    const sources = [...image.closest("picture")!.querySelectorAll("source")];

    expect(image).toHaveAttribute("width", "3840");
    expect(image).toHaveAttribute("height", "1400");
    expect(image).toHaveAttribute("fetchpriority", "high");
    expect(sources.map((source) => source.getAttribute("type"))).toContain("image/avif");
    expect(sources.map((source) => source.getAttribute("type"))).toContain("image/webp");
    expect(sources[0]).toHaveAttribute("media", "(max-width: 767px)");
  });

  it("renders a dimension-stable placeholder for a missing image", () => {
    const { container } = render(<ResponsiveImage name="banner-trayectoria" alt="Banner de trayectoria" />);

    expect(screen.getByRole("img", { name: "Banner de trayectoria" })).toHaveStyle({
      aspectRatio: "2400 / 900",
    });
    expect(container.querySelector("img")).not.toBeInTheDocument();
  });
});