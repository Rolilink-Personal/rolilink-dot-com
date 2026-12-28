import "@fontsource/ibm-plex-mono/latin-400.css"
import "@fontsource-variable/dm-sans"
import "@fontsource-variable/plus-jakarta-sans"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import { AUTHOR, SITE_URL } from "@/lib/site"
import { SiteLanguage } from "@/components/language"
import type { Language } from "@/lib/language"
import "./globals.css"
import "./notebook.css"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: AUTHOR,
  authors: [{ name: AUTHOR, url: SITE_URL }],
}

export default function SiteLayout({ lang, children }: { lang: Language; children: React.ReactNode }) {
  return (
    <html lang={lang} data-scroll-behavior="smooth">
      <head>
        <link rel="describedby" href="/llms.txt" type="text/plain" />
      </head>
      <body id="top">
        <SiteLanguage value={lang}>{children}</SiteLanguage>
        {process.env.NODE_ENV === "production" && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  )
}
