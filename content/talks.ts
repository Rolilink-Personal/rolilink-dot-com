export const talks = [
  {
    id: 1,
    title: "Demistificando la AI Generativa",
    excerpt:
      "Una charla en español que explica la IA generativa desde el punto de vista de desarrollo.",
    date: "2024-06-01",
    category: "AI Engineering",
    featured: false,
    videoUrl: null,
    deckUrl:
      "https://www.canva.com/design/DAGQgjubPfU/USVvdRzD0KpA25oIgqq_oA/edit?utm_content=DAGQgjubPfU&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
    thumbnail: "/placeholder.svg?height=200&width=400&text=Demistificando+IA",
  },
  {
    id: 2,
    title: "Vibe Coding",
    excerpt:
      "Una charla en español sobre los efectos de la codificación asistida por IA en la calidad del código y el mercado laboral del desarrollo de software.",
    date: "2024-06-15",
    category: "Technology Trends",
    featured: true,
    videoUrl: "https://youtu.be/VJYrGPaJfNI?si=Ql1zRplkSixB8RCl",
    deckUrl:
      "https://www.canva.com/design/DAGlgNyxWYs/9RkfXB7ZOu4jvPEVwUbboA/edit?utm_content=DAGlgNyxWYs&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
    thumbnail: "/placeholder.svg?height=200&width=400&text=Vibe+Coding",
  },
]

export const talkCategories = Array.from(new Set(talks.map((t) => t.category))).sort()
