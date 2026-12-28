import type { Metadata } from "next"
import { languageLinks, localPath, type Language } from "./language"

const origin = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.rolilink.com")
// The production apex redirects to www. Keep all crawler-facing URLs on the final origin.
if (origin.hostname === "rolilink.com") origin.hostname = "www.rolilink.com"

export const SITE_URL = origin.origin
export const AUTHOR = "Rolando Perez"
export const AUTHOR_PORTRAIT = "/images/blog/hello-world.webp"
export const SOCIAL_PORTRAIT = {
  url: SITE_URL + "/images/rolando-perez.jpg",
  type: "image/jpeg",
  width: 1200,
  height: 630,
}

interface PageInfo {
  title: string
  description: string
  path: string
  image?: string
  lang?: Language
  publishedTime?: string
}

export function pageMetadata({ title, description, path, image, lang = "en", publishedTime }: PageInfo): Metadata {
  const url = localPath(path, lang)
  const spanish = lang === "es"
  const preview = image && image !== AUTHOR_PORTRAIT
    ? { url: image, alt: title }
    : {
        ...SOCIAL_PORTRAIT,
        alt: spanish ? "Retrato de estudio de Rolando Pérez" : "Studio portrait of Rolando Perez",
      }
  return {
    title,
    description,
    robots: { "max-image-preview": "large" },
    alternates: { canonical: url, languages: languageLinks(path), types: { "application/rss+xml": "/rss.xml" } },
    openGraph: {
      title,
      description,
      url,
      siteName: AUTHOR,
      locale: spanish ? "es_PA" : "en_US",
      alternateLocale: spanish ? "en_US" : "es_PA",
      images: [preview],
      ...(publishedTime ? { type: "article", publishedTime, authors: [AUTHOR] } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title, description, images: [preview] },
  }
}
