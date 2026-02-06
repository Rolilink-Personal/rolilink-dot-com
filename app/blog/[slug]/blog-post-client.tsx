"use client"

import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Calendar, Clock, ArrowLeft, X, Linkedin, Link as LinkIcon, Pencil } from "lucide-react"
import { siX, siFacebook } from "simple-icons"
import Link from "next/link"
import { useState, type ReactNode, useCallback } from "react"
import type { BlogPostMeta } from "@/lib/blog"

function XIcon({ className }: { className?: string }) {
  return (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className={className} fill="currentColor">
      <path d={siX.path} />
    </svg>
  )
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className={className} fill="currentColor">
      <path d={siFacebook.path} />
    </svg>
  )
}

function ImageModal({ src, alt, isOpen, onClose }: { src: string; alt: string; isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="relative max-w-4xl max-h-full">
        <button onClick={onClose} className="absolute -top-10 right-0 text-white hover:text-gray-300 transition-colors">
          <X className="w-8 h-8" />
        </button>
        <img
          src={src || "/placeholder.svg"}
          alt={alt}
          className="max-w-full max-h-full object-contain rounded-lg"
          onClick={(e) => e.stopPropagation()}
        />
        {alt && <div className="absolute -bottom-10 left-0 right-0 text-white text-center text-sm">{alt}</div>}
      </div>
    </div>
  )
}

