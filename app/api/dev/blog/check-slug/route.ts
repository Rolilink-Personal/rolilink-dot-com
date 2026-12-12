import { editorAllowed } from "@/lib/local-editor"
import { NextRequest, NextResponse } from "next/server"
import { getAllSlugs } from "@/lib/blog"

export async function GET(request: NextRequest) {
  if (!editorAllowed(request)) {
    return NextResponse.json({ error: "Local development only" }, { status: 403 })
  }

  const slug = request.nextUrl.searchParams.get("slug")

  if (!slug) {
    return NextResponse.json({ error: "Missing slug parameter" }, { status: 400 })
  }

  const existingSlugs = getAllSlugs()
  const exists = existingSlugs.includes(slug)

  return NextResponse.json({ slug, exists })
}
