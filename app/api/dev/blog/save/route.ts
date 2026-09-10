import { NextRequest, NextResponse } from "next/server"
import fs from "fs"
import path from "path"
import matter from "gray-matter"
import { VALID_SLUG, frontmatterSchema } from "@/lib/slug"

const MAX_BODY_BYTES = 1024 * 1024 // 1MB

export async function POST(request: NextRequest) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not available in production" }, { status: 403 })
  }

  if (request.headers.get("x-dev-token") !== process.env.BLOG_DEV_TOKEN) {
    return NextResponse.json({ error: "Invalid dev token" }, { status: 403 })
  }

  try {
    const raw = await request.text()

    if (Buffer.byteLength(raw, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json({ error: "Request body too large" }, { status: 413 })
    }

    let body: unknown
    try {
      body = JSON.parse(raw)
    } catch {
      return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 })
    }

    const { source, slug } = (body ?? {}) as { source?: unknown; slug?: unknown }

    if (!source || typeof source !== "string") {
      return NextResponse.json({ error: "Missing source" }, { status: 400 })
    }

    if (!slug || typeof slug !== "string") {
      return NextResponse.json({ error: "Missing slug" }, { status: 400 })
    }

    // Validate slug format (prevent path traversal)
    if (!VALID_SLUG.test(slug)) {
      return NextResponse.json(
        { error: "Invalid slug format. Use only lowercase letters, numbers, and hyphens." },
        { status: 400 }
      )
    }

    // Validate frontmatter
    const { data: frontmatter } = matter(source)
    const parsed = frontmatterSchema.safeParse(frontmatter)

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid frontmatter", issues: parsed.error.issues },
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
