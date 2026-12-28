import type { Metadata } from "next"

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
  locale?: "en_US" | "es_PA"
  publishedTime?: string
}

export function pageMetadata({ title, description, path, image, locale = "en_US", publishedTime }: PageInfo): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path, types: { "application/rss+xml": "/rss.xml" } },
    openGraph: {
      title,
      description,
      url: path,
      siteName: AUTHOR,
      locale,
      images: [image],
      ...(publishedTime ? { type: "article", publishedTime, authors: [AUTHOR] } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  }
}
