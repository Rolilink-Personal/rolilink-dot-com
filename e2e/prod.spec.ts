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
  const nav = page.getByRole("navigation", { name: "Main" })
  const { pathname } = new URL(page.url())
  for (const { name, href } of NAV_LINKS) {
    const link = nav.getByRole("link", { name, exact: true })
    const target = pathname === "/" && href === "/" ? "#about" : href
    await expect(link).toBeVisible()
    await expect(link).toHaveJSProperty("href", new URL(target, page.url()).href)
    if (pathname === href || pathname.startsWith(href + "/")) {
      await expect(link).toHaveAttribute("aria-current", "page")
    }
  }
}

async function expectFooter(page: Page): Promise<void> {
  const footer = page.getByRole("contentinfo")
  await expect(footer.getByText("Building high quality software is my passion")).toBeVisible()
  await expect(footer.getByRole("link", { name: "How I work with AI" })).toHaveAttribute(
    "href",
    "/#interests-title",
  )
}

test.describe("public pages (prod build)", () => {
  test("home: engineering work, article navigation and work logos — no console errors", async ({ page }) => {
    const errors = watchConsoleErrors(page)
    await page.goto("/")

    await expect(page.getByRole("heading", { level: 1, name: /Hey, I'm Rolando/ })).toBeVisible()
    await expect(page.getByRole("heading", { name: "Senior Software Engineer" })).toBeVisible()
    const intro = page.locator(".opening")
    await expect(intro.getByText("more than a decade working remotely with U.S. teams")).toBeVisible()
    await expect(intro.getByText("contractor based in Panama City")).toBeVisible()
    await expect(intro.getByText("web apps and AI features with React, TypeScript and Node.")).toBeVisible()
    await expect(page.getByText("I review the code and try each feature myself.")).toBeVisible()
    await expect(page.getByRole("link", { name: "Email me", exact: true })).toHaveAttribute(
      "href",
      /^mailto:me@rolilink\.com(?:\?|$)/,
    )
    // Experience cards render company logos as <img alt={company}>
    await expect(page.getByRole("img", { name: "Capital Markets Gateway" }).first()).toBeVisible()

    await expectHeaderNav(page)
    await expectFooter(page)
    await page.getByRole("link", { name: "All articles", exact: true }).click()
    await expect(page).toHaveURL(/\/blog$/)
    await expect(page.getByRole("heading", { level: 1, name: "Articles", exact: true })).toBeVisible()
    expect(errors).toEqual([])
  })

  test("blog listing: filter by Insights, search, reset and open the post", async ({ page }) => {
    const errors = watchConsoleErrors(page)
    await page.goto("/blog")

    await expect(page.getByRole("heading", { level: 1, name: "Articles", exact: true })).toBeVisible()
    const search = page.getByRole("searchbox", { name: "Search articles...", exact: true })
    const filters = page.getByRole("group", { name: "Categories" })
    const all = filters.getByRole("button", { name: "All", exact: true })
    const insights = filters.getByRole("button", { name: "Insights", exact: true })
    const post = page.getByRole("article").filter({
      has: page.getByRole("heading", { level: 2, name: "Hello, World", exact: true }),
    })
    const empty = page.getByText("No matches found.", { exact: true })
    await expect(search).toBeVisible()
    await expect(search).toHaveAttribute("placeholder", "Search articles...")
    await expect(filters.getByRole("button")).toHaveCount(2)
    await expect(all).toHaveAttribute("aria-pressed", "true")
    await expect(insights).toHaveAttribute("aria-pressed", "false")
    await expect(post.getByText("Featured / Insights")).toBeVisible()
    await expect(post.locator("img")).toHaveAttribute("src", "/images/blog/hello-world.webp")
    await expect(post.getByText("A little about me and the time I wrote code for a bowling alley.")).toBeVisible()

    await insights.click()
    await expect(insights).toHaveAttribute("aria-pressed", "true")
    await expect(all).toHaveAttribute("aria-pressed", "false")
    await expect(post).toBeVisible()
    await search.fill("Local Models")
    await expect(empty).toBeVisible()
    await expect(post).toHaveCount(0)
    await search.fill("  BOWLING ALLEY  ")
    await expect(post).toBeVisible()
    await expect(empty).toBeHidden()
    await expect(insights).toHaveAttribute("aria-pressed", "true")

    await search.fill("Coding Agents")
    await page.getByRole("button", { name: "Clear filters" }).click()
    await expect(search).toHaveValue("")
    await expect(all).toHaveAttribute("aria-pressed", "true")
    await expect(insights).toHaveAttribute("aria-pressed", "false")
    await expect(empty).toBeHidden()
    const read = post.getByRole("link", { name: "Read article" })
    await expect(read).toHaveAttribute("href", "/blog/hello-world")

    await expectHeaderNav(page)
    await expectFooter(page)
    await read.click()
    await expect(page).toHaveURL(/\/blog\/hello-world$/)
    await expect(page.getByRole("article")).toContainText("Barça fan")
    expect(errors).toEqual([])
  })

  test("blog post: personal introduction, author and return to Articles", async ({ page }) => {
    const errors = watchConsoleErrors(page)
    await page.goto("/blog/hello-world")

    await expect(page.getByRole("heading", { level: 1, name: "Hello, World", exact: true })).toBeVisible()

    const main = page.getByRole("main")
    await expect(main.getByText("Insights", { exact: true })).toBeVisible()
    await expect(main.getByText("A little about me and the time I wrote code for a bowling alley.", { exact: true })).toBeVisible()
    const author = main.getByRole("link", { name: /Rolando Perez/ })
    await expect(author).toHaveAttribute("href", "/#about")
    await expect(author).toContainText("Sep 10, 2026")
    const portrait = main.getByRole("img", { name: "Studio portrait of Rolando Perez" })
    await expect(portrait).toHaveAttribute("src", "/images/blog/hello-world.webp")
    await expect(portrait).toHaveJSProperty("naturalWidth", 1440)
    await expect(portrait).toHaveJSProperty("naturalHeight", 864)
    const body = main.getByRole("article")
    await expect(body).toBeVisible()
    await expect(body).toContainText("black cat dad")
    await expect(body).toContainText("reset the pins")
    await expect(body).toContainText(/Revelry Labs[\s\S]*Nimbus9[\s\S]*Automattic[\s\S]*Capital Markets Gateway/)
    await expect(body.getByRole("link", { name: /press.*Enter/ })).toHaveAttribute(
      "href",
      "https://github.com/Automattic/wp-calypso/pull/62573",
    )
    await expect(body.getByRole("link", { name: /talks/ })).toHaveAttribute("href", "/talks")
    await expect(body.getByRole("link", { name: /music/ })).toHaveAttribute("href", "/ai-music")
    await expect(body.getByRole("link", { name: "Tell me about it" })).toHaveAttribute("href", "mailto:me@rolilink.com")
    await expect(main.getByRole("button", { name: "Copy link", exact: true })).toBeVisible()

    await expectHeaderNav(page)
    await expectFooter(page)
    await main.getByRole("link", { name: "Articles", exact: true }).click()
    await expect(page).toHaveURL(/\/blog$/)
    await expect(page.getByRole("heading", { level: 1, name: "Articles", exact: true })).toBeVisible()
    expect(errors).toEqual([])
  })

  test("talks: category and search narrow the results together", async ({ page }) => {
    const errors = watchConsoleErrors(page)
    await page.goto("/talks")

    await expect(page.getByRole("heading", { level: 1, name: "Talks & Decks", exact: true })).toBeVisible()
    const search = page.getByRole("searchbox", { name: "Search talks and decks...", exact: true })
    await expect(search).toBeVisible()
    await expect(search).toHaveAttribute("placeholder", "Search talks and decks...")
    await expect(page.locator(".page-film video")).toHaveAttribute("poster", "/images/meetup.webp")

    const vibe = page.getByRole("heading", { name: /^Vibe Coding\b/i })
    const generative = page.getByRole("heading", { name: /Demistificando la AI Generativa/i })
    await expect(vibe).toBeVisible()
    await expect(generative).toBeVisible()
    const filters = page.getByRole("group", { name: "Categories" })
    await filters.getByRole("button", { name: "Technology Trends", exact: true }).click()
    await expect(vibe).toBeVisible()
    await expect(generative).toHaveCount(0)
    await search.fill("Demistificando")
    await expect(page.getByText("No matches found.")).toBeVisible()
    await filters.getByRole("button", { name: "All", exact: true }).click()
    await expect(search).toHaveValue("Demistificando")
    await expect(generative).toBeVisible()
    await expect(vibe).toHaveCount(0)
    await search.clear()
    await expect(vibe).toBeVisible()
    await expect(generative).toBeVisible()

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
    await expect(video).toHaveJSProperty("videoWidth", path === "/blog" ? 1280 : 1920)
    await expect(video).toHaveJSProperty("videoHeight", path === "/blog" ? 720 : 1080)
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
