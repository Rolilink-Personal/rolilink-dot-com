import { test, expect, type Page } from "@playwright/test"
import { watchConsoleErrors } from "./helpers"

/** Header nav entries every page must expose (components/header.tsx desktop nav). */
const NAV_LINKS = [
  { name: "About Me", href: "/" },
  { name: "Articles", href: "/blog" },
  { name: "Talks & Decks", href: "/talks" },
  { name: "AI Music", href: "/ai-music" },
] as const

async function expectHeaderNav(page: Page): Promise<void> {
  const nav = page.locator("nav").first()
  for (const { name, href } of NAV_LINKS) {
    // Desktop project only runs >=1280px, so the Sheet hamburger is never mounted
    // and each nav name resolves to exactly one link inside the header <nav>.
    await expect(
      nav.getByRole("link", { name, exact: true }).first(),
      `header nav should link to ${href}`,
    ).toBeVisible()
  }
}

async function expectFooter(page: Page): Promise<void> {
  await expect(page.getByText("Building high quality software is my passion")).toBeVisible()
}

test.describe("public pages (prod build)", () => {
  test("home: hero, latest thoughts, work logos, chrome — no console errors", async ({ page }) => {
    const errors = watchConsoleErrors(page)
    await page.goto("/")

    await expect(page.getByRole("heading", { level: 1, name: /Hey, I'm Rolando/ })).toBeVisible()
    await expect(page.getByRole("heading", { name: "LATEST THOUGHTS" })).toBeVisible()
    // Experience cards render company logos as <img alt={company}>
    await expect(page.getByRole("img", { name: "Capital Markets Gateway" }).first()).toBeVisible()

    await expectHeaderNav(page)
    await expectFooter(page)
    expect(errors).toEqual([])
  })

  test("blog listing: search, category chips, seed post card — no console errors", async ({ page }) => {
    const errors = watchConsoleErrors(page)
    await page.goto("/blog")

    await expect(page.getByRole("heading", { level: 1, name: "Articles", exact: true })).toBeVisible()
    await expect(page.getByPlaceholder("Search articles...")).toBeVisible()
    await expect(page.getByRole("button", { name: "All", exact: true })).toBeVisible()
    await expect(page.getByRole("button", { name: "AI Engineering", exact: true })).toBeVisible()

    // Featured/regular card markup duplicates titles per breakpoint; only one copy is visible.
    await expect(
      page.locator('a[href="/blog/hello-world"]').filter({ visible: true }).first(),
    ).toBeVisible()

    await expectHeaderNav(page)
    await expectFooter(page)
    expect(errors).toEqual([])
  })

  test("blog post: title, body paragraph, code block, list — no console errors", async ({ page }) => {
    const errors = watchConsoleErrors(page)
    await page.goto("/blog/hello-world")

    await expect(page.getByRole("heading", { level: 1, name: "Hello, World", exact: true })).toBeVisible()
    await expect(page.getByText(/I am Rolandos\. I work on AI frontend engineering/)).toBeVisible()

    // Prism CodeBlock: <pre> with line numbers + a visible (never clicked) copy button.
    await expect(page.locator("pre").first()).toBeVisible()
    await expect(page.getByRole("button", { name: "Copy", exact: true })).toBeVisible()
    await expect(page.getByRole("list").first()).toBeVisible()

    await expectHeaderNav(page)
    await expectFooter(page)
    expect(errors).toEqual([])
  })

  test("talks: heading, search, both talk cards — no console errors", async ({ page }) => {
    const errors = watchConsoleErrors(page)
    await page.goto("/talks")

    await expect(page.getByRole("heading", { level: 1, name: "Talks & Decks", exact: true })).toBeVisible()
    await expect(page.getByPlaceholder("Search talks and decks...")).toBeVisible()

    // Featured card ships mobile+desktop copies; filter to the visible one.
    await expect(
      page.getByRole("heading", { name: "Vibe Coding" }).filter({ visible: true }).first(),
    ).toBeVisible()
    await expect(
      page.getByRole("heading", { name: "Demistificando la AI Generativa" }).filter({ visible: true }).first(),
    ).toBeVisible()

    await expectHeaderNav(page)
    await expectFooter(page)
    expect(errors).toEqual([])
  })

  test("ai-music: heading, search, ~30 song cards, genre filter", async ({ page }) => {
    await page.goto("/ai-music")

    await expect(page.getByRole("heading", { level: 1, name: "AI Music", exact: true })).toBeVisible()
    await expect(page.getByPlaceholder("Search songs...")).toBeVisible()
    await expect(page.getByRole("button", { name: "All", exact: true })).toBeVisible()
    await expect(page.getByRole("button", { name: "edm", exact: true })).toBeVisible()
    await expect(
      page.getByRole("heading", { name: "Gitgologic" }).filter({ visible: true }).first(),
    ).toBeVisible()

    // Each desktop song card carries exactly one Play button (mobile copy has none).
    const playButtons = await page.getByRole("button", { name: "Play", exact: true }).count()
    expect(playButtons).toBeGreaterThanOrEqual(25)
    expect(playButtons).toBeLessThanOrEqual(40)

    await expectHeaderNav(page)
    await expectFooter(page)
  })

  test("robots.txt, sitemap.xml and rss.xml are served", async ({ request }) => {
    const robots = await request.get("/robots.txt")
    expect(robots.status()).toBe(200)
    expect(await robots.text()).toContain("Sitemap")

    const sitemap = await request.get("/sitemap.xml")
    expect(sitemap.status()).toBe(200)
    expect(await sitemap.text()).toMatch(/<\?xml[\s\S]*(<urlset|<sitemapindex)/)

    const rss = await request.get("/rss.xml")
    expect(rss.status()).toBe(200)
    expect(await rss.text()).toContain("<rss")
  })
})
