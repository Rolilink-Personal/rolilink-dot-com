import { notFound } from "next/navigation"
import { requireLocalEditor } from "@/lib/local-editor"
import { getPostBySlug } from "@/lib/blog"
import { MdxEditor } from "../components/mdx-editor"

export default async function EditPage({ params }: { params: Promise<{ slug: string }> }) {
  await requireLocalEditor()
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()
  return <MdxEditor key={slug} initial={post} />
}
