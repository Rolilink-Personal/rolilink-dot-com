import { expect, test, type Page } from "@playwright/test"
import { SITE_URL } from "../lib/site"
import { watchConsoleErrors } from "./helpers"

const pages = ["/", "/blog", "/blog/hello-world", "/talks", "/talks/fundamentos-de-ia", "/ai-music"]

async function structure(page: Page) {
  return page.evaluate(() => ({
    header: Array.from(document.querySelectorAll(".site-links a"), (a) => a.getAttribute("href")?.replace(/^\/es(?=\/|$)/, "") || "/"),
    sections: Array.from(document.querySelectorAll("main > section"), (el) => el.id || el.className),
    content: Array.from(document.querySelectorAll("main h1, main h2, main h3, main article"), (el) => el.tagName),
    footer: document.querySelectorAll("footer a").length,
  }))
}

test("every locale switch preserves the page structure, language, canonical and return URL", async ({ page, request }) => {
  const errors = watchConsoleErrors(page)
  const sitemap = await (await request.get("/sitemap.xml")).text()
  expect(sitemap).not.toContain(SITE_URL + "/panama")
  for (const path of pages) {
    const esPath = path === "/" ? "/es" : "/es" + path
    await page.goto(path)
    const en = await structure(page)
    await expect(page.locator("html")).toHaveAttribute("lang", "en")
    await expect(page.locator('link[hreflang="es-PA"]')).toHaveAttribute("href", SITE_URL + esPath)
    await page.getByRole("link", { name: "Español", exact: true }).click()
    await expect(page).toHaveURL(esPath)
    await expect(page.locator("html")).toHaveAttribute("lang", "es")
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", SITE_URL + esPath)
    await expect(page.locator('link[hreflang="en"]')).toHaveJSProperty("href", SITE_URL + path)
    await expect(page.getByRole("link", { name: "English", exact: true })).toHaveAttribute("href", path)
    expect(await structure(page), esPath).toEqual(en)
    expect(sitemap).toContain("<loc>" + SITE_URL + esPath + "</loc>")
  }
  expect(errors).toEqual([])
})

test("old Spanish URLs redirect permanently and preserve queries and slide numbers", async ({ page, request }) => {
  for (const path of pages) {
    const suffix = (path === "/" ? "" : path) + "?from=shared"
    const response = await request.get("/panama" + suffix, { maxRedirects: 0 })
    expect(response.status(), path).toBe(308)
    expect(response.headers().location).toBe("/es" + suffix)
  }

  await page.goto("/panama/talks/fundamentos-de-ia#152")
  await expect(page).toHaveURL(/\/es\/talks\/fundamentos-de-ia#152$/)
  await expect(page.getByRole("textbox", { name: "Ir a la diapositiva" })).toHaveValue("152")
})

test("translated work history keeps all jobs, achievements, links and the original résumé", async ({ page }) => {
  async function history() {
    await expect(page.locator("[data-job]")).toHaveCount(6)
    await expect(page.locator("[data-job] li")).toHaveCount(25)
    await expect(page.locator("[data-job] a", { hasText: "PR #" })).toHaveCount(4)
    return page.locator("[data-job] a, a[download]").evaluateAll((links) => links.map((link) => link.getAttribute("href")))
  }
  await page.goto("/")
  const english = await history()
  await page.goto("/es")
  expect(await history()).toEqual(english)
  await expect(page.getByText("Experiencia profesional")).toBeVisible()
  await expect(page.locator("[data-job]").first()).toContainText("noviembre de 2022 – actualidad")
  await expect(page.locator(".intro-copy")).toContainText("React, TypeScript y Node.")
  await expect(page.locator(".intro-copy")).toContainText("agentes de programación")
  await expect(page.locator(".draft-labels").first()).toContainText("AGENTE DE IA")
  await expect(page.locator("[data-job] button").first()).toBeHidden()
  await expect(page.getByRole("contentinfo")).toContainText("Crear software de calidad es mi pasión")
  for (const [topic, time] of [["Cuidado del código", "829"], ["Verificación", "310"]]) {
    await page.getByRole("button", { name: topic }).click()
    await expect(page.locator("#field-note").getByRole("link")).toHaveAttribute(
      "href",
      "https://www.youtube.com/watch?v=waAkY4AgHhQ&t=" + time + "s",
    )
  }
  await page.getByRole("button", { name: "Productos con IA" }).click()
  await expect(page.locator("#field-note").getByRole("heading")).toHaveText("Cómo creo productos que utilizan IA")
  await page.getByRole("link", { name: "Ver el ejemplo de reembolso" }).click()
  await expect(page).toHaveURL(/\/es\/talks\/fundamentos-de-ia#190$/)
  await expect(page.locator(".course-number input")).toHaveValue("190")
})

test("Spanish collections, topic filters, article and author link stay in Spanish", async ({ page }) => {
  await page.goto("/es/blog")
  await expect(page.locator(".article-heading text")).toHaveText("Hola, mundo")
  await page.getByRole("searchbox").fill("reflexiones")
  await expect(page.locator("article img")).toHaveAttribute("src", "/images/blog/hello-world.webp")
  await page.getByRole("link", { name: "Leer artículo" }).click()
  await expect(page.getByRole("heading", { name: "Hola, mundo" })).toBeVisible()
  const story = page.getByRole("article")
  await expect(story).toContainText("bolera")
  await expect(story).toContainText("papá de un gato negro")
  await expect(story).toContainText(/Revelry Labs[\s\S]*Nimbus9[\s\S]*Automattic[\s\S]*Capital Markets Gateway/)
  await expect(story.getByRole("link", { name: /charlas/ })).toHaveAttribute("href", "/es/talks")
  await expect(story.getByRole("link", { name: /música/ })).toHaveAttribute("href", "/es/ai-music")
  await expect(page.getByRole("img", { name: "Retrato de estudio de Rolando Pérez" })).toBeVisible()
  await expect(page.locator(".post-author")).toHaveAttribute("href", "/es#about")
  const avatar = await page.locator(".post-author img").boundingBox()
  expect(avatar?.width).toEqual(avatar?.height)
  await page.getByRole("navigation").getByText("Charlas").click()
  await page.getByRole("button", { name: "Agentes de programación" }).click()
  await expect(page.getByRole("article")).toHaveCount(2)
  await page.getByRole("searchbox").fill("programacion")
  await expect(page.getByRole("link", { name: "Ver charla" })).toHaveAttribute("href", /waAkY4AgHhQ/)
  await page.getByRole("navigation").getByText("Música con IA").click()
  await expect(page.getByRole("article")).toHaveCount(49)
  await expect(page.getByRole("complementary", { name: "Reproductor de música" })).toBeVisible()
})
