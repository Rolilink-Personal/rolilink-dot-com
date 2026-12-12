"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Plus, Edit, FileText, Trash2, Star, Loader2 } from "lucide-react"
import type { BlogPostMeta } from "@/lib/blog"
import { DeletePostDialog } from "./components/delete-post-dialog"

interface BlogListingClientProps {
  posts: BlogPostMeta[]
}

export function BlogListingClient({ posts: initialPosts }: BlogListingClientProps) {
  const [posts, setPosts] = useState(initialPosts)
  const [deleteTarget, setDeleteTarget] = useState<{ slug: string; title: string } | null>(null)
  const [togglingFeatured, setTogglingFeatured] = useState<string | null>(null)

  const handleToggleFeatured = async (slug: string) => {
    setTogglingFeatured(slug)
    try {
      const res = await fetch("/api/dev/blog/toggle-featured", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-dev-token": process.env.BLOG_DEV_TOKEN ?? "",
        },
        body: JSON.stringify({ slug }),
      })
      if (!res.ok) return
      const data = await res.json()
      setPosts((prev) =>
        prev.map((p) => {
          if (p.slug === slug) return { ...p, featured: data.featured }
          if (data.unfeaturedSlug && p.slug === data.unfeaturedSlug) return { ...p, featured: false }
          return p
        }),
      )
    } catch {
      // ignore
    } finally {
      setTogglingFeatured(null)
    }
  }
  return (
    <div className="min-h-screen bg-[#08090c] text-white">
      {/* Header */}
      <div className="border-b border-white/15 bg-[#111319]">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-blue-400" />
            <h1 className="text-xl font-semibold">Blog Posts</h1>
            <span className="text-gray-400 text-xs hidden sm:inline">Local only</span>
          </div>
          <Link href="/dev/editor/new">
            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="w-4 h-4 mr-1" />
              New Post
            </Button>
          </Link>
        </div>
      </div>

      {/* Post list */}
      <div className="max-w-4xl mx-auto px-6 py-9">
        <Link className="text-link mb-6" href="/blog">
          ← Back to articles
        </Link>
        {posts.length === 0 ? (
          <div className="text-center py-16">
            <FileText className="w-12 h-12 text-gray-600 mx-auto mb-4" />
            <p className="text-gray-400 mb-4">No posts yet</p>
            <Link href="/dev/editor/new">
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="w-4 h-4 mr-1" />
                Create your first post
              </Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {posts.map((post) => (
              <Link
                key={post.slug}
                href={`/dev/editor/${post.slug}`}
                className="flex items-center justify-between p-5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition-colors group"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-white font-medium truncate">{post.title}</span>
                    {post.draft && (
                      <span className="bg-yellow-900/50 text-yellow-400 px-2 py-0.5 rounded-full text-xs shrink-0">
                        Draft
                      </span>
                    )}
                    {post.featured && (
                      <span className="bg-yellow-900/50 text-yellow-400 px-2 py-0.5 rounded-full text-xs shrink-0">
                        Featured
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mt-1 text-xs text-gray-400 flex-wrap">
                    <span className="font-mono truncate max-w-full">{post.slug}</span>
                    <span>{post.date}</span>
                    <span className="bg-gray-700 px-2 py-0.5 rounded text-gray-400">{post.category}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0 ml-4">
                  <Edit className="w-4 h-4 text-gray-600 group-hover:text-gray-400 transition-colors" />
                  <button
                    aria-label={"Toggle featured for " + post.title}
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      handleToggleFeatured(post.slug)
                    }}
                    className="p-1 rounded hover:bg-yellow-900/30 transition-colors"
                    disabled={togglingFeatured === post.slug}
                  >
                    {togglingFeatured === post.slug ? (
                      <Loader2 className="w-4 h-4 text-gray-400 animate-spin" />
                    ) : (
                      <Star
                        className={`w-4 h-4 transition-colors ${
                          post.featured
                            ? "text-yellow-400 fill-yellow-400"
                            : "text-gray-400 hover:text-yellow-400"
                        }`}
                      />
                    )}
                  </button>
                  <button
                    aria-label={"Delete " + post.title}
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      setDeleteTarget({ slug: post.slug, title: post.title })
                    }}
                    className="p-1 rounded hover:bg-red-900/30 transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-gray-400 hover:text-red-400 transition-colors" />
                  </button>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <DeletePostDialog
        open={!!deleteTarget}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null)
        }}
        postTitle={deleteTarget?.title ?? ""}
        postSlug={deleteTarget?.slug ?? ""}
        onDeleted={(slug) => {
          setPosts((prev) => prev.filter((p) => p.slug !== slug))
          setDeleteTarget(null)
        }}
      />
    </div>
  )
}
