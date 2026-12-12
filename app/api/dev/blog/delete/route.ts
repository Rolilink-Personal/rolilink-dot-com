import { editorAllowed } from "@/lib/local-editor"
import { NextRequest, NextResponse } from "next/server"
import fs from "fs"
import path from "path"
import { VALID_SLUG } from "@/lib/slug"

export async function POST(request: NextRequest) {
  if (!editorAllowed(request)) {
    return NextResponse.json({ error: "Local development only" }, { status: 403 })
  }

  try {
    const { slug } = await request.json()

    if (!slug || typeof slug !== "string") {
      return NextResponse.json({ error: "Missing slug" }, { status: 400 })
    }

    // Validate slug format (prevent path traversal)
    if (!VALID_SLUG.test(slug)) {
      return NextResponse.json({ error: "Invalid slug format." }, { status: 400 })
    }

    const filePath = path.join(process.cwd(), "content", "blog", `${slug}.mdx`)

    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ error: "Post not found" }, { status: 404 })
    }

    fs.unlinkSync(filePath)

    return NextResponse.json({ success: true, slug })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to delete post" },
      { status: 500 },
    )
  }
}
