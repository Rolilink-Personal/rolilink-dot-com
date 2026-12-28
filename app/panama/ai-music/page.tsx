import Catalog from "@/app/ai-music/catalog"
import { pageMetadata } from "@/lib/site"

export const metadata = pageMetadata({
  path: "/ai-music",
  lang: "es",
  title: "Música que hago con Suno | Rolando Pérez",
  description: "Escucha las canciones que hago con Suno y conoce las historias detrás de la letra y el sonido de cada una.",
  image: "/images/studio.webp",
})

export default function MusicPage() {
  return <Catalog lang="es" />
}
