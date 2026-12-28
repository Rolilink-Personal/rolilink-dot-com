import slides from "@/content/course-slides.json"
import { diagramDescriptions } from "@/content/course-diagrams"
import { searchText } from "@/lib/language"

export const pdf = "/decks/fundamentos-de-ia.pdf"
export const folder = "/decks/fundamentos-de-ia"

export const chapters = [
  {
    page: 1,
    title: "Introducción a la IA",
    description:
      "Convertimos la receta de un sándwich en un algoritmo de cinco pasos. Después vemos cómo aprende una máquina a partir de ejemplos y por qué puede repetir los sesgos de esos datos.",
  },
  {
    page: 51,
    title: "Dentro de un modelo de lenguaje",
    description:
      "¿Qué cambia entre «Solo el gato comió» y «El gato comió solo»? Vemos cómo el modelo divide la frase en tokens y usa la posición y la atención para predecir qué sigue.",
  },
  {
    page: 95,
    title: "Cómo se entrena un modelo",
    description:
      "Para completar «El gato está en la…», la red propone «cama» o «casa». Medimos el error, ajustamos los pesos y probamos con frases que la red nunca ha visto.",
  },
  {
    page: 124,
    title: "Ingeniería de prompts",
    description:
      "Empezamos con «Evalúa este currículum». Añadimos criterios, ejemplos y un formato de respuesta para comparar qué información destaca el modelo en cada caso.",
  },
  {
    page: 152,
    title: "Prompts encadenados y Langflow",
    description:
      "Un pedido llegó tarde y el producto parece usado. Encadenamos tres prompts para identificar el problema, consultar la política de devoluciones y redactar una respuesta al cliente.",
  },
  {
    page: 175,
    title: "Agentes, herramientas y RAG",
    description:
      "Un agente busca en la web el salario promedio de un desarrollador en Panamá. En otro ejemplo, usa RAG para recuperar fragmentos de una guía y explicar cómo pedir un reembolso en una app.",
  },
]

export const pages = slides.map((text, index) => {
  const number = index + 1
  const description = text || diagramDescriptions[number]
  return { number, description, searchable: searchText(description) }
})

export function pageFromHash(hash: string) {
  const chapter = /^#capitulo-(\d+)$/.exec(hash)
  if (chapter) return chapters[Number(chapter[1]) - 1]?.page ?? 1
  const page = Number(/^#(?:slide-)?(\d+)$/.exec(hash)?.[1])
  return pages[page - 1]?.number ?? 1
}
