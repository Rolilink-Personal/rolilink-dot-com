import { getAllPosts } from "@/lib/blog"
import BlogListingClient from "./blog-listing-client"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Articles - Rolando Perez",
  description: "Notes on coding agents, AI engineering, verification, and local models.",
}

export default function BlogPage() {
  const posts = getAllPosts()
  return <BlogListingClient posts={posts} />
}
