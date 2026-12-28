interface Talk {
  id: number
  title: string
  excerpt: string
  date?: string
  category: string
  featured?: boolean
  videoUrl?: string
  deckUrl?: string
  deckLabel?: string
  thumbnail: string
}

export const talks: Talk[] = [
  {
    id: 4,
    title: "Harness Engineering",
    excerpt:
      "Follow a coding agent as it tracks down a login bug. In 33 interactive slides, you can see what the model reads, which tools it calls and how the code changes.",
    date: "2026",
    category: "Coding Agents",
    featured: true,
    deckUrl: "/talks/harness-engineering",
    deckLabel: "Open interactive deck",
    thumbnail: "/images/talks/harness-engineering.webp",
  },
  {
    id: 3,
    title: "Cómo programar con agentes de IA: contexto, feedback y productividad real",
    excerpt:
      "At Panama AIMUG, I showed how I keep an agent’s context small and give it quick feedback with automated checks.",
    date: "2026-01-21",
    category: "Coding Agents",
    videoUrl: "https://www.youtube.com/watch?v=waAkY4AgHhQ",
    thumbnail: "/images/talks/panama-aimug.webp",
  },
  {
    id: 5,
    title: "Fundamentos de inteligencia artificial",
    excerpt:
      "How does a model learn to predict the next word? This six-part course starts with a sandwich recipe and ends with agents that can look things up. All 194 slides are available as a PDF.",
    category: "AI Engineering",
    deckUrl: "/talks/fundamentos-de-ia",
    deckLabel: "View course",
    thumbnail: "/images/talks/fundamentos/module-2.webp",
  },
  {
    id: 2,
    title: "Vibe Coding: ¿Nos quedamos sin trabajo?",
    excerpt:
      "If AI does the typing, what happens to code quality and our jobs? I took that question to FLISOL Panamá.",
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
    date: "2024-06-01",
    category: "AI Engineering",
    deckUrl:
      "https://www.canva.com/design/DAGQgjubPfU/USVvdRzD0KpA25oIgqq_oA/edit?utm_content=DAGQgjubPfU&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
    thumbnail: "/images/talks/llm-developers.png",
  },
]

export const talkCategories = Array.from(new Set(talks.map((t) => t.category))).sort()
