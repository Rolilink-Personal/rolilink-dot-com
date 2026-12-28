import { pageMetadata } from "@/lib/site"
import TalksClient from "@/app/talks/talks-client"

export const metadata = pageMetadata({
  path: "/talks",
  lang: "es",
  title: "Charlas y presentaciones sobre IA en Panamá | Rolando Pérez",
  description: "Mira mis charlas en Panama AIMUG y FLISOL, sigue paso a paso a un agente de programación o explora mi curso de inteligencia artificial.",
  image: "/images/meetup.webp",
})

export default function TalksPage() {
  return <TalksClient />
}
