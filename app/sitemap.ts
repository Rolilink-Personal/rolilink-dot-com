import type { MetadataRoute } from "next"

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://rolilink.com"

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Dynamic import so the sitemap stays fresh on revalidation at build time.
  const { getAllPosts } = await import("@/lib/blog")

  const staticRoutes: MetadataRoute.Sitemap = ["/", "/blog", "/talks", "/ai-music"].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.8,
  }))

  const postRoutes: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "yearly",
    priority: 0.6,
  }))

  return [...staticRoutes, ...postRoutes]
}
