import { test, expect } from "@playwright/test"
import { BASE_URL, IS_DEV_MODE } from "./helpers"

// Production-mode guards: the dev editor and dev API must be unreachable against
// `yarn start`. Skipped when the orchestrator booted `yarn dev` (E2E_MODE=dev),
// where these routes are legitimately served.
test.describe("production guards", () => {
  test.skip(IS_DEV_MODE, "guards assert prod-build behavior only")

  const home = new URL("/", BASE_URL).href

  test("/dev/editor redirects to the home page", async ({ page }) => {
    await page.goto("/dev/editor")
    await expect(page).toHaveURL(home)
  })

  test("/dev/editor/new redirects to the home page", async ({ page }) => {
    await page.goto("/dev/editor/new")
    await expect(page).toHaveURL(home)
  })

  test("POST /api/dev/blog/save without a token is 403", async ({ request }) => {
    const res = await request.post("/api/dev/blog/save", {
      data: { source: "---\ntitle: probe\n---\nprobe body", slug: "qa-guard-probe" },
    })
    expect(res.status()).toBe(403)
  })

  test("GET /api/dev/blog/check-slug is 403", async ({ request }) => {
    const res = await request.get("/api/dev/blog/check-slug?slug=hello-world")
    expect(res.status()).toBe(403)
  })
})
