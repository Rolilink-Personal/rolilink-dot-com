import { redirect, notFound } from "next/navigation"
import { getRawPostSource } from "@/lib/blog"
import { EditPostClient } from "./edit-post-client"

interface EditPostPageProps {
  params: Promise<{ slug: string }>
}

export default async function EditPostPage({ params }: EditPostPageProps) {
  if (process.env.NODE_ENV !== "development") {
    redirect("/")
  }

  const { slug } = await params
  const source = getRawPostSource(slug)

  if (!source) {
    notFound()
  }

  return <EditPostClient initialSource={source} slug={slug} />
}
