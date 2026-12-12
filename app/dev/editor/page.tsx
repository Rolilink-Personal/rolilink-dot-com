import { requireLocalEditor } from "@/lib/local-editor"
import { getAllPosts } from "@/lib/blog"
import { BlogListingClient } from "./blog-listing-client"

export default async function DevEditorPage() {
  await requireLocalEditor()
  const posts = getAllPosts()

  return <BlogListingClient posts={posts} />
}
