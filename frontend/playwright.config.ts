import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  use: {
    baseURL: "http://localhost:4173/web-ejemplo-1/",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: "npm run build && npm run preview",
    url: "http://localhost:4173/web-ejemplo-1/",
    timeout: 180_000,
    env: {
      NEXT_PUBLIC_BASE_PATH: "/web-ejemplo-1",
      NEXT_PUBLIC_SITE_URL: "https://zoimback.github.io/web-ejemplo-1",
      BASE_PATH: "/web-ejemplo-1",
      PORT: "4173",
    },
    reuseExistingServer: !process.env.CI,
  },
});