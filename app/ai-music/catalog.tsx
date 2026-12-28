import { existsSync } from "node:fs"
import { join } from "node:path"
import { songs } from "@/content/songs"
import Music from "@/app/ai-music/music-client"
import type { Language } from "@/lib/language"
import { songDescriptionsEs } from "@/content/song-descriptions.es"

export default function Catalog({ lang }: { lang: Language }) {
  // Discover local copies at build time. New songs keep their Suno player
  // until a downloadable version is available.
  const tracks = songs.map((song) => {
    const description = lang === "es" ? songDescriptionsEs[song.sunoId] ?? song.description : song.description
    return {
      ...song,
      description,
      category: song.genre,
      excerpt: description,
      local: existsSync(join(process.cwd(), "public", "music", song.sunoId + ".mp3")),
    }
  })
  return <Music tracks={tracks} />
}
