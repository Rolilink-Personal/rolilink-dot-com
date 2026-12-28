import { test, expect, type Page } from "@playwright/test"

async function openMobileMenu(page: Page) {
  const nav = page.getByRole("navigation", { name: "Main" })
  await expect(nav.getByRole("link", { name: "Get in Touch" })).toBeHidden()
  await nav.getByRole("button", { name: "Open menu" }).tap()
  const sheet = page.getByRole("dialog", { name: "Rolilink" })
  await expect(sheet).toBeVisible()
  return sheet
}

test.describe("mobile navigation (375x812)", () => {
  test("the menu shows navigation and contact links and can be dismissed", async ({ page }) => {
    await page.goto("/")
    const sheet = await openMobileMenu(page)

    for (const name of ["About Me", "Articles", "Talks & Decks", "AI Music"]) {
      await expect(sheet.getByRole("link", { name, exact: true })).toBeVisible()
    }
    await expect(sheet.getByRole("link", { name: "Get in Touch" })).toHaveAttribute(
      "href",
      /^mailto:me@rolilink\.com(?:\?|$)/,
    )
    await sheet.getByRole("button", { name: "Close", exact: true }).tap()
    await expect(sheet).toBeHidden()
    await expect(page.getByRole("button", { name: "Open menu" })).toHaveAttribute("aria-expanded", "false")
  })

  test("navigate through Articles to the personal post and back to Rolando’s profile", async ({ page }) => {
    await page.goto("/")
    const sheet = await openMobileMenu(page)

    await sheet.getByRole("link", { name: "Articles", exact: true }).tap()
    await expect(page).toHaveURL(/\/blog$/)
    await expect(sheet).toBeHidden()
    await expect(page.getByRole("heading", { level: 1, name: "Articles", exact: true })).toBeVisible()
    const filters = page.getByRole("group", { name: "Categories" })
    await filters.getByRole("button", { name: "Insights" }).tap()
    await expect(filters.getByRole("button", { pressed: true })).toHaveText("Insights")
    await filters.getByRole("button", { name: "All", exact: true }).tap()
    await expect(filters.getByRole("button", { pressed: true })).toHaveText("All")
    await page.getByRole("article").getByRole("link", { name: "Read article" }).tap()
    await expect(page).toHaveURL(/\/blog\/hello-world$/)
    await expect(page.getByRole("heading", { level: 1, name: "Hello, World" })).toBeVisible()
    await expect(page.getByRole("article").getByText(/bowling alley/)).toBeVisible()
    await page.getByRole("main").getByRole("link", { name: /Rolando Perez/ }).tap()
    await expect(page).toHaveURL(/\/#about$/)
    await expect(page.getByRole("heading", { name: "About me", exact: true })).toBeInViewport()
  })

  test("the collection video controls accept taps above the full-width mobile layout", async ({ page }) => {
    for (const path of ["/blog", "/talks", "/ai-music"]) {
      await page.goto(path)
      const film = page.locator(".page-film video")
      await expect(film).toHaveJSProperty("paused", false)
      await page.getByRole("button", { name: "Pause animation" }).tap()
      await expect(film).toHaveJSProperty("paused", true)
      await page.getByRole("button", { name: "Play animation" }).tap()
      await expect(film).toHaveJSProperty("paused", false)
    }
  })

  test("the footer keeps the original tagline and links to the AI topics", async ({ page }) => {
    await page.goto("/")
    const footer = page.getByRole("contentinfo")
    await expect(footer.getByText("Building high quality software is my passion")).toBeVisible()
    await footer.getByRole("link", { name: "How I work with AI" }).tap()
    await expect(page).toHaveURL(/\/#interests-title$/)
    await expect(page.getByRole("heading", { name: "How I work with AI" })).toBeInViewport()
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

test("mobile slides have Spanish notes, touch navigation and an adjustable diagram", async ({ page }) => {
  await page.goto("/talks/harness-engineering#19")
  await expect(page.getByRole("complementary")).toContainText("Las tools básicas")
  await page.getByRole("button", { name: "Siguiente" }).tap()
  await expect(page).toHaveURL(/#20$/)
  await expect(page.getByRole("complementary")).toContainText("El modelo planea")
  const viewport = page.locator("#viewport")
  await page.getByRole("button", { name: "Ampliar" }).tap()
  expect(await viewport.evaluate((node) => node.scrollWidth > node.clientWidth)).toBe(true)
  await page.getByRole("button", { name: "Ajustar a pantalla" }).tap()
  await expect(page.getByRole("complementary")).toBeVisible()
  await page.getByRole("button", { name: "Anterior" }).tap()
  await expect(page).toHaveURL(/#19$/)
  expect(await page.evaluate(() => document.body.scrollWidth <= window.innerWidth)).toBe(true)
})

test("Spanish mobile navigation opens the local course and supports swipes", async ({ page }) => {
  await page.goto("/es")
  const first = page.locator("[data-job]").first()
  await first.getByRole("button", { name: "Ver logros" }).tap()
  await expect(first.getByRole("listitem").first()).toBeVisible()
  await first.getByRole("button", { name: "Ocultar logros" }).tap()
  await expect(first.getByRole("listitem").first()).toBeHidden()
  await page.getByRole("button", { name: "Abrir menú" }).tap()
  await page.getByRole("dialog").getByRole("link", { name: "Charlas" }).tap()
  await page.getByRole("link", { name: "Ver curso" }).tap()
  await expect(page).toHaveURL(/\/es\/talks\/fundamentos-de-ia$/)
  await page.getByRole("button", { name: /Agentes, herramientas y RAG/ }).tap()
  await expect(page.locator(".course-number input")).toHaveValue("175")
  await page.locator(".course-slide").evaluate((element) => {
    const touch = (clientX: number) => new Touch({ identifier: 1, target: element, clientX, clientY: 100 })
    element.dispatchEvent(new TouchEvent("touchstart", { bubbles: true, touches: [touch(260)] }))
    element.dispatchEvent(new TouchEvent("touchend", { bubbles: true, changedTouches: [touch(40)] }))
  })
  await expect(page.locator(".course-number input")).toHaveValue("176")
  await page.getByRole("button", { name: "Ampliar" }).tap()
  expect(await page.locator(".course-slide").evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true)
  expect(await page.evaluate(() => document.body.scrollWidth <= window.innerWidth)).toBe(true)
})
