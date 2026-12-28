import { test, expect } from "@playwright/test"
import { SITE_URL } from "../lib/site"
import { watchConsoleErrors } from "./helpers"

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

test("the course and each chapter open the same downloadable, locally hosted PDF", async ({ page, request }) => {
  const errors = watchConsoleErrors(page)
  await page.goto("/talks")
  await page.getByRole("link", { name: "View course" }).click()
  await expect(page).toHaveURL(/\/talks\/fundamentos-de-ia$/)
  await expect(page.getByRole("main")).toHaveAttribute("lang", "es")
  const pdf = "/decks/fundamentos-de-ia.pdf"
  const chapters = page.getByRole("list", { name: "Capítulos del curso" }).getByRole("link")
  const starts = [1, 51, 95, 124, 152, 175]
  await expect(chapters).toHaveCount(starts.length)
  for (const [index, start] of starts.entries()) {
    await expect(chapters.nth(index)).toHaveAttribute("href", pdf + "#page=" + start)
  }
  const download = page.getByRole("link", { name: "Descargar PDF" })
  await expect(download).toHaveAttribute("download")
  await expect(download).toHaveAttribute("href", pdf)
  const response = await request.get(pdf, { headers: { Range: "bytes=0-7" } })
  expect(response.ok()).toBeTruthy()
  expect(response.headers()["content-type"]).toContain("application/pdf")
  expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-")
  expect(errors).toEqual([])
})

test("the profile, Spanish services and deck agree with public search and sharing metadata", async ({ page, request }) => {
  const errors = watchConsoleErrors(page)
  const sitemap = await (await request.get("/sitemap.xml")).text()
  await page.goto("/")
  const schema = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!)
  expect(schema).toMatchObject({
    "@type": "ProfilePage",
    mainEntity: { "@type": "Person", name: "Rolando Perez", jobTitle: "Senior Software Engineer" },
  })
  await page.getByRole("main").getByRole("link", { name: "Servicios de IA en Panamá" }).click()
  await expect(page.getByRole("main")).toHaveAttribute("lang", "es")
  await expect(page.getByRole("link", { name: "Cuéntame de tu proyecto" })).toHaveAttribute("href", /^mailto:/)
  await page.getByRole("link", { name: "Sigue la corrección de un error" }).click()
  await expect(page).toHaveURL(/\/talks\/harness-engineering#20$/)
  for (const path of ["/panama", "/talks", "/talks/harness-engineering", "/talks/fundamentos-de-ia", "/blog/hello-world"]) {
    const url = SITE_URL + path
    expect(sitemap).toContain("<loc>" + url + "</loc>")
    const html = await (await request.get(path)).text()
    expect(html).toContain('rel="canonical" href="' + url + '"')
    expect(html).toContain('property="og:url" content="' + url + '"')
    expect(html).toContain('property="og:image" content="' + SITE_URL + '/images/')
  }
  expect(errors).toEqual([])
})
