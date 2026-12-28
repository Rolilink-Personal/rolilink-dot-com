import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { SITE_URL } from "@/lib/site"

export const dynamic = "force-static"

// A standalone document keeps the presentation independent of the site's
// layout and JavaScript. All diagrams, fonts and controls ship with the deck.
export async function GET() {
  const directory = join(process.cwd(), "app/talks/harness-engineering")
  const [player, slides] = await Promise.all(
    ["player.html", "slides.html"].map((file) => readFile(join(directory, file), "utf8")),
  )
  const html = player.replaceAll("{{origin}}", SITE_URL).replace("{{slides}}", () => slides)
  return new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } })
}
