import { test, expect, type Page } from "@playwright/test"
import { watchConsoleErrors } from "./helpers"
import { songs } from "../content/songs"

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
    await expect(page.locator('a[href="/blog/hello-world"]').filter({ visible: true }).first()).toBeVisible()

    await expectHeaderNav(page)
    await expectFooter(page)
    expect(errors).toEqual([])
  })

  test("blog post: title, body paragraph, code block, list — no console errors", async ({ page }) => {
    const errors = watchConsoleErrors(page)
    await page.goto("/blog/hello-world")

    await expect(page.getByRole("heading", { level: 1, name: "Hello, World", exact: true })).toBeVisible()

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
    await expect(
      page.locator(".collection-intro").getByPlaceholder("Search talks and decks..."),
    ).toBeVisible()
    await expect(page.locator(".page-film video")).toHaveAttribute("poster", "/images/meetup.webp")

    // Featured card ships mobile+desktop copies; filter to the visible one.
    await expect(
      page.getByRole("heading", { name: "Vibe Coding" }).filter({ visible: true }).first(),
    ).toBeVisible()
    await expect(
      page
        .getByRole("heading", { name: "Demistificando la AI Generativa" })
        .filter({ visible: true })
        .first(),
    ).toBeVisible()

    await expectHeaderNav(page)
    await expectFooter(page)
    expect(errors).toEqual([])
  })

  test("ai-music: published catalog, featured original and Suno playback", async ({ page }) => {
    await page.goto("/ai-music")

    await expect(page.getByRole("heading", { level: 1, name: "AI Music", exact: true })).toBeVisible()
    await expect(page.getByPlaceholder("Search songs...")).toBeVisible()
    await expect(page.getByRole("button", { name: "All", exact: true })).toBeVisible()
    await expect(page.getByRole("button", { name: "edm", exact: true })).toBeVisible()
    const tracks = page.locator(".track")
    await expect(tracks).toHaveCount(songs.length)
    await expect(tracks.first().getByRole("heading")).toHaveText("Gitgologic")
    await expect(tracks.first().getByText("Featured")).toBeVisible()
    await expect(page.locator(".track-link strong")).toHaveText("Gitgologic")
    await page.getByRole("searchbox").fill("Gitgologic")
    await expect(tracks).toHaveCount(3)
    await expect(tracks.first().getByRole("heading")).toHaveText("Gitgologic")
    await page.getByRole("searchbox").fill("Chimbombó (Trap Remix)")
    await tracks.getByRole("button").click()
    await expect(page.locator(".track-link strong")).toHaveText("Chimbombó (Trap Remix)")
    await expect(page.locator("audio")).toHaveAttribute(
      "src",
      "/music/1b6be42f-cb12-4f4b-bd0c-4f4c22df58d8.mp3",
    )
    await expect(page.locator("audio")).toHaveJSProperty("paused", false)
    await expect(page.locator(".suno-track iframe")).toHaveCount(0)
    await page.getByRole("searchbox").fill("The Monster Inside (RolilinkBeatz JRock Remix)")
    await expect(tracks).toHaveCount(1)
    await tracks.getByRole("button").click()
    await expect(page.locator(".suno-track iframe")).toHaveAttribute(
      "src",
      "https://suno.com/embed/661f7b1a-330d-433d-87af-993ea2026f2c",
    )
    await expect(page.locator("audio")).toHaveJSProperty("paused", true)
    await expect(page.getByLabel("Next track")).toBeInViewport()
    await page.getByLabel("Play background music").click()
    await expect(page.locator(".suno-track iframe")).toHaveCount(0)
    await expect(page.locator("audio")).toHaveJSProperty("paused", false)
    await expect(page.locator(".track-link strong")).toHaveText("Chimbombó (Trap Remix)")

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

test("collection headers have searchable, pausable, motion-aware videos", async ({ page }) => {
  for (const path of ["/blog", "/talks", "/ai-music"]) {
    await page.goto(path)
    const hero = page.locator(".collection-intro")
    await expect(hero.getByRole("searchbox")).toBeVisible()
    const video = hero.locator("video")
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBeGreaterThan(0)
    await expect(video).toHaveJSProperty("videoWidth", 1920)
    await expect(video).toHaveJSProperty("videoHeight", 1080)
    await expect(video).toHaveJSProperty("loop", true)
    await expect(video).toHaveJSProperty("muted", true)
    await hero.getByRole("button", { name: "Pause animation" }).click()
    await expect(video).toHaveJSProperty("paused", true)
    if (path !== "/talks") {
      const lines = hero.locator(path === "/blog" ? ".article-lines path" : ".music-wave path").first()
      await expect(lines).toHaveCSS("animation-play-state", "paused")
      await hero.getByRole("button", { name: "Play animation" }).click()
      await expect(lines).toHaveCSS("animation-play-state", "running")
    }
  }
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/blog")
  await expect(page.locator(".article-lines path").first()).toHaveCSS("animation-name", "none")
  await expect(page.locator(".article-code")).toHaveCSS("opacity", "1")
  await page.goto("/ai-music")
  await expect(page.locator(".music-wave path").first()).toHaveCSS("animation-name", "none")
  await page.goto("/talks")
  await expect(page.locator(".page-film video")).not.toHaveAttribute("src")
  await expect(page.getByRole("button", { name: "Play animation" })).toBeVisible()
})

test("background music keeps playing across search and genre changes", async ({ page }) => {
  await page.goto("/ai-music")
  const audio = page.locator("audio")
  const player = page.getByRole("complementary", { name: "Music player" })
  await expect(player).toBeVisible()
  await expect(player.getByLabel("Seek")).toBeEnabled()
  if (await audio.evaluate((a: HTMLAudioElement) => a.paused))
    await player.getByLabel("Play background music").click()
  await expect.poll(() => audio.evaluate((a: HTMLAudioElement) => a.currentTime)).toBeGreaterThan(0)
  await page.getByLabel("Browse genres").click()
  const genres = page.getByRole("dialog", { name: "Choose a music genre" })
  await genres.getByRole("button", { name: "trance", exact: true }).click()
  await expect(page.locator(".track")).toHaveCount(1)
  await page.getByRole("searchbox").fill("zzznothing")
  await expect(page.getByText("No matches found.")).toBeVisible()
  await expect(audio).toHaveJSProperty("paused", false)
  await page.getByRole("button", { name: "Clear filters" }).click()
  await player.getByLabel("Mute", { exact: true }).click()
  await expect(audio).toHaveJSProperty("muted", true)
  await player.getByLabel("Pause background music").click()
  await expect(audio).toHaveJSProperty("paused", true)
  await player.getByLabel("Seek").press("Home")
  await player.getByLabel("Seek").press("ArrowRight")
  await expect.poll(() => audio.evaluate((a: HTMLAudioElement) => a.currentTime)).toBeGreaterThan(0)
  await player.getByLabel("Next track").click()
  await expect(player.getByText("Chimbombó (Trap Remix)")).toBeVisible()
  await expect(audio).toHaveJSProperty("paused", false)
  await player.getByLabel("Previous track").click()
  await expect(player.getByText("Gitgologic")).toBeVisible()
  await page.getByRole("navigation").getByText("Articles").click()
  await expect(player).toHaveCount(0)
})
