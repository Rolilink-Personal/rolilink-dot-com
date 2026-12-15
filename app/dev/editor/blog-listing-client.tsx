"use client"

import { useState } from "react"
import Link from "next/link"
import { DeskSketch } from "./components/desk-sketch"
import "./components/editor.css"
import { Plus, ArrowLeft, Trash2, Star, Loader2 } from "lucide-react"
import type { BlogPostMeta } from "@/lib/blog"
import { DeletePostDialog } from "./components/delete-post-dialog"

interface BlogListingClientProps {
  posts: BlogPostMeta[]
}

export function BlogListingClient({ posts: initialPosts }: BlogListingClientProps) {
  const [posts, setPosts] = useState(initialPosts)
  const [deleteTarget, setDeleteTarget] = useState<{ slug: string; title: string } | null>(null)
  const [togglingFeatured, setTogglingFeatured] = useState<string | null>(null)

  const [error, setError] = useState("")
  const handleToggleFeatured = async (slug: string) => {
    setError("")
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
      if (!res.ok) throw Error()
      const data = await res.json()
      setPosts((prev) =>
        prev.map((p) => {
          if (p.slug === slug) return { ...p, featured: data.featured }
          if (data.unfeaturedSlug && p.slug === data.unfeaturedSlug) return { ...p, featured: false }
          return p
        }),
      )
    } catch {
      setError("Could not update the featured post. Try again.")
    } finally {
      setTogglingFeatured(null)
    }
  }
  return (
    <main className="post-library min-h-screen">
      <header className="flex items-center justify-between bg-white border-b border-blue-100 py-5 px-[4%]">
        <span className="brand">Rolilink</span>
        <Link href="/blog" className="flex items-center gap-2 muted hover:text-blue-700">
          <ArrowLeft size={16} /> Back to articles
        </Link>
      </header>
      <section className="max-w-4xl mx-auto mt-8 sm:mt-16 px-5 py-8 sm:p-12 bg-[var(--paper)] sm:rounded-xl border border-blue-100 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl sm:text-5xl mb-2">Blog posts</h1>
            <p className="muted">Local only</p>
          </div>
          <DeskSketch />
        </div>
        <Link
          href="/dev/editor/new"
          className="inline-flex items-center gap-2 rounded-lg py-2.5 px-4 text-white bg-[var(--accent)] hover:bg-blue-800 font-medium"
        >
          <Plus size={17} /> New post
        </Link>
        {error && (
          <p role="alert" className="text-red-700 mt-4">
            {error}
          </p>
        )}
        <div className="mt-7 divide-y divide-blue-100 border-t border-blue-100">
          {!posts.length && <p className="py-8 muted">No posts yet.</p>}
          {posts.map((post) => (
            <div key={post.slug} className="flex items-center gap-3 py-5">
              <Link href={`/dev/editor/${post.slug}`} className="flex-1 min-w-0 hover:text-blue-700">
                <div className="flex items-center gap-2">
                  <h2 className="text-xl truncate">{post.title}</h2>
                  {post.draft && (
                    <span className="text-xs bg-blue-50 text-blue-800 px-2 py-1 rounded-md">Draft</span>
                  )}
                  {post.featured && (
                    <span className="text-xs bg-amber-100 text-amber-900 px-2 py-1 rounded-md">Featured</span>
                  )}
                </div>
                <p className="muted mt-2">
                  {post.date} · {post.category} · {post.readTime}
                </p>
              </Link>
              <button
                aria-label={"Toggle featured for " + post.title}
                aria-pressed={!!post.featured}
                onClick={() => handleToggleFeatured(post.slug)}
                disabled={!!togglingFeatured}
                className="p-2 rounded-lg hover:bg-amber-50"
              >
                {togglingFeatured === post.slug ? (
                  <Loader2 size={18} className="animate-spin" />
                ) : (
                  <Star size={18} className={post.featured ? "text-amber-600 fill-amber-300" : "muted"} />
                )}
              </button>
              <button
                aria-label={"Delete " + post.title}
                onClick={() => setDeleteTarget(post)}
                className="p-2 rounded-lg text-slate-500 hover:bg-red-50 hover:text-red-700"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      </section>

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
    </main>
  )
}
