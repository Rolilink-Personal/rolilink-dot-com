import { existsSync } from "node:fs"
import { join } from "node:path"
import { songs } from "@/content/songs"
import Music from "./music-client"
import { pageMetadata } from "@/lib/site"

export const metadata = pageMetadata({
  path: "/ai-music",
  title: "Music made with Suno | Rolando Perez",
  description: "Listen to the songs I make with Suno and read the stories behind the lyrics and sounds.",
  image: "/images/studio.webp",
})

export default function MusicPage() {
  // Discover local copies at build time. New songs keep their Suno player
  // until a downloadable version is available.
  const tracks = songs.map((song) => ({
    ...song,
    category: song.genre,
    excerpt: song.description,
    local: existsSync(join(process.cwd(), "public", "music", song.sunoId + ".mp3")),
  }))
  return <Music tracks={tracks} />
}
