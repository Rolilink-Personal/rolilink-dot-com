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

test("the profile, Spanish portfolio and deck agree with public search and sharing metadata", async ({ page, request }) => {
  const errors = watchConsoleErrors(page)
  const sitemap = await (await request.get("/sitemap.xml")).text()
  await page.goto("/")
  const schema = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!)
  expect(schema).toMatchObject({
    "@type": "ProfilePage",
    mainEntity: { "@type": "Person", name: "Rolando Perez", jobTitle: "Senior Software Engineer" },
  })
  await page.getByRole("link", { name: "Español", exact: true }).click()
  await expect(page.locator("html")).toHaveAttribute("lang", "es")
  await expect(page.getByRole("main")).toContainText("Reviso el código que escriben los agentes")
  await expect(page.getByRole("main")).not.toContainText(/disponible para|cuéntame de tu proyecto|ofrezco servicios/i)
  await page.getByRole("button", { name: "Herramientas y pruebas" }).click()
  await page.getByRole("link", { name: "Sigue la corrección de un error" }).click()
  await expect(page).toHaveURL(/\/talks\/harness-engineering#20$/)
  await expect(page.getByRole("link", { name: "Volver a las charlas" })).toHaveAttribute("href", "/panama/talks")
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
