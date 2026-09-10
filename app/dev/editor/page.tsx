import { redirect } from "next/navigation"
import { getAllPosts } from "@/lib/blog"
import { BlogListingClient } from "./blog-listing-client"

export default function DevEditorPage() {
  if (process.env.NODE_ENV !== "development") {
    redirect("/")
  }

  const posts = getAllPosts()

  return <BlogListingClient posts={posts} />
}
