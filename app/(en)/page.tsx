import HomePage from "@/app/home-page"
import { pageMetadata } from "@/lib/site"

export const metadata = pageMetadata({
  path: "/",
  title: "Rolando Perez | Senior Software Engineer for U.S. Teams",
  description:
    "I build React and Node.js features on contract with U.S. teams. I plan the work, review code from AI agents and build tests that catch mistakes early.",
  image: "/images/blog/hello-world.webp",
})

export default function Page() {
  return <HomePage lang="en" />
}
