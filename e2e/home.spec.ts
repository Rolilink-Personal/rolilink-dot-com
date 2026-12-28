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

test("AI topics open one note at a time and close on a second click", async ({ page }) => {
  await page.goto("/")
  const section = page.getByRole("region", { name: "How I work with AI" })
  const note = section.locator("#field-note")
  const topics = [
    ["Harness engineering", "How does an agent check its own work?", "run that one test"],
    ["Codebase gardening", "What if the same mistake keeps coming up?", "Agents copy the examples"],
    ["Verification", "What do I check myself?", "A Playwright test repeats that check"],
    ["AI in products", "When should an assistant say", "make up a date"],
  ]
  await expect(section.getByRole("button", { expanded: false })).toHaveCount(topics.length)
  await expect(note).toBeHidden()
  for (const [name, question, example] of topics) {
    const subject = section.getByRole("button", { name, exact: true })
    await expect(subject).toHaveAttribute("aria-controls", "field-note")
    await subject.click()
    await expect(subject).toHaveAttribute("aria-expanded", "true")
    await expect(section.getByRole("button", { expanded: true })).toHaveCount(1)
    await expect(note.getByRole("heading", { name: question })).toBeVisible()
    await expect(note.getByText(example)).toBeVisible()
  }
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
