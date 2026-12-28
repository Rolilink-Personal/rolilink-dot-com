import Link from "next/link"
import { ArrowRight, Mail, Presentation } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { pageMetadata } from "@/lib/site"

export const metadata = pageMetadata({
  path: "/panama",
  title: "Desarrollo de software con IA en Panamá | Rolando Pérez",
  description:
    "Trabajo con equipos en Panamá para incorporar agentes de programación y crear productos con inteligencia artificial. Mira mis ejemplos, charlas y curso en español.",
  image: "/images/skyline.webp",
  locale: "es_PA",
})

export default function PanamaPage() {
  return (
    <>
      <Header />
      <main lang="es">
        <div className="interlude">
          <div className="wrap grid items-center gap-9 py-12 lg:grid-cols-2 lg:gap-16 lg:py-20">
            <div>
              <h1 className="text-[clamp(2.35rem,4.45vw,4.6rem)] font-bold tracking-[-0.05em] leading-[1.08] text-balance">
                Desarrollo de software con IA en Panamá
              </h1>
              <p className="lead">
                Soy Rolando Pérez, ingeniero de software en la ciudad de Panamá. Llevo más de 12 años
                desarrollando software. Puedo ayudar a tu equipo a programar con agentes de IA y a crear
                productos como un asistente que responde preguntas con base en las políticas de tu empresa.
              </p>
              <a href="mailto:me@rolilink.com?subject=Proyecto%20de%20IA%20en%20Panam%C3%A1" className="action primary mt-7">
                <Mail /> Cuéntame de tu proyecto
              </a>
            </div>
            <img className="w-full rounded-2xl" src="/images/skyline.webp" alt="Rolando en su escritorio con vista a la bahía de Panamá" width={1920} height={1080} />
          </div>
        </div>
        <div className="wrap grid gap-12 py-14 md:grid-cols-2 md:gap-16 lg:py-20">
          <section>
            <h2 className="text-3xl font-bold tracking-tight">Programar con agentes</h2>
            <p className="lead">
              Podemos empezar con un error que tu equipo ya conoce. Reproducimos el fallo, escribimos una
              prueba y le damos al agente el contexto que necesita para proponer un cambio. Después revisamos
              juntos el código y comprobamos que la prueba pase.
            </p>
            <a href="/talks/harness-engineering#20" className="text-link mt-6">
              <Presentation /> Sigue la corrección de un error
            </a>
          </section>
          <section>
            <h2 className="text-3xl font-bold tracking-tight">Crear productos con IA</h2>
            <p className="lead">
              Si quieres que un asistente responda preguntas sobre devoluciones, empecemos por las que
              recibe tu equipo de soporte. Probamos un prototipo con tus políticas y revisamos cuándo acierta,
              cuándo inventa un dato y cuándo debería pasarle la consulta a una persona.
            </p>
            <Link href="/talks/fundamentos-de-ia#capitulo-5" className="text-link mt-6">
              Ver el ejemplo de la devolución <ArrowRight />
            </Link>
          </section>
        </div>
        <div className="interlude">
          <div className="wrap flex flex-wrap items-center justify-between gap-5 py-10">
            <h2 className="text-2xl font-bold tracking-tight">Charlas en Panamá y material en español</h2>
            <Link href="/talks" className="text-link">
              Ver charlas y diapositivas <ArrowRight />
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
