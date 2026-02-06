import { NextRequest, NextResponse } from "next/server"
import fs from "fs"
import path from "path"
import matter from "gray-matter"

export async function POST(request: NextRequest) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not available in production" }, { status: 403 })
  }

  try {
    const { source, slug } = await request.json()

    if (!source || typeof source !== "string") {
      return NextResponse.json({ error: "Missing source" }, { status: 400 })
    }

    if (!slug || typeof slug !== "string") {
      return NextResponse.json({ error: "Missing slug" }, { status: 400 })
    }

    // Validate slug format (prevent path traversal)
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      return NextResponse.json(
        { error: "Invalid slug format. Use only lowercase letters, numbers, and hyphens." },
        { status: 400 }
      )
    }

    // Validate frontmatter
    const { data: frontmatter } = matter(source)
    const requiredFields = ["title", "excerpt", "date", "category"]
    const missing = requiredFields.filter((f) => !frontmatter[f])

    if (missing.length > 0) {
      return NextResponse.json(
        { error: `Missing required frontmatter fields: ${missing.join(", ")}` },
        { status: 400 }
      )
    }

    // Write file
    const blogDir = path.join(process.cwd(), "content", "blog")
    if (!fs.existsSync(blogDir)) {
      fs.mkdirSync(blogDir, { recursive: true })
    }

    const filePath = path.join(blogDir, `${slug}.mdx`)
    fs.writeFileSync(filePath, source, "utf-8")

    return NextResponse.json({ success: true, slug })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to save post" },
      { status: 500 }
    )
  }
}
