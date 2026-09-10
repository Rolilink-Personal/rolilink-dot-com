import { NextRequest, NextResponse } from "next/server"
import { compile } from "@mdx-js/mdx"
import matter from "gray-matter"
import remarkGfm from "remark-gfm"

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

    const { source } = (body ?? {}) as { source?: unknown }

    if (!source || typeof source !== "string") {
      return NextResponse.json({ error: "Missing source" }, { status: 400 })
    }

    const { data: frontmatter, content } = matter(source)

    const compiled = await compile(content, {
      outputFormat: "function-body",
      remarkPlugins: [remarkGfm],
    })

    return NextResponse.json({
      code: String(compiled),
      frontmatter,
    })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to compile MDX" },
      { status: 500 }
    )
  }
}
