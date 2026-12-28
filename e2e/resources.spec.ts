import { test, expect } from "@playwright/test"
import sharp from "sharp"
import { SITE_URL } from "../lib/site"
import { watchConsoleErrors } from "./helpers"

test("one featured talk leads a two-column grid and filters return regular cards", async ({ page }) => {
  await page.goto("/es/talks")
  const talks = page.getByRole("article")
  const featured = talks.filter({ hasText: "Destacada /" })
  await expect(featured).toHaveCount(1)
  await expect(talks.first()).toContainText("Harness Engineering")
  const [lead, left, right] = await talks.evaluateAll((items) =>
    items.map((item) => {
      const { x, y, width } = item.getBoundingClientRect()
      return { x, y, width }
    }),
  )
  expect(lead.width).toBeGreaterThan(left.width * 2)
  expect(lead.y).toBeLessThan(left.y)
  expect(right.y).toEqual(left.y)
  expect(right.x).toBeGreaterThan(left.x)
  await page.getByRole("button", { name: "Agentes de programación" }).click()
  await expect(featured).toHaveCount(0)
  await expect(talks).toHaveCount(2)
  await page.getByRole("button", { name: "Todo", exact: true }).click()
  const search = page.getByRole("searchbox")
  await search.fill("Harness Engineering")
  await expect(featured).toHaveCount(0)
  await expect(talks).toHaveCount(1)
  await search.clear()
  await expect(featured).toHaveCount(1)
})

test("each recording belongs to a single event and FLISOL keeps its original slides", async ({ page }) => {
  await page.goto("/talks")
  const recordings = page.getByRole("link", { name: "Watch talk" })
  await expect(recordings).toHaveCount(2)
  const aimug = page.getByRole("article").filter({ hasText: "Panama AIMUG" })
  await expect(aimug.getByRole("link", { name: "Watch talk" })).toHaveAttribute(
    "href",
    "https://www.youtube.com/watch?v=waAkY4AgHhQ",
  )
  const flisol = page.getByRole("article").filter({ hasText: "FLISOL Panamá" })
  await expect(flisol.getByRole("link", { name: "Watch talk" })).toHaveAttribute(
    "href",
    "https://www.youtube.com/watch?v=VJYrGPaJfNI&t=9s",
  )
  await expect(flisol.getByRole("link", { name: "View slides" })).toHaveAttribute(
    "href",
    /^https:\/\/www\.canva\.com\/design\/DAGlgNyxWYs\//,
  )
  await page.getByRole("link", { name: "Open interactive deck" }).click()
  await expect(page).toHaveURL(/\/talks\/harness-engineering#1$/)
  await page.keyboard.press("ArrowRight")
  await page.goBack()
  await expect(page).toHaveURL(/\/talks$/)
})

test("the Spanish profile links to the deck and back to the Spanish talks page", async ({ page }) => {
  const errors = watchConsoleErrors(page)
  await page.goto("/")
  const schema = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!)
  expect(schema).toMatchObject({
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: "Rolando Perez",
      jobTitle: "Senior Software Engineer",
      image: SITE_URL + "/images/rolando-perez.jpg",
    },
  })
  await page.getByRole("link", { name: "Español", exact: true }).click()
  await expect(page.locator("html")).toHaveAttribute("lang", "es")
  await expect(page.getByRole("main")).toContainText("Reviso el código y pruebo el resultado.")
  await expect(page.getByRole("main")).not.toContainText(/disponible para|cuéntame de tu proyecto|ofrezco servicios/i)
  await page.getByRole("button", { name: "Harness engineering" }).click()
  await page.getByRole("link", { name: "Ver cómo uso skills y MCP" }).click()
  await expect(page).toHaveURL(/\/talks\/harness-engineering#25$/)
  await expect(page.locator("#counter")).toHaveText("25 / 33")
  await expect(page.getByRole("link", { name: "Volver a las charlas" })).toHaveAttribute("href", "/es/talks")
  expect(errors).toEqual([])
})

test("social previews are readable without JavaScript and use the studio portrait", async ({ page, request }) => {
  const image = "/images/rolando-perez.jpg"
  const headers = { "User-Agent": "WhatsApp/2.22.20.72 A" }
  const photo = await request.get(image, { headers })
  expect(photo.headers()["content-type"]).toBe("image/jpeg")
  const bytes = await photo.body()
  expect(bytes.length).toBeLessThan(600_000)
  expect(await sharp(bytes).metadata()).toMatchObject({ format: "jpeg", width: 1200, height: 630 })

  const sitemap = await (await request.get("/sitemap.xml")).text()
  const paths = ["/", "/blog", "/blog/hello-world", "/talks", "/talks/fundamentos-de-ia", "/ai-music"]
  const spanish = paths.map((path) => path === "/" ? "/es" : "/es" + path)
  for (const path of [...paths, ...spanish, "/talks/harness-engineering"]) {
    const url = SITE_URL + path
    expect(sitemap).toContain("<loc>" + url + "</loc>")
    const response = await request.get(path, { headers, maxRedirects: 0 })
    expect(response.status(), path).toBe(200)
    const head = (await response.text()).split("</head>")[0]
    expect(Buffer.byteLength(head), path).toBeLessThan(300_000)
    const { tags, canonical, guide } = await page.evaluate((markup) => {
      const doc = new DOMParser().parseFromString(markup, "text/html")
      const meta = Array.from(doc.querySelectorAll("meta"), (m) => [m.getAttribute("property") || m.name, m.content])
      return {
        tags: Object.fromEntries(meta),
        canonical: doc.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href,
        guide: doc.querySelector('link[rel="describedby"]')?.getAttribute("href"),
      }
    }, head)
    expect(canonical).toBe(url)
    expect(guide).toBe("/llms.txt")
    expect(new URL(tags["og:url"]).href).toBe(url)
    expect(tags["og:image"]).toBe(SITE_URL + image)
    expect(tags["og:image:type"]).toBe("image/jpeg")
    expect(tags["og:image:width"]).toBe("1200")
    expect(tags["og:image:height"]).toBe("630")
    expect(tags["twitter:card"]).toBe("summary_large_image")
    for (const field of ["title", "description", "image", "image:alt"]) {
      expect(tags["og:" + field], path).toBeTruthy()
      expect(tags["twitter:" + field], path).toBe(tags["og:" + field])
    }
  }
})

test("the agent guide links only to public content in both languages", async ({ request }) => {
  const robots = await (await request.get("/robots.txt")).text()
  expect(robots).toContain("Sitemap: " + SITE_URL + "/sitemap.xml")
  const sitemap = await (await request.get("/sitemap.xml")).text()
  const response = await request.get("/llms.txt")
  expect(response.headers()["content-type"]).toContain("text/plain")
  const guide = await response.text()
  expect(guide).toMatch(/^# Rolando Pérez/)
  expect(guide).toContain(SITE_URL + "/blog/hello-world")
  expect(guide).toContain(SITE_URL + "/es/blog/hello-world")
  for (const [, href] of guide.matchAll(/\]\(([^)]+)\)/g)) {
    const url = new URL(href)
    expect(url.origin).toBe(SITE_URL)
    if (["/rss.xml", "/sitemap.xml"].includes(url.pathname)) continue
    expect(sitemap).toContain("<loc>" + SITE_URL + url.pathname + "</loc>")
  }
})
