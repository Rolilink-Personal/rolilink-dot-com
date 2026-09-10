import type { Page } from "@playwright/test"

/** Origin the orchestrator boots the app on (defaults to the prod `yarn start` port). */
export const BASE_URL = process.env.PLAYWRIGHT_BASE_URL ?? "http://localhost:3000"

/** True when the orchestrator booted `yarn dev` instead of `yarn start`. */
export const IS_DEV_MODE = process.env.E2E_MODE === "dev"

/** Shared secret the dev-mode /api/dev routes expect in the `x-dev-token` header. */
export const DEV_TOKEN = process.env.BLOG_DEV_TOKEN ?? ""

/**
 * Noise we never treat as an app defect:
 * - favicon 404s (browser-initiated requests / missing icon link)
 * - Vercel analytics + speed-insights script loading
 * - the "Download the React DevTools" advisory
 */
const IGNORED_CONSOLE_PATTERNS: RegExp[] = [
  /favicon/i,
  /vercel[/-]?analytics/i,
  /va\.vercel-scripts\.com/i,
  /speed[/-_]?insights/i,
  /_vercel\//i,
  /Download the React DevTools/i,
]

function isIgnored(text: string, locationUrl: string): boolean {
  const haystack = `${text} ${locationUrl}`
  return IGNORED_CONSOLE_PATTERNS.some((pattern) => pattern.test(haystack))
}

/**
 * Attach console/pageerror listeners BEFORE navigation and return a live array of
 * unfiltered console error strings (`page.on("console")` of type "error" plus
 * `page.on("pageerror")`). Assert on it at the end of the test:
 *   expect(errors).toEqual([])
 */
export function watchConsoleErrors(page: Page): string[] {
  const errors: string[] = []

  page.on("console", (msg) => {
    if (msg.type() !== "error") return
    const locationUrl = msg.location().url ?? ""
    if (isIgnored(msg.text(), locationUrl)) return
    errors.push(msg.text())
  })

  page.on("pageerror", (err) => {
    if (isIgnored(err.message, "")) return
    errors.push(err.message)
  })

  return errors
}
