import HomePage from "@/app/home-page"
import { pageMetadata } from "@/lib/site"

export const metadata = pageMetadata({
  path: "/",
  lang: "es",
  title: "Rolando Pérez | Ingeniería de software e IA en Panamá",
  description:
    "Soy ingeniero de software en Panamá. Comparto cómo uso agentes de programación, reviso sus cambios y desarrollo productos con IA. Mira mis charlas y mi curso.",
  image: "/images/blog/hello-world.webp",
})

export default function Page() {
  return <HomePage lang="es" />
}
