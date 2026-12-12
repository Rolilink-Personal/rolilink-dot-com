"use client"
import { Component, useEffect, useState, type ReactNode } from "react"
import { MDXRemote, type MDXRemoteSerializeResult } from "next-mdx-remote"
import { mdxComponents } from "@/lib/mdx-components"
import type { BlogPostFrontmatter } from "@/lib/blog"

class PreviewBoundary extends Component<{ children: ReactNode }, { error: string }> {
  state = { error: "" }
  static getDerivedStateFromError(e: Error) {
    return { error: e.message }
  }
  render() {
    return this.state.error ? <p role="alert">{this.state.error}</p> : this.props.children
  }
}

export function MdxPreview({ body, meta }: { body: string; meta: BlogPostFrontmatter }) {
  const [preview, setPreview] = useState<MDXRemoteSerializeResult>()
  const [error, setError] = useState("")
  useEffect(() => {
    const controller = new AbortController()
    const timer = setTimeout(async () => {
      try {
        const res = await fetch("/api/dev/preview-mdx", {
          method: "POST",
          headers: { "Content-Type": "application/json", "x-dev-token": process.env.BLOG_DEV_TOKEN ?? "" },
          body: JSON.stringify({ source: "---\n---\n" + body }),
          signal: controller.signal,
        })
        const data = await res.json()
        if (controller.signal.aborted) return
        if (!res.ok) throw Error(data.error)
        setPreview(data)
        setError("")
      } catch (err) {
        if (!controller.signal.aborted) setError(err instanceof Error ? err.message : "Preview unavailable")
      }
    }, 280)
    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [body])
  return (
    <article
      className="h-full overflow-y-auto p-6 md:p-9 bg-white text-[#102044] break-words"
      aria-label="Article preview"
    >
      <div className="mx-auto max-w-[740px]">
        <small className="media-label">
          {meta.category} / {meta.date}
        </small>
        <h1 className="text-4xl mt-4 mb-3">{meta.title || "Untitled post"}</h1>
        <p className="lead mb-6">{meta.excerpt}</p>
        {meta.image && <img src={meta.image} alt="Cover preview" className="rounded-xl mb-7" />}
        {error ? (
          <p className="text-red-700" role="alert">
            {error}
          </p>
        ) : body && preview ? (
          <PreviewBoundary key={preview.compiledSource}>
            <div className="reading">
              <MDXRemote {...preview} components={mdxComponents} />
            </div>
          </PreviewBoundary>
        ) : (
          <p className="muted">Your article will appear here as you write.</p>
        )}
      </div>
    </article>
  )
}
