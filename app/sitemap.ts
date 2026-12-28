import type { MetadataRoute } from "next"
import { getAllPosts } from "@/lib/blog"
import { languageLinks } from "@/lib/language"
import { SITE_URL } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/", "/blog", "/talks", "/talks/fundamentos-de-ia", "/ai-music",
    ...getAllPosts().map(({ slug }) => "/blog/" + slug),
  ]
  const bilingual = pages.flatMap((path) => {
    const links = languageLinks(path)
    const languages = Object.fromEntries(Object.entries(links).map(([key, value]) => [key, SITE_URL + value]))
    return [languages.en, languages["es-PA"]].map((url) => ({ url, alternates: { languages } }))
  })
  return [...bilingual, { url: SITE_URL + "/talks/harness-engineering" }]
}
