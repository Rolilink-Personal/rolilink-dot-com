import { getAllPosts } from "@/lib/blog"
import { pageMetadata } from "@/lib/site"
import BlogListingClient from "@/app/blog/blog-listing-client"

export const metadata = pageMetadata({
  path: "/blog",
  lang: "es",
  title: "Artículos de Rolando Pérez | Software e IA desde Panamá",
  description: "Escribo sobre desarrollo de software, IA y la vida en la ciudad de Panamá.",
  image: "/images/blog/hello-world.webp",
})

export default function BlogPage() {
  return <BlogListingClient posts={getAllPosts("es")} />
}
