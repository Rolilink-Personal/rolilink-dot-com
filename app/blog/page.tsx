"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Search, Calendar, Clock, ArrowRight, FileText, Star } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [currentPage, setCurrentPage] = useState(1)
  const postsPerPage = 6

  const categories = [
    "All",
    "AI Engineering",
    "Remote Work",
    "Insights",
    "AI Powered Coding",
    "Frontend Engineering",
    "Backend Engineering",
    "Others",
  ]

  // Sample blog posts data - only articles
  const allPosts = [
    {
      id: 1,
      title: "Building AI-Powered Coding Tools: A Developer's Journey",
      excerpt:
        "Exploring the transition from traditional web development to AI engineering and the tools that are shaping the future of software development. In this comprehensive guide, I share my experience learning new technologies and building practical AI applications.",
      content: "Full article content would go here...",
      date: "2024-12-14",
      readTime: "8 min read",
      category: "AI Powered Coding",
      featured: true,
      slug: "building-ai-powered-coding-tools",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      id: 2,
      title: "The Evolution of Frontend Architecture: From jQuery to Modern React",
      excerpt:
        "A retrospective look at how frontend development has evolved over the past 12 years, from the jQuery era to modern React applications.",
      content: "Full article content would go here...",
      date: "2024-11-28",
      readTime: "12 min read",
      category: "Frontend Engineering",
      featured: false,
      slug: "evolution-of-frontend-architecture",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      id: 3,
      title: "Remote Work Best Practices: Lessons from 11 Years of Distributed Teams",
      excerpt:
        "Practical insights and strategies for thriving in remote work environments, based on over a decade of experience.",
      content: "Full article content would go here...",
      date: "2024-11-15",
      readTime: "10 min read",
      category: "Remote Work",
      featured: false,
      slug: "remote-work-best-practices",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      id: 4,
      title: "TypeScript Advanced Patterns for Enterprise Applications",
      excerpt:
        "Deep dive into advanced TypeScript patterns and techniques for maintaining type safety and code quality.",
      content: "Full article content would go here...",
      date: "2024-10-30",
      readTime: "15 min read",
      category: "Frontend Engineering",
      featured: false,
      slug: "typescript-advanced-patterns",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      id: 5,
      title: "Building Scalable React Applications: Architecture Decisions That Matter",
      excerpt: "Key architectural decisions and patterns that make React applications maintainable and scalable.",
      content: "Full article content would go here...",
      date: "2024-10-12",
      readTime: "11 min read",
      category: "Frontend Engineering",
      featured: false,
      slug: "scalable-react-applications",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      id: 6,
      title: "The Future of Web Development: AI-Assisted Coding",
      excerpt:
        "How AI tools are transforming the way we write code and what this means for the future of web development careers.",
      content: "Full article content would go here...",
      date: "2024-09-25",
      readTime: "9 min read",
      category: "AI Engineering",
      featured: false,
      slug: "future-of-web-development-ai",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      id: 7,
      title: "Mastering GraphQL: From REST to Modern API Design",
      excerpt: "A comprehensive guide to transitioning from REST APIs to GraphQL, including practical examples.",
      content: "Full article content would go here...",
      date: "2024-09-10",
      readTime: "13 min read",
      category: "Backend Engineering",
      featured: false,
      slug: "mastering-graphql",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      id: 8,
      title: "Component-Driven Development with Storybook",
      excerpt:
        "How to implement component-driven development workflows using Storybook to improve development velocity.",
      content: "Full article content would go here...",
      date: "2024-08-28",
      readTime: "7 min read",
      category: "Frontend Engineering",
      featured: false,
      slug: "component-driven-development-storybook",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      id: 9,
      title: "Building Intelligent Code Assistants with AI",
      excerpt:
        "A deep dive into creating AI-powered coding assistants that can understand context and provide meaningful suggestions.",
      content: "Full article content would go here...",
      date: "2024-08-15",
      readTime: "14 min read",
      category: "AI Powered Coding",
      featured: false,
      slug: "building-intelligent-code-assistants",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      id: 10,
      title: "Insights from 12 Years of Software Development",
      excerpt:
        "Key lessons learned, mistakes made, and wisdom gained from over a decade in the software development industry.",
      content: "Full article content would go here...",
      date: "2024-08-01",
      readTime: "16 min read",
      category: "Insights",
      featured: false,
      slug: "insights-from-12-years-development",
      image: "/placeholder.svg?height=200&width=400",
    },
  ]

  // Filter posts based on search query and category
  const filteredPosts = allPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.category.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  // Get featured post only when "All" is selected
  const featuredPost = selectedCategory === "All" ? filteredPosts.find((post) => post.featured) : null

  // Get regular posts (excluding featured when showing all)
  const regularPosts = featuredPost ? filteredPosts.filter((post) => post.id !== featuredPost.id) : filteredPosts

  // Pagination logic
  const totalPages = Math.ceil(regularPosts.length / postsPerPage)
  const startIndex = (currentPage - 1) * postsPerPage
  const paginatedPosts = regularPosts.slice(startIndex, startIndex + postsPerPage)

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short", // Changed from "long" to "short"
      day: "numeric",
    })
  }

  const getCategoryColor = (category) => {
    const colors = {
      "AI Engineering": "bg-purple-100 text-purple-800",
      "Remote Work": "bg-green-100 text-green-800",
      Insights: "bg-orange-100 text-orange-800",
      "AI Powered Coding": "bg-blue-100 text-blue-800",
      "Frontend Engineering": "bg-cyan-100 text-cyan-800",
      "Backend Engineering": "bg-red-100 text-red-800",
      Others: "bg-gray-100 text-gray-800",
    }
    return colors[category] || "bg-gray-100 text-gray-800"
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Blog Header - Clean and Simple */}
      <section className="px-6 py-20 w-full bg-blue-50">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Articles</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            A collection of my thoughts and insights in engineering and more
          </p>

          {/* Search Bar - Centered in Hero */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setCurrentPage(1)
              }}
              className="pl-10 pr-4 py-3 w-full border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            />
          </div>
        </div>
      </section>

      {/* Category Filters */}
      <section className="px-6 py-8 bg-gray-50 border-b">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setSelectedCategory(category)
                  setCurrentPage(1)
                }}
                className={`${
                  selectedCategory === category
                    ? "bg-blue-500 hover:bg-blue-600 text-white"
                    : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content - Full Width */}
      <section className="px-6 py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {/* Featured Post - Mobile Optimized */}
          {featuredPost && (
            <div className="mb-12">
              <Link href={`/blog/${featuredPost.slug}`} key={featuredPost.id}>
                <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 cursor-pointer bg-white relative">
                  {/* Featured Badge */}
                  <div className="absolute top-4 left-4 z-10">
                    <span className="bg-yellow-500 text-white text-xs px-3 py-1 rounded-full font-medium flex items-center">
                      <Star className="w-3 h-3 mr-1 fill-current" />
                      Featured
                    </span>
                  </div>

                  {/* Mobile: Vertical Layout */}
                  <div className="block md:hidden">
                    <div className="bg-blue-100 flex items-center justify-center p-12">
                      <FileText className="w-16 h-16 text-blue-500" />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center space-x-4 mb-4">
                        <span className="bg-blue-100 text-blue-700 text-sm px-3 py-1 rounded-md font-medium">
                          {featuredPost.category}
                        </span>
                      </div>
                      <h2 className="text-2xl font-bold text-gray-900 mb-2 leading-tight">{featuredPost.title}</h2>
                      <div className="flex items-center text-gray-500 text-sm mb-4">
                        <Calendar className="w-4 h-4 mr-1" />
                        {formatDate(featuredPost.date)}
                      </div>
                      <p className="text-gray-600 mb-6 leading-relaxed text-base">{featuredPost.excerpt}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center text-gray-500 text-sm">
                          <Clock className="w-4 h-4 mr-1" />
                          {featuredPost.readTime}
                        </div>
                        <Button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2">
                          Learn more
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Desktop: Horizontal Layout */}
                  <div className="hidden md:flex">
                    <div className="w-2/5 bg-blue-100 flex items-center justify-center p-12">
                      <FileText className="w-16 h-16 text-blue-500" />
                    </div>
                    <div className="w-3/5 p-8">
                      <div className="flex items-center space-x-4 mb-4">
                        <span className="bg-blue-100 text-blue-700 text-sm px-3 py-1 rounded-md font-medium">
                          {featuredPost.category}
                        </span>
                        <div className="flex items-center text-gray-500 text-sm">
                          <Calendar className="w-4 h-4 mr-1" />
                          {formatDate(featuredPost.date)}
                        </div>
                        <div className="flex items-center text-gray-500 text-sm">
                          <Clock className="w-4 h-4 mr-1" />
                          {featuredPost.readTime}
                        </div>
                      </div>
                      <h2 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">{featuredPost.title}</h2>
                      <p className="text-gray-600 mb-6 leading-relaxed text-base">{featuredPost.excerpt}</p>
                      <Button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2">
                        Learn more
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </Link>
            </div>
          )}

          {/* Regular Posts - Responsive Grid */}
          {paginatedPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {paginatedPosts.map((post) => (
                <Link href={`/blog/${post.slug}`} key={post.id}>
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer h-full">
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={post.image || "/placeholder.svg"}
                        alt={post.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-6 flex flex-col h-full">
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className={`text-xs px-3 py-1 rounded-full font-medium ${getCategoryColor(post.category)}`}
                        >
                          {post.category}
                        </span>
                        <div className="flex items-center text-gray-500 text-sm">
                          <Clock className="w-4 h-4 mr-1" />
                          {post.readTime}
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1 leading-tight hover:text-blue-600 transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      <div className="flex items-center text-gray-500 text-sm mb-2 md:hidden">
                        <Calendar className="w-4 h-4 mr-1" />
                        {formatDate(post.date)}
                      </div>
                      <p className="text-gray-600 leading-relaxed mb-4 line-clamp-3 flex-grow">{post.excerpt}</p>
                      <div className="flex items-center mt-auto justify-end md:justify-between">
                        <div className="hidden md:flex items-center text-gray-500 text-sm">
                          <Calendar className="w-4 h-4 mr-1" />
                          {formatDate(post.date)}
                        </div>
                        <div className="flex items-center text-blue-500 font-medium hover:text-blue-600 transition-colors">
                          Read more
                          <ArrowRight className="w-4 h-4 ml-1" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No articles found</h3>
              <p className="text-gray-600">
                {searchQuery
                  ? `No articles match your search for "${searchQuery}"`
                  : `No articles found in "${selectedCategory}" category`}
              </p>
              {(searchQuery || selectedCategory !== "All") && (
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedCategory("All")
                  }}
                  className="mt-4"
                >
                  Clear filters
                </Button>
              )}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  )
}
