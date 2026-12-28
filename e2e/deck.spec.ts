import { expect, test, type Page } from "@playwright/test"
import { watchConsoleErrors } from "./helpers"

const deck = "/talks/harness-engineering"

async function openWithClock(page: Page, slide: number) {
  await page.clock.install({ time: new Date("2026-01-01T12:00:00Z") })
  await page.clock.pauseAt(new Date("2026-01-01T12:01:00Z"))
  await page.goto(deck + "#" + slide)
  await expect(page.locator("#counter")).toHaveText(slide + " / 33")
}

test("each animated scene starts over on return and stops changing off screen", async ({ page }) => {
  const errors = watchConsoleErrors(page)
  const origins = new Set<string>()
  page.on("request", (req) => origins.add(new URL(req.url()).origin))
  await openWithClock(page, 19)
  await expect(page.getByRole("heading", { name: "Las tools básicas." })).toBeVisible()
  const jump = page.getByRole("combobox", { name: "Ir a la diapositiva" })
  await expect(jump.locator("option")).toHaveCount(33)
  const slide = page.locator("#stage .slide")
  const state = () => slide.evaluate((node) => node.innerHTML)
  for (const n of [2, 6, 7, 8, 9, 11, 13, 14, 15, 20, 21, 22, 23, 24, 33]) {
    await test.step("slide " + n, async () => {
      await jump.selectOption({ index: n - 1 })
      const initial = await state()
      await page.clock.runFor(3200)
      const during = await state()
      expect(during).not.toBe(initial)
      const oldSlide = await slide.elementHandle()
      await page.keyboard.press("ArrowLeft")
      await page.keyboard.press("ArrowRight")
      expect(await state()).toBe(initial)
      await page.clock.runFor(3200)
      expect(await state()).toBe(during)
      expect(await oldSlide?.evaluate((node) => node.innerHTML)).toBe(during)
      await oldSlide?.dispose()
    })
  }
  await page.clock.runFor(2000)
  await expect(page.locator("#gracias-typer .t-text")).toHaveText("Gracias.")
  await expect(page.getByRole("button", { name: "Siguiente" })).toBeDisabled()
  expect([...origins]).toEqual([new URL(page.url()).origin])
  expect(errors).toEqual([])
})

test("rapid navigation cannot interleave two copies of the code sample", async ({ page }) => {
  const errors = watchConsoleErrors(page)
  await openWithClock(page, 2)
  for (const delay of [3400, 500, 2600]) {
    await page.clock.runFor(delay)
    await page.keyboard.press("ArrowRight")
    await page.keyboard.press("ArrowLeft")
    await expect(page.locator("#agent-editor")).toHaveAttribute("opacity", "0")
    await expect(page.locator("#agent-code")).toHaveText("")
  }
  await page.clock.runFor(3400)
  await expect(page.locator("#line-1")).toHaveText("function Agent() {")
  await expect(page.locator("#line-2")).toContainText("const")
  await expect(page.locator("#line-3")).toHaveText("")
  await page.keyboard.press("p")
  const paused = await page.locator("#agent-code").textContent()
  await page.clock.runFor(5000)
  expect(await page.locator("#agent-code").textContent()).toBe(paused)
  await page.keyboard.press("p")
  await page.clock.runFor(4500)
  await expect(page.locator("#line-7")).toHaveText("}")
  await page.keyboard.press("r")
  await expect(page.locator("#agent-code")).toHaveText("")
  await page.clock.runFor(3400)
  expect(await page.locator("#agent-code").textContent()).toBe(paused)
  // Allow the automatic loop to roll over, then catch the next first line.
  await page.clock.runFor(6900)
  await expect(page.locator("#agent-code")).toHaveText("")
  await page.clock.runFor(2500)
  await expect(page.locator("#line-1")).toHaveText("function Agent() {")
  await expect(page.locator("#line-3")).toHaveText("")
  expect(errors).toEqual([])
})

test("returning from browser history restarts an active animation but honors pause", async ({ page }) => {
  await openWithClock(page, 2)
  const code = page.locator("#agent-code")
  const restore = () =>
    page.evaluate(() => {
      window.dispatchEvent(new PageTransitionEvent("pagehide", { persisted: true }))
      window.dispatchEvent(new PageTransitionEvent("pageshow", { persisted: true }))
    })
  await page.clock.runFor(3400)
  const partial = await code.textContent()
  expect(partial).toContain("function Agent()")
  await restore()
  await expect(code).toHaveText("")
  await page.clock.runFor(3400)
  expect(await code.textContent()).toBe(partial)
  await page.keyboard.press("p")
  await restore()
  await page.clock.runFor(3000)
  expect(await code.textContent()).toBe(partial)
})

test("readers without JavaScript can still read all 33 summaries", async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false })
  try {
    await page.goto(deck)
    await expect(page.locator("#stage .summary:visible")).toHaveCount(33)
    await expect(page.getByRole("link", { name: "Volver a las charlas" })).toBeVisible()
  } finally {
    await page.close()
  }
})

test("reduced motion keeps examples readable and the orbit paused until playback", async ({ page }) => {
  const errors = watchConsoleErrors(page)
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto(deck + "#5")
  const orbit = page.locator("#stage svg").first()
  const frozen = () => orbit.evaluate((el) => (el as SVGSVGElement).animationsPaused())
  await expect.poll(frozen).toBe(true)
  await page.getByRole("button", { name: "Reproducir animación" }).click()
  await expect.poll(frozen).toBe(false)
  await page.keyboard.press("ArrowRight")
  await page.keyboard.press("ArrowLeft")
  await expect.poll(frozen).toBe(true)
  await page.getByRole("combobox").selectOption({ index: 23 })
  await expect(page.locator("#end-loop-label")).toHaveText("done = true")
  await page.keyboard.press("Tab")
  await page.keyboard.press("Home")
  await expect(page.locator("#counter")).toHaveText("1 / 33")
  await page.keyboard.press("End")
  await expect(page.locator("#gracias-typer .t-text")).toHaveText("Gracias.")
  await page.getByRole("link", { name: "Volver a las charlas" }).click()
  await expect(page).toHaveURL(/\/talks$/)
  expect(errors).toEqual([])
})
