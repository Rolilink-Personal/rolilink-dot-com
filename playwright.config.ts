import { defineConfig, devices } from "@playwright/test"

// The orchestrator boots the app itself (yarn start for prod specs / yarn dev for dev specs)
// and passes the origin via PLAYWRIGHT_BASE_URL. No webServer block on purpose.
const baseURL = process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000"

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: "list",
  expect: {
    timeout: 10_000,
  },
  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    {
      name: "desktop",
      // Chromium, no explicit channel — uses the locally cached browser, no downloads.
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1280, height: 900 },
      },
      testIgnore: /mobile\.spec\.ts/,
    },
    {
      name: "mobile",
      // Same chromium engine; Pixel 5 descriptor supplies the mobile UA, override the
      // viewport to 375x812 per the QA contract.
      use: {
        ...devices["Pixel 5"],
        viewport: { width: 375, height: 812 },
        isMobile: true,
        hasTouch: true,
      },
      testMatch: /mobile\.spec\.ts/,
    },
  ],
})
