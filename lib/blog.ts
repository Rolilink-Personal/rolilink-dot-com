import fs from "fs"
import path from "path"
import matter from "gray-matter"
import type { Language } from "./language"
import { VALID_SLUG } from "./slug"

const BLOG_DIR = path.join(process.cwd(), "content", "blog")

export interface BlogPostFrontmatter {
  title: string
  excerpt: string
  date: string
  category: string
  image?: string
  featured?: boolean
  tags?: string[]
  draft?: boolean
}

export interface BlogPostMeta extends BlogPostFrontmatter {
  slug: string
  readTime: string
}

export interface BlogPost extends BlogPostMeta {
  content: string
}

function normalize(data: Record<string, unknown>) {
  const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : data.date
  return { ...data, date } as BlogPostFrontmatter
}

function calculateReadTime(content: string, lang: Language): string {
  const wordsPerMinute = 200
  const words = content.trim().split(/\s+/).length
  const minutes = Math.ceil(words / wordsPerMinute)
  return lang === "es" ? `${minutes} min de lectura` : `${minutes} min read`
}

export function getAllPosts(lang: Language = "en"): BlogPostMeta[] {
  return getAllSlugs()
    .flatMap((slug) => {
      const post = getPostBySlug(slug, lang)
      if (!post) return []
      const { content: _, ...metadata } = post
      return [metadata]
    })
    .sort((a, b) => b.date.localeCompare(a.date))
}

export function getPostBySlug(slug: string, lang: Language = "en"): BlogPost | null {
  if (!VALID_SLUG.test(slug)) return null
  const file = path.join(BLOG_DIR, slug + ".mdx")
  if (!fs.existsSync(file)) return null

  const original = matter(fs.readFileSync(file, "utf-8"))
  const metadata = normalize(original.data)
  if (process.env.NODE_ENV !== "development" && metadata.draft) return null

  // Translations share the original date, cover, category and publication state.
  const translated = path.join(BLOG_DIR, lang, slug + ".mdx")
  const source = lang !== "en" && fs.existsSync(translated)
    ? matter(fs.readFileSync(translated, "utf-8"))
    : original
  return {
    ...metadata,
    title: source.data.title ?? metadata.title,
    excerpt: source.data.excerpt ?? metadata.excerpt,
    content: source.content,
    slug,
    readTime: calculateReadTime(source.content, lang),
  }
}

export function getAllSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) {
    return []
  }

  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""))
}
