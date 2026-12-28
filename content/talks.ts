import { localPath, type Language } from "@/lib/language"

interface Talk {
  id: number
  title: string
  excerpt: string
  excerptEs: string
  date?: string
  category: string
  featured?: boolean
  videoUrl?: string
  deckUrl?: string
  deckLabel?: string
  deckLabelEs?: string
  thumbnail: string
}

export const talkLinks = {
  harness: "/talks/harness-engineering",
  aimug: "https://www.youtube.com/watch?v=waAkY4AgHhQ",
  fundamentals: "/talks/fundamentos-de-ia",
}

export const talks: Talk[] = [
  {
    id: 4,
    title: "Harness Engineering",
    excerpt:
      "Follow a coding agent as it tracks down a login bug. In 33 interactive slides, you can see what the model reads, which tools it calls and how the code changes.",
    excerptEs:
      "Sigue a un agente mientras investiga un error al iniciar sesión. En 33 diapositivas interactivas puedes ver qué lee el modelo, qué herramientas usa y cómo cambia el código.",
    date: "2026",
    category: "Coding Agents",
    featured: true,
    deckUrl: talkLinks.harness,
    deckLabel: "Open interactive deck",
    deckLabelEs: "Abrir presentación interactiva",
    thumbnail: "/images/talks/harness-engineering.webp",
  },
  {
    id: 3,
    title: "Cómo programar con agentes de IA: contexto, feedback y productividad real",
    excerpt:
      "At Panama AIMUG, I showed how I keep an agent’s context small and give it quick feedback with automated checks.",
    excerptEs:
      "En Panama AIMUG mostré cómo limitar el contexto de un agente a lo que necesita y cómo darle resultados rápidos con pruebas automáticas.",
    date: "2026-01-21",
    category: "Coding Agents",
    videoUrl: talkLinks.aimug,
    thumbnail: "/images/talks/panama-aimug.webp",
  },
  {
    id: 5,
    title: "Fundamentos de inteligencia artificial",
    excerpt:
      "How does a model learn to predict the next word? Explore six chapters, from a sandwich recipe to agents that can look things up. Browse all 194 slides here.",
    excerptEs:
      "¿Cómo aprende un modelo a predecir la siguiente palabra? En seis capítulos pasamos de la receta de un sándwich a los agentes que consultan otras fuentes. Explora las 194 diapositivas.",
    category: "AI Engineering",
    deckUrl: talkLinks.fundamentals,
    deckLabel: "View course",
    deckLabelEs: "Ver curso",
    thumbnail: "/images/talks/fundamentos/module-2.webp",
  },
  {
    id: 2,
    title: "Vibe Coding: ¿Nos quedamos sin trabajo?",
    excerpt:
      "If AI does the typing, what happens to code quality and our jobs? I took that question to FLISOL Panamá.",
    excerptEs:
      "Si la IA escribe el código, ¿qué pasa con la calidad del software y nuestros trabajos? Esa fue la pregunta que llevé a FLISOL Panamá.",
    date: "2025-04-26",
    category: "Technology Trends",
    videoUrl: "https://www.youtube.com/watch?v=VJYrGPaJfNI&t=9s",
    deckUrl:
      "https://www.canva.com/design/DAGlgNyxWYs/9RkfXB7ZOu4jvPEVwUbboA/edit?utm_content=DAGlgNyxWYs&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
    thumbnail: "/images/talks/vibe-coding.png",
  },
  {
    id: 1,
    title: "Demistificando la AI Generativa",
    excerpt:
      "How does a large language model generate text? Here’s how I explain it to other developers.",
    excerptEs:
      "¿Cómo genera texto un modelo de lenguaje? Así se lo explico a otros programadores.",
    date: "2024-06-01",
    category: "AI Engineering",
    deckUrl:
      "https://www.canva.com/design/DAGQgjubPfU/USVvdRzD0KpA25oIgqq_oA/edit?utm_content=DAGQgjubPfU&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
    thumbnail: "/images/talks/llm-developers.png",
  },
]

export function talksFor(lang: Language): Talk[] {
  if (lang === "en") return talks
  return talks.map((talk) => ({
    ...talk,
    excerpt: talk.excerptEs,
    deckLabel: talk.deckLabelEs,
    deckUrl: talk.deckUrl && localPath(talk.deckUrl, lang),
  }))
}

export const talkCategories = Array.from(new Set(talks.map((t) => t.category))).sort()
