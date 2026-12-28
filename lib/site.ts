import type { Metadata } from "next"
import { languageLinks, localPath, type Language } from "./language"

const origin = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.rolilink.com")
// The production apex redirects to www. Keep all crawler-facing URLs on the final origin.
if (origin.hostname === "rolilink.com") origin.hostname = "www.rolilink.com"

export const SITE_URL = origin.origin
export const AUTHOR = "Rolando Perez"

interface PageInfo {
  title: string
  description: string
  path: string
  image: string
  lang?: Language
  publishedTime?: string
}

export function pageMetadata({ title, description, path, image, lang = "en", publishedTime }: PageInfo): Metadata {
  const url = localPath(path, lang)
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageLinks(path), types: { "application/rss+xml": "/rss.xml" } },
    openGraph: {
      title,
      description,
      url,
      siteName: AUTHOR,
      locale: lang === "es" ? "es_PA" : "en_US",
      images: [image],
      ...(publishedTime ? { type: "article", publishedTime, authors: [AUTHOR] } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  }
}
