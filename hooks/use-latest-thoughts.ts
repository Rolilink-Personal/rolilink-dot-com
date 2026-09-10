import { talks } from "@/content"
import { useMemo } from "react"
import type { BlogPostMeta } from "@/lib/blog"

export type ThoughtType = "post" | "video" | "deck"

export interface ThoughtItem {
  title: string
  excerpt: string
  date: string
  type: ThoughtType
  href: string
  external: boolean
}

export function useLatestThoughts(posts: BlogPostMeta[], limit: number = 4): ThoughtItem[] {
  return useMemo(() => {
    const articlePosts: ThoughtItem[] = posts.map((p) => ({
      title: p.title,
      excerpt: p.excerpt,
      date: p.date,
      type: "post",
      href: `/blog/${p.slug}`,
      external: false,
    }))

    const talkPosts: ThoughtItem[] = talks.flatMap((t) => {
      const arr: ThoughtItem[] = []
      if (t.videoUrl && t.deckUrl) {
        arr.push({
          title: t.title,
          excerpt: t.excerpt,
          date: t.date,
          type: "video",
          href: t.videoUrl,
          external: true,
        })
        arr.push({
          title: t.title,
          excerpt: t.excerpt,
          date: t.date,
          type: "deck",
          href: t.deckUrl!,
          external: true,
        })
      } else if (t.videoUrl) {
        arr.push({
          title: t.title,
          excerpt: t.excerpt,
          date: t.date,
          type: "video",
          href: t.videoUrl,
          external: true,
        })
      } else if (t.deckUrl) {
        arr.push({
          title: t.title,
          excerpt: t.excerpt,
          date: t.date,
          type: "deck",
          href: t.deckUrl,
          external: true,
        })
      }
      return arr
    })

    const items = [...articlePosts, ...talkPosts]
    items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    return items.slice(0, limit)
  }, [posts, limit])
}
