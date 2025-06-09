export const talks = [
  {
    id: 1,
    title: "Building AI-Powered Development Tools: From Idea to Production",
    excerpt:
      "A comprehensive presentation about transitioning from traditional web development to AI engineering, covering practical examples and real-world applications.",
    date: "2024-12-10",
    category: "AI Engineering",
    featured: true,
    videoUrl: "https://youtube.com/watch?v=example1",
    deckUrl: "https://canva.com/design/example1",
    thumbnail: "/placeholder.svg?height=200&width=400&text=AI+Development+Talk",
  },
  {
    id: 2,
    title: "Remote Work Best Practices: 11 Years of Distributed Teams",
    excerpt:
      "Insights and strategies for building successful remote teams, based on over a decade of experience working with distributed teams across different time zones.",
    date: "2024-11-25",
    category: "Remote Work",
    featured: false,
    videoUrl: "https://youtube.com/watch?v=example2",
    deckUrl: null, // No deck available
    thumbnail: "/placeholder.svg?height=200&width=400&text=Remote+Work+Talk",
  },
  {
    id: 3,
    title: "The Future of Frontend Development",
    excerpt:
      "A visual presentation exploring upcoming trends in frontend development, including AI-assisted coding, edge computing, and new frameworks.",
    date: "2024-11-20",
    category: "Frontend Engineering",
    featured: false,
    videoUrl: null, // No video available
    deckUrl: "https://canva.com/design/example2",
    thumbnail: "/placeholder.svg?height=200&width=400&text=Frontend+Future+Deck",
  },
  {
    id: 4,
    title: "TypeScript Advanced Patterns Workshop",
    excerpt:
      "Live coding session demonstrating advanced TypeScript patterns and techniques for maintaining type safety in enterprise applications.",
    date: "2024-11-15",
    category: "Frontend Engineering",
    featured: false,
    videoUrl: "https://youtube.com/watch?v=example3",
    deckUrl: "https://canva.com/design/example3",
    thumbnail: "/placeholder.svg?height=200&width=400&text=TypeScript+Workshop",
  },
  {
    id: 5,
    title: "Leadership in Tech: From Developer to Manager",
    excerpt:
      "A presentation covering the transition from individual contributor to technical leadership, including common challenges and solutions.",
    date: "2024-10-30",
    category: "Leadership",
    featured: false,
    videoUrl: null, // No video available
    deckUrl: "https://canva.com/design/example4",
    thumbnail: "/placeholder.svg?height=200&width=400&text=Leadership+Deck",
  },
  {
    id: 6,
    title: "Building Scalable React Applications",
    excerpt:
      "Deep dive into architectural decisions and patterns that make React applications maintainable and scalable at enterprise level.",
    date: "2024-10-20",
    category: "Frontend Engineering",
    featured: false,
    videoUrl: "https://youtube.com/watch?v=example4",
    deckUrl: "https://canva.com/design/example5",
    thumbnail: "/placeholder.svg?height=200&width=400&text=React+Architecture",
  },
  {
    id: 7,
    title: "Career Development in Tech: A 12-Year Journey",
    excerpt:
      "Visual storytelling of career progression in technology, from junior developer to senior engineer, including lessons learned and advice.",
    date: "2024-10-10",
    category: "Career Development",
    featured: false,
    videoUrl: "https://youtube.com/watch?v=example5",
    deckUrl: "https://canva.com/design/example6",
    thumbnail: "/placeholder.svg?height=200&width=400&text=Career+Journey",
  },
  {
    id: 8,
    title: "AI Tools for Developers: What's Coming Next",
    excerpt:
      "Exploring the latest AI tools and technologies that are transforming how developers work, with live demonstrations and practical examples.",
    date: "2024-09-25",
    category: "AI Engineering",
    featured: false,
    videoUrl: "https://youtube.com/watch?v=example6",
    deckUrl: null, // No deck available
    thumbnail: "/placeholder.svg?height=200&width=400&text=AI+Tools+Talk",
  },
  {
    id: 9,
    title: "Technology Trends 2024: What Every Developer Should Know",
    excerpt:
      "Comprehensive overview of the most important technology trends shaping the industry, from AI to edge computing and beyond.",
    date: "2024-09-15",
    category: "Technology Trends",
    featured: false,
    videoUrl: null, // No video available
    deckUrl: "https://canva.com/design/example7",
    thumbnail: "/placeholder.svg?height=200&width=400&text=Tech+Trends+2024",
  },
  {
    id: 10,
    title: "Component-Driven Development with Storybook",
    excerpt:
      "Practical workshop on implementing component-driven development workflows using Storybook to improve development velocity and design consistency.",
    date: "2024-08-30",
    category: "Frontend Engineering",
    featured: false,
    videoUrl: "https://youtube.com/watch?v=example7",
    deckUrl: "https://canva.com/design/example8",
    thumbnail: "/placeholder.svg?height=200&width=400&text=Storybook+Workshop",
  },
]

export const talkCategories = Array.from(new Set(talks.map((t) => t.category))).sort()
