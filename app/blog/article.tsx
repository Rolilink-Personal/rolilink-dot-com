import { notFound } from "next/navigation"
import { MDXRemote } from "next-mdx-remote/rsc"
import remarkGfm from "remark-gfm"
import { getPostBySlug, getAllSlugs } from "@/lib/blog"
import { pageMetadata } from "@/lib/site"
import { mdxComponents } from "@/lib/mdx-components"
import BlogPostClient from "./blog-post-client"
import type { Metadata } from "next"

import type { Language } from "@/lib/language"

export interface ArticleProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = getAllSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function articleMetadata({ params }: ArticleProps, lang: Language): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug, lang)

  if (!post) {
    return { title: lang === "es" ? "Artículo no encontrado" : "Post Not Found" }
  }

  return pageMetadata({
    path: `/blog/${post.slug}`,
    lang,
    title: `${post.title} | ${lang === "es" ? "Rolando Pérez" : "Rolando Perez"}`,
    description: post.excerpt,
    image: post.image || "/images/skyline.webp",
    publishedTime: post.date,
  })
}

export default async function ArticlePage({ params, lang }: ArticleProps & { lang: Language }) {
  const { slug } = await params
  const post = getPostBySlug(slug, lang)

  if (!post) {
    notFound()
  }

  const { content, ...metadata } = post

  return (
    <BlogPostClient metadata={metadata}>
      <MDXRemote
        source={content}
        components={mdxComponents}
        options={{
          mdxOptions: {
            remarkPlugins: [remarkGfm],
          },
        }}
      />
    </BlogPostClient>
  )
}
