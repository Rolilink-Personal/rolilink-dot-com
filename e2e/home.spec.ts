import { expect, test } from "@playwright/test"
import { watchConsoleErrors } from "./helpers"

test("home always uses the desk scene and the footer links back to the top", async ({ page }) => {
  const errors = watchConsoleErrors(page)
  await page.addInitScript(() => localStorage.setItem("rolilink-desk-direction", "wave"))
  await page.goto("/")
  await expect(page.locator(".opening .coding-frame")).toBeVisible()
  await expect(page.getByText("Compare designs")).toHaveCount(0)
  const footer = page.getByRole("contentinfo")
  await expect(footer.getByRole("link", { name: "me@rolilink.com" })).toHaveAttribute(
    "href",
    /^mailto:me@rolilink\.com(?:\?|$)/,
  )
  await footer.getByRole("link", { name: "Back to top" }).click()
  await expect(page.locator(".opening h1")).toBeInViewport()
  expect(errors).toEqual([])
})

test("homepage films and blueprint animate without controls and respect reduced motion", async ({ page }) => {
  await page.goto("/")
  await expect(page.locator(".film-frame video")).toHaveCount(3)
  await expect(page.locator(".film-frame button")).toHaveCount(0)
  const player = page.locator(".opening video")
  await expect.poll(() => player.evaluate((el: HTMLVideoElement) => el.currentTime)).toBeGreaterThan(0)
  const signal = page.locator(".blueprint .signal").first()
  await expect(signal).toHaveCSS("animation-name", "route")
  const drawings = page.locator(".workflow .blueprint-sheet")
  await expect(drawings).toHaveCount(3)
  for (const [index, label] of ["AI AGENT", "WEB APP", "REACT NATIVE"].entries()) {
    await page.locator(".blueprint").evaluate(
      (element, time) => {
        for (const animation of element.getAnimations({ subtree: true })) {
          if (animation.timeline !== document.timeline) continue
          animation.pause()
          animation.currentTime = time
        }
      },
      3000 + index * 5000,
    )
    await expect(drawings.nth(index)).toContainText(label)
    await expect(drawings.nth(index)).toHaveCSS("opacity", "1")
    await expect(page.locator(".tool-dial .blueprint-sheet").nth(index)).toHaveCSS("opacity", "1")
  }
  await page.emulateMedia({ reducedMotion: "reduce" })
  await expect(drawings.first()).toHaveCSS("opacity", "1")
  await expect(drawings.last()).toHaveCSS("opacity", "0")
  await expect(player).toHaveJSProperty("paused", true)
  await expect(signal).toHaveCSS("animation-name", "none")
  await page.reload()
  await expect(page.locator(".film-frame video[src]")).toHaveCount(0)
})

test.describe("responsive desk film", () => {
  test.use({ deviceScaleFactor: 2 })

  test("uses the crop and screen density, keeps user pauses and avoids video for reduced motion", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto("/")
    const film = page.locator(".coding-frame video")
    await expect(film).toHaveJSProperty("videoWidth", 2880)
    await expect(film).toHaveJSProperty("paused", false)
    await page.goto("/blog")
    await expect(film).toHaveJSProperty("videoWidth", 1920)
    await page.getByRole("button", { name: "Pause animation" }).click()
    await page.setViewportSize({ width: 390, height: 844 })
    await expect(film).toHaveJSProperty("paused", true)
    await page.getByRole("button", { name: "Play animation" }).click()
    await expect(film).toHaveJSProperty("videoWidth", 1280)
    await expect(film).toHaveJSProperty("paused", false)
    await page.setViewportSize({ width: 2560, height: 1440 })
    await expect(film).toHaveJSProperty("videoWidth", 3840)
    await expect(film).toHaveJSProperty("paused", false)

    await page.emulateMedia({ reducedMotion: "reduce" })
    await page.goto("/es")
    await expect(film).not.toHaveAttribute("src")
    await expect(page.locator(".desk-poster")).toBeVisible()
    await expect.poll(() => page.locator(".desk-poster").evaluate((img: HTMLImageElement) => img.currentSrc))
      .toContain("coding-2160p.webp")
  })
})

test("AI topics open one note at a time and close on a second click", async ({ page }) => {
  await page.goto("/")
  const section = page.getByRole("region", { name: "How I work with AI" })
  const note = section.locator("#field-note")
  const topics = [
    ["Harness engineering", "MCP servers", "/talks/harness-engineering#25"],
    ["Codebase gardening", "deep modules", "https://www.youtube.com/watch?v=waAkY4AgHhQ&t=829s"],
    ["Verification", "property-based testing", "https://www.youtube.com/watch?v=waAkY4AgHhQ&t=310s"],
    ["AI-powered products", "NVIDIA DGX Spark", "/talks/fundamentos-de-ia#190"],
  ]
  await expect(section.getByRole("button", { expanded: false })).toHaveCount(topics.length)
  await expect(note).toBeHidden()
  for (const [name, example, destination] of topics) {
    const subject = section.getByRole("button", { name, exact: true })
    const panel = section.locator("#" + (await subject.getAttribute("aria-controls")))
    await expect(panel).toBeHidden()
    await subject.click()
    await expect(subject).toHaveAttribute("aria-expanded", "true")
    await expect(section.getByRole("button", { expanded: true })).toHaveCount(1)
    await expect(note.getByRole("heading")).toHaveCount(1)
    await expect(panel).toBeVisible()
    await expect(panel).toContainText(example)
    await expect(note.getByRole("link")).toHaveAttribute("href", destination)
  }
  await expect(note.getByRole("heading")).toHaveText("How I build AI-powered products")
  await section.getByRole("button", { expanded: true }).click()
  await expect(note).toBeHidden()
  await expect(section.getByRole("button", { expanded: false })).toHaveCount(topics.length)
})

test("the three latest cards include the personal post and both new titles in any order", async ({ page }) => {
  await page.goto("/")
  const latest = page.locator("#blog")
  await expect(latest.getByRole("heading", { level: 2, name: "Articles and talks" })).toBeVisible()
  const cards = latest.getByRole("article")
  await expect(cards).toHaveCount(3)
  for (const name of [/^Hello, World$/, /^Cómo programar con agentes de IA\b/i, /^Harness Engineering\b/i]) {
    await expect(cards.getByRole("heading", { level: 3, name })).toBeVisible()
  }
  const post = cards.filter({ has: page.getByRole("heading", { name: "Hello, World", exact: true }) })
  await expect(post.getByText("A little about me and the time I wrote code for a bowling alley.")).toBeVisible()
  await expect(post.locator("img")).toHaveAttribute("src", "/images/blog/hello-world.webp")
  await post.getByRole("link", { name: "Read article" }).click()
  await expect(page).toHaveURL(/\/blog\/hello-world$/)
  await expect(page.getByRole("heading", { level: 1, name: "Hello, World", exact: true })).toBeVisible()
})
