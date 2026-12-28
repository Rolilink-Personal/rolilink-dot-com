import type { MetadataRoute } from "next"
import { getAllPosts } from "@/lib/blog"
import { SITE_URL } from "@/lib/site"
import { talks } from "@/content/talks"

export default function sitemap(): MetadataRoute.Sitemap {
  const decks = talks.flatMap(({ deckUrl }) => (deckUrl?.startsWith("/") ? [deckUrl] : []))
  const pages = ["/", "/panama", "/blog", "/talks", ...decks, "/ai-music"]

  return [
    ...pages.map((path) => ({ url: SITE_URL + path })),
    ...getAllPosts().map((post) => ({ url: `${SITE_URL}/blog/${post.slug}` })),
  ]
}
