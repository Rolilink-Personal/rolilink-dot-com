import { getAllPosts } from "@/lib/blog"
import HomeClient from "./home-client"

export default function LandingPage() {
  const posts = getAllPosts()
  return <HomeClient posts={posts} />
}
