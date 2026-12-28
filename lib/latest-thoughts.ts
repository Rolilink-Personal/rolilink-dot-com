import { talksFor } from "@/content/talks"
import { localPath, type Language } from "./language"
import type { BlogPostMeta } from "@/lib/blog"

export interface ThoughtItem {
  title: string
  excerpt: string
  date: string
  type: "post" | "video" | "deck"
  href: string
  slides?: string
  deckLabel?: string
  image?: string
}

export function latestThoughts(posts: BlogPostMeta[], lang: Language): ThoughtItem[] {
  const items: ThoughtItem[] = posts.map((post) => ({
    ...post,
    type: "post",
    href: localPath(`/blog/${post.slug}`, lang),
  }))
  for (const talk of talksFor(lang)) {
    if (!talk.date) continue
    const href = talk.videoUrl || talk.deckUrl
    if (href)
      items.push({
        ...talk,
        date: talk.date,
        image: talk.thumbnail,
        type: talk.videoUrl ? "video" : "deck",
        href,
        slides: talk.videoUrl ? talk.deckUrl : undefined,
      })
  }
  return items.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3)
}
