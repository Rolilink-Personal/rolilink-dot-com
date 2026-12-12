"use client"
import { Cover } from "@/components/cover"
import { ArrowRight, Pencil } from "lucide-react"
import Link from "next/link"
import type { BlogPostMeta } from "@/lib/blog"
import { Collection } from "@/components/collection"
import { formatDate } from "@/components/latest-thought-cards"

export default function BlogListingClient({ posts }: { posts: BlogPostMeta[] }) {
  return (
    <Collection
      scene="coding"
      title="Articles"
      entries={posts}
      placeholder="Search articles..."
      description="How I orchestrate coding agents, verify their work, and run models locally."
      accessory={
        process.env.NODE_ENV === "development" && (
          <Link href="/dev/editor" className="chip">
            <Pencil size={15} /> Editor
          </Link>
        )
      }
      renderEntry={(post) => (
        <article className="feature surface" key={post.slug}>
          <Cover type="post" title={post.title} image={post.image} />
          <div className="feature-copy">
            <div className="media-label">
              {post.draft ? "Draft / " : post.featured ? "Featured / " : ""}
              {post.category}
            </div>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
            <div className="flex flex-wrap gap-4 items-center justify-between">
              <Link className="text-link stretched" href={"/blog/" + post.slug}>
                Read article <ArrowRight />
              </Link>
              <small className="muted">
                {formatDate(post.date)} · {post.readTime}
              </small>
            </div>
          </div>
        </article>
      )}
    />
  )
}
