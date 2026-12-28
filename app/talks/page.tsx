import { pageMetadata } from "@/lib/site"
import TalksClient from "./talks-client"

export const metadata = pageMetadata({
  path: "/talks",
  title: "AI talks and slide decks in Spanish | Rolando Perez",
  description:
    "Watch Rolando Perez speak at Panama AIMUG and FLISOL Panamá, explore an interactive coding agent demo, or download his six-part introduction to AI.",
  image: "/images/meetup.webp",
})

export default function TalksPage() {
  return <TalksClient />
}
