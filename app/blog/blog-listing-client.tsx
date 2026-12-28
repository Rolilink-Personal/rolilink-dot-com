"use client"
import { Cover } from "@/components/cover"
import { ArrowRight, Pencil } from "lucide-react"
import Link from "next/link"
import type { BlogPostMeta } from "@/lib/blog"
import { Collection } from "@/components/collection"
import { formatDate, categoryLabel } from "@/lib/language"
import { useLanguage } from "@/components/language"

export default function BlogListingClient({ posts }: { posts: BlogPostMeta[] }) {
  const { lang, href, t } = useLanguage()
  return (
    <Collection
      scene="coding"
      title={t("Articles", "Artículos")}
      entries={posts}
      placeholder={t("Search articles...", "Buscar artículos...")}
      description={t("I write about building software, working with AI, and life in Panama City.", "Escribo sobre desarrollo de software, IA y la vida en la ciudad de Panamá.")}
      accessory={
        process.env.NODE_ENV === "development" && (
          <Link href="/dev/editor" className="chip">
            <Pencil size={15} /> Editor
          </Link>
        )
      }
      renderEntry={(post, featured) => (
        <article className={featured ? "feature surface" : "collection-card surface"} key={post.slug}>
          <Cover type="post" title={post.title} image={post.image} />
          <div className="feature-copy">
            <div className="media-label">
              {post.draft ? t("Draft / ", "Borrador / ") : featured ? t("Featured / ", "Destacado / ") : ""}
              {categoryLabel(post.category, lang)}
            </div>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
            <div className="flex flex-wrap gap-4 items-center justify-between">
              <Link className="text-link stretched" href={href("/blog/" + post.slug)}>
                {t("Read article", "Leer artículo")} <ArrowRight />
              </Link>
              <small className="muted">
                {formatDate(post.date, lang)} · {post.readTime}
              </small>
            </div>
          </div>
        </article>
      )}
    />
  )
}
