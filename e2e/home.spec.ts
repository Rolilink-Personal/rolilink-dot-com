import { expect, test } from "@playwright/test"
import { watchConsoleErrors } from "./helpers"

test("home always uses the desk scene and the footer links back to the top", async ({ page }) => {
  const errors = watchConsoleErrors(page)
  await page.addInitScript(() => localStorage.setItem("rolilink-desk-direction", "wave"))
  await page.goto("/")
  await expect(page.locator(".opening .coding-frame")).toBeVisible()
  await expect(page.getByText("Compare designs")).toHaveCount(0)
  const footer = page.getByRole("contentinfo")
  await expect(footer.getByText("me@rolilink.com")).toHaveAttribute("href", /^mailto:me@rolilink.com/)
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

test("the four topics link to article filters", async ({ page }) => {
  await page.goto("/")
  const topics = ["Coding Agents", "AI Engineering", "Verification", "Local Models"]
  for (const name of topics) {
    const subject = page.getByRole("button", { name, exact: true })
    await subject.click()
    await expect(subject).toHaveAttribute("aria-expanded", "true")
    await expect(page.locator("#field-note")).toBeVisible()
  }
  await page.goto("/blog")
  for (const name of topics) {
    await page.getByRole("button", { name, exact: true }).click()
    await expect(page.getByRole("heading", { name: "Hello, World" })).toBeVisible()
  }
  await page.getByPlaceholder("Search articles...").fill("Local Models")
  await expect(page.getByRole("heading", { name: "Hello, World" })).toBeVisible()
})
