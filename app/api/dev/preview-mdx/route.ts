import { NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not available in production" }, { status: 403 })
  }

  try {
    const { source } = await request.json()

    if (!source || typeof source !== "string") {
      return NextResponse.json({ error: "Missing source" }, { status: 400 })
    }

    // We return the raw source - the client will render it using MDXRemote
    // Parse frontmatter on the server side for metadata display
    const matter = (await import("gray-matter")).default
    const { data: frontmatter, content } = matter(source)

    return NextResponse.json({
      content,
      frontmatter,
    })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to process MDX" },
      { status: 500 }
    )
  }
}
