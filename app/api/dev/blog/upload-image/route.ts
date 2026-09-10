import { NextRequest, NextResponse } from "next/server"
import fs from "fs"
import path from "path"
import crypto from "crypto"
import sharp from "sharp"

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"]
const MAX_SIZE = 10 * 1024 * 1024 // 10MB
const MAX_WIDTH = 1400

export async function POST(request: NextRequest) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not available in production" }, { status: 403 })
  }

  if (request.headers.get("x-dev-token") !== process.env.BLOG_DEV_TOKEN) {
    return NextResponse.json({ error: "Invalid dev token" }, { status: 403 })
  }

  try {
    const formData = await request.formData()
    const file = formData.get("image") as File | null

    if (!file) {
      return NextResponse.json({ error: "No image file provided" }, { status: 400 })
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { error: `Invalid file type. Allowed: ${ALLOWED_TYPES.join(", ")}` },
        { status: 400 }
      )
    }

    if (file.size > MAX_SIZE) {
      return NextResponse.json(
        { error: "File too large. Maximum size is 10MB." },
        { status: 400 }
      )
    }

    const buffer = Buffer.from(await file.arrayBuffer())
    const originalSize = buffer.length

    // Generate filename: slugified original name + 8-char hash
    const baseName = file.name
      .replace(/\.[^.]+$/, "") // remove extension
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")

    const hash = crypto.createHash("md5").update(buffer).digest("hex").slice(0, 8)
    const filename = `${baseName}-${hash}.webp`

    // Optimize with sharp
    const optimized = await sharp(buffer)
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer()

    const optimizedSize = optimized.length

    // Save to /public/images/blog/
    const outputDir = path.join(process.cwd(), "public", "images", "blog")
    if (!fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true })
    }

    const outputPath = path.join(outputDir, filename)
    fs.writeFileSync(outputPath, optimized)

    return NextResponse.json({
      path: `/images/blog/${filename}`,
      originalSize,
      optimizedSize,
    })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to upload image" },
      { status: 500 }
    )
  }
}
