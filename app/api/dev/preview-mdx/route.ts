import { editorAllowed } from "@/lib/local-editor"
import { NextRequest, NextResponse } from "next/server"
import { compilePost } from "@/lib/compile-post"
import matter from "gray-matter"

const MAX_BODY_BYTES = 1024 * 1024 // 1MB

export async function POST(request: NextRequest) {
  if (!editorAllowed(request)) {
    return NextResponse.json({ error: "Local development only" }, { status: 403 })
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

    const compiled = await compilePost(content)
    return NextResponse.json({ ...compiled, frontmatter })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to compile MDX" },
      { status: 400 },
    )
  }
}
