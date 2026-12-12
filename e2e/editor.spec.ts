import { test, expect } from "@playwright/test"
import { randomUUID } from "node:crypto"
import { readFile, unlink } from "node:fs/promises"
import { DEV_TOKEN, IS_DEV_MODE } from "./helpers"

test("a local draft becomes an MDX article with rich content", async ({ page, request }) => {
  test.skip(!IS_DEV_MODE)
  test.setTimeout(90000)
  const slug = "editor-check-" + randomUUID()
  const headers = { "x-dev-token": DEV_TOKEN }
  let image = ""
  try {
    await page.goto("/dev/editor/new")
    await page.getByLabel("Post title").fill(slug)
    await page.getByLabel("Excerpt").fill('Sample "MDX" summary')
    await page.locator(".cm-content").click()
    await page.keyboard.type("Testing the local editor.")
    for (const name of ["Code", "Table", "Diagram", "Image"])
      await page.getByRole("button", { name, exact: true }).click()
    const dialog = page.getByRole("dialog")
    const response = page.waitForResponse((r) => r.url().endsWith("upload-image"))
    await dialog.locator("input[type=file]").setInputFiles({
      name: slug + ".png",
      mimeType: "image/png",
      buffer: await readFile("public/images/cmg-logo.png"),
    })
    image = (await (await response).json()).path
    await dialog.getByLabel("Alt text").fill("Test logo")
    await dialog.getByRole("button", { name: "Insert Image" }).click()
    const preview = page.getByLabel("Article preview")
    await expect(preview.getByRole("table")).toBeVisible()
    const diagram = preview.locator(".reading svg").filter({ hasText: "Publish" })
    await expect(diagram).toBeVisible()
    expect((await diagram.boundingBox())?.width).toBeGreaterThan(100)
    await expect(preview.getByRole("button", { name: "Test logo" })).toBeAttached()
    await page.getByRole("button", { name: "Save draft" }).click()
    await expect(page).toHaveURL(new RegExp("/dev/editor/" + slug + "$"))
    const file = "content/blog/" + slug + ".mdx"
    const source = await readFile(file, "utf8")
    expect(source).toContain("draft: true")
    expect(
      (await request.post("/api/dev/blog/save", { headers, data: { slug, source, create: true } })).status(),
    ).toBe(409)
    await page.getByRole("button", { name: "Publish" }).click()
    await expect(page.getByText("Saved locally")).toBeVisible()
    expect(await readFile(file, "utf8")).toContain("draft: false")
    await page.goto("/blog/" + slug)
    await expect(page.getByRole("table")).toBeVisible()
    await expect(page.locator("pre").first()).toContainText("Hello, world")
    await expect(page.getByRole("button", { name: "Test logo" })).toBeVisible()
    await expect(page.locator("article svg").filter({ hasText: "Publish" })).toBeVisible()
  } finally {
    await request.post("/api/dev/blog/delete", { headers, data: { slug } })
    if (image?.startsWith("/images/blog/" + slug + "-")) await unlink("public" + image)
  }
})
