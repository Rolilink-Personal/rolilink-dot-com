"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Search, Calendar, Clock, Presentation, Play, Star } from "lucide-react"
import { siYoutube } from "simple-icons"
import { useState } from "react"

// Simple Icons Components
function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="currentColor"
    >
      <path d={siYoutube.path} />
    </svg>
  )
}

// Tooltip component for disabled buttons
function Tooltip({ children, content, disabled }: { children: React.ReactNode; content: string; disabled: boolean }) {
  if (!disabled) return <>{children}</>

  return (
    <div className="relative group">
      {children}
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
        {content}
      </div>
    </div>
  )
}

export default function TalksPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [currentPage, setCurrentPage] = useState(1)
  const postsPerPage = 6

  const categories = [
    "All",
    "AI Engineering",
    "Remote Work",
    "Frontend Engineering",
    "Leadership",
    "Career Development",
    "Technology Trends",
  ]

  // Sample content data with both video and deck URLs
  const allContent = [
    {
      id: 1,
      title: "Building AI-Powered Development Tools: From Idea to Production",
      excerpt:
        "A comprehensive presentation about transitioning from traditional web development to AI engineering, covering practical examples and real-world applications.",
      date: "2024-12-10",
      duration: "45 min",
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
      duration: "35 min",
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
      duration: "25 slides",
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
      duration: "60 min",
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
      duration: "30 slides",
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
      duration: "50 min",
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
      duration: "40 slides",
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
      duration: "40 min",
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
      duration: "35 slides",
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
      duration: "55 min",
      category: "Frontend Engineering",
      featured: false,
      videoUrl: "https://youtube.com/watch?v=example7",
      deckUrl: "https://canva.com/design/example8",
      thumbnail: "/placeholder.svg?height=200&width=400&text=Storybook+Workshop",
    },
  ]

  // Filter content based on search query and category
  const filteredContent = allContent.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  // Get featured content only when "All" is selected for category
  const featuredContent = selectedCategory === "All" ? filteredContent.find((item) => item.featured) : null

  // Get regular content (excluding featured when showing all)
  const regularContent = featuredContent
    ? filteredContent.filter((item) => item.id !== featuredContent.id)
    : filteredContent

  // Pagination logic
  const totalPages = Math.ceil(regularContent.length / postsPerPage)
  const startIndex = (currentPage - 1) * postsPerPage
  const paginatedContent = regularContent.slice(startIndex, startIndex + postsPerPage)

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
      "Frontend Engineering": "bg-cyan-100 text-cyan-800",
      Leadership: "bg-orange-100 text-orange-800",
      "Career Development": "bg-blue-100 text-blue-800",
      "Technology Trends": "bg-red-100 text-red-800",
    }
    return colors[category] || "bg-gray-100 text-gray-800"
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Page Header */}
      <section className="px-6 py-20 w-full bg-blue-50">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Talks & Decks</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
            A collection of my presentations, workshops, and talks on technology and development
          </p>

          {/* Search Bar - Centered in Hero */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Search talks and decks..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value)
                setCurrentPage(1)
              }}
              className="pl-10 pr-4 py-3 w-full border-gray-300 rounded-lg md:focus:ring-2 md:focus:ring-blue-500 md:focus:border-transparent bg-white"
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

      {/* Main Content */}
      <section className="px-6 py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          {/* Featured Content - Mobile Optimized */}
          {featuredContent && (
            <div className="mb-12">
              <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 bg-white relative">
                {/* Featured Badge */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-yellow-500 text-white text-xs px-3 py-1 rounded-full font-medium flex items-center">
                    <Star className="w-3 h-3 mr-1 fill-current" />
                    Featured
                  </span>
                </div>

                {/* Mobile: Vertical Layout */}
                <div className="block md:hidden">
                  <div className="relative">
                    <img
                      src={featuredContent.thumbnail || "/placeholder.svg"}
                      alt={featuredContent.title}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                      <div className="flex space-x-4">
                        {featuredContent.videoUrl && <Play className="w-12 h-12 text-white" />}
                        {featuredContent.deckUrl && <Presentation className="w-12 h-12 text-white" />}
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center space-x-4 mb-4">
                      <span
                        className={`text-sm px-3 py-1 rounded-md font-medium ${getCategoryColor(featuredContent.category)}`}
                      >
                        {featuredContent.category}
                      </span>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Calendar className="w-4 h-4 mr-1" />
                        {formatDate(featuredContent.date)}
                      </div>
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4 leading-tight">{featuredContent.title}</h2>
                    <p className="text-gray-600 mb-6 leading-relaxed text-base">{featuredContent.excerpt}</p>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center text-gray-500 text-sm">
                        <Clock className="w-4 h-4 mr-1" />
                        {featuredContent.duration}
                      </div>
                    </div>
                    <div className="flex space-x-3">
                      <Tooltip content="Video not available" disabled={!featuredContent.videoUrl}>
                        <Button
                          className={`flex-1 ${
                            featuredContent.videoUrl
                              ? "bg-red-500 hover:bg-red-600 text-white"
                              : "bg-gray-300 text-gray-500 cursor-not-allowed"
                          }`}
                          onClick={() => featuredContent.videoUrl && window.open(featuredContent.videoUrl, "_blank")}
                          disabled={!featuredContent.videoUrl}
                        >
                          <YouTubeIcon className="w-4 h-4 mr-2" />
                          Watch
                        </Button>
                      </Tooltip>
                      <Tooltip content="Deck not available" disabled={!featuredContent.deckUrl}>
                        <Button
                          className={`flex-1 ${
                            featuredContent.deckUrl
                              ? "bg-blue-500 hover:bg-blue-600 text-white"
                              : "bg-gray-300 text-gray-500 cursor-not-allowed"
                          }`}
                          onClick={() => featuredContent.deckUrl && window.open(featuredContent.deckUrl, "_blank")}
                          disabled={!featuredContent.deckUrl}
                        >
                          <Presentation className="w-4 h-4 mr-2" />
                          Deck
                        </Button>
                      </Tooltip>
                    </div>
                  </div>
                </div>

                {/* Desktop: Horizontal Layout */}
                <div className="hidden md:flex">
                  <div className="w-2/5 relative">
                    <img
                      src={featuredContent.thumbnail || "/placeholder.svg"}
                      alt={featuredContent.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                      <div className="flex space-x-4">
                        {featuredContent.videoUrl && <Play className="w-12 h-12 text-white" />}
                        {featuredContent.deckUrl && <Presentation className="w-12 h-12 text-white" />}
                      </div>
                    </div>
                  </div>
                  <div className="w-3/5 p-8">
                    <div className="flex items-center space-x-4 mb-4">
                      <span
                        className={`text-sm px-3 py-1 rounded-md font-medium ${getCategoryColor(featuredContent.category)}`}
                      >
                        {featuredContent.category}
                      </span>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Calendar className="w-4 h-4 mr-1" />
                        {formatDate(featuredContent.date)}
                      </div>
                      <div className="flex items-center text-gray-500 text-sm">
                        <Clock className="w-4 h-4 mr-1" />
                        {featuredContent.duration}
                      </div>
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">{featuredContent.title}</h2>
                    <p className="text-gray-600 mb-6 leading-relaxed text-base">{featuredContent.excerpt}</p>
                    <div className="flex space-x-3">
                      <Tooltip content="Video not available" disabled={!featuredContent.videoUrl}>
                        <Button
                          className={`px-6 py-2 ${
                            featuredContent.videoUrl
                              ? "bg-red-500 hover:bg-red-600 text-white"
                              : "bg-gray-300 text-gray-500 cursor-not-allowed"
                          }`}
                          onClick={() => featuredContent.videoUrl && window.open(featuredContent.videoUrl, "_blank")}
                          disabled={!featuredContent.videoUrl}
                        >
                          <YouTubeIcon className="w-4 h-4 mr-2" />
                          Watch
                        </Button>
                      </Tooltip>
                      <Tooltip content="Deck not available" disabled={!featuredContent.deckUrl}>
                        <Button
                          className={`px-6 py-2 ${
                            featuredContent.deckUrl
                              ? "bg-blue-500 hover:bg-blue-600 text-white"
                              : "bg-gray-300 text-gray-500 cursor-not-allowed"
                          }`}
                          onClick={() => featuredContent.deckUrl && window.open(featuredContent.deckUrl, "_blank")}
                          disabled={!featuredContent.deckUrl}
                        >
                          <Presentation className="w-4 h-4 mr-2" />
                          Deck
                        </Button>
                      </Tooltip>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {/* Regular Content - Responsive Grid */}
          {paginatedContent.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {paginatedContent.map((item) => (
                <Card
                  key={item.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer flex flex-col h-full"
                >
                  <div className="aspect-video overflow-hidden relative">
                    <img
                      src={item.thumbnail || "/placeholder.svg"}
                      alt={item.title}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <div className="flex space-x-4">
                        {item.videoUrl && <Play className="w-8 h-8 text-white" />}
                        {item.deckUrl && <Presentation className="w-8 h-8 text-white" />}
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex-grow">
                      <div className="flex items-center justify-between mb-4">
                        <span
                          className={`text-xs px-3 py-1 rounded-full font-medium ${getCategoryColor(item.category)}`}
                        >
                          {item.category}
                        </span>
                        <div className="flex items-center text-gray-500 text-sm">
                          <Clock className="w-4 h-4 mr-1" />
                          {item.duration}
                        </div>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3 leading-tight hover:text-blue-600 transition-colors line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed mb-4 line-clamp-3">{item.excerpt}</p>
                    </div>
                    <div className="mt-auto pt-4 border-t border-gray-100 flex items-center justify-between">
                      <div className="flex items-center text-gray-500 text-sm">
                        <Calendar className="w-4 h-4 mr-1" />
                        {formatDate(item.date)}
                      </div>
                      <div className="flex space-x-2">
                        <Tooltip content="Video not available" disabled={!item.videoUrl}>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => item.videoUrl && window.open(item.videoUrl, "_blank")}
                            disabled={!item.videoUrl}
                            className={`${
                              item.videoUrl
                                ? "text-red-500 border-red-500 hover:bg-red-50"
                                : "text-gray-400 border-gray-300 cursor-not-allowed"
                            }`}
                          >
                            <YouTubeIcon className="w-4 h-4 mr-1" />
                            Watch
                          </Button>
                        </Tooltip>
                        <Tooltip content="Deck not available" disabled={!item.deckUrl}>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => item.deckUrl && window.open(item.deckUrl, "_blank")}
                            disabled={!item.deckUrl}
                            className={`${
                              item.deckUrl
                                ? "text-blue-500 border-blue-500 hover:bg-blue-50"
                                : "text-gray-400 border-gray-300 cursor-not-allowed"
                            }`}
                          >
                            <Presentation className="w-4 h-4 mr-1" />
                            Deck
                          </Button>
                        </Tooltip>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Presentation className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No content found</h3>
              <p className="text-gray-600">
                {searchQuery
                  ? `No content matches your search for "${searchQuery}"`
                  : `No content found with the selected filters`}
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
