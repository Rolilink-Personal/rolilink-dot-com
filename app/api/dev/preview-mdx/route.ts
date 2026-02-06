import { NextRequest, NextResponse } from "next/server"
import { compile } from "@mdx-js/mdx"
import matter from "gray-matter"
import remarkGfm from "remark-gfm"

export async function POST(request: NextRequest) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not available in production" }, { status: 403 })
  }

  try {
    const { source } = await request.json()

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
