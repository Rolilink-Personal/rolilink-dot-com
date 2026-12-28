import { getAllPosts } from "@/lib/blog"
import { pageMetadata } from "@/lib/site"
import BlogListingClient from "@/app/blog/blog-listing-client"

export const metadata = pageMetadata({
  path: "/blog",
  title: "Articles by Rolando Perez | Software engineering in Panama",
  description:
    "A personal blog from Panama City. I'm Rolando Perez, a software engineer who writes about building web apps and working with AI.",
  image: "/images/blog/hello-world.webp",
})

export default function BlogPage() {
  return <BlogListingClient posts={getAllPosts()} />
}
