import { NextRequest, NextResponse } from "next/server"
import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { VALID_SLUG } from "@/lib/slug"

const BLOG_DIR = path.join(process.cwd(), "content", "blog")

export async function POST(request: NextRequest) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not available in production" }, { status: 403 })
  }

  if (request.headers.get("x-dev-token") !== process.env.BLOG_DEV_TOKEN) {
    return NextResponse.json({ error: "Invalid dev token" }, { status: 403 })
  }

  try {
    const { slug } = await request.json()

    if (!slug || typeof slug !== "string") {
      return NextResponse.json({ error: "Missing slug" }, { status: 400 })
    }

    if (!VALID_SLUG.test(slug)) {
      return NextResponse.json({ error: "Invalid slug format" }, { status: 400 })
    }

    const filePath = path.join(BLOG_DIR, `${slug}.mdx`)
    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 })
    }

    // Parse target post
    const fileContent = fs.readFileSync(filePath, "utf-8")
    const { data, content } = matter(fileContent)
    const newFeatured = !data.featured

    // Update target post
    data.featured = newFeatured
    fs.writeFileSync(filePath, matter.stringify(content, data), "utf-8")

    // If setting to featured, unfeature all other posts
    let unfeaturedSlug: string | null = null
    if (newFeatured) {
      const files = fs.readdirSync(BLOG_DIR).filter((f) => f.endsWith(".mdx"))
      for (const file of files) {
        const otherSlug = file.replace(/\.mdx$/, "")
        if (otherSlug === slug) continue

        const otherPath = path.join(BLOG_DIR, file)
        const otherContent = fs.readFileSync(otherPath, "utf-8")
        const other = matter(otherContent)

        if (other.data.featured) {
          other.data.featured = false
          fs.writeFileSync(otherPath, matter.stringify(other.content, other.data), "utf-8")
          unfeaturedSlug = otherSlug
        }
      }
    }

    return NextResponse.json({
      success: true,
      slug,
      featured: newFeatured,
      unfeaturedSlug,
    })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to toggle featured" },
      { status: 500 }
    )
  }
}
