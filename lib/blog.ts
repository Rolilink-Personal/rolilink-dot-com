import fs from "fs"
import path from "path"
import matter from "gray-matter"

const BLOG_DIR = path.join(process.cwd(), "content", "blog")
const VALID_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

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

function calculateReadTime(content: string): string {
  const wordsPerMinute = 200
  const words = content.trim().split(/\s+/).length
  const minutes = Math.ceil(words / wordsPerMinute)
  return `${minutes} min read`
}

export function getAllPosts(): BlogPostMeta[] {
  if (!fs.existsSync(BLOG_DIR)) {
    return []
  }

  const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".mdx"))

  const posts = files.map((filename) => {
    const slug = filename.replace(/\.mdx$/, "")
    const filePath = path.join(BLOG_DIR, filename)
    const fileContent = fs.readFileSync(filePath, "utf-8")
    const { data, content } = matter(fileContent)
    const frontmatter = data as BlogPostFrontmatter

    return {
      ...frontmatter,
      slug,
      readTime: calculateReadTime(content),
    }
  })

  const isDev = process.env.NODE_ENV === "development"

  return posts
    .filter((post) => isDev || !post.draft)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getPostBySlug(slug: string): BlogPost | null {
  if (!VALID_SLUG.test(slug)) {
    return null
  }

  const filePath = path.join(BLOG_DIR, `${slug}.mdx`)

  if (!fs.existsSync(filePath)) {
    return null
  }

  const fileContent = fs.readFileSync(filePath, "utf-8")
  const { data, content } = matter(fileContent)
  const frontmatter = data as BlogPostFrontmatter

  const isDev = process.env.NODE_ENV === "development"
  if (!isDev && frontmatter.draft) {
    return null
  }

  return {
    ...frontmatter,
    slug,
    readTime: calculateReadTime(content),
    content,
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

export function getRawPostSource(slug: string): string | null {
  if (!VALID_SLUG.test(slug)) {
    return null
  }

  const filePath = path.join(BLOG_DIR, `${slug}.mdx`)

  if (!fs.existsSync(filePath)) {
    return null
  }

  return fs.readFileSync(filePath, "utf-8")
}
