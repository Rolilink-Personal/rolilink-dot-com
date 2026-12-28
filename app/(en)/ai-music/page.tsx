import Catalog from "@/app/ai-music/catalog"
import { pageMetadata } from "@/lib/site"

export const metadata = pageMetadata({
  path: "/ai-music",
  title: "Music made with Suno | Rolando Perez",
  description: "Listen to the songs I make with Suno and read the stories behind the lyrics and sounds.",
  image: "/images/studio.webp",
})

export default function MusicPage() {
  return <Catalog lang="en" />
}
