import { ArrowLeft, Download, FileText } from "lucide-react"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { Header } from "@/components/header"
import { pageMetadata } from "@/lib/site"

export const metadata = pageMetadata({
  path: "/talks/fundamentos-de-ia",
  title: "Fundamentos de inteligencia artificial | Rolando Pérez",
  description:
    "Curso en español de seis capítulos sobre modelos de lenguaje, entrenamiento, prompts, Langflow y agentes con RAG. Descarga las 194 diapositivas en PDF.",
  image: "/images/talks/fundamentos/module-2.webp",
  locale: "es_PA",
})

const pdf = "/decks/fundamentos-de-ia.pdf"

const chapters = [
  {
    page: 1,
    title: "Introducción a la IA",
    description:
      "Convertimos la receta de un sándwich en un algoritmo de cinco pasos. Después vemos cómo aprende una máquina a partir de ejemplos y por qué puede repetir los sesgos de esos datos.",
    alt: "La receta ilustrada muestra cómo tostar el pan, untarlo, poner el relleno, cerrar el sándwich y cortarlo.",
  },
  {
    page: 51,
    title: "Dentro de un modelo de lenguaje",
    description:
      "¿Qué cambia entre «Solo el gato comió» y «El gato comió solo»? Vemos cómo el modelo divide la frase en tokens y usa la posición y la atención para predecir qué sigue.",
    alt: "Tras «El gato», la red asigna un 60 % de probabilidad a «maúlla», un 25 % a «duerme» y un 15 % a «come».",
  },
  {
    page: 95,
    title: "Cómo se entrena un modelo",
    description:
      "Para completar «El gato está en la…», la red propone «cama» o «casa». Medimos el error, ajustamos los pesos y probamos con frases que la red nunca ha visto.",
    alt: "Durante la inferencia los pesos de la red quedan fijos. Durante el entrenamiento se ajustan según el error de predicción.",
  },
  {
    page: 124,
    title: "Ingeniería de prompts",
    description:
      "Empezamos con «Evalúa este currículum». Añadimos criterios, ejemplos y un formato de respuesta para comparar qué información destaca el modelo en cada caso.",
    alt: "Un prompt anotado distingue la identidad, las instrucciones, los ejemplos y el contexto.",
  },
  {
    page: 152,
    title: "Prompts encadenados y Langflow",
    description:
      "Un pedido llegó tarde y el producto parece usado. Encadenamos tres prompts para identificar el problema, consultar la política de devoluciones y redactar una respuesta al cliente.",
    alt: "El resultado de cada paso alimenta el siguiente hasta que el cliente recibe una propuesta de reemplazo o reembolso.",
  },
  {
    page: 175,
    title: "Agentes, herramientas y RAG",
    description:
      "Un agente busca en la web el salario promedio de un desarrollador en Panamá. En otro ejemplo, usa RAG para recuperar fragmentos de una guía y explicar cómo pedir un reembolso en una app.",
    alt: "El agente recibe una pregunta, elige una herramienta y usa el resultado para responder al usuario.",
  },
]

export default function FundamentosDeIA() {
  return (
    <>
      <Header />
      <main lang="es" className="wrap max-w-6xl pt-8 pb-20 md:pt-12">
        <Link href="/talks" className="text-link min-h-10 underline-offset-4 hover:underline">
          <ArrowLeft aria-hidden /> Volver a las charlas
        </Link>
        <h1 className="mt-5 text-[clamp(2.15rem,5vw,4rem)] leading-[1.08] font-[760] tracking-[-0.055em]">
          Fundamentos de inteligencia artificial
        </h1>
        <p className="muted mt-5 max-w-[65ch] text-lg leading-relaxed text-pretty md:text-xl">
          En seis capítulos te muestro cómo aprende un modelo de lenguaje, cómo darle instrucciones y
          cuándo conviene que consulte otras fuentes.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1">
          <a className="text-link min-h-11 underline-offset-4 hover:underline" href={pdf}>
            <FileText aria-hidden /> Ver PDF completo
          </a>
          <a className="text-link min-h-11 underline-offset-4 hover:underline" href={pdf} download>
            <Download aria-hidden /> Descargar PDF
          </a>
          <span className="muted text-sm">194 páginas (29,3 MiB)</span>
        </div>
        <ol className="mt-9 grid gap-x-10 gap-y-12 md:grid-cols-2" aria-label="Capítulos del curso">
          {chapters.map(({ page, title, description, alt }, index) => (
            <li key={page}>
              <a
                href={`${pdf}#page=${page}`}
                className="group flex h-full flex-col items-start rounded-xl"
                aria-labelledby={`capitulo-${index + 1} pagina-${page}`}
              >
                <img
                  src={`/images/talks/fundamentos/module-${index + 1}.webp`}
                  width={1200}
                  height={675}
                  alt={alt}
                  loading={index < 2 ? "eager" : "lazy"}
                  className="h-auto w-full rounded-xl"
                />
                <h2 id={`capitulo-${index + 1}`} className="mt-5 text-2xl font-bold lg:text-3xl">
                  {index + 1}. {title}
                </h2>
                <p className="muted mt-3 mb-4 leading-relaxed text-pretty">{description}</p>
                <span id={`pagina-${page}`} className="text-link mt-auto underline-offset-4 group-hover:underline">
                  Abrir el PDF en la página {page}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </main>
      <Footer />
    </>
  )
}
