"use client"

import { Button } from "@/components/ui/button"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Calendar, Clock, ArrowLeft, X, Linkedin, Link as LinkIcon } from "lucide-react"
import { siX, siFacebook } from "simple-icons"
import Link from "next/link"
import { notFound } from "next/navigation"
import ReactMarkdown from "react-markdown"
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter"
import { useState, use } from "react"
import { getPostBySlug } from "@/lib/content"

// Simple Icons Components
function XIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="currentColor"
    >
      <path d={siX.path} />
    </svg>
  )
}



function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      role="img"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      fill="currentColor"
    >
      <path d={siFacebook.path} />
    </svg>
  )
}

// Image Modal Component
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

export default function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const [modalImage, setModalImage] = useState<{ src: string; alt: string } | null>(null)
  const [copySuccess, setCopySuccess] = useState(false)
  const [showCopyTooltip, setShowCopyTooltip] = useState(false)
  
  // Unwrap params Promise using React.use()
  const { slug } = use(params)
  const article = getPostBySlug(slug)

  if (!article) {
    notFound()
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short", // Changed from "long" to "short"
      day: "numeric",
    })
  }

  const shareUrl = `${typeof window !== "undefined" ? window.location.origin : ""}/blog/${article.slug}`

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopySuccess(true)
      setShowCopyTooltip(true)
      setTimeout(() => {
        setCopySuccess(false)
        setShowCopyTooltip(false)
      }, 2000) // Reset after 2 seconds
    } catch (err) {
      console.error('Failed to copy: ', err)
      // Fallback for older browsers
      const textArea = document.createElement('textarea')
      textArea.value = shareUrl
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      setCopySuccess(true)
      setShowCopyTooltip(true)
      setTimeout(() => {
        setCopySuccess(false)
        setShowCopyTooltip(false)
      }, 2000)
    }
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Article Header */}
      <section className="px-6 py-12 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          {/* Back to Blog */}
          <Link href="/blog" className="inline-flex items-center text-blue-500 hover:text-blue-600 mb-8">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Articles
          </Link>

          {/* Article Title */}
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">{article.title}</h1>

          {/* Article Excerpt */}
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">{article.excerpt}</p>

          {/* Article Meta Info */}
          <div className="border-t border-b border-gray-200 py-6 mb-8">
            {/* Mobile Layout */}
            <div className="block md:hidden space-y-4">
              {/* Category Tag */}
              <div className="flex justify-center">
                <span className={`text-sm px-4 py-2 rounded-full font-medium ${getCategoryColor(article.category)}`}>
                  {article.category}
                </span>
              </div>

              {/* Date and Reading Time */}
              <div className="flex flex-col space-y-3">
                <div className="flex items-center justify-center text-gray-500">
                  <Calendar className="w-5 h-5 mr-2" />
                  <span className="font-medium text-base">{formatDate(article.date)}</span>
                </div>
                <div className="flex items-center justify-center text-gray-500">
                  <Clock className="w-5 h-5 mr-2" />
                  <span className="font-medium text-base">{article.readTime}</span>
                </div>
              </div>

              {/* Share Buttons */}
              <div className="flex items-center justify-center space-x-4 pt-2 relative">
                <Button
                  size="lg"
                  className="bg-black hover:bg-gray-800 text-white px-4 py-3"
                  onClick={() =>
                    window.open(`https://twitter.com/intent/tweet?url=${shareUrl}&text=${article.title}`, "_blank")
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
                  {/* Copy success tooltip */}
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
                <span className={`text-sm px-4 py-2 rounded-full font-medium ${getCategoryColor(article.category)}`}>
                  {article.category}
                </span>
                <div className="flex items-center text-gray-500">
                  <Calendar className="w-5 h-5 mr-2" />
                  <span className="font-medium">{formatDate(article.date)}</span>
                </div>
                <div className="flex items-center text-gray-500">
                  <Clock className="w-5 h-5 mr-2" />
                  <span className="font-medium">{article.readTime}</span>
                </div>
              </div>

              {/* Share Buttons */}
              <div className="flex items-center space-x-3">
                <Button
                  size="sm"
                  className="bg-black hover:bg-gray-800 text-white"
                  onClick={() =>
                    window.open(`https://twitter.com/intent/tweet?url=${shareUrl}&text=${article.title}`, "_blank")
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
                  {/* Copy success tooltip */}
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
      <section className="px-6">
        <div className="max-w-4xl mx-auto">
          <img
            src={article.image || "/placeholder.svg"}
            alt={article.title}
            className="w-full h-64 md:h-96 object-cover rounded-lg shadow-lg"
          />
        </div>
      </section>

      {/* Article Content */}
      <section className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none">
            <ReactMarkdown
              components={{
                h1: ({ children }) => (
                  <h1 className="text-3xl font-bold text-gray-900 mt-12 mb-6 first:mt-0">{children}</h1>
                ),
                h2: ({ children }) => <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">{children}</h2>,
                h3: ({ children }) => <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">{children}</h3>,
                p: ({ children, node }) => {
                  // Check if paragraph contains only an image
                  const hasOnlyImage = node?.children?.length === 1 && node.children[0]?.tagName === "img"

                  if (hasOnlyImage) {
                    // Return the image directly without wrapping in p tag
                    return <>{children}</>
                  }

                  // Check if paragraph contains an image among other content
                  const hasImage = node?.children?.some((child: any) => child.tagName === "img")
                  
                  if (hasImage) {
                    // For paragraphs with images, use a div instead of p to avoid nesting issues
                    return <div className="mb-4 text-gray-800 leading-relaxed">{children}</div>
                  }

                  return <p className="mb-4 text-gray-800 leading-relaxed">{children}</p>
                },
                ul: ({ children }) => <ul className="list-disc list-inside mb-4 space-y-2 ml-4">{children}</ul>,
                ol: ({ children }) => <ol className="list-decimal list-inside mb-4 space-y-2 ml-4">{children}</ol>,
                li: ({ children }) => <li className="text-gray-800">{children}</li>,
                img: ({ src, alt }) => (
                  <div className="my-8 text-center">
                    <img
                      src={src || "/placeholder.svg"}
                      alt={alt || ""}
                      className="w-full max-w-4xl h-auto mx-auto rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow aspect-[16/9] object-cover"
                      onClick={() => setModalImage({ src: src || "/placeholder.svg", alt: alt || "" })}
                    />
                    {alt && <div className="text-sm text-gray-600 mt-3 italic font-medium">{alt}</div>}
                  </div>
                ),
                code: ({ node, inline, className, children, ...props }) => {
                  const match = /language-(\w+)/.exec(className || "")
                  return !inline && match ? (
                    <SyntaxHighlighter
                      language={match[1]}
                      PreTag="div"
                      className="rounded-lg my-6"
                      {...props}
                    >
                      {String(children).replace(/\n$/, "")}
                    </SyntaxHighlighter>
                  ) : (
                    <code className="px-2 py-1 rounded text-sm font-mono text-gray-800 bg-gray-100" {...props}>
                      {children}
                    </code>
                  )
                },
                blockquote: ({ children }) => (
                  <blockquote className="border-l-4 border-blue-500 pl-6 italic my-6 text-gray-700 bg-blue-50 py-4 rounded-r-lg">
                    {children}
                  </blockquote>
                ),
                strong: ({ children }) => <strong className="font-semibold text-gray-900">{children}</strong>,
              }}
            >
              {article.content}
            </ReactMarkdown>
          </div>
        </div>
      </section>

      {/* Image Modal */}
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
