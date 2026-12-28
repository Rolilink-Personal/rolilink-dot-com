import { pageMetadata } from "@/lib/site"
import TalksClient from "@/app/talks/talks-client"

export const metadata = pageMetadata({
  path: "/talks",
  title: "AI talks and slide decks in Spanish | Rolando Perez",
  description:
    "Watch Rolando Perez speak at Panama AIMUG and FLISOL Panamá, explore an interactive coding agent demo, or view his six-part course slide by slide.",
  image: "/images/meetup.webp",
})

export default function TalksPage() {
  return <TalksClient />
}
