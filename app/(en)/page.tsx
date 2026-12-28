import HomePage from "@/app/home-page"
import { pageMetadata } from "@/lib/site"

export const metadata = pageMetadata({
  path: "/",
  title: "Rolando Perez | Senior Software Engineer for U.S. Teams",
  description:
    "I’ve worked remotely with U.S. teams for more than a decade. I build web apps and AI features on contract using React, TypeScript and Node.",
  image: "/images/blog/hello-world.webp",
})

export default function Page() {
  return <HomePage lang="en" />
}
