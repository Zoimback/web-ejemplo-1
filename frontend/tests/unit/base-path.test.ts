import { describe, expect, it, vi } from "vitest";

describe("withBasePath", () => {
  it("leaves root-relative URLs unchanged when no base path is configured", async () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", "");
    const { withBasePath } = await import("@/lib/base-path");

    expect(withBasePath("/contacto/")).toBe("/contacto/");
  });

  it("prefixes local paths exactly once", async () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", "/web-ejemplo-1/");
    vi.resetModules();
    const { withBasePath } = await import("@/lib/base-path");

    expect(withBasePath("/images/logo.webp")).toBe("/web-ejemplo-1/images/logo.webp");
    expect(withBasePath("/web-ejemplo-1/contacto/")).toBe("/web-ejemplo-1/contacto/");
  });

  it("does not alter external or mailto URLs", async () => {
    vi.stubEnv("NEXT_PUBLIC_BASE_PATH", "/web-ejemplo-1");
    vi.resetModules();
    const { withBasePath } = await import("@/lib/base-path");

    expect(withBasePath("https://example.com/image.png")).toBe("https://example.com/image.png");
    expect(withBasePath("mailto:press@example.com")).toBe("mailto:press@example.com");
  });
});