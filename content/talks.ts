export const talks = [
  {
    id: 1,
    title: "Demistificando la AI Generativa",
    excerpt:
      "A talk explaining generative AI from a development perspective.",
    date: "2024-06-01",
    category: "AI Engineering",
    featured: false,
    videoUrl: null,
    deckUrl:
      "https://www.canva.com/design/DAGQgjubPfU/USVvdRzD0KpA25oIgqq_oA/edit?utm_content=DAGQgjubPfU&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
    thumbnail: "/images/talks/llm-developers.png",
  },
  {
    id: 2,
    title: "Vibe Coding",
    excerpt:
      "A talk about the effects of AI-assisted coding on code quality and the software development job market.",
    date: "2024-06-15",
    category: "Technology Trends",
    featured: true,
    videoUrl: "https://youtu.be/VJYrGPaJfNI?si=Ql1zRplkSixB8RCl",
    deckUrl:
      "https://www.canva.com/design/DAGlgNyxWYs/9RkfXB7ZOu4jvPEVwUbboA/edit?utm_content=DAGlgNyxWYs&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton",
    thumbnail: "/images/talks/vibe-coding.png",
  },
]

export const talkCategories = Array.from(new Set(talks.map((t) => t.category))).sort()
