import { test, expect, type Page } from "@playwright/test"

/**
 * Opens the header Sheet menu at 375px.
 *
 * The header ships SSR'd desktop chrome ("Get in Touch" button); React swaps it
 * for the hamburger (Menu-icon Button, no accessible name) once the
 * innerWidth < 768 effect runs post-hydration. Wait for that swap, then click
 * the only button left inside the header <nav>. Returns the Sheet dialog.
 */
async function openMobileMenu(page: Page) {
  await expect(page.getByRole("button", { name: /get in touch/i })).toBeHidden()

  const hamburger = page.locator("nav button")
  await expect(hamburger).toBeVisible()
  await hamburger.click()

  const sheet = page.getByRole("dialog")
  await expect(sheet).toBeVisible()
  return sheet
}

test.describe("mobile navigation (375x812)", () => {
  test("header hamburger opens the Sheet with all four nav items", async ({ page }) => {
    await page.goto("/")
    const sheet = await openMobileMenu(page)

    for (const name of ["About Me", "Articles", "Talks & Decks", "AI Music"]) {
      await expect(sheet.getByRole("link", { name, exact: true })).toBeVisible()
    }
  })

  test("Sheet navigation reaches /blog", async ({ page }) => {
    await page.goto("/")
    const sheet = await openMobileMenu(page)

    await sheet.getByRole("link", { name: "Articles", exact: true }).click()
    await expect(page).toHaveURL(/\/blog$/)
    await expect(page.getByRole("heading", { level: 1, name: "Articles", exact: true })).toBeVisible()
  })

  test("footer is visible on home at mobile viewport", async ({ page }) => {
    await page.goto("/")
    await expect(page.getByText("Building high quality software is my passion")).toBeVisible()
  })

  test("Suno playback keeps the background player accessible", async ({ page }) => {
    await page.goto("/ai-music")
    await page.getByRole("searchbox").fill("The Monster Inside (RolilinkBeatz JRock Remix)")
    await page.locator(".track button").tap()
    const player = page.getByRole("complementary", { name: "Music player" })
    await expect(player.getByLabel("Play background music")).toBeInViewport()
    await expect(player.getByLabel("Seek")).toBeInViewport()
    await player.getByLabel("Close Suno player").tap()
    await expect(player.locator("iframe")).toHaveCount(0)
    await expect(player.getByText("Gitgologic")).toBeInViewport()
  })
})
