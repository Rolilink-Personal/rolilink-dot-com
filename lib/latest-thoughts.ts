import { talks } from "@/content"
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

export function latestThoughts(posts: BlogPostMeta[]): ThoughtItem[] {
  const items: ThoughtItem[] = posts.map((post) => ({
    ...post,
    type: "post",
    href: `/blog/${post.slug}`,
  }))
  for (const talk of talks) {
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
