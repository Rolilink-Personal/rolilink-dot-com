import "@fontsource/ibm-plex-mono/latin-400.css"
import "@fontsource-variable/dm-sans"
import "@fontsource-variable/plus-jakarta-sans"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { SpeedInsights } from "@vercel/speed-insights/next"
import "./globals.css"
import "./notebook.css"

export const metadata: Metadata = {
  title: "Rolando Perez | Full Stack Engineer in Panama",
  description:
    "I orchestrate coding agents to build high-quality software. Notes from Panama on AI engineering, verification, and local models.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body id="top">
        {children}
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
