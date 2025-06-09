import experiences from '@/content/experiences.json'
import songs from '@/content/songs.json'
import talks from '@/content/talks.json'
import posts from '@/content/posts.json'
// Import MDX files as raw strings so the helpers work in the browser
import buildingAiPoweredCodingTools from '@/content/posts/building-ai-powered-coding-tools.mdx?raw'

export type Experience = (typeof experiences)[number]
export type Song = (typeof songs)[number]
export type Talk = (typeof talks)[number]
export type Post = (typeof posts)[number]
export type PostWithContent = Post & { content: string }

export function getAllExperiences(): Experience[] {
  return experiences
}

export function getAllSongs(): Song[] {
  return songs
}

export function getAllTalks(): Talk[] {
  return talks
}

export function getAllPosts(): Post[] {
  return posts
}

export function getPostBySlug(slug: string): PostWithContent | undefined {
  const post = posts.find((p) => p.slug === slug)
  if (!post) return undefined
  const contents: Record<string, string> = {
    'building-ai-powered-coding-tools': buildingAiPoweredCodingTools,
  }
  const content = contents[slug] || ''
  return { ...post, content }
}

export function filterItems<T extends Record<string, any>>(
  items: T[],
  query: string,
  fields: string[],
  filterField?: string,
  filterValue?: string
): T[] {
  const q = query.toLowerCase()
  return items.filter((item) => {
    const matchesSearch = fields.some((field) =>
      String(item[field] ?? '').toLowerCase().includes(q)
    )
    const matchesFilter =
      !filterField || !filterValue || item[filterField] === filterValue
    return matchesSearch && matchesFilter
  })
}