const getCategoryColor = (category: string) => {
  const colors: Record<string, string> = {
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

interface BlogPostClientProps {
  metadata: BlogPostMeta
  children: ReactNode
}

export default function BlogPostClient({ metadata, children }: BlogPostClientProps) {
  const [modalImage, setModalImage] = useState<{ src: string; alt: string } | null>(null)
  const [copySuccess, setCopySuccess] = useState(false)
  const [showCopyTooltip, setShowCopyTooltip] = useState(false)

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const shareUrl = typeof window !== "undefined" ? `${window.location.origin}/blog/${metadata.slug}` : ""

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopySuccess(true)
      setShowCopyTooltip(true)
      setTimeout(() => {
        setCopySuccess(false)
        setShowCopyTooltip(false)
      }, 2000)
    } catch {
      const textArea = document.createElement("textarea")
      textArea.value = shareUrl
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand("copy")
      document.body.removeChild(textArea)
      setCopySuccess(true)
      setShowCopyTooltip(true)
      setTimeout(() => {
        setCopySuccess(false)
        setShowCopyTooltip(false)
      }, 2000)
    }
  }

  // Event delegation for image zoom
  const handleContentClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement
    if (target.tagName === "IMG" && target.getAttribute("data-zoomable") === "true") {
      e.preventDefault()
      const img = target as HTMLImageElement
      setModalImage({ src: img.src, alt: img.alt })
    }
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Article Header */}
      <section className="px-6 py-12 ">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-8">
            <Link href="/blog" className="inline-flex items-center text-blue-500 hover:text-blue-600">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Articles
            </Link>
            {process.env.NODE_ENV === "development" && (
              <Link
                href={`/dev/editor/${metadata.slug}`}
                className="inline-flex items-center gap-1 text-xs bg-gray-200 hover:bg-gray-300 text-gray-700 px-2.5 py-1 rounded-full transition-colors"
              >
                <Pencil className="w-3 h-3" />
                Edit
              </Link>
            )}
          </div>

          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">{metadata.title}</h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">{metadata.excerpt}</p>

          {/* Article Meta Info */}
          <div className="border-t border-b border-gray-200 py-6 mb-8">
            {/* Mobile Layout */}
            <div className="block md:hidden space-y-4">
              <div className="flex justify-center">
                <span className={`text-sm px-4 py-2 rounded-full font-medium ${getCategoryColor(metadata.category)}`}>
                  {metadata.category}
                </span>
              </div>
              <div className="flex flex-col space-y-3">
                <div className="flex items-center justify-center text-gray-500">
                  <Calendar className="w-5 h-5 mr-2" />
                  <span className="font-medium text-base">{formatDate(metadata.date)}</span>
                </div>
                <div className="flex items-center justify-center text-gray-500">
                  <Clock className="w-5 h-5 mr-2" />
                  <span className="font-medium text-base">{metadata.readTime}</span>
                </div>
              </div>
              <div className="flex items-center justify-center space-x-4 pt-2 relative">
                <Button
                  size="lg"
                  className="bg-black hover:bg-gray-800 text-white px-4 py-3"
                  onClick={() =>
                    window.open(`https://twitter.com/intent/tweet?url=${shareUrl}&text=${metadata.title}`, "_blank")
                  }
                >
                  <XIcon className="w-5 h-5" />
                </Button>
                <Button
                  size="lg"
                  className="bg-blue-700 hover:bg-blue-800 text-white px-4 py-3"
                  onClick={() =>
                    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`, "_blank")
                  }
                >
                  <Linkedin className="w-5 h-5" />
                </Button>
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-3"
                  onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`, "_blank")}
                >
                  <FacebookIcon className="w-5 h-5" />
                </Button>
                <div className="relative">
                  <Button
                    size="lg"
                    className={`transition-colors px-4 py-3 ${
                      copySuccess
                        ? "bg-green-600 hover:bg-green-700 text-white"
                        : "bg-gray-600 hover:bg-gray-700 text-white"
                    }`}
                    onClick={copyToClipboard}
                  >
                    <LinkIcon className="w-5 h-5" />
                  </Button>
                  {showCopyTooltip && (
                    <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-sm px-3 py-2 rounded-md shadow-lg whitespace-nowrap z-10 animate-in fade-in duration-200">
                      Link copied to your clipboard!
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Desktop Layout */}
            <div className="hidden md:flex items-center justify-between">
              <div className="flex items-center space-x-6">
                <span className={`text-sm px-4 py-2 rounded-full font-medium ${getCategoryColor(metadata.category)}`}>
                  {metadata.category}
                </span>
                <div className="flex items-center text-gray-500">
                  <Calendar className="w-5 h-5 mr-2" />
                  <span className="font-medium">{formatDate(metadata.date)}</span>
                </div>
                <div className="flex items-center text-gray-500">
                  <Clock className="w-5 h-5 mr-2" />
                  <span className="font-medium">{metadata.readTime}</span>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Button
                  size="sm"
                  className="bg-black hover:bg-gray-800 text-white"
                  onClick={() =>
                    window.open(`https://twitter.com/intent/tweet?url=${shareUrl}&text=${metadata.title}`, "_blank")
                  }
                >
                  <XIcon className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  className="bg-blue-700 hover:bg-blue-800 text-white"
                  onClick={() =>
                    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`, "_blank")
                  }
                >
                  <Linkedin className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  className="bg-blue-600 hover:bg-blue-700 text-white"
                  onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`, "_blank")}
                >
                  <FacebookIcon className="w-4 h-4" />
                </Button>
                <div className="relative">
                  <Button
                    size="sm"
                    className={`transition-colors ${
                      copySuccess
                        ? "bg-green-600 hover:bg-green-700 text-white"
                        : "bg-gray-600 hover:bg-gray-700 text-white"
                    }`}
                    onClick={copyToClipboard}
                  >
                    <LinkIcon className="w-4 h-4" />
                  </Button>
                  {showCopyTooltip && (
                    <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-sm px-3 py-2 rounded-md shadow-lg whitespace-nowrap z-10 animate-in fade-in duration-200">
                      Link copied to your clipboard!
                      <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Image */}
      {metadata.image && (
        <section className="px-6">
          <div className="max-w-4xl mx-auto">
            <img
              src={metadata.image}
              alt={metadata.title}
              className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
            />
          </div>
        </section>
      )}

      {/* Article Content */}
      <section className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none" onClick={handleContentClick}>
            {children}
          </div>
        </div>
      </section>

      <ImageModal
        src={modalImage?.src || ""}
        alt={modalImage?.alt || ""}
        isOpen={!!modalImage}
        onClose={() => setModalImage(null)}
      />

      <Footer />
    </div>
  )
}
