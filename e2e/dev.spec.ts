import { test, expect } from "@playwright/test"
import { DEV_TOKEN, IS_DEV_MODE } from "./helpers"

// Only meaningful against `yarn dev` (E2E_MODE=dev): the /api/dev routes require
// the orchestrator-exported BLOG_DEV_TOKEN in an `x-dev-token` header there.
test.describe("dev blog API (dev mode only)", () => {
  test.skip(!IS_DEV_MODE, "requires E2E_MODE=dev (app booted with yarn dev)")

  test("check-slug answers 200 { exists } with the dev token header", async ({ request }) => {
    const res = await request.get("/api/dev/blog/check-slug?slug=hello-world", {
      headers: { "x-dev-token": DEV_TOKEN },
    })
    expect(res.status()).toBe(200)
    const body = (await res.json()) as { slug?: string; exists?: boolean }
    expect(body.slug).toBe("hello-world")
    expect(typeof body.exists).toBe("boolean")
  })

  test("check-slug without the dev token header is 403", async ({ request }) => {
    const res = await request.get("/api/dev/blog/check-slug?slug=hello-world")
    expect(res.status()).toBe(403)
  })
})
