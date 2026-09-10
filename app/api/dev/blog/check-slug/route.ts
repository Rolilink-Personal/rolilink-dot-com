import { NextRequest, NextResponse } from "next/server"
import { getAllSlugs } from "@/lib/blog"

export async function GET(request: NextRequest) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not available in production" }, { status: 403 })
  }

  if (request.headers.get("x-dev-token") !== process.env.BLOG_DEV_TOKEN) {
    return NextResponse.json({ error: "Invalid dev token" }, { status: 403 })
  }

  const slug = request.nextUrl.searchParams.get("slug")

  if (!slug) {
    return NextResponse.json({ error: "Missing slug parameter" }, { status: 400 })
  }

  const existingSlugs = getAllSlugs()
  const exists = existingSlugs.includes(slug)

  return NextResponse.json({ slug, exists })
}
