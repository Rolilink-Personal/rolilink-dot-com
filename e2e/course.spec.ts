import { test, expect } from "@playwright/test"
import { pages } from "../app/talks/fundamentos-de-ia/slides"
import { watchConsoleErrors } from "./helpers"

const course = "/talks/fundamentos-de-ia"
const pdf = "/decks/fundamentos-de-ia.pdf"

test("all 194 local slides have text alternatives and individually served images", async ({ request }) => {
  expect(pages).toHaveLength(194)
  for (let index = 0; index < pages.length; index += 8) {
    await Promise.all(pages.slice(index, index + 8).map(async ({ number, description }) => {
      expect(description.trim().length).toBeGreaterThan(0)
      const response = await request.head("/decks/fundamentos-de-ia/" + number + ".webp")
      expect(response.headers()["content-type"]).toBe("image/webp")
      expect(Number(response.headers()["content-length"])).toBeGreaterThan(1024)
    }))
  }
})

test("six chapter shortcuts jump within the viewer, with the original PDF as an optional download", async ({ page, request }) => {
  const errors = watchConsoleErrors(page)
  const fetched: string[] = []
  page.on("request", (req) => fetched.push(req.url()))
  await page.goto("/talks")
  await page.getByRole("link", { name: "View course" }).click()
  await expect(page).toHaveURL(/\/talks\/fundamentos-de-ia$/)
  const chapters = page.getByRole("complementary", { name: "Presentation outline" }).getByRole("listitem")
  const starts = [1, 51, 95, 124, 152, 175]
  await expect(chapters).toHaveCount(starts.length)
  for (const [index, start] of starts.entries()) {
    const button = chapters.nth(index).getByRole("button")
    await button.click()
    await expect(button).toHaveAttribute("aria-current", "step")
    await expect(page.locator(".course-slide img")).toHaveAttribute("src", "/decks/fundamentos-de-ia/" + start + ".webp")
    await page.locator(".course-slide img").evaluate((img: HTMLImageElement) => img.decode())
    await expect(page.getByRole("link", { name: /Open PDF at page/ })).toHaveAttribute("href", pdf + "#page=" + start)
  }
  expect(fetched.some((url) => /gamma\.app|\.pptx|\.pdf/.test(url))).toBe(false)
  expect(fetched.filter((url) => /fundamentos-de-ia\/\d+\.webp/.test(url)).length).toBeLessThanOrEqual(18)
  const download = page.getByRole("link", { name: "Download PDF" })
  await expect(download).toHaveAttribute("download")
  await expect(download).toHaveAttribute("href", pdf)
  const response = await request.get(pdf, { headers: { Range: "bytes=0-7" } })
  expect(response.ok()).toBeTruthy()
  expect(response.headers()["content-type"]).toContain("application/pdf")
  expect((await response.body()).subarray(0, 5).toString()).toBe("%PDF-")
  await page.goBack()
  await expect(page).toHaveURL(/\/talks$/)
  expect(errors).toEqual([])
})

test("the outline searches diagrams and PowerPoint text, including accents, across language switches", async ({ page }) => {
  const errors = watchConsoleErrors(page)
  await page.goto(course + "#capitulo-5")
  const position = page.locator(".course-number input")
  await expect(position).toHaveValue("152")
  await page.getByRole("button", { name: "Slides", exact: true }).click()
  await expect(page.locator(".outline-list button")).toHaveCount(194)
  const search = page.getByRole("searchbox")
  await search.fill("sandwich")
  await page.getByRole("button", { name: /algoritmo del sándwich indica/ }).click()
  await expect(position).toHaveValue("6")
  await expect(page.locator(".course-slide img")).toHaveAttribute("alt", /tostar el pan/)
  await search.fill("Algoritmo")
  await page.getByRole("button", { name: /Qué es un Algoritmo/ }).click()
  await expect(position).toHaveValue("4")
  await page.getByRole("link", { name: "Español" }).click()
  await expect(page).toHaveURL(/\/panama\/talks\/fundamentos-de-ia#4$/)
  await expect(page.getByRole("textbox", { name: "Ir a la diapositiva" })).toHaveValue("4")
  await page.getByRole("button", { name: "Diapositiva siguiente" }).click()
  await page.reload()
  await expect(position).toHaveValue("5")
  expect(errors).toEqual([])
})

test("keyboard, number entry, zoom and full-screen presentation retain the current slide", async ({ page }) => {
  const errors = watchConsoleErrors(page)
  await page.goto(course + "#slide-2")
  const position = page.getByRole("textbox", { name: "Go to slide" })
  await expect(position).toHaveValue("2")
  await page.keyboard.press("Home")
  await expect(page.getByRole("button", { name: "Previous slide" })).toBeDisabled()
  await page.keyboard.press("End")
  await expect(page.getByRole("button", { name: "Next slide" })).toBeDisabled()
  await position.fill("999")
  await position.press("Enter")
  await expect(position).toHaveValue("194")
  await position.fill("125")
  await position.press("Enter")
  await expect(position).toHaveValue("125")
  await page.keyboard.press("z")
  await expect(page.locator(".course-slide")).toHaveAttribute("data-zoom", "true")
  expect(await page.locator(".course-slide").evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true)
  await page.getByRole("button", { name: "Present", exact: true }).click()
  const modal = page.getByRole("dialog")
  await expect(modal).toBeVisible()
  await page.keyboard.press("ArrowLeft")
  await expect(modal.locator("input")).toHaveValue("124")
  await page.keyboard.press("Escape")
  await expect(modal).toBeHidden()
  await expect(position).toHaveValue("124")
  expect(errors).toEqual([])
})

test("the PDF chapter directory remains available without JavaScript", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL })
  try {
    await page.goto("/panama" + course)
    const urls = await page.locator("main ol a").evaluateAll((links) => links.map((link) => link.getAttribute("href")))
    expect(urls).toEqual([1, 51, 95, 124, 152, 175].map((n) => pdf + "#page=" + n))
    await expect(page.getByRole("link", { name: "Descargar PDF" })).toHaveAttribute("href", pdf)
  } finally {
    await page.close()
  }
})
